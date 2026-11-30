import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Play,
  X,
  ExternalLink,
  Sparkles,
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

export default function YouTubeCarousel() {
  const trackRef = useRef(null)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [activeVideo, setActiveVideo] = useState(null)
  const [isPaused, setIsPaused] = useState(false)

  const filteredVideos =
    selectedCategory === 'all'
      ? YOUTUBE_VIDEOS
      : YOUTUBE_VIDEOS.filter((v) => v.category === selectedCategory)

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

  // Auto scroll when not paused and not viewing modal
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isPaused || activeVideo || reduceMotion) return undefined

    const timer = window.setInterval(() => scroll(1), 5000)
    return () => window.clearInterval(timer)
  }, [scroll, isPaused, activeVideo])

  // Reset scroll when category changes
  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' })
    }
  }, [selectedCategory])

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
      {/* Header with Category Filter Tabs, Channel CTA, and Nav Arrows */}
      <div className="yt-carousel__header">
        {/* Category Filter Pills */}
        <div className="yt-category-tabs" role="tablist" aria-label="Video categories">
          {YOUTUBE_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`yt-category-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.id === 'all' && <Sparkles className="w-3.5 h-3.5 mr-1.5 opacity-75" aria-hidden="true" />}
                {cat.label}
              </button>
            )
          })}
        </div>

        <div className="yt-carousel__actions">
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

          <div className="yt-carousel__controls" aria-label="YouTube carousel navigation">
            <Button
              variant="light"
              size="square"
              iconOnly
              onClick={() => scroll(-1)}
              aria-label="Previous videos"
            >
              <ChevronLeft aria-hidden="true" />
            </Button>
            <Button
              variant="light"
              size="square"
              iconOnly
              onClick={() => scroll(1)}
              aria-label="Next videos"
            >
              <ChevronRight aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>

      {/* Scrollable Video Tiles Track */}
      <div
        ref={trackRef}
        className="yt-carousel__track"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false)
        }}
      >
        {filteredVideos.map((video) => (
          <article
            key={video.id}
            className="yt-video-card"
            onClick={() => setActiveVideo(video)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setActiveVideo(video)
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

              {/* Badge: Series / Duration */}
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

            {/* Video Meta & Details */}
            <div className="yt-video-card__body">
              <h3 className="yt-video-card__title" title={video.title}>
                {video.title}
              </h3>
              <p className="yt-video-card__desc">
                {video.description}
              </p>

              <div className="yt-video-card__footer">
                <span className="yt-video-card__cta">
                  <Play className="w-3.5 h-3.5 fill-current text-[#bc2fff]" aria-hidden="true" />
                  <span>Watch Free</span>
                </span>
                <span className="yt-video-card__channel-handle">
                  {YOUTUBE_CHANNEL.handle}
                </span>
              </div>
            </div>
          </article>
        ))}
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
