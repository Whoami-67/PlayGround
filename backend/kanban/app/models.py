# 数据模型 —— 数据库表结构（第 4-5 章）
from datetime import datetime, timezone
from typing import Optional, List
from sqlmodel import SQLModel, Field, Relationship


def utcnow() -> datetime:
    """带时区的 UTC 当前时间（SQLAlchemy 2.x 要求 timezone-aware）"""
    return datetime.now(timezone.utc)


class User(SQLModel, table=True):
    """用户表（第 4 章）"""
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(unique=True, index=True)
    email: str = Field(unique=True, index=True)
    hashed_password: str
    created_at: datetime = Field(default_factory=utcnow)

    boards: List["Board"] = Relationship(back_populates="owner", cascade_delete=True)


class Board(SQLModel, table=True):
    """看板表（第 5 章）"""
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str
    user_id: int = Field(foreign_key="user.id")
    created_at: datetime = Field(default_factory=utcnow)

    owner: User = Relationship(back_populates="boards")
    columns: List["Column"] = Relationship(back_populates="board", cascade_delete=True)


class Column(SQLModel, table=True):
    """列表（第 5 章）"""
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str
    board_id: int = Field(foreign_key="board.id")
    position: int = Field(default=0)

    board: Board = Relationship(back_populates="columns")
    cards: List["Card"] = Relationship(back_populates="column", cascade_delete=True)


class Card(SQLModel, table=True):
    """卡片（第 5 章）"""
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str
    description: Optional[str] = Field(default=None)
    column_id: int = Field(foreign_key="column.id")
    position: int = Field(default=0)
    created_at: datetime = Field(default_factory=utcnow)
    updated_at: datetime = Field(default_factory=utcnow)

    column: Column = Relationship(back_populates="cards")
