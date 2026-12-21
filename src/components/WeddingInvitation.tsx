"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  Flower2,
  Heart,
  Moon,
  Navigation,
  Phone,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const iconProps = { size: 18, strokeWidth: 1.5, "aria-hidden": true } as const;

const address =
  "No. 57, Darulaman Co-operative Housing Society, Shahrah-e-Faisal, near Baloch Colony Bridge, Karachi";
const destination = encodeURIComponent(`Ovation Banquets, ${address}`);
const program = [
  ["08:00", "Gathering"],
  ["08:30", "Arrival of Barat"],
  ["10:00", "Dinner"],
  ["11:00", "Rukhsati"],
];

function FamilyBackground() {
  const background = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const element = background.current;
    if (!element) return;
    let visible = false;
    const updatePlayback = () => {
      if (visible && !reduce && !document.hidden) {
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
  }, [reduce]);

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
  const reduce = useReducedMotion();
  const [introReady, setIntroReady] = useState(false);
  const [introFinished, setIntroFinished] = useState(false);
  const [blessed, setBlessed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroReady(true), 6500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (reduce) video.current?.pause();
  }, [reduce]);

  const canExplore = introFinished || !!reduce;

  useEffect(() => {
    if (canExplore) return;
    const bodyOverflow = document.body.style.overflow;
    const htmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = htmlOverflow;
    };
  }, [canExplore]);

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
            muted
            playsInline
            preload="auto"
            onTimeUpdate={() => {
              if ((video.current?.currentTime ?? 0) > 4.5) setIntroReady(true);
            }}
            onEnded={() => {
              setIntroReady(true);
              setIntroFinished(true);
            }}
            onError={() => {
              setIntroReady(true);
              setIntroFinished(true);
            }}
            aria-label="Rose gold gates opening onto a moonlit palace"
          />
          <div
            className={`film-shade ${introReady ? "film-shade-visible" : ""}`}
          />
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
            <a href="#our-celebrations" className="scroll-invite" hidden={!canExplore}>
              Your invitation awaits{" "}
              <span aria-hidden="true">
                <ArrowDown {...iconProps} size={24} />
              </span>
            </a>
          </motion.div>
        </section>

        <div hidden={!canExplore}>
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
          aria-label="Celebration date and programme"
        >
          <motion.div {...enter}>
            <p className="eyebrow">With love, you are invited</p>
            <h2 className="script-heading">A date to remember</h2>
            <p className="section-intro">
              Join us for the wedding ceremony
              <br />
              and Valima reception.
            </p>
          </motion.div>
          <div className="event-card-wrap">
            <motion.div
              className="event-card"
              aria-label="Event card: Wednesday, 6 January 2027"
              {...enter}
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
          </div>
          <div className="countdown-wrap">
            <p className="eyebrow">Until we celebrate together</p>
            <CelebrationCountdown />
          </div>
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
