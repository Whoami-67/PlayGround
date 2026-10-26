# 数据库引擎和会话管理（第 4 章）
from sqlmodel import Session, SQLModel, create_engine

from .config import settings

is_sqlite = settings.database_url.startswith("sqlite")

# SQLite 需要关闭同线程检查，其他数据库（如 PostgreSQL）不需要
connect_args = {"check_same_thread": False} if is_sqlite else {}

engine = create_engine(
    settings.database_url,
    echo=settings.sql_echo,
    connect_args=connect_args,
    # 生产用的托管 PostgreSQL 会断开空闲连接，取连接前先探活
    pool_pre_ping=not is_sqlite,
)


def create_db_and_tables():
    """启动时自动建表（第 4 章）"""
    SQLModel.metadata.create_all(engine)


def get_session():
    """FastAPI 依赖注入：获取数据库会话（第 7 章引入）"""
    with Session(engine) as session:
        yield session
