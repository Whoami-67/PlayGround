import { NavLink } from "react-router-dom";

const links = [
  { to: "/kanban", label: "看板" },
  { to: "/tic-tac-toe", label: "井字棋" },
  { to: "/shopping-cart", label: "购物车" },
  { to: "/shopping-list", label: "购物清单" },
];

const linkClass = ({ isActive }) =>
  `block rounded-md px-3 py-2 text-sm font-gothic transition ${
    isActive ? "text-brand-dark" : "text-ink-soft hover:text-brand"
  }`;

const Sidebar = () => {
  return (
    <aside className="flex w-50 shrink-0 flex-col border-r border-line bg-canvas p-4">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={linkClass}
        >
          {link.label}
        </NavLink>
      ))}
    </aside>
  );
};

export default Sidebar;
