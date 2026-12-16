# PlayGround

一个前端小应用合集仓库：React + Vite 前端，FastAPI 后端，内置多用户看板（Kanban）应用。
https://play-ground-iota.vercel.app/shopping-cart

## 包含的应用

| 路由             | 应用     | 说明                                                                   |
| ---------------- | -------- | ---------------------------------------------------------------------- |
| `/kanban`        | 看板     | 注册 / 登录，多用户看板、列、卡片 CRUD，卡片移动与列排序（后端持久化） |
| `/tic-tac-toe`   | 井字棋   | 纯前端小游戏                                                           |
| `/shopping-cart` | 购物车   | 纯前端购物车示例                                                       |
| `/shopping-list` | 购物清单 | 纯前端待办清单                                                         |

## 技术栈

- **前端**：React 19、Vite、React Router、Tailwind CSS 4、react-markdown
- **后端**：FastAPI、SQLModel、SQLite（本地）/ PostgreSQL（生产）、JWT 认证、bcrypt 密码哈希

## 项目结构

```
.
├── backend/kanban/          # FastAPI 后端
│   ├── app/
│   │   ├── main.py          # 应用入口、CORS、路由注册
│   │   ├── config.py        # 环境变量配置（pydantic-settings）
│   │   ├── database.py      # 数据库引擎与会话
│   │   ├── models.py        # 数据表模型（User / Board / Column / Card）
│   │   ├── schemas.py       # 请求 / 响应 Schema
│   │   ├── auth.py          # 密码哈希、JWT 签发与解析
│   │   └── routers/         # auth / boards / columns / cards 路由
│   ├── pyproject.toml
│   └── vercel.json
└── frontend/                # React 前端
    ├── src/
    │   ├── router/          # 路由配置与懒加载
    │   ├── components/      # 布局、导航栏、侧边栏
    │   └── pages/           # kanban / tic_tac_toe / shopping_cart / shopping_list
    ├── .env.example
    └── vercel.json
```

## 本地运行

### 后端

需要 Python >= 3.14 和 [uv](https://docs.astral.sh/uv/)。

```bash
cd backend/kanban
cp .env.example .env   # 首次运行：填写配置项
uv sync
uv run uvicorn app.main:app --reload
```

后端默认运行在 `http://127.0.0.1:8000`，接口文档见 `http://127.0.0.1:8000/docs`。

环境变量（写在 `backend/kanban/.env` 或系统环境变量中）：

| 变量                          | 必填 | 说明                                                                                               |
| ----------------------------- | ---- | -------------------------------------------------------------------------------------------------- |
| `SECRET_KEY`                  | 是   | JWT 签名密钥，至少 32 位；可用 `python -c "import secrets; print(secrets.token_urlsafe(48))"` 生成 |
| `DATABASE_URL`                | 是   | 本地可用 `sqlite:///./kanban.db`，生产用 `postgresql+psycopg://...`                                |
| `ALGORITHM`                   | 否   | JWT 算法，默认 `HS256`                                                                             |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | 否   | token 有效期，默认 7 天                                                                            |
| `CORS_ORIGINS`                | 否   | 允许跨域的前端地址，支持逗号分隔或 JSON 数组                                                       |
| `SQL_ECHO`                    | 否   | 是否打印 SQL，默认 `false`                                                                         |

### 前端

```bash
cd frontend
npm install
npm run dev
```

前端默认运行在 `http://localhost:5173`，开发 / 预览模式下 `/api` 会被代理到后端。若后端地址不同，复制 `.env.example` 为 `.env.local` 并设置 `VITE_API_URL`（不要以 `/` 结尾）。

### 常用命令

```bash
# 前端
npm run dev       # 开发服务器
npm run build     # 生产构建
npm run preview   # 预览构建产物（5173 之外的 4173 端口已默认加入后端 CORS）
npm run lint      # ESLint 检查
```

## API 概览

所有看板相关接口需要 `Authorization: Bearer <token>` 请求头。

| 方法         | 路径                             | 说明                                |
| ------------ | -------------------------------- | ----------------------------------- |
| GET          | `/api/health`                    | 健康检查                            |
| POST         | `/api/auth/register`             | 注册                                |
| POST         | `/api/auth/login`                | 登录，返回 JWT                      |
| GET          | `/api/auth/me`                   | 当前登录用户                        |
| GET          | `/api/boards`                    | 当前用户的看板列表                  |
| POST         | `/api/boards`                    | 创建看板                            |
| GET          | `/api/boards/{id}`               | 看板详情（含列和卡片）              |
| PUT / DELETE | `/api/boards/{id}`               | 更新 / 删除看板（级联删除列和卡片） |
| POST         | `/api/boards/{board_id}/columns` | 创建列                              |
| PUT / DELETE | `/api/columns/{id}`              | 更新 / 删除列                       |
| PATCH        | `/api/columns/{id}/reorder`      | 重排列                              |
| POST         | `/api/columns/{column_id}/cards` | 创建卡片                            |
| PUT / DELETE | `/api/cards/{id}`                | 更新 / 删除卡片                     |
| PATCH        | `/api/cards/{id}/move`           | 移动卡片（改列与位置）              |

## 部署

- **前端**：`frontend/` 可部署到 Vercel（`vercel.json` 已配置 SPA 重写），构建前通过 `VITE_API_URL` 指定后端地址。
- **后端**：`backend/kanban/` 可部署到 Vercel Serverless（入口 `app.main:app`，`vercel.json` 指定 `sin1` 区域）。Serverless 文件系统只读，**必须**在环境变量中把 `DATABASE_URL` 配置为托管 PostgreSQL（如 Neon）连接串；`postgres://` / `postgresql://` 前缀会自动转换为带 `psycopg` 驱动的写法。记得把前端域名加入 `CORS_ORIGINS`。
