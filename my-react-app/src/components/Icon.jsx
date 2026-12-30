// Draws a Lucide icon that animates when its link, button or `icon-hover`
// parent is hovered. The styles are in index.css.
// `fills` is for closed shapes: color rises inside the outline.
// `motion` is for line icons, which have no inside: 'turn' or 'back'.
function Icon({ as, fills = false, motion, className = 'size-[1em]' }) {
  const Shape = as

  return (
    <span aria-hidden="true" data-motion={motion} className={`icon ${className}`}>
      {fills && <Shape className="icon-fill" />}
      <Shape className="icon-line" />
    </span>
  )
}

export default Icon
