# Pydantic Schema —— API 请求/响应数据格式（第 6 章）
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel


# ── 认证相关（第 7-8 章）──
class UserRegister(BaseModel):
    username: str
    email: str
    password: str


class UserLogin(BaseModel):
    username: str
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str


class UserOut(BaseModel):
    """返回给客户端的用户信息——不含密码（第 7 章）"""
    id: int
    username: str
    email: str
    created_at: datetime


# ── 看板 CRUD（第 9 章）──
class BoardCreate(BaseModel):
    title: str


class BoardUpdate(BaseModel):
    title: str


class BoardOut(BaseModel):
    id: int
    title: str
    user_id: int
    created_at: datetime


# ── 列 CRUD（第 10 章）──
class ColumnCreate(BaseModel):
    title: str
    position: int = 0


class ColumnUpdate(BaseModel):
    title: str


class ColumnReorder(BaseModel):
    position: int


# ── 卡片 CRUD（第 10 章）──
class CardCreate(BaseModel):
    title: str
    description: Optional[str] = None
    position: int = 0


class CardUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None


class CardMove(BaseModel):
    column_id: int
    position: int


# ── 嵌套响应（第 9 章）──
class CardOut(BaseModel):
    id: int
    title: str
    description: Optional[str]
    column_id: int
    position: int
    created_at: datetime
    updated_at: datetime


class ColumnOut(BaseModel):
    id: int
    title: str
    board_id: int
    position: int
    cards: List[CardOut] = []


class BoardDetail(BaseModel):
    """看板详情——嵌套包含列和卡片（第 9 章）"""
    id: int
    title: str
    user_id: int
    created_at: datetime
    columns: List[ColumnOut] = []
