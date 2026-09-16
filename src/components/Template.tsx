"use client";

import { InvitationData } from "../data/types";
import { getTemplate } from "../data/templates";
import {
  Section,
  ScratchCardSection,
  Countdown,
  ProgramTimeline,
  Venue,
  Transportation,
  GiftCard,
  ContactPersons,
  Footer,
  VideoIntro,
  CoupleNamesHero,
} from "./index";
import { useState } from "react";

export default function Template({ data }: { data: InvitationData }) {
  const tmpl = getTemplate(data.template)!;
  const { theme, revealDelay } = tmpl;
  const { heroText, heroBg, welcomeGradient } = theme;

  const [hasPlayed, setHasPlayed] = useState(false);
  const weddingDate = new Date(`${data.date}T${data.time}`);

  const welcomeSection = (
    <section
      className="relative overflow-hidden"
      style={{ background: welcomeGradient, padding: "64px 24px" }}
    >
      <div style={{ maxWidth: 420, margin: "0 auto", textAlign: "center" }}>
        <div style={{ marginBottom: 32 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              color: theme.accentLight,
            }}
          >
            <div
              style={{
                height: 1,
                width: 80,
                background:
                  "linear-gradient(to right, transparent, currentColor)",
                opacity: 0.4,
              }}
            />
            <span style={{ fontSize: 14 }}>♥</span>
            <div
              style={{
                height: 1,
                width: 80,
                background:
                  "linear-gradient(to left, transparent, currentColor)",
                opacity: 0.4,
              }}
            />
          </div>
        </div>
        <p
          style={{
            fontFamily: "'Dancing Script', cursive",
            color: heroText,
            textShadow: "0 2px 14px rgba(0,0,0,0.6)",
            fontSize: "clamp(1.3rem, 3.8vw, 1.9rem)",
            fontWeight: 400,
            lineHeight: 1.6,
            margin: "0 0 32px 0",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}
        >
          {data.message}
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            color: theme.accentLight,
          }}
        >
          <div
            style={{
              height: 1,
              width: 80,
              background:
                "linear-gradient(to right, transparent, currentColor)",
              opacity: 0.4,
            }}
          />
          <span style={{ fontSize: 14 }}>♥</span>
          <div
            style={{
              height: 1,
              width: 80,
              background: "linear-gradient(to left, transparent, currentColor)",
              opacity: 0.4,
            }}
          />
        </div>
      </div>
    </section>
  );
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: hasPlayed ? theme.base : heroBg,
        color: theme.text,
        fontFamily: "'Cormorant Garamond', serif",
      }}
    >
      <style>{`
          .generic-invitation * { margin: 0; padding: 0; box-sizing: border-box; }
          .generic-invitation { overflow-x: hidden; }
          @media (min-width: 768px) {
            .generic-invitation {
              max-width: 480px;
              margin-left: auto;
              margin-right: auto;
              box-shadow: 0 0 80px rgba(0,0,0,0.2);
            }
          }
        `}</style>

      <div className="generic-invitation">
        {/* Video Intro */}
        <VideoIntro
          videoUrl={tmpl.video}
          colors={{
            heroBg,
            textColor: heroText,
            overlayGradient: theme.overlayGradient,
          }}
          revealDelay={revealDelay}
          onInvitationOpen={() => setHasPlayed(true)}
        >
          {(show) => (
            <CoupleNamesHero
              show={show}
              groomName={data.groom.name}
              groomFatherName={data.groom.fatherName}
              brideName={data.bride.name}
              brideFatherName={data.bride.fatherName}
              textColor={heroText}
            />
          )}
        </VideoIntro>

        {/* Content sections — only after video plays */}
        {hasPlayed && (
          <div className="relative" style={{ zIndex: 10 }}>
            {/* Welcome message */}
            {welcomeSection}

            {/* Scratch Card */}
            <Section theme={theme}>
              <ScratchCardSection theme={theme} weddingDate={weddingDate} />
            </Section>

            {/* Countdown */}
            <Section theme={theme}>
              <Countdown theme={theme} weddingDate={weddingDate} />
            </Section>

            {/* Program Timeline */}
            {data.programTimeline && data.programTimeline.length > 0 && (
              <Section theme={theme} background="cream">
                <ProgramTimeline theme={theme} events={data.programTimeline} />
              </Section>
            )}

            {/* Venue */}
            <Section theme={theme}>
              <Venue theme={theme} venue={data.venue} />
            </Section>

            {/* Transportation */}
            {data.transportation && (
              <Section theme={theme} background="cream">
                <Transportation theme={theme} text={data.transportation} />
              </Section>
            )}

            {/* Gifts */}
            {data.giftMessage && (
              <Section theme={theme}>
                <GiftCard theme={theme} message={data.giftMessage} />
              </Section>
            )}

            {/* Contacts */}
            {data.contacts && data.contacts.length > 0 && (
              <Section theme={theme} background="cream">
                <ContactPersons theme={theme} contacts={data.contacts} />
              </Section>
            )}

            {/* Footer */}
            <Footer
              theme={theme}
              groom={data.groom.name}
              bride={data.bride.name}
            />
          </div>
        )}
      </div>
    </div>
  );
}
