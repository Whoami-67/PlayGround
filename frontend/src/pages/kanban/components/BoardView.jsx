import { useEffect, useState } from "react";
import { api } from "../api";
import Loading from "./Loading";

const BoardView = ({ boardId, onBack }) => {
  const [board, setBoard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    api
      .getBoard(boardId)
      .then((data) => {
        if (!ignore) setBoard(data);
      })
      .catch((err) => {
        if (ignore) return;
        alert(err.message);
        onBack();
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [boardId]);

  const loadBoard = async () => {
    setLoading(true);
    try {
      setBoard(await api.getBoard(boardId));
    } catch (err) {
      alert(err.message);
      onBack();
    } finally {
      setLoading(false);
    }
  };
  const addColumn = async () => {
    const title = prompt("列名：");
    if (!title) return;
    try {
      await api.createColumn(board.id, {
        title,
        position: board.columns.length,
      });
      await loadBoard();
    } catch (err) {
      alert(err.message);
    }
  };

  const deleteColumn = async (id) => {
    if (!confirm("删除此列？其中的所有卡片也会被删除。")) return;
    try {
      await api.deleteColumn(id);
      await loadBoard();
    } catch (err) {
      alert(err.message);
    }
  };
  const addCard = async (columnId) => {
    const title = prompt("卡片标题：");
    if (!title) return;
    const column = board.columns.find((c) => c.id === columnId);
    try {
      await api.createCard(columnId, {
        title,
        position: column.cards.length,
      });
      await loadBoard();
    } catch (err) {
      alert(err.message);
    }
  };

  const editCard = async (card) => {
    const title = prompt("标题：", card.title);
    if (title === null) return;
    const description = prompt("描述（可选）：", card.description || "");
    if (description === null) return;
    try {
      await api.updateCard(card.id, {
        title: title || card.title,
        description,
      });
      await loadBoard();
    } catch (err) {
      alert(err.message);
    }
  };

  const deleteCard = async (id) => {
    if (!confirm("删除此卡片？")) return;
    try {
      await api.deleteCard(id);
      await loadBoard();
    } catch (err) {
      alert(err.message);
    }
  };

  const moveCard = async (card, direction) => {
    const colIndex = board.columns.findIndex((c) => c.id === card.column_id);
    const targetCol = board.columns[colIndex + direction];
    if (!targetCol) return;
    try {
      await api.moveCard(card.id, {
        column_id: targetCol.id,
        position: targetCol.cards.length,
      });
      await loadBoard();
    } catch (err) {
      alert(err.message);
    }
  };

  const deleteBoard = async () => {
    if (!confirm("确定删除这个看板？")) return;
    try {
      await api.deleteBoard(board.id);
      onBack();
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading && !board) return <Loading />;
  if (!board) return null;
  return (
    <div className="font-gothic text-ink">
      <div className="mb-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="rounded-md border border-line-strong px-3 py-1.5 text-sm text-ink-soft transition hover:border-brand hover:text-brand"
        >
          返回
        </button>
        <h1 className="text-2xl">{board.title}</h1>
        <button
          type="button"
          onClick={deleteBoard}
          className="rounded-md border border-line-strong px-3 py-1.5 text-sm text-ink-soft transition hover:border-brand hover:text-brand"
        >
          删除看板
        </button>
      </div>
      <div className="flex items-start gap-4 overflow-x-auto pb-4">
        {board.columns.map((column) => (
          <div
            key={column.id}
            className="w-75 shrink-0 rounded-lg bg-canvas p-3"
          >
            <div className="mb-2 flex items-center justify-between px-1">
              <h3 className="text-base font-semibold">{column.title}</h3>
              <button
                type="button"
                onClick={() => deleteColumn(column.id)}
                title="删除列"
                className="shrink-0 rounded px-1 text-xl leading-none text-faint transition hover:text-brand"
              >
                ×
              </button>
            </div>

            <div className="mb-2 flex min-h-8 flex-col gap-2">
              {column.cards.map((card) => {
                const colIndex = board.columns.findIndex(
                  (c) => c.id === card.column_id,
                );
                return (
                  <div
                    key={card.id}
                    className="flex items-start gap-1 rounded-md border border-line bg-white p-2.5 transition hover:border-brand"
                  >
                    <button
                      type="button"
                      onClick={() => moveCard(card, -1)}
                      disabled={colIndex === 0}
                      title="左移"
                      className="shrink-0 rounded px-0.5 py-0.5 text-xs leading-none text-faint transition hover:text-brand disabled:cursor-not-allowed disabled:opacity-25"
                    >
                      ←
                    </button>
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => editCard(card)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          editCard(card);
                        }
                      }}
                      className="min-w-0 flex-1 cursor-pointer"
                    >
                      <strong className="block text-base">{card.title}</strong>
                      {card.description && (
                        <p className="mt-1 whitespace-pre-wrap wrap-words text-sm text-muted">
                          {card.description}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => moveCard(card, 1)}
                      disabled={colIndex === board.columns.length - 1}
                      title="右移"
                      className="shrink-0 rounded px-0.5 py-0.5 text-xs leading-none text-faint transition hover:text-brand disabled:cursor-not-allowed disabled:opacity-25"
                    >
                      →
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCard(card.id)}
                      title="删除卡片"
                      className="shrink-0 rounded px-1 text-xl leading-none text-faint transition hover:text-brand"
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => addCard(column.id)}
              className="w-full rounded-md border border-dashed border-line-strong p-2 text-sm text-muted transition hover:border-brand hover:text-brand"
            >
              添加卡片
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addColumn}
          className="w-50 shrink-0 rounded-lg border border-dashed border-line-strong p-4 text-sm text-muted transition hover:border-brand hover:bg-canvas hover:text-brand"
        >
          添加列
        </button>
      </div>
    </div>
  );
};

export default BoardView;
