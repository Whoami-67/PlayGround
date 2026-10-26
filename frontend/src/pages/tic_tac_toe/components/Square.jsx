const Square = ({ value, onSquareClick }) => {
  return (
    <button
      onClick={onSquareClick}
      className="flex size-15 items-center justify-center rounded-md border border-line-strong bg-white text-4xl font-bold text-brand shadow-sm transition-colors select-none hover:border-brand hover:bg-canvas active:bg-brand-soft"
    >
      {value}
    </button>
  );
};

export default Square;
