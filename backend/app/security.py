import os
from datetime import datetime, timedelta, timezone

import jwt
from pwdlib import PasswordHash
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

password_hash = PasswordHash.recommended()
bearer_scheme = HTTPBearer()

SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = "HS256"

def authenticate_admin(username: str, password: str):
    admin_username = os.getenv("ADMIN_USERNAME")
    admin_password_hash = os.getenv("ADMIN_PASSWORD_HASH")

    if not admin_username or not admin_password_hash:
        return False

    return (
username == admin_username
and password_hash.verify(password, admin_password_hash)
)

def create_access_token(username: str):
    if not SECRET_KEY:
        raise RuntimeError("SECRET_KEY is not configured")

    expires = datetime.now(timezone.utc) + timedelta(hours=1)

    return jwt.encode(
{"sub": username, "exp": expires},
SECRET_KEY,
algorithm=ALGORITHM
)

def get_current_admin(
credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme)
):
    if not SECRET_KEY:
        raise HTTPException(status_code=500, detail="Server configuration error")

    try:
        payload = jwt.decode(
credentials.credentials,
SECRET_KEY,
algorithms=[ALGORITHM]
)

        username = payload.get("sub")

        if username != os.getenv("ADMIN_USERNAME"):
            raise HTTPException(status_code=401, detail="Invalid admin")

        return username

    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid or expired token")