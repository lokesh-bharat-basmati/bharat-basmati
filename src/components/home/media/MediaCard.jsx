import { useEffect, useRef } from 'react'

function PlayIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="m9 6 9 6-9 6V6Z" fill="currentColor" />
    </svg>
  )
}

function VideoArtwork({ item, videoRef, isActive }) {
  if (item.src) {
    return (
      <video
        ref={videoRef}
        className="media-card__video"
        controls
        playsInline
        preload={isActive ? 'metadata' : 'none'}
        poster={item.poster}
        src={item.src}
        aria-label={`${item.title} video`}
      />
    )
  }

  return (
    <div className={`media-card__video-placeholder media-card__video-placeholder--${item.theme}`}>
      <span className="media-card__video-grain" aria-hidden="true" />
      <span className="media-card__play-mark" aria-hidden="true">
        <PlayIcon />
      </span>
      <span className="media-card__video-label">Film coming soon</span>
    </div>
  )
}

function MediaCard({ item, index, total, isActive }) {
  const videoRef = useRef(null)

  useEffect(() => {
    if (!isActive) videoRef.current?.pause()
  }, [isActive])

  return (
    <article
      className="media-card"
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}: ${item.title}`}
      aria-hidden={!isActive}
      inert={!isActive}
    >
      <div className="media-card__visual">
        {item.type === 'video' ? (
          <VideoArtwork item={item} videoRef={videoRef} isActive={isActive} />
        ) : (
          <img
            className={`media-card__image media-card__image--${item.imageFit ?? 'cover'}`}
            src={item.src}
            alt={item.alt}
            loading="lazy"
          />
        )}
      </div>
      <div className="media-card__caption">
        <p>{item.category}</p>
        <h3>{item.title}</h3>
      </div>
    </article>
  )
}

export default MediaCard
