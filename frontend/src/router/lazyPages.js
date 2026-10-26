import { lazy } from "react";

// 懒加载组件必须定义在模块顶层，避免每次渲染都创建新的组件类型
export const KanBan = lazy(() => import("../pages/kanban/KanBan"));
export const TicTacToe = lazy(() => import("../pages/tic_tac_toe/TicTacToe"));
export const ShoppingCart = lazy(
  () => import("../pages/shopping_cart/ShoppingCart"),
);
export const ShoppingList = lazy(
  () => import("../pages/shopping_list/ShoppingList"),
);
