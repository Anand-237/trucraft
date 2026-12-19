import { BRAND } from '../../data/siteData';

interface BrandLogoProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  framed?: boolean;
}

export function BrandLogo({ className = '', size = 'md', framed = false }: BrandLogoProps) {
  const heightClass =
    size === 'xs'
      ? 'h-8 sm:h-9'
      : size === 'sm'
        ? 'h-9 sm:h-10'
        : size === 'lg'
          ? 'h-14 sm:h-16'
          : 'h-10 sm:h-11';

  if (framed) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-xl bg-white px-3.5 py-2 shadow-xs border border-[#8CCCEB]/50 ${className}`}
      >
        <img
          src={BRAND.logoPath}
          alt="TRUCRAFT INTERIOR PRIVATE LIMITED — Spaces Crafted for a Better Tomorrow"
          className={`${heightClass} w-auto shrink-0 object-contain select-none`}
          draggable={false}
        />
      </span>
    );
  }

  return (
    <img
      src={BRAND.logoPath}
      alt="TRUCRAFT INTERIOR PRIVATE LIMITED — Spaces Crafted for a Better Tomorrow"
      className={`${heightClass} w-auto shrink-0 object-contain select-none ${className}`}
      draggable={false}
    />
  );
}
