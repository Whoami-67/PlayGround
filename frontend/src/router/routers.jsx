import { Navigate } from "react-router-dom";
import Layout from "../components/Layout";
import { KanBan, ShoppingCart, ShoppingList, TicTacToe } from "./lazyPages";

const routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <Navigate
            to="/kanban"
            replace
          />
        ),
      },
      { path: "kanban", element: <KanBan /> },
      { path: "tic-tac-toe", element: <TicTacToe /> },
      { path: "shopping-cart", element: <ShoppingCart /> },
      { path: "shopping-list", element: <ShoppingList /> },
    ],
  },
];

export default routes;
