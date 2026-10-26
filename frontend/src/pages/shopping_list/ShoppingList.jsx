import { useCallback, useMemo, useState } from "react";

const items = [
  "苹果",
  "香蕉",
  "芒果",
  "西瓜",
  "哈密瓜",
  "猪肉",
  "鸡肉",
  "鸡腿",
];

const ShoppingList = () => {
  const [query, setQuery] = useState("");
  const [selectItems, setSelectItems] = useState([]);
  const filteredItems = useMemo(() => {
    return items.filter((item) => item.includes(query));
  }, [query]);
  const toggleItem = useCallback(
    (item) => {
      setSelectItems((prev) =>
        prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item],
      );
    },
    [setSelectItems],
  );
  return (
    <div className="font-gothic w-70 mx-auto mt-15 text-center">
      <h1 className="mb-5">购物清单</h1>
      <form className="flex flex-col gap-3">
        <input
          className="border w-full border-line-strong px-3 py-1 text-base rounded-md transition text-ink placeholder:text-faint outline-none focus:border-brand focus:ring-2 focus:ring-brand-soft"
          type="search"
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <p className="text-left text-sm text-faint">输入内容以筛选下方列表:</p>
        <ul className="text-left">
          {filteredItems.map((item) => {
            const isChecked = selectItems.includes(item);
            return (
              <li key={item}>
                <label
                  className={`flex w-full cursor-pointer select-none items-center gap-3 rounded-md px-3 py-2 transition hover:bg-brand-soft/50 ${
                    isChecked ? "line-through text-faint" : ""
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleItem(item)}
                    className="h-4 w-4 shrink-0 cursor-pointer accent-brand"
                  />
                  <span className="flex-1 text-start">{item}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </form>
    </div>
  );
};

export default ShoppingList;
