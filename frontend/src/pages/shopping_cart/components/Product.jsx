import { products } from "../dessert";
const Product = ({ onAddToCart }) => {
  return (
    <div className="min-w-0 w-full flex-1 font-gothic text-ink">
      <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-col rounded-lg border border-line bg-white p-5 transition hover:border-brand"
          >
            <h2 className="text-lg text-ink">{product.name}</h2>
            <p className="mt-1 text-sm text-muted">{product.category}</p>
            <p className="mt-2 text-xl text-brand">${product.price}</p>
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="mt-3 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-dark"
            >
              加入购物车
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;
