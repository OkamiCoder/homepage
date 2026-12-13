import { useState } from 'react'

/**
 * Hero portrait. The real photo does not exist in the repo yet — until
 * public/assets/okami.jpg is added, the image fails to load and we render
 * the 狼 kanji block instead. BASE_URL keeps the path correct under /homepage/.
 */
export function Portrait({ alt, tag }: { alt: string; tag: string }): React.JSX.Element {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)


  return (
    <div className="portrait">
      {failed ? (
        <div className="portrait__fallback" aria-hidden="true">
          狼
        </div>
      ) : (
        <img
          src={`${import.meta.env.BASE_URL}assets/okami.jpg`}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={loaded ? undefined : { display: 'none' }}
        />
      )}
      <span className="portrait__tag">{tag}</span>
    </div>
  )
}
