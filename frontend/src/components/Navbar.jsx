import { useLocation } from "react-router-dom";
import headerImage from "../assets/pages/header.jpg";

const titles = {
  "/kanban": "看板",
  "/tic-tac-toe": "井字棋",
  "/shopping-cart": "购物车",
  "/shopping-list": "购物清单",
};

const Navbar = () => {
  const { pathname } = useLocation();

  return (
    <header
      className="flex h-20 shrink-0 items-center gap-3 bg-[#1d3456] bg-cover bg-center px-6 font-gothic"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(29, 52, 86, 0.8), rgba(29, 52, 86, 0.35)), url(${headerImage})`,
      }}
    >
      <span
        className="h-4 w-px bg-gray-600"
        aria-hidden="true"
      />
      <span className="text-sm text-faint">{titles[pathname] ?? ""}</span>
    </header>
  );
};

export default Navbar;
