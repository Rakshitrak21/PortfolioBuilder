from google.oauth2 import id_token
from google.auth.transport import requests
from fastapi import HTTPException, status, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from app.config import get_settings
from app.database import get_collection
from app.models.user import UserModel
from app.utils.security import decode_access_token
from datetime import datetime
from bson import ObjectId

settings = get_settings()
security = HTTPBearer()


async def verify_google_token(token: str) -> dict:
    """Verify Google OAuth token"""
    try:
        idinfo = id_token.verify_oauth2_token(
            token,
            requests.Request(),
            settings.GOOGLE_CLIENT_ID
        )

        if idinfo['iss'] not in ['accounts.google.com', 'https://accounts.google.com']:
            raise ValueError('Wrong issuer.')

        return idinfo
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Invalid Google token: {str(e)}"
        )


async def get_or_create_user(google_data: dict) -> UserModel:
    """Get existing user or create new one from Google data"""
    users_collection = get_collection("users")

    # Check if user exists
    user = await users_collection.find_one({"email": google_data["email"]})

    if user:
        # Update last login
        await users_collection.update_one(
            {"_id": user["_id"]},
            {"$set": {"updated_at": datetime.utcnow()}}
        )
        return UserModel(**user)

    # Create new user
    new_user = {
        "email": google_data["email"],
        "name": google_data.get("name", ""),
        "picture": google_data.get("picture", ""),
        "google_id": google_data.get("sub", ""),
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }

    result = await users_collection.insert_one(new_user)
    new_user["_id"] = result.inserted_id

    return UserModel(**new_user)


async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Get current authenticated user"""
    token = credentials.credentials

    payload = decode_access_token(token)
    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials"
        )

    user_id = payload.get("sub")
    if user_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials"
        )

    users_collection = get_collection("users")
    user = await users_collection.find_one({"_id": ObjectId(user_id)})

    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found"
        )

    return UserModel(**user)