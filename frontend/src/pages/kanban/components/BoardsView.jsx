import { useEffect, useState } from "react";
import { api } from "../api";
import Loading from "./Loading";

const BoardsView = ({ onOpenBoard }) => {
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  useEffect(() => {
    let ignore = false;
    api
      .getBoards()
      .then((data) => {
        if (!ignore) setBoards(data);
      })
      .catch((err) => {
        if (!ignore) alert(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);
  const loadBoards = async () => {
    try {
      setBoards(await api.getBoards());
    } catch (err) {
      alert(err.message);
    }
  };
  const createBoard = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    try {
      await api.createBoard({ title: newTitle.trim() });
      setNewTitle("");
      setShowCreate(false);
      await loadBoards();
    } catch (err) {
      alert(err.message);
    }
  };
  const deleteBoard = async (id) => {
    if (!confirm("确定删除这个看板？所有列和卡片都会被删除。")) return;
    try {
      await api.deleteBoard(id);
      await loadBoards();
    } catch (err) {
      alert(err.message);
    }
  };
  return (
    <div className="font-gothic text-ink">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl">我的看板</h1>
        <button
          type="button"
          onClick={() => setShowCreate(true)}
          className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-dark"
        >
          新建看板
        </button>
      </div>
      {showCreate && (
        <form
          onSubmit={createBoard}
          className="flex gap-2 mb-6"
        >
          <input
            type="text"
            placeholder="看板名称"
            value={newTitle}
            autoFocus
            onChange={(e) => setNewTitle(e.target.value)}
            required
            className="min-w-0 flex-1 rounded-md border border-line-strong px-3 py-2.5 text-base text-ink outline-none transition placeholder:text-faint focus:border-brand focus:ring-2 focus:ring-brand-soft"
          />
          <button
            type="submit"
            className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-dark"
          >
            创建
          </button>
          <button
            type="button"
            onClick={() => setShowCreate(false)}
            className="rounded-md border border-line-strong px-4 text-sm text-ink-soft transition hover:bg-canvas"
          >
            取消
          </button>
        </form>
      )}
      {loading ? (
        <Loading />
      ) : boards.length === 0 ? (
        <p className="mt-20 text-center text-lg text-muted">
          还没有看板，点击上方按钮创建一个吧
        </p>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4">
          {boards.map((board) => (
            <div
              key={board.id}
              className="flex items-start justify-between rounded-lg border border-line bg-white p-5 transition hover:border-brand"
            >
              <button
                type="button"
                className="flex-1 text-left"
                onClick={() => onOpenBoard(board.id)}
              >
                <h3 className="mb-1 text-lg font-normal text-ink">
                  {board.title}
                  <span className="ml-2 text-xs font-normal text-faint">
                    {new Date(board.created_at).toLocaleDateString("zh-CN")}
                  </span>
                </h3>
              </button>
              <button
                type="button"
                onClick={() => deleteBoard(board.id)}
                className="shrink-0 rounded-md border border-line-strong px-3 py-1.5 text-sm text-ink-soft transition hover:border-brand hover:text-brand"
              >
                删除
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BoardsView;
