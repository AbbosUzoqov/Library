from datetime import timedelta
from fastapi import FastAPI, HTTPException, status, Depends
from fastapi.security import OAuth2PasswordRequestForm
from typing import Optional
from schemas.books import UserCreate, UserInDB, Token
from security import (
    get_password_hash,
    authenticate_user,
    create_access_token,
    ACCESS_TOKEN_EXPIRE_MINUTES,
    get_current_user
)
from database import get_db
from fastapi import APIRouter

router = APIRouter()

@router.post("/sign_up", response_model=Token, status_code=status.HTTP_201_CREATED)
async def sign_up(user: UserCreate):
  db = get_db()
  if user.email in db:
    raise HTTPException(
      status_code=status.HTTP_409_CONFLICT,
      detail="Email already registered"
    )
  hashed_password = get_password_hash(user.password)
  user_id = len(db) + 1

  new_user = UserInDB(
    id=user_id,
    full_name=user.full_name,
    email=user.email,
    hashed_password=hashed_password
  )

  db[user.email] = new_user.model_dump()

  access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
  access_token = create_access_token(
    data={"sub":user.email}, expires_delta=access_token_expires
  )

  return {"access_token": access_token, "token_type":"bearer"}

@router.post("/sign_in", response_model=Token)
async def sign_in(form_data: OAuth2PasswordRequestForm = Depends()):
  db = get_db()
  user = authenticate_user(db, form_data.username, form_data.password)
  if not user:
    raise HTTPException(
      status_code=status.HTTP_401_UNAUTHORIZED,
      detail = 'Incorrect email or password',
      headers={"WWW-Authenticate": "Bearer"},
    )
  access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
  access_token = create_access_token(
    data={"sub":user.email}, expires_delta=access_token_expires
  )

  return {"access_token": access_token, "token_type": "bearer"}

@router.post("/users/me", response_model=UserInDB)
async def read_users_me(current_user: UserInDB = Depends(get_current_user)):
  return current_user

