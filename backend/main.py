import uuid
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from passlib.context import CryptContext
from fastapi.responses import RedirectResponse

from database import get_database
from models import UserCreate, UserLogin, UserInDB
from email_utils import send_verification_email

app = FastAPI(title="DigiVerify API")

# Configure CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

@app.post("/register", status_code=status.HTTP_201_CREATED)
async def register_user(user: UserCreate):
    db = get_database()
    users_collection = db.users

    existing_user = await users_collection.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    verification_token = str(uuid.uuid4())
    hashed_password = get_password_hash(user.password)

    new_user = UserInDB(
        fullName=user.fullName,
        email=user.email,
        hashed_password=hashed_password,
        is_verified=False,
        verification_token=verification_token
    )

    await users_collection.insert_one(new_user.dict())

    # Send Verification Email
    try:
        await send_verification_email(user.email, verification_token)
    except Exception as e:
        print(f"Failed to send email: {e}")
        # Not throwing exception here to allow dev testing, but normally you might
    
    return {"message": "User registered successfully. Please check your email to verify."}

@app.get("/verify/{token}")
async def verify_email(token: str):
    db = get_database()
    users_collection = db.users

    user = await users_collection.find_one({"verification_token": token})
    if not user:
        raise HTTPException(status_code=400, detail="Invalid or expired verification token")
    
    if user.get("is_verified"):
        return RedirectResponse(url="http://localhost:5173/auth?verified=already")

    await users_collection.update_one(
        {"_id": user["_id"]},
        {"$set": {"is_verified": True, "verification_token": None}}
    )

    # Redirect to frontend Auth page with success query
    return RedirectResponse(url="http://localhost:5173/auth?verified=true")

@app.post("/login")
async def login_user(user: UserLogin):
    db = get_database()
    users_collection = db.users

    db_user = await users_collection.find_one({"email": user.email})
    if not db_user:
        raise HTTPException(status_code=400, detail="Invalid credentials")

    if not verify_password(user.password, db_user["hashed_password"]):
        raise HTTPException(status_code=400, detail="Invalid credentials")

    if not db_user.get("is_verified"):
        raise HTTPException(status_code=403, detail="Email not verified. Please check your inbox.")

    return {"message": "Login successful", "user": {"email": db_user["email"], "fullName": db_user["fullName"]}}

