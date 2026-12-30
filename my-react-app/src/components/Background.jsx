import Lightfall from './Lightfall.jsx'

// Outside the component, so the list isn't rebuilt on every render.
const COLORS = ['#ffc629', '#ffe08a', '#ffffff']

// Streaks of light falling behind every page. They bend around the mouse,
// and stand still for people who turned animations off on their device.
function Background() {
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 bg-neutral-950">
      <Lightfall
        colors={COLORS}
        backgroundColor="#ffc629"
        streakCount={4}
        streakWidth={1.2}
        speed={0.3}
        // Holding the mouse down would speed up the light, also while
        // dragging a task card, so that is off.
        holdToWarp={false}
      />
    </div>
  )
}

export default Background
