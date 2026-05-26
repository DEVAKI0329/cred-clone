import { createElement } from 'react'
import { cn } from '../../utils/cn'

const widths = {
  narrow: 'max-w-6xl',
  wide: 'max-w-7xl',
  prose: 'max-w-3xl',
}

export default function Container({
  children,
  width = 'narrow',
  className = '',
  as = 'div',
}) {
  return createElement(
    as,
    { className: cn('mx-auto w-full', widths[width], className) },
    children,
  )
}
