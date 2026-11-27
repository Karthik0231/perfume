import { forwardRef } from 'react';

interface TideWavesProps {
  colors: [string, string, string];
  layerCount: 2 | 3;
  showBubbles: boolean;
}

const BUBBLE_SPECS = [
  { left: '12%', bottom: '12%', size: 6 },
  { left: '24%', bottom: '22%', size: 4 },
  { left: '36%', bottom: '8%', size: 8 },
  { left: '48%', bottom: '18%', size: 5 },
  { left: '61%', bottom: '14%', size: 7 },
  { left: '72%', bottom: '26%', size: 4 },
  { left: '84%', bottom: '10%', size: 6 },
  { left: '91%', bottom: '20%', size: 5 },
  { left: '18%', bottom: '32%', size: 5 },
  { left: '54%', bottom: '30%', size: 6 },
];

/**
 * Pre-rendered organic multi-layer SVG waves + rising sea-foam bubbles
 * animated purely via transform / opacity.
 */
export const TideWaves = forwardRef<HTMLDivElement, TideWavesProps>(
  ({ colors, layerCount, showBubbles }, ref) => {
    const [cCrest, cMid, cDeep] = colors;
    const layers = layerCount === 2 ? [cCrest, cDeep] : [cCrest, cMid, cDeep];

    return (
      <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
        {layers.map((fill, idx) => (
          <div
            key={idx}
            data-tide-layer={idx}
            className="absolute inset-x-[-8%] bottom-0 h-[128%] w-[116%] will-change-transform"
            style={{ transform: 'translate3d(0, 105%, 0)' }}
          >
            <svg
              viewBox="0 0 1440 200"
              preserveAspectRatio="none"
              className="block h-[14vh] w-full"
            >
              <path
                data-tide-path={idx}
                d="M0,96 C240,168 480,24 720,96 C960,168 1200,24 1440,96 L1440,200 L0,200 Z"
                fill={fill}
              />
            </svg>
            <div className="h-full w-full" style={{ backgroundColor: fill }} />
          </div>
        ))}

        {showBubbles && (
          <div data-tide-bubbles className="absolute inset-0">
            {BUBBLE_SPECS.map((b, i) => (
              <span
                key={i}
                data-tide-bubble={i}
                className="absolute rounded-full border border-[#F6F1E7]/35 bg-[#A3C4C7]/20 will-change-transform"
                style={{
                  left: b.left,
                  bottom: b.bottom,
                  width: b.size,
                  height: b.size,
                }}
              />
            ))}
          </div>
        )}
      </div>
    );
  }
);

TideWaves.displayName = 'TideWaves';
