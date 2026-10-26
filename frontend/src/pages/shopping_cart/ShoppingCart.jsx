import { useState } from "react";
import Product from "./components/Product";
import Cart from "./components/Cart";

const ShoppingCart = () => {
  const [items, setItems] = useState([]);
  const addItem = (product) => {
    setItems((prevItems) => [...prevItems, product]);
  };
  const clearCart = () => {
    if (!items.length) {
      alert("你的购物车已经空了");
      return;
    }
    const isCartCleared = confirm("确定要清空购物车中的所有商品吗？");

    if (isCartCleared) {
      setItems([]);
    }
  };
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-6 p-6 lg:flex-row lg:p-8">
      <Product onAddToCart={addItem} />
      <Cart
        items={items}
        onClearCart={clearCart}
      />
    </div>
  );
};

export default ShoppingCart;
