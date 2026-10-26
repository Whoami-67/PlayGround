// 默认走相对路径，由 Vite 代理（开发/预览）或反向代理（生产同源部署）转发到后端
// 前后端分离部署时，构建前注入 VITE_API_URL，例如：
//   VITE_API_URL=https://kanban-api.example.com npm run build
// 注意：Vite 只注入 VITE_ 前缀的变量，PUBLIC_API_URL 之类的名字不会被识别
// 去掉结尾的 /，避免拼出 //api/... 这样的路径
const BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

function getToken() {
  const match = document.cookie.match(/(?:^|;\s*)token=([^;]*)/);
  return match ? match[1] : null;
}

function setToken(value, days = 7) {
  const expires = new Date(Date.now() + days * 86400000).toUTCString();
  document.cookie = `token=${value}; path=/; expires=${expires}; SameSite=Lax`;
}

function clearToken() {
  document.cookie = "token=; path=/; max-age=0";
}

async function request(path, options = {}) {
  const token = getToken();
//   组装请求头
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(err.detail || "Request failed");
  }
  if (res.status === 204) return null;
  return res.json();
}

export const api = {

  register: (data) =>
    request("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  login: (data) =>
    request("/api/auth/login", { method: "POST", body: JSON.stringify(data) }),
  me: () => request("/api/auth/me"),

  getBoards: () => request("/api/boards"),
  createBoard: (data) =>
    request("/api/boards", { method: "POST", body: JSON.stringify(data) }),
  getBoard: (id) => request(`/api/boards/${id}`),
  updateBoard: (id, data) =>
    request(`/api/boards/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteBoard: (id) => request(`/api/boards/${id}`, { method: "DELETE" }),

  createColumn: (boardId, data) =>
    request(`/api/boards/${boardId}/columns`, {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateColumn: (id, data) =>
    request(`/api/columns/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  deleteColumn: (id) => request(`/api/columns/${id}`, { method: "DELETE" }),
  reorderColumn: (id, data) =>
    request(`/api/columns/${id}/reorder`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  createCard: (columnId, data) =>
    request(`/api/columns/${columnId}/cards`, {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateCard: (id, data) =>
    request(`/api/cards/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteCard: (id) => request(`/api/cards/${id}`, { method: "DELETE" }),
  moveCard: (id, data) =>
    request(`/api/cards/${id}/move`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
};

export { setToken, clearToken, getToken };
