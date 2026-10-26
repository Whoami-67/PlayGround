# 看板 CRUD 路由（第 9 章）
from fastapi import APIRouter, HTTPException
from sqlmodel import select
from ..models import User, Board, Column, Card
from ..schemas import BoardCreate, BoardUpdate, BoardOut, BoardDetail, ColumnOut, CardOut
from ..auth import CurrentUserDep, SessionDep

router = APIRouter(prefix="/api/boards", tags=["boards"])


@router.get("", response_model=list[BoardOut])
def list_boards(current_user: CurrentUserDep, session: SessionDep):
    """列表（第 9 章）：返回当前用户的全部看板，按创建时间倒序"""
    boards = session.exec(
        select(Board).where(Board.user_id == current_user.id).order_by(Board.created_at.desc())
    ).all()
    return boards


@router.post("", response_model=BoardOut, status_code=201)
def create_board(data: BoardCreate, current_user: CurrentUserDep, session: SessionDep):
    """创建（第 9 章）：自动绑定当前用户 ID"""
    board = Board(title=data.title, user_id=current_user.id)
    session.add(board)
    session.commit()
    session.refresh(board)
    return board


@router.get("/{board_id}", response_model=BoardDetail)
def get_board(board_id: int, current_user: CurrentUserDep, session: SessionDep):
    """详情（第 9 章）：嵌套查询——返回看板 + 所有列 + 所有卡片"""
    board = session.get(Board, board_id)
    if not board or board.user_id != current_user.id:
        raise HTTPException(status_code=404, detail="Board not found")

    columns = session.exec(
        select(Column).where(Column.board_id == board_id).order_by(Column.position)
    ).all()

    column_outs = []
    for col in columns:
        cards = session.exec(
            select(Card).where(Card.column_id == col.id).order_by(Card.position)
        ).all()
        card_outs = [
            CardOut(
                id=c.id, title=c.title, description=c.description,
                column_id=c.column_id, position=c.position,
                created_at=c.created_at, updated_at=c.updated_at,
            )
            for c in cards
        ]
        column_outs.append(
            ColumnOut(id=col.id, title=col.title, board_id=col.board_id, position=col.position, cards=card_outs)
        )

    return BoardDetail(id=board.id, title=board.title, user_id=board.user_id, created_at=board.created_at, columns=column_outs)


@router.put("/{board_id}", response_model=BoardOut)
def update_board(board_id: int, data: BoardUpdate, current_user: CurrentUserDep, session: SessionDep):
    """更新（第 9 章）"""
    board = session.get(Board, board_id)
    if not board or board.user_id != current_user.id:
        raise HTTPException(status_code=404, detail="Board not found")
    board.title = data.title
    session.add(board)
    session.commit()
    session.refresh(board)
    return board


@router.delete("/{board_id}", status_code=204)
def delete_board(board_id: int, current_user: CurrentUserDep, session: SessionDep):
    """删除（第 9 章）：级联删除所有列和卡片"""
    board = session.get(Board, board_id)
    if not board or board.user_id != current_user.id:
        raise HTTPException(status_code=404, detail="Board not found")
    session.delete(board)
    session.commit()
