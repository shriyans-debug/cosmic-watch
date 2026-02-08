from fastapi import APIRouter, HTTPException
from app.schemas.user import UserRegister, UserLogin
from app.core.security import hash_password, verify_password, create_access_token

router = APIRouter()
fake_users_db = {}

@router.post("/register")
def register(user: UserRegister):
    if user.email in fake_users_db:
        raise HTTPException(status_code=400, detail="User already exists")
    fake_users_db[user.email] = {
        "name": user.name,
        "password": hash_password(user.password)
    }
    return {"message": "Registered successfully"}

@router.post("/login")
def login(user: UserLogin):
    db_user = fake_users_db.get(user.email)
    if not db_user or not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token({"sub": user.email})

    return {
        "token": token,
        "user": {
            "email": user.email
        }
    }
