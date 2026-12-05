import Image from "next/image";
import type { ProjectItem, ProjectVisualType } from "@/data/portfolio";

interface ProjectVisualProps {
  project: ProjectItem;
}

function VisualArtwork({ type }: { type: ProjectVisualType }) {
  switch (type) {
    case "vision":
      return (
        <svg
          viewBox="0 0 400 200"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <rect width="400" height="200" fill="#0B0D13" />
          {/* Perspective road lanes */}
          <path
            d="M40 190 L165 75 H235 L360 190"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.5"
          />
          <path
            d="M200 75 V190"
            stroke="rgba(190,242,100,0.35)"
            strokeWidth="1.5"
            strokeDasharray="8 8"
          />
          {/* Horizon line */}
          <path d="M20 75 H380" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          {/* Object detection bounding boxes (purely geometric, no fabricated metrics) */}
          <g stroke="#BEF264" strokeWidth="1.6">
            <rect x="115" y="96" width="64" height="44" rx="4" fill="rgba(190,242,100,0.06)" />
            <rect x="224" y="88" width="52" height="36" rx="4" fill="rgba(190,242,100,0.05)" />
          </g>
          {/* Corner reticles */}
          <path
            d="M115 104 V96 H123 M171 96 H179 V104 M115 132 V140 H123 M171 140 H179 V132"
            stroke="#BEF264"
            strokeWidth="2.2"
          />
          {/* Inference pipeline nodes */}
          <g>
            <rect
              x="28"
              y="22"
              width="74"
              height="24"
              rx="6"
              fill="#141824"
              stroke="rgba(255,255,255,0.12)"
            />
            <text
              x="65"
              y="38"
              textAnchor="middle"
              fill="#A1A6B3"
              fontSize="10"
              fontFamily="monospace"
            >
              YOLOv8
            </text>
            <path d="M102 34 H136" stroke="rgba(190,242,100,0.45)" strokeWidth="1.2" />
            <rect
              x="136"
              y="22"
              width="66"
              height="24"
              rx="6"
              fill="#141824"
              stroke="rgba(255,255,255,0.12)"
            />
            <text
              x="169"
              y="38"
              textAnchor="middle"
              fill="#A1A6B3"
              fontSize="10"
              fontFamily="monospace"
            >
              ONNX
            </text>
            <path d="M202 34 H236" stroke="rgba(190,242,100,0.45)" strokeWidth="1.2" />
            <rect
              x="236"
              y="22"
              width="82"
              height="24"
              rx="6"
              fill="rgba(190,242,100,0.1)"
              stroke="rgba(190,242,100,0.4)"
            />
            <text
              x="277"
              y="38"
              textAnchor="middle"
              fill="#BEF264"
              fontSize="10"
              fontFamily="monospace"
            >
              TensorRT
            </text>
          </g>
        </svg>
      );

    case "ai-tutor":
      return (
        <svg
          viewBox="0 0 400 200"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <rect width="400" height="200" fill="#0B0D13" />
          {/* Conversational cards */}
          <rect
            x="44"
            y="30"
            width="210"
            height="46"
            rx="10"
            fill="#141824"
            stroke="rgba(255,255,255,0.12)"
          />
          <rect x="60" y="45" width="96" height="6" rx="3" fill="rgba(245,243,238,0.65)" />
          <rect x="60" y="57" width="154" height="5" rx="2.5" fill="rgba(161,166,179,0.35)" />

          <rect
            x="126"
            y="92"
            width="230"
            height="68"
            rx="10"
            fill="rgba(190,242,100,0.07)"
            stroke="rgba(190,242,100,0.35)"
          />
          <circle cx="150" cy="114" r="8" fill="rgba(190,242,100,0.22)" stroke="#BEF264" strokeWidth="1.4" />
          <rect x="168" y="109" width="128" height="6" rx="3" fill="#BEF264" fillOpacity="0.85" />
          <rect x="144" y="131" width="186" height="5" rx="2.5" fill="rgba(245,243,238,0.45)" />
          <rect x="144" y="142" width="142" height="5" rx="2.5" fill="rgba(245,243,238,0.28)" />

          {/* Neural spark nodes */}
          <circle cx="316" cy="48" r="18" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
          <circle cx="316" cy="48" r="4" fill="#BEF264" />
          <path d="M254 53 C282 53, 286 48, 298 48" stroke="rgba(190,242,100,0.35)" />
        </svg>
      );

    case "library":
      return (
        <svg
          viewBox="0 0 400 200"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <rect width="400" height="200" fill="#0B0D13" />
          {/* Catalog browser shell */}
          <rect
            x="40"
            y="24"
            width="320"
            height="152"
            rx="10"
            fill="#12151F"
            stroke="rgba(255,255,255,0.12)"
          />
          <path d="M40 52 H360" stroke="rgba(255,255,255,0.08)" />
          <circle cx="58" cy="38" r="3.5" fill="rgba(255,255,255,0.22)" />
          <circle cx="70" cy="38" r="3.5" fill="rgba(255,255,255,0.22)" />
          <circle cx="82" cy="38" r="3.5" fill="rgba(190,242,100,0.65)" />
          {/* Search bar */}
          <rect
            x="110"
            y="31"
            width="180"
            height="14"
            rx="7"
            fill="#0B0D13"
            stroke="rgba(255,255,255,0.1)"
          />
          {/* Digital book tiles */}
          {[0, 1, 2].map((col) => {
            const x = 62 + col * 96;
            return (
              <g key={col}>
                <rect
                  x={x}
                  y="70"
                  width="82"
                  height="88"
                  rx="7"
                  fill="#171B27"
                  stroke={col === 1 ? "rgba(190,242,100,0.4)" : "rgba(255,255,255,0.09)"}
                />
                <rect
                  x={x + 12}
                  y="84"
                  width="24"
                  height="32"
                  rx="3"
                  fill={col === 1 ? "rgba(190,242,100,0.18)" : "rgba(255,255,255,0.08)"}
                  stroke={col === 1 ? "#BEF264" : "rgba(255,255,255,0.2)"}
                />
                <rect
                  x={x + 12}
                  y="126"
                  width="56"
                  height="5"
                  rx="2.5"
                  fill="rgba(245,243,238,0.55)"
                />
                <rect
                  x={x + 12}
                  y="137"
                  width="38"
                  height="4"
                  rx="2"
                  fill="rgba(161,166,179,0.35)"
                />
              </g>
            );
          })}
        </svg>
      );

    case "placement":
      return (
        <svg
          viewBox="0 0 400 200"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <rect width="400" height="200" fill="#0B0D13" />
          {/* Coordinate grid */}
          {[50, 90, 130, 165].map((y) => (
            <path
              key={y}
              d={`M44 ${y} H356`}
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="4 4"
            />
          ))}
          {/* Subtle bar columns */}
          {[
            { x: 64, h: 42 },
            { x: 110, h: 58 },
            { x: 156, h: 52 },
            { x: 202, h: 78 },
            { x: 248, h: 92 },
            { x: 294, h: 112 },
          ].map((bar, idx) => (
            <rect
              key={bar.x}
              x={bar.x}
              y={165 - bar.h}
              width="28"
              height={bar.h}
              rx="4"
              fill={
                idx >= 4
                  ? "rgba(190,242,100,0.22)"
                  : "rgba(255,255,255,0.08)"
              }
              stroke={
                idx >= 4
                  ? "rgba(190,242,100,0.5)"
                  : "rgba(255,255,255,0.12)"
              }
            />
          ))}
          {/* Trend curve */}
          <path
            d="M78 118 C125 104, 172 110, 216 84 C252 62, 286 52, 310 42"
            stroke="#BEF264"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="216" cy="84" r="4" fill="#0B0D13" stroke="#BEF264" strokeWidth="2" />
          <circle cx="310" cy="42" r="4.5" fill="#BEF264" />
        </svg>
      );

    case "docgenius":
      return (
        <svg
          viewBox="0 0 400 200"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <rect width="400" height="200" fill="#0B0D13" />
          {/* PDF document card */}
          <rect
            x="36"
            y="42"
            width="86"
            height="116"
            rx="8"
            fill="#141824"
            stroke="rgba(255,255,255,0.14)"
          />
          <rect x="50" y="60" width="42" height="6" rx="3" fill="#BEF264" fillOpacity="0.8" />
          <rect x="50" y="76" width="58" height="4" rx="2" fill="rgba(245,243,238,0.45)" />
          <rect x="50" y="86" width="52" height="4" rx="2" fill="rgba(161,166,179,0.3)" />
          <rect x="50" y="102" width="58" height="18" rx="4" fill="rgba(190,242,100,0.12)" stroke="rgba(190,242,100,0.45)" />
          <rect x="50" y="130" width="46" height="4" rx="2" fill="rgba(161,166,179,0.28)" />

          {/* Vector embedding connectors */}
          <path
            d="M122 100 H164 M122 78 C142 78, 144 100, 164 100 M122 122 C142 122, 144 100, 164 100"
            stroke="rgba(190,242,100,0.45)"
            strokeWidth="1.4"
          />

          {/* FAISS Vector Store node */}
          <rect
            x="164"
            y="68"
            width="82"
            height="64"
            rx="10"
            fill="#171B27"
            stroke="rgba(190,242,100,0.45)"
          />
          <text
            x="205"
            y="96"
            textAnchor="middle"
            fill="#BEF264"
            fontSize="11"
            fontFamily="monospace"
            fontWeight="600"
          >
            FAISS
          </text>
          <text
            x="205"
            y="112"
            textAnchor="middle"
            fill="#A1A6B3"
            fontSize="9"
            fontFamily="monospace"
          >
            RAG Index
          </text>

          <path d="M246 100 H282" stroke="rgba(190,242,100,0.5)" strokeWidth="1.4" />

          {/* Grounded answer card */}
          <rect
            x="282"
            y="50"
            width="84"
            height="100"
            rx="10"
            fill="rgba(190,242,100,0.07)"
            stroke="rgba(190,242,100,0.35)"
          />
          <circle cx="300" cy="70" r="6" fill="rgba(190,242,100,0.22)" stroke="#BEF264" strokeWidth="1.3" />
          <rect x="312" y="67" width="38" height="5" rx="2.5" fill="#BEF264" fillOpacity="0.85" />
          <rect x="294" y="88" width="58" height="4" rx="2" fill="rgba(245,243,238,0.5)" />
          <rect x="294" y="98" width="50" height="4" rx="2" fill="rgba(245,243,238,0.35)" />
          <rect x="294" y="114" width="46" height="16" rx="4" fill="#141824" stroke="rgba(255,255,255,0.12)" />
          <text x="317" y="125" textAnchor="middle" fill="#A1A6B3" fontSize="8" fontFamily="monospace">
            Q&amp;A · Quiz
          </text>
        </svg>
      );
  }
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  if (project.image) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/8 bg-background">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/8 bg-[#0B0D13]">
      <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]">
        <VisualArtwork type={project.visualType} />
      </div>
    </div>
  );
}
