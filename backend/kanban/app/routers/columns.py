# 列 CRUD 路由（第 10 章）
from fastapi import APIRouter, HTTPException
from sqlmodel import Session
from ..models import User, Board, Column
from ..schemas import ColumnCreate, ColumnUpdate, ColumnReorder
from ..auth import CurrentUserDep, SessionDep

router = APIRouter(prefix="/api", tags=["columns"])


def _get_board(board_id: int, user_id: int, session: Session) -> Board:
    """辅助函数：查看板 + 验证所有权（第 9-10 章）"""
    board = session.get(Board, board_id)
    if not board or board.user_id != user_id:
        raise HTTPException(status_code=404, detail="Board not found")
    return board


def _get_column(column_id: int, user_id: int, session: Session) -> Column:
    """辅助函数：查列 + 沿关系链验证所有权（第 10 章）"""
    col = session.get(Column, column_id)
    if not col:
        raise HTTPException(status_code=404, detail="Column not found")
    board = session.get(Board, col.board_id)
    if not board or board.user_id != user_id:
        raise HTTPException(status_code=404, detail="Column not found")
    return col


@router.post("/boards/{board_id}/columns", status_code=201)
def create_column(board_id: int, data: ColumnCreate, current_user: CurrentUserDep, session: SessionDep):
    """创建列（第 10 章）"""
    _get_board(board_id, current_user.id, session)
    column = Column(title=data.title, board_id=board_id, position=data.position)
    session.add(column)
    session.commit()
    session.refresh(column)
    return column


@router.put("/columns/{column_id}")
def update_column(column_id: int, data: ColumnUpdate, current_user: CurrentUserDep, session: SessionDep):
    """更新列（第 10 章）"""
    column = _get_column(column_id, current_user.id, session)
    column.title = data.title
    session.add(column)
    session.commit()
    session.refresh(column)
    return column


@router.delete("/columns/{column_id}", status_code=204)
def delete_column(column_id: int, current_user: CurrentUserDep, session: SessionDep):
    """删除列（第 10 章）：级联删除该列所有卡片"""
    column = _get_column(column_id, current_user.id, session)
    session.delete(column)
    session.commit()


@router.patch("/columns/{column_id}/reorder")
def reorder_column(column_id: int, data: ColumnReorder, current_user: CurrentUserDep, session: SessionDep):
    """重排列（第 10 章）"""
    column = _get_column(column_id, current_user.id, session)
    column.position = data.position
    session.add(column)
    session.commit()
    return {"ok": True}
