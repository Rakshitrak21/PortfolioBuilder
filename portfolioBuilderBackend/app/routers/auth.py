from fastapi import APIRouter, Depends, HTTPException, status
from app.services.auth_service import verify_google_token, get_or_create_user, get_current_user
from app.schemas.user import Token, GoogleAuthRequest, UserResponse
from app.utils.security import create_access_token

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/google", response_model=Token)
async def google_auth(auth_request: GoogleAuthRequest):
    """Authenticate with Google OAuth token"""
    # Verify Google token
    google_data = await verify_google_token(auth_request.token)

    # Get or create user
    user = await get_or_create_user(google_data)

    # Create JWT token
    access_token = create_access_token({"sub": str(user.id)})

    return Token(
        access_token=access_token,
        token_type="bearer",
        user=UserResponse(
            id=str(user.id),
            email=user.email,
            name=user.name,
            picture=user.picture,
            created_at=user.created_at
        )
    )


@router.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user=Depends(get_current_user)):
    """Get current user information"""
    return UserResponse(
        id=str(current_user.id),
        email=current_user.email,
        name=current_user.name,
        picture=current_user.picture,
        created_at=current_user.created_at
    )