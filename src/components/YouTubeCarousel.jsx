import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Play,
  X,
  ExternalLink,
} from 'lucide-react'
import Button from './ui/Button.jsx'
import {
  YOUTUBE_CHANNEL,
  YOUTUBE_CATEGORIES,
  YOUTUBE_VIDEOS,
} from '../data/youtubeVideos.js'

function YouTubeLogo() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#ff0000]" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
    </svg>
  )
}

function VideoSlideSection({ category, videos, showSubscribe, onSelectVideo }) {
  const trackRef = useRef(null)

  const scroll = useCallback((direction = 1) => {
    const track = trackRef.current
    if (!track) return

    const card = track.querySelector('.yt-video-card')
    if (!card) return

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 16
    const step = (card.getBoundingClientRect().width + gap) * 1.5
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4
    const atStart = track.scrollLeft <= 4

    if (direction > 0 && atEnd) {
      track.scrollTo({ left: 0, behavior: 'smooth' })
    } else if (direction < 0 && atStart) {
      track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' })
    } else {
      track.scrollBy({ left: step * direction, behavior: 'smooth' })
    }
  }, [])

  return (
    <div className="yt-section" aria-label={category.label}>
      <div className="yt-carousel__header">
        <div className="yt-section__title-wrap">
          <h2 className="yt-section__title">{category.label}</h2>
          <span className="yt-section__count">{videos.length} videos</span>
        </div>

        <div className="yt-carousel__actions">
          {showSubscribe && (
            <a
              href={YOUTUBE_CHANNEL.subscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="yt-subscribe-btn"
              title="Subscribe on YouTube"
            >
              <YouTubeLogo />
              <span>Subscribe</span>
              <ExternalLink className="w-3 h-3 text-[#ff0000]" aria-hidden="true" />
            </a>
          )}

          <div className="yt-carousel__controls" aria-label={`${category.label} navigation`}>
            <Button
              variant="light"
              size="square"
              iconOnly
              onClick={() => scroll(-1)}
              aria-label={`Previous ${category.label} videos`}
            >
              <ChevronLeft aria-hidden="true" />
            </Button>
            <Button
              variant="light"
              size="square"
              iconOnly
              onClick={() => scroll(1)}
              aria-label={`Next ${category.label} videos`}
            >
              <ChevronRight aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>

      <div ref={trackRef} className="yt-carousel__track">
        {videos.map((video) => (
          <article
            key={video.id}
            className="yt-video-card"
            onClick={() => onSelectVideo(video)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelectVideo(video)
              }
            }}
            aria-label={`Watch video: ${video.title}`}
          >
            {/* 16:9 Thumbnail Area */}
            <div className="yt-video-card__media">
              <img
                src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                alt={video.title}
                loading="lazy"
                className="yt-video-card__img"
                width="480"
                height="360"
              />

              {/* Dark subtle vignette overlay */}
              <div className="yt-video-card__overlay" aria-hidden="true" />

              {/* Badge: Category */}
              <span className={`yt-video-card__category-badge yt-badge--${video.badgeColor}`}>
                {video.categoryLabel}
              </span>

              {/* Badge: Series / Episode */}
              <span className="yt-video-card__duration-badge">
                {video.badge}
              </span>

              {/* Glowing Red Play Button Overlay */}
              <div className="yt-video-card__play-trigger" aria-hidden="true">
                <div className="yt-video-card__play-icon">
                  <Play className="w-5 h-5 fill-white text-white ml-0.5" />
                </div>
              </div>
            </div>

            {/* Video Title & Summary */}
            <div className="yt-video-card__body">
              <h3 className="yt-video-card__title" title={video.title}>
                {video.title}
              </h3>
              <p className="yt-video-card__desc">
                {video.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default function YouTubeCarousel() {
  const [activeVideo, setActiveVideo] = useState(null)

  // Close modal on Escape key
  useEffect(() => {
    if (!activeVideo) return undefined

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveVideo(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [activeVideo])

  return (
    <section className="yt-carousel" aria-label="Free YouTube Video Lessons and Playlists">
      <div className="yt-sections-stack">
        {YOUTUBE_CATEGORIES.map((category, index) => {
          const categoryVideos = YOUTUBE_VIDEOS.filter((v) => v.category === category.id)
          if (categoryVideos.length === 0) return null

          return (
            <VideoSlideSection
              key={category.id}
              category={category}
              videos={categoryVideos}
              showSubscribe={index === 0}
              onSelectVideo={setActiveVideo}
            />
          )
        })}
      </div>

      {/* In-App YouTube Lightbox Modal */}
      {activeVideo && (
        <div
          className="yt-modal-backdrop"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Playing: ${activeVideo.title}`}
        >
          <div
            className="yt-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="yt-modal-header">
              <div className="yt-modal-header__info">
                <span className="yt-modal-badge">{activeVideo.categoryLabel}</span>
                <h3 className="yt-modal-title">{activeVideo.title}</h3>
              </div>
              <div className="yt-modal-header__actions">
                <a
                  href={`https://www.youtube.com/watch?v=${activeVideo.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="yt-modal-external-link"
                  title="Open in YouTube"
                >
                  <YouTubeLogo />
                  <span>Open on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#8da4be]" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="yt-modal-close-btn"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video player"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Responsive 16:9 Video Player */}
            <div className="yt-modal-video-frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.videoId}?autoplay=1&rel=0&modestbranding=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="yt-modal-iframe"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
