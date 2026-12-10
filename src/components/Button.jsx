import { LuArrowRight } from "react-icons/lu";

export default function Button({
  as,
  href,
  children,
  className = "",
  external = false,
  type = "button",
  indicator = true,
  onPointerMove,
  onPointerLeave,
  ...props
}) {
  const Element = as || (href ? "a" : "button");
  const move = (event) => {
    if (
      indicator &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const bounds = event.currentTarget.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      event.currentTarget.style.setProperty("--button-dot-x", `${x * 5}px`);
      event.currentTarget.style.setProperty("--button-dot-y", `${y * 7}px`);
    }
    onPointerMove?.(event);
  };
  const leave = (event) => {
    event.currentTarget.style.removeProperty("--button-dot-x");
    event.currentTarget.style.removeProperty("--button-dot-y");
    onPointerLeave?.(event);
  };
  return (
    <Element
      {...props}
      {...(Element === "button" ? { type } : {})}
      {...(href ? { href } : {})}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onPointerMove={move}
      onPointerLeave={leave}
      className={`ui-button ${className}`.trim()}
    >
      {indicator && (
        <span className="ui-button__dot" aria-hidden="true">
          <LuArrowRight />
        </span>
      )}
      <span className="ui-button__label">{children}</span>
    </Element>
  );
}
