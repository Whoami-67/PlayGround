# Kanban 后端（FastAPI + SQLModel）

## 配置

所有配置都通过环境变量注入，本地开发写在 `.env` 里（从 `.env.example` 复制）。
优先级：**进程环境变量 > `.env` > 代码中的默认值**。`.env` 已加入 `.gitignore`，不要提交。

| 变量 | 必填 | 默认值 | 说明 |
|------|------|--------|------|
| `SECRET_KEY` | ✅ | — | JWT 签名密钥，至少 32 位随机串 |
| `DATABASE_URL` | ✅ | — | 数据库连接串，生产用 PostgreSQL |
| `ALGORITHM` | | `HS256` | JWT 签名算法 |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | | `10080`（7 天） | token 有效期，单位分钟 |
| `SQL_ECHO` | | `false` | 是否在控制台打印 SQL，生产保持 false |
| `CORS_ORIGINS` | | `http://localhost:5173,http://localhost:4173` | 允许跨域的前端地址，逗号分隔 |

生成密钥：

```bash
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

`DATABASE_URL` 支持这些写法，后两种会自动补成 `postgresql+psycopg://`：

```
postgresql+psycopg://user:password@host:5432/kanban
postgresql://user:password@host:5432/kanban
postgres://user:password@host:5432/kanban
```

## 本地启动

```bash
cp .env.example .env    # 填写 SECRET_KEY，本地可将 DATABASE_URL 设为 sqlite:///./kanban.db
uv sync
uv run uvicorn app.main:app --reload --port 8000
```

前端开发服务器已通过 Vite 代理把 `/api` 转发到 `http://127.0.0.1:8000`，本地无需配置跨域。

## 部署上线

1. 安装运行依赖：

   平台支持 uv 时（推荐，`uv.lock` 保证可复现）：

   ```bash
   uv sync --frozen --no-dev
   ```

   平台只认 `requirements.txt` 时，先重新导出再安装：

   ```bash
   uv export --frozen --no-dev --no-emit-project --no-hashes -o requirements.txt
   pip install -r requirements.txt
   ```

2. 在部署平台配置环境变量（不要上传 `.env`）：

   ```
   SECRET_KEY=<随机串，≥32 位>
   DATABASE_URL=postgresql+psycopg://<user>:<password>@<host>:5432/<db>
   CORS_ORIGINS=https://<前端域名>
   SQL_ECHO=false
   ```

3. 启动：

   ```bash
   uv run uvicorn app.main:app --host 0.0.0.0 --port $PORT
   ```

   用 `pip install` 部署时直接执行 `uvicorn app.main:app --host 0.0.0.0 --port $PORT`。

说明：

- 首次启动会通过 `create_db_and_tables()` 自动建表。
- 原 SQLite 文件里的数据**不会**自动迁移到 PostgreSQL，需要重新注册账号/重建看板。
- 项目当前 `pyproject.toml` 要求 Python ≥ 3.14；若平台版本更低，安装 `requirements.txt` 仍然可用，但需重新生成依赖锁定。
- 前端构建时用 `VITE_API_URL` 指向后端地址（见 `frontend/vite.config.js` 与 `frontend/src/pages/kanban/api.js`）。
