import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  KINETIC_CHAR_DURATION,
  KINETIC_CHAR_STAGGER,
  KINETIC_EASE,
  KINETIC_WORD_STAGGER,
} from '../../utils/kinetic';

export interface KineticSegment {
  text: string;
  underline?: boolean;
  underlineColor?: string;
}

interface KineticHeadingProps {
  as?: 'h1' | 'h2' | 'h3';
  text?: string;
  segments?: KineticSegment[];
  className?: string;
  trigger?: 'mount' | 'inView';
  animate?: boolean;
  baseDelay?: number;
  id?: string;
}

export function KineticHeading({
  as = 'h2',
  text,
  segments,
  className = '',
  trigger = 'inView',
  animate = true,
  baseDelay = 0.06,
  id,
}: KineticHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const prefersReduced = useReducedMotion();
  const isInView = useInView(headingRef, { once: true, amount: 'some' });

  const shouldAnimate = animate && !prefersReduced;
  const isActive = !shouldAnimate || trigger === 'mount' || isInView;

  const resolvedSegments: KineticSegment[] =
    segments && segments.length > 0
      ? segments
      : text
        ? [{ text }]
        : [];

  const fullText = resolvedSegments.map((s) => s.text).join(' ');

  // Compute cumulative word offsets across segments so timing flows continuously
  const parsedSegments = resolvedSegments.reduce<
    {
      segment: KineticSegment;
      words: { word: string; wordDelay: number }[];
      endDelay: number;
      nextWordIndex: number;
    }[]
  >((acc, segment) => {
    const startIdx = acc.length > 0 ? acc[acc.length - 1].nextWordIndex : 0;
    const rawWords = segment.text.trim().split(/\s+/).filter(Boolean);
    const words = rawWords.map((word, i) => ({
      word,
      wordDelay: baseDelay + (startIdx + i) * KINETIC_WORD_STAGGER,
    }));
    const lastWord = words[words.length - 1];
    const lastCharCount = lastWord ? Array.from(lastWord.word).length : 0;
    const endDelay = lastWord
      ? lastWord.wordDelay + lastCharCount * KINETIC_CHAR_STAGGER + 0.38
      : baseDelay;

    acc.push({
      segment,
      words,
      endDelay,
      nextWordIndex: startIdx + rawWords.length,
    });
    return acc;
  }, []);

  const Tag = as;

  const renderWord = (
    word: string,
    wordDelay: number,
    isLastWordInHeading: boolean
  ) => {
    const chars = Array.from(word);
    return (
      <span
        key={`${word}-${wordDelay}`}
        className={`inline-block whitespace-nowrap ${isLastWordInHeading ? '' : 'mr-[0.26em]'}`}
      >
        {chars.map((char, charIdx) => (
          <motion.span
            key={`${word}-${charIdx}`}
            initial={
              shouldAnimate
                ? { opacity: 0, y: 14, x: -4, filter: 'blur(8px)' }
                : false
            }
            animate={
              isActive
                ? { opacity: 1, y: 0, x: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 14, x: -4, filter: 'blur(8px)' }
            }
            transition={{
              duration: KINETIC_CHAR_DURATION,
              delay: shouldAnimate && isActive ? wordDelay + charIdx * KINETIC_CHAR_STAGGER : 0,
              ease: KINETIC_EASE,
            }}
            className="inline-block will-change-[transform,opacity,filter]"
          >
            {char}
          </motion.span>
        ))}
      </span>
    );
  };

  return (
    <Tag ref={headingRef} id={id} aria-label={fullText} className={className}>
      <span aria-hidden="true">
        {parsedSegments.map((group, groupIdx) => {
          const isLastGroup = groupIdx === parsedSegments.length - 1;
          const underlineColor = group.segment.underlineColor ?? '#8CCCEB';

          if (group.segment.underline) {
            return (
              <span
                key={`${group.segment.text}-${groupIdx}`}
                className={`relative inline-block pb-1.5 ${isLastGroup ? '' : 'mr-[0.26em]'}`}
              >
                {group.words.map((w, wIdx) =>
                  renderWord(
                    w.word,
                    w.wordDelay,
                    wIdx === group.words.length - 1
                  )
                )}
                <motion.span
                  aria-hidden="true"
                  initial={shouldAnimate ? { scaleX: 0 } : false}
                  animate={isActive ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: shouldAnimate && isActive ? group.endDelay : 0,
                    ease: KINETIC_EASE,
                  }}
                  style={{ backgroundColor: underlineColor }}
                  className="absolute bottom-0.5 left-0 right-0 h-[5px] origin-left rounded-full"
                />
              </span>
            );
          }

          return (
            <span key={`${group.segment.text}-${groupIdx}`}>
              {group.words.map((w, wIdx) =>
                renderWord(
                  w.word,
                  w.wordDelay,
                  isLastGroup && wIdx === group.words.length - 1
                )
              )}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
