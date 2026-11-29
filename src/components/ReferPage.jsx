import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronsRight,
  Info,
  Sparkles,
  Users,
  Target,
  Send,
  GraduationCap,
  Award,
} from 'lucide-react'
import { referralCampaignConfig } from '../data/referralCampaign.js'

function VisualSlot({ src, alt, fallbackType, className = '' }) {
  const [imageError, setImageError] = useState(false)

  if (src && !imageError) {
    return (
      <div className={`refer-visual-slot ${className}`}>
        <img
          src={src}
          alt={alt}
          onError={() => setImageError(true)}
          className="refer-visual-img"
          loading="lazy"
        />
      </div>
    )
  }

  // Refined vector & CSS fallback when image file is not yet provided by user
  return (
    <div className={`refer-visual-slot refer-visual-slot--fallback ${className}`} aria-hidden="true">
      <div className="refer-visual-glow" />
      {fallbackType === 'hero' && (
        <div className="refer-fallback-hero">
          <div className="refer-badge-tier refer-badge-tier--silver">
            <span className="refer-tier-star">★</span>
          </div>
          <div className="refer-badge-tier refer-badge-tier--blue">
            <Sparkles className="refer-tier-icon" />
          </div>
          <div className="refer-badge-tier refer-badge-tier--gold">
            <span className="refer-tier-star">★</span>
          </div>
        </div>
      )}

      {fallbackType === 'group-qa' && (
        <div className="refer-fallback-reward refer-fallback-reward--qa">
          <div className="refer-reward-orb">
            <Users className="refer-reward-icon" />
          </div>
          <div className="refer-reward-ring refer-reward-ring--1" />
          <div className="refer-reward-ring refer-reward-ring--2" />
        </div>
      )}

      {fallbackType === 'roadmap' && (
        <div className="refer-fallback-reward refer-fallback-reward--roadmap">
          <div className="refer-reward-box">
            <Target className="refer-reward-icon" />
            <div className="refer-reward-lid" />
            <div className="refer-reward-rays" />
          </div>
        </div>
      )}

      {fallbackType === 'step-invite' && (
        <div className="refer-fallback-step refer-fallback-step--invite">
          <div className="refer-step-pass">
            <Send className="refer-step-icon" />
            <span className="refer-step-star">★</span>
          </div>
        </div>
      )}

      {fallbackType === 'step-start' && (
        <div className="refer-fallback-step refer-fallback-step--start">
          <div className="refer-step-token">
            <GraduationCap className="refer-step-icon" />
          </div>
        </div>
      )}

      {fallbackType === 'step-reward' && (
        <div className="refer-fallback-step refer-fallback-step--reward">
          <div className="refer-step-trophy">
            <Award className="refer-step-icon" />
          </div>
        </div>
      )}
    </div>
  )
}

export default function ReferPage() {
  const { hero, rewards, rewardsFootnote, campaignStrip, howItWorks, bottomPanel, faqs } =
    referralCampaignConfig

  const [expandedFaq, setExpandedFaq] = useState(null)

  const toggleFaq = (id) => {
    setExpandedFaq((prev) => (prev === id ? null : id))
  }

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault()
    const element = document.querySelector(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="refer-page">
      {/* 1. WIDE HERO BANNER */}
      <section className="refer-hero" aria-label="Refer & Grow Hero">
        <div className="refer-hero__card">
          <div className="refer-hero__ambient-glow" aria-hidden="true" />
          <div className="refer-hero__mesh-grid" aria-hidden="true" />

          {/* Left: Content */}
          <div className="refer-hero__content">
            <div className="refer-hero__eyebrow-wrap">
              <span className="refer-hero__eyebrow">{hero.eyebrow}</span>
            </div>

            <h1 className="refer-hero__headline">
              <span className="refer-hero__headline-top">{hero.headlineTop}</span>{' '}<span className="refer-hero__headline-accent">{hero.headlineAccent}</span>
            </h1>

            <p className="refer-hero__supporting">{hero.supportingText}</p>

            <div className="refer-hero__cta-wrapper">
              <a
                href={hero.primaryCtaTarget}
                onClick={(e) => handleSmoothScroll(e, hero.primaryCtaTarget)}
                className="refer-cta-btn"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowRight className="refer-cta-btn__arrow" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Dimensional Visual Illustration Slot */}
          <div className="refer-hero__visual" aria-hidden="true">
            <div className="refer-hero__spotlight" />
            <VisualSlot
              src={hero.image}
              alt={hero.imageAlt}
              fallbackType="hero"
              className="refer-hero__visual-inner"
            />
          </div>
        </div>
      </section>

      {/* 2. TWO LARGE REWARD CARDS */}
      <section className="refer-rewards-section" id="rewards" aria-label="Program Rewards">
        <div className="refer-rewards-grid">
          {rewards.map((reward) => (
            <article className="refer-reward-card" key={reward.id}>
              <div className="refer-reward-card__glow" aria-hidden="true" />

              <div className="refer-reward-card__header">
                <div className="refer-reward-card__meta">
                  <span className="refer-reward-card__tier">{reward.tierLabel}</span>
                  {reward.badge && (
                    <span className="refer-reward-card__badge">{reward.badge}</span>
                  )}
                </div>

                <h2 className="refer-reward-card__heading">
                  <span className="refer-reward-card__heading-top">{reward.headingTop}</span>
                  <span className="refer-reward-card__heading-accent">{reward.headingAccent}</span>
                </h2>

                <p className="refer-reward-card__body">{reward.body}</p>

                <div className="refer-reward-card__footer">
                  <span className="refer-reward-card__descriptor">
                    <span className="refer-descriptor-dot" aria-hidden="true" />
                    {reward.descriptor}
                  </span>
                </div>
              </div>

              <div className="refer-reward-card__visual" aria-hidden="true">
                <VisualSlot
                  src={reward.image}
                  alt={reward.imageAlt}
                  fallbackType={reward.id === 'group-qa' ? 'group-qa' : 'roadmap'}
                  className="refer-reward-card__visual-inner"
                />
              </div>
            </article>
          ))}
        </div>

        {/* Footnote below cards */}
        <div className="refer-rewards-footnote" role="note">
          <Info className="refer-footnote-icon" aria-hidden="true" />
          <p className="refer-footnote-text">{rewardsFootnote}</p>
        </div>
      </section>

      {/* 3. FULL-WIDTH CAMPAIGN STRIP */}
      <section className="refer-strip" aria-label="Campaign Announcement">
        <div className="refer-strip__inner">
          <div className="refer-strip__content">
            <h2 className="refer-strip__heading">{campaignStrip.heading}</h2>
            <p className="refer-strip__supporting">{campaignStrip.supportingText}</p>
          </div>

          <div className="refer-strip__status-wrapper">
            <div className="refer-strip__status-pill">
              <span className="refer-status-dot refer-status-dot--pulse" aria-hidden="true" />
              <span>{campaignStrip.status}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. THREE “HOW IT WORKS” CARDS */}
      <section className="refer-steps-section" id="how-it-works" aria-label="How It Works">
        <div className="refer-steps-header">
          <span className="refer-steps-eyebrow">SIMPLE 3-STEP PROCESS</span>
          <h2 className="refer-steps-title">HOW IT WORKS</h2>
        </div>

        <div className="refer-steps-grid">
          {howItWorks.map((step, idx) => (
            <div className="refer-step-wrapper" key={step.stepNumber}>
              <article className="refer-step-card">
                <div className="refer-step-card__top">
                  <div className="refer-step-card__num">{step.stepNumber}</div>
                  <div className="refer-step-card__visual" aria-hidden="true">
                    <VisualSlot
                      src={step.image}
                      alt={step.imageAlt}
                      fallbackType={
                        step.type === 'invite'
                          ? 'step-invite'
                          : step.type === 'attend'
                          ? 'step-start'
                          : 'step-reward'
                      }
                      className="refer-step-card__visual-inner"
                    />
                  </div>
                </div>

                <h3 className="refer-step-card__heading">{step.heading}</h3>
                <p className="refer-step-card__body">{step.body}</p>
              </article>

              {/* Directional arrow between cards on desktop */}
              {idx < howItWorks.length - 1 && (
                <div className="refer-step-connector" aria-hidden="true">
                  <ChevronsRight className="refer-step-arrow" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 5. BOTTOM FEATURE PANEL */}
      <section className="refer-bottom-panel" aria-label="Personal Roadmap Feature">
        <div className="refer-bottom-panel__card">
          <div className="refer-bottom-panel__ambient-glow" aria-hidden="true" />

          <div className="refer-bottom-panel__left">
            <h2 className="refer-bottom-panel__heading">
              <span>{bottomPanel.headingLine1}</span>
              <span className="refer-bottom-panel__heading-accent">{bottomPanel.headingLine2}</span>
            </h2>

            <p className="refer-bottom-panel__body">{bottomPanel.body}</p>

            <ul className="refer-bottom-panel__points">
              {bottomPanel.points.map((point) => (
                <li key={point} className="refer-bottom-panel__point-item">
                  <CheckCircle2 className="refer-point-icon" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="refer-bottom-panel__right">
            <div className="refer-bottom-panel__cta-box">
              <a
                href={bottomPanel.ctaTarget}
                onClick={(e) => handleSmoothScroll(e, bottomPanel.ctaTarget)}
                className="refer-cta-btn refer-cta-btn--panel"
              >
                <span>{bottomPanel.ctaLabel}</span>
                <ArrowRight className="refer-cta-btn__arrow" aria-hidden="true" />
              </a>
              <span className="refer-panel-subtext">Verified 1:1 Roadmap Session</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. COMPACT FAQ SECTION */}
      <section className="refer-faq-section" aria-label="Frequently Asked Questions">
        <div className="refer-faq-header">
          <span className="refer-faq-eyebrow">COMMON QUESTIONS</span>
          <h2 className="refer-faq-title">FREQUENTLY ASKED QUESTIONS</h2>
          <p className="refer-faq-desc">
            Everything you need to know about qualifying, attendance, and reward redemption.
          </p>
        </div>

        <div className="refer-faq-accordion" role="region" aria-label="Referral Program FAQ Accordion">
          {faqs.map((faq) => {
            const isOpen = expandedFaq === faq.id
            return (
              <div
                className={`refer-faq-item ${isOpen ? 'is-open' : ''}`}
                key={faq.id}
              >
                <h3>
                  <button
                    type="button"
                    className="refer-faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-content`}
                    id={`${faq.id}-button`}
                    onClick={() => toggleFaq(faq.id)}
                  >
                    <span className="refer-faq-question">{faq.question}</span>
                    <ChevronDown
                      className={`refer-faq-chevron ${isOpen ? 'is-rotated' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={`${faq.id}-content`}
                  role="region"
                  aria-labelledby={`${faq.id}-button`}
                  className={`refer-faq-panel ${isOpen ? 'is-open' : ''}`}
                  hidden={!isOpen}
                >
                  <p className="refer-faq-answer">{faq.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
