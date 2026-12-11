/**
 * Declarative wrapper for the shared reveal system in index.css.
 *
 * `direction` maps to `data-reveal`; `index` drives the stagger through the
 * `--i` custom property (capped so the longest delay stays at 490ms).
 * Renders a plain element, so it adds no layout of its own.
 */
function Reveal({
  as: Tag = "div",
  direction = "up",
  index = 0,
  className = "",
  style,
  children,
  ...props
}) {
  const stagger = Math.min(Math.max(index, 0), 7);

  return (
    <Tag
      data-reveal={direction}
      className={className}
      style={{ "--i": stagger, ...style }}
      {...props}
    >
      {children}
    </Tag>
  );
}

export default Reveal;
