# 数据库引擎和会话管理（第 4 章）
import os

from sqlmodel import Session, SQLModel, create_engine

from .config import settings

is_sqlite = settings.database_url.startswith("sqlite")

# Vercel 等 Serverless 平台的文件系统只读，SQLite 文件写不进去，提前报出可读的错误
if is_sqlite and os.getenv("VERCEL"):
    raise RuntimeError(
        "Vercel 上不能使用 SQLite（文件系统只读）。"
        "请在项目的环境变量里把 DATABASE_URL 配置成托管 PostgreSQL 连接串。"
    )

if is_sqlite:
    # SQLite 需要关闭同线程检查
    connect_args = {"check_same_thread": False}
    pool_kwargs = {}
else:
    # 关闭 psycopg 的预处理语句，兼容 Neon 等平台 PgBouncer 连接池的 transaction 模式
    connect_args = {"prepare_threshold": None}
    # Serverless 会有多个函数实例，每个实例只保留少量连接，避免打满数据库连接数
    pool_kwargs = {"pool_size": 2, "max_overflow": 3, "pool_recycle": 300}

engine = create_engine(
    settings.database_url,
    echo=settings.sql_echo,
    connect_args=connect_args,
    # 生产用的托管 PostgreSQL 会断开空闲连接，取连接前先探活
    pool_pre_ping=not is_sqlite,
    **pool_kwargs,
)


def create_db_and_tables():
    """启动时自动建表（第 4 章）"""
    SQLModel.metadata.create_all(engine)


def get_session():
    """FastAPI 依赖注入：获取数据库会话（第 7 章引入）"""
    with Session(engine) as session:
        yield session
