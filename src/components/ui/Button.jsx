const variantClassNames = {
  primary: "bg-brand text-white",
  secondary: "bg-brand-light text-dark font-semibold",
  disabled: "bg-muted text-white cursor-not-allowed",
};

export function Button({ label, onClick, variant = "primary", fullWidth = true }) {
  const variantClassName = variantClassNames[variant] ?? variantClassNames.primary;

  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "h-[46px] rounded-[6px] font-rubik text-sm font-medium transition-opacity",
        "focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2",
        "active:opacity-90",
        fullWidth ? "w-full" : "w-auto",
        variantClassName,
      ].join(" ")}
    >
      {label}
    </button>
  );
}
