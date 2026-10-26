import { useRef, useState } from "react";
import Page from "./Page";
import { api, setToken } from "../api";

// 字段格式校验：返回空串表示通过，否则返回错误提示
const validators = {
  username: (value) =>
    !value.trim()
      ? "请输入用户名"
      : /^[A-Za-z0-9_]{3,20}$/.test(value)
        ? ""
        : "用户名需为 3-20 位字母、数字或下划线",
  email: (value) =>
    !value.trim()
      ? "请输入邮箱"
      : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
        ? ""
        : "邮箱格式不正确，如 name@example.com",
  password: (value) =>
    !value
      ? "请输入密码"
      : /^\S{6,32}$/.test(value)
        ? ""
        : "密码需为 6-32 位且不含空格",
};

const AuthScreen = ({ mode, onSwitch, onAuthenticated }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const usernameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const isLogin = mode === "login";

  const errors = {
    username: validators.username(username),
    email: validators.email(email),
    password: validators.password(password),
  };
  const fields = isLogin
    ? ["username", "password"]
    : ["username", "email", "password"];
  const isValid = fields.every((name) => !errors[name]);
  // 失焦过或点过提交才提示，避免一进页面就满屏红色
  const visibleError = (name) => (touched[name] ? errors[name] : "");

  const markTouched = (name) =>
    setTouched((prev) => ({ ...prev, [name]: true }));

  const inputClass =
    "w-full rounded-md border bg-white px-3 py-2.5 text-base text-ink outline-none transition placeholder:text-faint focus:ring-2";
  const inputClassOf = (name) =>
    visibleError(name)
      ? `${inputClass} border-danger focus:border-danger focus:ring-danger-soft`
      : `${inputClass} border-line-strong focus:border-brand focus:ring-brand-soft`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(Object.fromEntries(fields.map((name) => [name, true])));
    if (!isValid) {
      const refs = { username: usernameRef, email: emailRef, password: passwordRef };
      refs[fields.find((name) => errors[name])]?.current?.focus();
      return;
    }
    setLoading(true);
    try {
      if (isLogin) {
        const res = await api.login({ username, password });
        setToken(res.access_token);
        onAuthenticated(await api.me());
      } else {
        await api.register({ username, email, password });
        setError("");
        onSwitch("login");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page>
      <div className="mx-auto mt-24 max-w-100 px-4 text-center font-gothic">
        <h1 className="mb-8 text-center text-2xl font-semibold text-ink">
          {isLogin ? "登录" : "注册"}
        </h1>
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          {error && (
            <div className="rounded-lg bg-danger-soft px-3 py-2 text-left text-sm text-danger">
              {error}
            </div>
          )}
          <label className="flex flex-col gap-1 text-left text-sm font-medium text-ink">
            用户名
            <input
              ref={usernameRef}
              type="text"
              value={username}
              required
              aria-invalid={!!visibleError("username")}
              className={inputClassOf("username")}
              onChange={(e) => setUsername(e.target.value)}
              onBlur={() => markTouched("username")}
            />
            {visibleError("username") && (
              <span className="text-xs font-normal text-danger">
                {visibleError("username")}
              </span>
            )}
          </label>
          {!isLogin && (
            <label className="flex flex-col gap-1 text-left text-sm font-medium text-ink">
              邮箱
              <input
                ref={emailRef}
                type="text"
                value={email}
                required
                aria-invalid={!!visibleError("email")}
                className={inputClassOf("email")}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => markTouched("email")}
              ></input>
              {visibleError("email") && (
                <span className="text-xs font-normal text-danger">
                  {visibleError("email")}
                </span>
              )}
            </label>
          )}
          <label className="flex flex-col gap-1 text-left text-sm font-medium text-ink">
            密码
            <input
              ref={passwordRef}
              type="password"
              value={password}
              required
              aria-invalid={!!visibleError("password")}
              className={inputClassOf("password")}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => markTouched("password")}
            ></input>
            {visibleError("password") && (
              <span className="text-xs font-normal text-danger">
                {visibleError("password")}
              </span>
            )}
          </label>
          <button
            type="submit"
            disabled={loading}
            className="rounded-md bg-brand p-3 font-gothic text-base font-medium text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading
              ? isLogin
                ? "登录中..."
                : "注册中..."
              : isLogin
                ? "登录"
                : "注册"}
          </button>
        </form>
        <button
          type="button"
          className="mt-6 text-sm text-muted transition hover:text-brand hover:underline"
          onClick={() => onSwitch(isLogin ? "register" : "login")}
        >
          {isLogin ? "还没有账号?" : "已有账号?"}
        </button>
      </div>
    </Page>
  );
};
export default AuthScreen;
