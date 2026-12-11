const VARIANT_STYLES = {
  primary: "bg-purple-600 text-white hover:bg-purple-700",
  secondary: "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50",
};

export default function Button({
  children,
  type = "button",
  variant = "primary",
  onClick,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${VARIANT_STYLES[variant]}`}
    >
      {children}
    </button>
  );
}
