
function Button({ children, onClick, variant = "black" }) {
  const styles =
    variant === "black"
      ? "bg-black text-white hover:bg-gray-800"
      : "bg-gray-200 text-black hover:bg-gray-300";

  return (
    <button
      onClick={onClick}
      className={`rounded-full px-8 py-3 font-medium transition ${styles}`}
    >
      {children}
    </button>
  );
}

export default Button;
