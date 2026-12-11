const VARIANT_STYLES = {
  primary:
    "bg-linear-to-r from-purple-700 to-indigo-600 text-white hover:opacity-90",
  secondary: "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50",
};

export default function Button({
  children,
  type = "button",
  variant = "primary",
  icon: Icon,
  onClick,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition ${VARIANT_STYLES[variant]}`}
    >
      {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
      {children}
    </button>
  );
}
