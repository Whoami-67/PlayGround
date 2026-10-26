# 认证路由 —— 注册 / 登录 / 查看当前用户（第 7-8 章）
from fastapi import APIRouter, HTTPException
from sqlmodel import select
from ..models import User
from ..schemas import UserRegister, UserLogin, Token, UserOut
from ..auth import hash_password, verify_password, create_access_token, CurrentUserDep, SessionDep

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/register", response_model=UserOut)
def register(data: UserRegister, session: SessionDep):
    """注册账号（第 7 章）：检查重复 → bcrypt 哈希 → 存储"""
    existing = session.exec(
        select(User).where(
            (User.username == data.username) | (User.email == data.email)
        )
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Username or email already taken")

    user = User(
        username=data.username,
        email=data.email,
        hashed_password=hash_password(data.password),
    )
    session.add(user)
    session.commit()
    session.refresh(user)
    return user


@router.post("/login", response_model=Token)
def login(data: UserLogin, session: SessionDep):
    """登录（第 8 章）：验证密码 → 签发 JWT"""
    user = session.exec(select(User).where(User.username == data.username)).first()
    if not user or not verify_password(data.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid username or password")

    token = create_access_token({"sub": str(user.id)})
    return {"access_token": token, "token_type": "bearer"}


@router.get("/me", response_model=UserOut)
def me(current_user: CurrentUserDep):
    """查看当前登录用户（第 8 章）"""
    return current_user
