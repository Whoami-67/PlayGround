const Navbar = ({ onLogout }) => {
  return (
    <nav className="flex items-center justify-end border-b border-line bg-white px-12 py-3">
      {onLogout && (
        <button
          type="button"
          onClick={onLogout}
          className="rounded-md border border-line-strong px-3.5 py-1.5 text-sm font-gothic text-ink-soft transition hover:border-brand hover:text-brand"
        >
          退出
        </button>
      )}
    </nav>
  );
};
export default Navbar;
