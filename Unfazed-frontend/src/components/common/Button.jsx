import { LoaderCircle } from "lucide-react";

function Button({
  children,
  variant = "primary",
  size = "medium",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  onClick
}) {
  return (
    <button
      type={type}
      className={`app-button app-button--${variant} app-button--${size} ${className}`}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading && (
        <LoaderCircle size={16} className="button-loader" />
      )}

      {children}
    </button>
  );
}

export default Button;