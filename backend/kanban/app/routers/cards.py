# 卡片 CRUD 路由（第 10 章）
from fastapi import APIRouter, HTTPException
from sqlmodel import Session
from ..models import User, Board, Column, Card
from ..schemas import CardCreate, CardUpdate, CardMove
from ..auth import CurrentUserDep, SessionDep

router = APIRouter(prefix="/api", tags=["cards"])


def _get_column(column_id: int, user_id: int, session: Session) -> Column:
    """辅助函数：查列 + 权限验证（第 10 章）"""
    col = session.get(Column, column_id)
    if not col:
        raise HTTPException(status_code=404, detail="Column not found")
    board = session.get(Board, col.board_id)
    if not board or board.user_id != user_id:
        raise HTTPException(status_code=404, detail="Column not found")
    return col


def _get_card(card_id: int, user_id: int, session: Session) -> Card:
    """辅助函数：查卡片 + 权限穿透（第 10 章）
    沿 Card → Column → Board → User 链验证所有权"""
    card = session.get(Card, card_id)
    if not card:
        raise HTTPException(status_code=404, detail="Card not found")
    col = session.get(Column, card.column_id)
    if not col:
        raise HTTPException(status_code=404, detail="Card not found")
    board = session.get(Board, col.board_id)
    if not board or board.user_id != user_id:
        raise HTTPException(status_code=404, detail="Card not found")
    return card


@router.post("/columns/{column_id}/cards", status_code=201)
def create_card(column_id: int, data: CardCreate, current_user: CurrentUserDep, session: SessionDep):
    """创建卡片（第 10 章）"""
    _get_column(column_id, current_user.id, session)
    card = Card(title=data.title, description=data.description, column_id=column_id, position=data.position)
    session.add(card)
    session.commit()
    session.refresh(card)
    return card


@router.put("/cards/{card_id}")
def update_card(card_id: int, data: CardUpdate, current_user: CurrentUserDep, session: SessionDep):
    """更新卡片（第 10 章）"""
    card = _get_card(card_id, current_user.id, session)
    if data.title is not None:
        card.title = data.title
    if data.description is not None:
        card.description = data.description
    session.add(card)
    session.commit()
    session.refresh(card)
    return card


@router.delete("/cards/{card_id}", status_code=204)
def delete_card(card_id: int, current_user: CurrentUserDep, session: SessionDep):
    """删除卡片（第 10 章）"""
    card = _get_card(card_id, current_user.id, session)
    session.delete(card)
    session.commit()


@router.patch("/cards/{card_id}/move")
def move_card(card_id: int, data: CardMove, current_user: CurrentUserDep, session: SessionDep):
    """移动卡片（第 10 章）：改 column_id + position"""
    card = _get_card(card_id, current_user.id, session)
    _get_column(data.column_id, current_user.id, session)
    card.column_id = data.column_id
    card.position = data.position
    session.add(card)
    session.commit()
    return {"ok": True}
