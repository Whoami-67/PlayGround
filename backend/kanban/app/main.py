# FastAPI 应用入口
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .database import create_db_and_tables
from .routers import auth, boards, cards, columns


@asynccontextmanager
async def lifespan(app: FastAPI):
    """启动时自动建表"""
    create_db_and_tables()
    yield


app = FastAPI(title="Kanban API", lifespan=lifespan)

# CORS 配置：允许前端跨域访问
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 注册路由器
app.include_router(auth.router)     # 注册 / 登录 / me
app.include_router(boards.router)   # 看板 CRUD
app.include_router(columns.router)  # 列 CRUD
app.include_router(cards.router)    # 卡片 CRUD


@app.get("/api/health")
def health():
    """健康检查"""
    return {"status": "ok"}
