import { useState } from "react";

const TAX_RATE = 8.25;

const Cart = ({ items, onClearCart }) => {
  const [isCartShowing, setIsCartShowing] = useState(false);

  const cartEntries = [];
  items.forEach((item) => {
    const entry = cartEntries.find(({ product }) => product.id === item.id);
    if (entry) {
      entry.count += 1;
    } else {
      cartEntries.push({ product: item, count: 1 });
    }
  });

  const subTotal = items.reduce((sum, item) => sum + item.price, 0);
  const tax = parseFloat(((TAX_RATE / 100) * subTotal).toFixed(2));
  const total = subTotal + tax;

  return (
    <div className="w-full shrink-0 font-gothic text-ink lg:sticky lg:top-6 lg:w-64 xl:w-72">
      <button
        type="button"
        onClick={() => setIsCartShowing(!isCartShowing)}
        className="rounded-md border border-line-strong bg-white px-4 py-2 text-sm text-ink-soft transition hover:border-brand hover:text-brand lg:ml-auto lg:block"
      >
        购物车
      </button>
      {isCartShowing && (
        <div className="mt-3 rounded-lg border border-line bg-white p-4">
          <div className="mb-4 border-b border-line pb-4">
            <p className="mb-2 text-sm text-muted">
              商品总数：
              <span className="font-semibold text-ink">{items.length}</span>
            </p>
            <div className="max-h-72 overflow-y-auto pr-1">
              {cartEntries.map(({ product, count }) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3 py-1 text-sm"
                >
                  <p className="min-w-0 truncate text-ink-soft">
                    <span className="mr-1 text-faint">
                      {count > 1 ? `${count}件` : ""}
                    </span>
                    {product.name}
                  </p>
                  <p className="shrink-0 text-ink">${product.price}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mb-4 flex flex-col gap-1 text-sm text-ink-soft">
            <p>
              小计：<span className="text-ink">${subTotal.toFixed(2)}</span>
            </p>
            <p>
              税费（{TAX_RATE}%）：
              <span className="text-ink">${tax.toFixed(2)}</span>
            </p>
            <p>
              总计：
              <span className="text-base font-semibold text-brand">
                ${total.toFixed(2)}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClearCart}
            className="rounded-md border border-line-strong px-4 py-2 text-sm text-ink-soft transition hover:border-brand hover:text-brand"
          >
            清空购物车
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
