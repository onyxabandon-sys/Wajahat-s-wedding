"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  Flower2,
  Heart,
  Moon,
  Navigation,
  Pause,
  Phone,
  Play,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const iconProps = { size: 18, strokeWidth: 1.5, "aria-hidden": true } as const;

const address =
  "No. 57, Darulaman Co-operative Housing Society, Shahrah-e-Faisal, near Baloch Colony Bridge, Karachi";
const destination = encodeURIComponent(`Ovation Banquets, ${address}`);
const clues = [
  {
    title: "Find the day",
    clue: "I am even, greater than four and less than nine. I am not a power of two.",
    options: ["4", "6", "8"],
    answer: "6",
    hint: "Four is too small. Eight is 2 × 2 × 2. That leaves…",
  },
  {
    title: "Find the month",
    clue: "I turn a new page for the world. Twelve chapters follow my lead.",
    options: ["January", "June", "December"],
    answer: "January",
    hint: "Think of the first chapter of a new year.",
  },
  {
    title: "Find the year",
    clue: "One step beyond 2026, a new chapter begins for our family.",
    options: ["2026", "2027", "2028"],
    answer: "2027",
    hint: "Add one to 2026.",
  },
];
const program = [
  ["08:00", "Gathering"],
  ["08:30", "Arrival of Barat"],
  ["10:00", "Dinner"],
  ["11:00", "Rukhsati"],
];

function FamilyBackground() {
  const background = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = background.current;
    if (!element) return;
    let visible = false;
    const updatePlayback = () => {
      if (visible && !paused && !reduce && !document.hidden) {
        element.play().catch(() => {
          // The palace poster remains visible if playback is unavailable.
        });
      } else {
        element.pause();
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        updatePlayback();
      },
      { threshold: 0.05 },
    );
    observer.observe(element);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updatePlayback);
      element.pause();
    };
  }, [paused, reduce]);

  return (
    <>
      <video
        className="family-background"
        ref={background}
        src="/rose-gold-atmosphere.mp4"
        poster="/rose-gold-event.png"
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className="family-background-wash" aria-hidden="true" />
      <button
        type="button"
        className="background-control"
        onClick={() => setPaused(!paused)}
        aria-pressed={paused}
      >
        {paused ? (
          <Play {...iconProps} size={13} />
        ) : (
          <Pause {...iconProps} size={13} />
        )}
        {paused ? "Play background" : "Pause background"}
      </button>
    </>
  );
}

function CelebrationCountdown() {
  const [remaining, setRemaining] = useState<number | null>(null);
  useEffect(() => {
    const update = () =>
      setRemaining(
        Math.max(
          0,
          new Date("2027-01-06T20:00:00+05:00").getTime() - Date.now(),
        ),
      );
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);
  if (remaining === null) return null;
  if (remaining === 0)
    return (
      <p className="countdown-caption">
        The day we have been waiting for is here.
      </p>
    );
  const values = [
    Math.floor(remaining / 86400000),
    Math.floor(remaining / 3600000) % 24,
    Math.floor(remaining / 60000) % 60,
    Math.floor(remaining / 1000) % 60,
  ];
  return (
    <div
      className="celebration-countdown"
      aria-label="Time until the celebration"
    >
      {["Days", "Hours", "Minutes", "Seconds"].map((label, i) => (
        <div key={label}>
          <strong>{String(values[i]).padStart(2, "0")}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

export default function WeddingInvitation({
  showWorstCase = false,
}: {
  showWorstCase?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const eventCard = useRef<HTMLDivElement>(null);
  const clueHeading = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const [introReady, setIntroReady] = useState(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [step, setStep] = useState(0);
  const [hint, setHint] = useState(false);
  const [blessed, setBlessed] = useState(false);
  const revealed = step === clues.length;
  const ClueIcon = [Sparkles, Moon, Star][Math.min(step, 2)];

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroReady(true), 6500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (reduce) video.current?.pause();
  }, [reduce]);

  function focusEventCard() {
    eventCard.current?.focus({ preventScroll: true });
    eventCard.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "center",
    });
  }

  function answer(value: string) {
    if (value !== clues[step].answer) {
      setHint(true);
      return;
    }
    setHint(false);
    setStep(step + 1);
  }

  function togglePlayback() {
    const element = video.current;
    if (!element) return;
    if (element.paused) {
      element
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      element.pause();
      setPlaying(false);
    }
  }

  async function toggleMusic() {
    if (!muted) {
      setMuted(true);
      return;
    }
    const element = video.current;
    if (!element) return;
    element.muted = false;
    try {
      if (element.ended) element.currentTime = 0;
      if (element.paused) await element.play();
      setMuted(false);
    } catch {
      element.muted = true;
      setMuted(true);
    }
  }

  const enter = {
    initial: { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: reduce ? 0 : 0.8 },
  };

  return (
    <main className="wedding-page">
      <div className="invitation-film">
        <section className="film-hero" aria-label="The rose gold invitation">
          <video
            ref={video}
            src="/rose-gold-blush.mp4"
            poster="/rose-gold-event.png"
            autoPlay
            muted={muted}
            playsInline
            preload="auto"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={() => {
              if ((video.current?.currentTime ?? 0) > 4.5) setIntroReady(true);
            }}
            onEnded={() => {
              setIntroReady(true);
              setPlaying(false);
              setMuted(true);
            }}
            onError={() => {
              setIntroReady(true);
              setPlaying(false);
            }}
            aria-label="Rose gold gates opening onto a moonlit palace"
          />
          <div
            className={`film-shade ${introReady ? "film-shade-visible" : ""}`}
          />
          <div className="film-controls">
            <button
              type="button"
              onClick={toggleMusic}
              aria-label={muted ? "Turn on music" : "Mute music"}
            >
              {muted ? <VolumeX {...iconProps} /> : <Volume2 {...iconProps} />}
              {muted ? "Music off" : "Music on"}
            </button>
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={playing ? "Pause animation" : "Play animation"}
            >
              {playing ? <Pause {...iconProps} /> : <Play {...iconProps} />}
            </button>
          </div>
          <motion.div
            className="film-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: introReady ? 1 : 0 }}
            transition={{ duration: 1.5 }}
          >
            <p className="arabic" lang="ar" dir="rtl">
              بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
            </p>
            <p className="eyebrow">With the blessings of Allah</p>
            <h1>
              Two celebrations.
              <br />
              <em>One beautiful evening.</em>
            </h1>
            <p className="hero-host">Mr. &amp; Mrs. Basharat Ali</p>
            <p className="hero-request">
              request the honour of your presence at the
              <br />
              Wedding Ceremony &amp; Valima Reception
              <br />
              of their beloved daughter &amp; son
            </p>
            <a href="#our-celebrations" className="scroll-invite">
              Your invitation awaits{" "}
              <span aria-hidden="true">
                <ArrowDown {...iconProps} size={24} />
              </span>
            </a>
          </motion.div>
        </section>

        <section className="family-section" id="our-celebrations">
          <FamilyBackground />
          <Flower2 {...iconProps} className="family-ornament" size={30} />
          <motion.div {...enter}>
            <p className="eyebrow">In love, in faith, in celebration</p>
            <h2 className="script-heading">Together, by His grace</h2>
            <div className="couple">
              <h3>Daughter of</h3>
              <p className="parent-name">Basharat Ali</p>
              <span className="union">with</span>
              <h3>M. Umair</h3>
              <p className="parent-name">S/o. M. Arif Javed (late)</p>
            </div>
            <div className="between-couples" aria-hidden="true">
              &amp;
            </div>
            <div className="couple">
              <h3>{showWorstCase ? "Wajahat Ali Basharat" : "Wajahat Ali"}</h3>
              <p className="parent-name">S/o. Basharat Ali</p>
              <span className="union">with</span>
              <h3>Daughter of</h3>
              <p className="parent-name">
                {showWorstCase
                  ? "Muhammad Aslam Siddiqui and family"
                  : "Muhammad Aslam"}
              </p>
            </div>
            <p className="family-message">
              Two new beginnings, wrapped in the love of our families.
              <br />
              Your presence and duas will make this evening complete.
            </p>
          </motion.div>
        </section>

        <section
          className="reveal-section"
          id="date-reveal"
          aria-label="Discover the celebration date"
        >
          <motion.div {...enter}>
            <p className="eyebrow">A little mystery, a lovely discovery</p>
            <h2 className="script-heading">A date written in the stars</h2>
            <p className="section-intro">
              Three little clues hold the key to our evening.
              <br />
              Follow them to unseal your event card.
            </p>
          </motion.div>
          <div className="date-envelope">
            <AnimatePresence mode="wait">
              {!revealed ? (
                <motion.div
                  className="puzzle-card"
                  key={step}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.3 }}
                  aria-labelledby="clue-title"
                  onAnimationComplete={() => {
                    if (step > 0)
                      clueHeading.current?.focus({ preventScroll: true });
                  }}
                >
                  <div className="wax-seal" aria-hidden="true">
                    <ClueIcon {...iconProps} size={30} />
                  </div>
                  <div
                    className="clue-progress"
                    aria-label={`Clue ${step + 1} of 3`}
                  >
                    {clues.map((_, i) => (
                      <span className={i <= step ? "lit" : ""} key={i} />
                    ))}
                  </div>
                  <p className="eyebrow">Clue {step + 1} of 3</p>
                  <h3 id="clue-title" ref={clueHeading} tabIndex={-1}>
                    {clues[step].title}
                  </h3>
                  <p className="clue-text">{clues[step].clue}</p>
                  <div className="clue-options">
                    {clues[step].options.map((option) => (
                      <button
                        type="button"
                        key={option}
                        onClick={() => answer(option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  <p className="clue-hint" role="status">
                    {hint
                      ? clues[step].hint
                      : "Choose an answer to turn the next key."}
                  </p>
                  <button
                    type="button"
                    className="quiet-button"
                    onClick={() => setStep(clues.length)}
                  >
                    Open the date without the puzzle
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  className="event-card"
                  key="revealed"
                  ref={eventCard}
                  tabIndex={-1}
                  onAnimationComplete={focusEventCard}
                  initial={{
                    opacity: 0,
                    rotateY: reduce ? 0 : -70,
                    scale: reduce ? 1 : 0.92,
                  }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  transition={{ duration: reduce ? 0 : 1, ease: "easeOut" }}
                  aria-label="Event card: Wednesday, 6 January 2027"
                >
                  <p className="eyebrow">Insha’Allah · You are invited</p>
                  <h3>Save the evening</h3>
                  <time dateTime="2027-01-06" className="event-date">
                    <span>Wednesday</span>
                    <strong>06</strong>
                    <span>January 2027</span>
                  </time>
                  <p className="event-location">Ovation Banquets · Karachi</p>
                  <div className="event-program">
                    {program.map(([time, title]) => (
                      <div key={title}>
                        <span>{title}</span>
                        <p>
                          {time} <small>PM</small>
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="event-card-note">
                    Wedding Ceremony &amp; Valima Reception
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {revealed && (
            <div className="countdown-wrap">
              <p className="eyebrow">Until we celebrate together</p>
              <CelebrationCountdown />
            </div>
          )}
        </section>

        <section className="venue-section">
          <motion.div {...enter}>
            <p className="eyebrow">The place we come together</p>
            <h2 className="script-heading">An evening at Ovation</h2>
            <p className="venue-title">Ovation Banquets</p>
            <address>{address}</address>
            <div className="map-card">
              <iframe
                title="Google Maps: Ovation Banquets, Karachi"
                src={`https://maps.google.com/maps?q=${destination}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                className="primary-button"
                href={`https://www.google.com/maps/dir/?api=1&destination=${destination}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get directions <Navigation {...iconProps} size={16} />
              </a>
            </div>
          </motion.div>
        </section>

        <section className="rsvp-section">
          <motion.div {...enter}>
            <p className="eyebrow">We look forward to welcoming you</p>
            <h2 className="script-heading">A call away</h2>
            <p className="rsvp-family">
              Mr. &amp; Mrs. Basharat Ali
              <br />
              Mr. &amp; Mrs. M. Usman Butt
              <br />
              &amp; all family members
            </p>
            <div className="contact-cards">
              <a href="tel:+923002385786">
                <span className="phone-icon" aria-hidden="true">
                  <Phone {...iconProps} />
                </span>
                <span>
                  Basharat Ali<strong>0300-2385786</strong>
                  <small>Tap to call</small>
                </span>
              </a>
              <a href="tel:+923009257446">
                <span className="phone-icon" aria-hidden="true">
                  <Phone {...iconProps} />
                </span>
                <span>
                  Wajahat Ali<strong>0300-9257446</strong>
                  <small>Tap to call</small>
                </span>
              </a>
            </div>
          </motion.div>
        </section>

        <footer className="wedding-ending">
          <motion.div {...enter}>
            <span className="ending-moon" aria-hidden="true">
              <Moon {...iconProps} size={38} />
            </span>
            <p className="eyebrow">The loveliest part of our evening</p>
            <h2>
              Will be having
              <br />
              <em>you there.</em>
            </h2>
            <p>
              May Allah fill their new beginnings
              <br />
              with love, mercy and endless barakah.
            </p>
            <div className={`blessing-moment ${blessed ? "blessed" : ""}`}>
              {blessed && (
                <div className="blessing-stars" aria-hidden="true">
                  {Array.from({ length: 8 }, (_, i) => (
                    <span style={{ "--i": i } as React.CSSProperties} key={i}>
                      <Sparkles {...iconProps} size={16} />
                    </span>
                  ))}
                </div>
              )}
              <button
                type="button"
                className="blessing-button"
                onClick={() => setBlessed(!blessed)}
                aria-pressed={blessed}
              >
                {blessed ? "Ameen" : "Leave a little dua"}
                <Heart
                  {...iconProps}
                  size={17}
                  fill={blessed ? "currentColor" : "none"}
                />
              </button>
            </div>
            <p className="blessing-response" role="status">
              {blessed
                ? "May your kind duas return to you a thousandfold."
                : "A little prayer for a lifetime of happiness."}
            </p>
            <p className="ending-signature">
              With love, the Basharat Ali family
            </p>
          </motion.div>
        </footer>
      </div>
      {showWorstCase && (
        <aside className="dev-preview">
          <Link href="/">Demo data</Link>
          <Link href="/?data=worst" aria-current="page">
            Worst case
          </Link>
        </aside>
      )}
    </main>
  );
}
