'use client';

import React, { useState } from 'react';

const certificates = [
  {
    id: 1,
    issuerLogo: 'Google',
    issuerColor: '#4285F4',
    title: 'Google Cybersecurity Certificate',
    issuer: 'Issued by Google',
    credentialUrl: '#',
  },
  {
    id: 2,
    issuerLogo: 'TryHackMe',
    issuerColor: '#E83C3C',
    title: 'Pre Security Learning Path',
    issuer: 'Issued by TryHackMe',
    credentialUrl: '#',
  },
  {
    id: 3,
    issuerLogo: 'Hack The Box',
    issuerColor: '#9FEF00',
    title: 'Starting Point Learning Path',
    issuer: 'Issued by Hack The Box',
    credentialUrl: '#',
  },
  {
    id: 4,
    issuerLogo: 'Cisco',
    issuerColor: '#1BA0D7',
    title: 'Cisco Networking Basics',
    issuer: 'Issued by Cisco',
    credentialUrl: '#',
  },
  {
    id: 5,
    issuerLogo: 'EC-Council',
    issuerColor: '#C0392B',
    title: 'Ethical Hacking Essentials',
    issuer: 'Issued by EC-Council',
    credentialUrl: '#',
  },
  {
    id: 6,
    issuerLogo: 'Linux',
    issuerColor: '#FCC624',
    title: 'Linux Essentials Certificate',
    issuer: 'Issued by Linux Professional Institute',
    credentialUrl: '#',
  },
];

const IssuerLogo = ({
  name,
  color,
}: {
  name: string;
  color: string;
}) => {
  const logoMap: Record<string, React.ReactNode> = {
    Google: (
      <div className="flex items-center gap-0">
        {['G', 'o', 'o', 'g', 'l', 'e'].map((letter, i) => {
          const colors = [
            '#4285F4',
            '#EA4335',
            '#FBBC05',
            '#34A853',
            '#4285F4',
            '#EA4335',
          ];

          return (
            <span
              key={i}
              style={{
                color: colors[i],
                fontWeight: 700,
                fontSize: '1.1rem',
                lineHeight: 1,
              }}
            >
              {letter}
            </span>
          );
        })}
      </div>
    ),

    TryHackMe: (
      <div className="flex items-center gap-1.5">
        <div
          className="w-6 h-6 rounded flex items-center justify-center"
          style={{
            backgroundColor: color,
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="white"
          >
            <path d="M7 1l1.5 3 3.5.5-2.5 2.5.5 3.5L7 9l-3 1.5.5-3.5L2 4.5 5.5 4z" />
          </svg>
        </div>

        <span
          style={{
            color,
            fontWeight: 700,
            fontSize: '0.85rem',
          }}
        >
          TryHackMe
        </span>
      </div>
    ),

    'Hack The Box': (
      <div className="flex items-center gap-1.5">
        <div
          className="w-6 h-6 rounded flex items-center justify-center"
          style={{
            backgroundColor: '#1A1A2E',
          }}
        >
          <span
            style={{
              color,
              fontSize: '0.6rem',
              fontWeight: 700,
            }}
          >
            HTB
          </span>
        </div>

        <span
          style={{
            color: 'var(--foreground)',
            fontWeight: 700,
            fontSize: '0.8rem',
          }}
        >
          HACK THE BOX
        </span>
      </div>
    ),

    Cisco: (
      <div className="flex items-center gap-1">
        <svg
          width="60"
          height="20"
          viewBox="0 0 60 20"
        >
          {[0, 8, 16, 24, 32, 40, 48].map((x, i) => (
            <rect
              key={i}
              x={x}
              y={i % 2 === 0 ? 6 : 2}
              width="5"
              height={i % 2 === 0 ? 12 : 16}
              rx="2"
              fill={color}
            />
          ))}
        </svg>
      </div>
    ),

    'EC-Council': (
      <div className="flex items-center gap-1.5">
        <div
          className="w-6 h-6 rounded flex items-center justify-center"
          style={{
            backgroundColor: color,
          }}
        >
          <span
            style={{
              color: 'white',
              fontSize: '0.5rem',
              fontWeight: 700,
            }}
          >
            EC
          </span>
        </div>

        <span
          style={{
            color,
            fontWeight: 700,
            fontSize: '0.85rem',
          }}
        >
          EC-Council
        </span>
      </div>
    ),

    Linux: (
      <div className="flex items-center gap-1.5">
        <svg
          width="22"
          height="22"
          viewBox="0 0 22 22"
        >
          <circle
            cx="11"
            cy="11"
            r="10"
            fill="#FCC624"
            stroke="#1A1A1A"
            strokeWidth="1"
          />

          <text
            x="11"
            y="15"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fill="#1A1A1A"
          >
            LPI
          </text>
        </svg>

        <span
          style={{
            color: 'var(--foreground)',
            fontWeight: 700,
            fontSize: '0.8rem',
          }}
        >
          Linux
        </span>
      </div>
    ),
  };

  return (
    <div className="h-8 flex items-center">
      {logoMap[name] || (
        <span
          style={{
            color,
            fontWeight: 700,
          }}
        >
          {name}
        </span>
      )}
    </div>
  );
};

/* =========================
   MEDAL ICON
========================= */

const MedalIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 28 28"
    fill="none"
  >
    <circle
      cx="14"
      cy="18"
      r="8"
      stroke="var(--primary)"
      strokeWidth="1.5"
      fill="none"
    />

    <path
      d="M11 8L14 4l3 4"
      stroke="var(--primary)"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />

    <text
      x="14"
      y="22"
      textAnchor="middle"
      fontSize="8"
      fontWeight="700"
      fill="var(--primary)"
    >
      1
    </text>
  </svg>
);

/* =========================
   CERTIFICATES SECTION
========================= */

export default function CertificatesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const visibleCount = 3;
  const maxIndex = certificates.length - visibleCount;

  const prev = () => {
    setCurrentIndex((index) =>
      Math.max(0, index - 1)
    );
  };

  const next = () => {
    setCurrentIndex((index) =>
      Math.min(maxIndex, index + 1)
    );
  };

  return (
    <section
      id="certificates"
      className="py-20 md:py-28"
      style={{
        backgroundColor: 'var(--background)',
      }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">

        {/* =========================
            FIXED WIDTH LAYOUT
        ========================= */}

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-[440px_minmax(0,1fr)]
            gap-10
            lg:gap-14
            items-center
          "
        >

          {/* =========================
              LEFT
          ========================= */}

          <div className="min-w-0">

            <p className="section-number mb-5">
              03
            </p>

            <h2
              className="text-foreground font-bold"
              style={{
                fontSize: 'clamp(3.5rem, 4.5vw, 4.3rem)',
                lineHeight: '0.9',
                letterSpacing: '-0.045em',
                whiteSpace: 'nowrap',
              }}
            >
              CERTIFICATES
            </h2>

            <div
              className="w-12 h-0.5 mt-7 mb-5"
              style={{
                backgroundColor: 'var(--primary)',
              }}
            />

            <p
              className="text-sm leading-relaxed max-w-[300px]"
              style={{
                color: 'var(--muted-foreground)',
              }}
            >
              Hover / tap to preview certificate details.
            </p>

            {/* =========================
                ARROWS
            ========================= */}

            <div className="flex gap-3 mt-8">

              {/* PREVIOUS */}

              <button
                onClick={prev}
                disabled={currentIndex === 0}
                className="
                  w-11
                  h-11
                  rounded-full
                  border
                  flex
                  items-center
                  justify-center
                  transition-all
                  duration-200
                "
                style={{
                  borderColor:
                    currentIndex === 0
                      ? 'var(--border)'
                      : 'var(--primary)',

                  color:
                    currentIndex === 0
                      ? 'var(--muted-foreground)'
                      : 'var(--primary)',

                  opacity:
                    currentIndex === 0
                      ? 0.35
                      : 1,

                  cursor:
                    currentIndex === 0
                      ? 'not-allowed'
                      : 'pointer',
                }}
                aria-label="Previous certificate"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                >
                  <path
                    d="M9.5 3L5 7.5L9.5 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* NEXT */}

              <button
                onClick={next}
                disabled={currentIndex === maxIndex}
                className="
                  w-11
                  h-11
                  rounded-full
                  border
                  flex
                  items-center
                  justify-center
                  transition-all
                  duration-200
                "
                style={{
                  borderColor:
                    currentIndex === maxIndex
                      ? 'var(--border)'
                      : 'var(--primary)',

                  color:
                    currentIndex === maxIndex
                      ? 'var(--muted-foreground)'
                      : 'var(--primary)',

                  opacity:
                    currentIndex === maxIndex
                      ? 0.35
                      : 1,

                  cursor:
                    currentIndex === maxIndex
                      ? 'not-allowed'
                      : 'pointer',
                }}
                aria-label="Next certificate"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                >
                  <path
                    d="M5.5 3L10 7.5L5.5 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

            </div>
          </div>


          {/* =========================
              RIGHT / CAROUSEL
          ========================= */}

          <div className="min-w-0 overflow-hidden">

            <div
              className="
                flex
                gap-5
                transition-transform
                duration-500
                ease-out
              "
              style={{
                transform: `translateX(calc(-${currentIndex} * (33.333333% + 6.67px)))`,
              }}
            >

              {certificates.map((cert) => (

                <div
                  key={cert.id}
                  className="
                    cert-card
                    flex-shrink-0
                  "
                  style={{
                    width: 'calc((100% - 40px) / 3)',
                    minHeight: '225px',
                    padding: '28px',
                    borderRadius: '14px',
                  }}
                >

                  {/* LOGO */}

                  <div className="mb-6">
                    <IssuerLogo
                      name={cert.issuerLogo}
                      color={cert.issuerColor}
                    />
                  </div>

                  {/* MEDAL */}

                  <div className="mb-5">
                    <MedalIcon />
                  </div>

                  {/* TITLE */}

                  <h3
                    className="mb-2"
                    style={{
                      fontWeight: 700,
                      color: 'var(--foreground)',
                      fontSize: '0.85rem',
                      lineHeight: '1.4',
                    }}
                  >
                    {cert.title}
                  </h3>

                  {/* ISSUER */}

                  <p
                    className="mb-6"
                    style={{
                      color: 'var(--muted-foreground)',
                      fontSize: '0.72rem',
                      lineHeight: '1.5',
                    }}
                  >
                    {cert.issuer}
                  </p>

                  {/* LINK */}

                  <a
                    href={cert.credentialUrl}
                    className="
                      inline-flex
                      items-center
                      gap-2
                      transition-all
                      duration-200
                      hover:gap-3
                    "
                    style={{
                      color: 'var(--primary)',
                      fontWeight: 600,
                      fontSize: '0.72rem',
                    }}
                  >
                    View Credential

                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 13 13"
                      fill="none"
                    >
                      <path
                        d="M2 6.5h9M7.5 3l3.5 3.5L7.5 10"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </a>

                </div>

              ))}

            </div>


            {/* =========================
                PAGINATION
            ========================= */}

            <div className="flex items-center gap-2 mt-8">

              {Array.from({
                length: maxIndex + 1,
              }).map((_, index) => (

                <button
                  key={index}
                  onClick={() =>
                    setCurrentIndex(index)
                  }
                  className="transition-all duration-300"
                  style={{
                    width:
                      index === currentIndex
                        ? '22px'
                        : '6px',

                    height: '6px',

                    borderRadius: '999px',

                    backgroundColor:
                      index === currentIndex
                        ? 'var(--primary)'
                        : 'var(--border)',

                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                  }}
                  aria-label={`Go to slide ${index + 1}`}
                />

              ))}

            </div>

          </div>

        </div>
      </div>

      {/* =========================
          DIVIDER
      ========================= */}
      <div
        className="mt-20 md:mt-28 w-full h-px"
        style={{
          backgroundColor: 'var(--border)',
        }}
      />

    </section>
  );
}