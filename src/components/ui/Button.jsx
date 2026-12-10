const base =
  "inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-[color,background-color,border-color,transform] duration-200 hover:-translate-y-0.5 motion-reduce:transform-none cursor-pointer";

const variants = {
  primary: "bg-accent text-on-accent hover:opacity-90",
  secondary:
    "border border-line bg-surface text-ink hover:border-accent hover:text-accent",
};

function Button({
  href,
  variant = "primary",
  icon: Icon,
  download,
  type = "button",
  onClick,
  className = "",
  children,
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${className}`.trim();

  if (!href) {
    return (
      <button type={type} onClick={onClick} className={classes} {...props}>
        {Icon && <Icon size={18} aria-hidden="true" />}
        {children}
      </button>
    );
  }

  const external = /^https?:\/\//.test(href);

  return (
    <a
      href={href}
      download={download}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={classes}
      {...props}
    >
      {Icon && <Icon size={18} aria-hidden="true" />}
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

export default Button;
