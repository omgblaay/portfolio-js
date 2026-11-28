const blurLevels = [2, 6, 12, 22]

export default function BottomProgressiveBlur() {
  return <div className="bottom-progressive-blur" aria-hidden="true">
    {blurLevels.map((level) => {
      const blur = `blur(${level}px)`
      return <span key={level} style={{ backdropFilter: blur, WebkitBackdropFilter: blur }} />
    })}
  </div>
}
