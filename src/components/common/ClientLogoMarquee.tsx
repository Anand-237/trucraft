import { useState } from 'react';

export interface ClientLogoItem {
  name: string;
  logoSrc: string;
}

interface ClientLogoMarqueeProps {
  items: ClientLogoItem[];
  ariaLabel: string;
}

export function ClientLogoMarquee({ items, ariaLabel }: ClientLogoMarqueeProps) {
  const [pausedLeft, setPausedLeft] = useState(false);
  const [pausedRight, setPausedRight] = useState(false);

  const rightLaneItems = [...items.slice(3), ...items.slice(0, 3)];

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className="grid gap-4 overflow-hidden lg:grid-cols-2 lg:gap-8"
    >
      {/* Left Lane — scrolls smoothly left */}
      <div
        onMouseEnter={() => setPausedLeft(true)}
        onMouseLeave={() => setPausedLeft(false)}
        className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:overflow-x-auto"
      >
        <div
          style={{ animationPlayState: pausedLeft ? 'paused' : 'running' }}
          className="tc-mipl-marquee-left flex w-max"
        >
          {[0, 1].map((copyIdx) => (
            <div
              key={copyIdx}
              aria-hidden={copyIdx === 1 ? true : undefined}
              className="flex shrink-0 items-center"
            >
              {items.map((client) => (
                <div
                  key={`${client.name}-left-${copyIdx}`}
                  className="group flex min-w-[165px] items-center justify-center px-6 py-4 sm:min-w-[195px] sm:px-7"
                >
                  <img
                    src={client.logoSrc}
                    alt={`${client.name} logo`}
                    loading="lazy"
                    className="h-9 w-full max-w-[145px] object-contain opacity-95 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100 sm:h-10"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Right Lane — scrolls smoothly right (opposite direction) */}
      <div
        onMouseEnter={() => setPausedRight(true)}
        onMouseLeave={() => setPausedRight(false)}
        className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:overflow-x-auto"
      >
        <div
          style={{ animationPlayState: pausedRight ? 'paused' : 'running' }}
          className="tc-mipl-marquee-right flex w-max"
        >
          {[0, 1].map((copyIdx) => (
            <div
              key={copyIdx}
              aria-hidden={copyIdx === 1 ? true : undefined}
              className="flex shrink-0 items-center"
            >
              {rightLaneItems.map((client) => (
                <div
                  key={`${client.name}-right-${copyIdx}`}
                  className="group flex min-w-[165px] items-center justify-center px-6 py-4 sm:min-w-[195px] sm:px-7"
                >
                  <img
                    src={client.logoSrc}
                    alt={`${client.name} logo`}
                    loading="lazy"
                    className="h-9 w-full max-w-[145px] object-contain opacity-95 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100 sm:h-10"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
