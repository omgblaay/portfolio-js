import { LuArrowDown, LuArrowUp, LuArrowUpRight } from 'react-icons/lu'

export function LinkText({ children, className = '' }) {
  return <span className={`site-link__text ${className}`.trim()}>{children}</span>
}

const arrows = {
  down: LuArrowDown,
  up: LuArrowUp,
  'up-right': LuArrowUpRight,
}

export default function Link({
  href,
  children,
  className = '',
  external = false,
  arrow = false,
  plain = false,
  ...props
}) {
  const Arrow = arrow ? arrows[arrow === true ? 'up-right' : arrow] : null

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
      className={`site-link ${plain ? 'site-link--plain' : 'site-link--text'} ${className}`.trim()}
    >
      {plain ? children : <span className="site-link__text">{children}</span>}
      {Arrow && (
        <span className={`site-link__arrow site-link__arrow--${arrow === true ? 'up-right' : arrow}`} aria-hidden="true">
          <Arrow />
        </span>
      )}
    </a>
  )
}
