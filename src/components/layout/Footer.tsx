import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone, User } from 'lucide-react';
import { BRAND, NAV_LINKS, SERVICES } from '../../data/siteData';
import { BrandLogo } from '../common/BrandLogo';

const CURRENT_YEAR = 2027;

export function Footer() {
  const year = CURRENT_YEAR;

  return (
    <footer className="relative border-t border-[#8CCCEB]/50 bg-[#EFF8FD] text-[#171717]">
      <div className="arch-grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative w-full px-4 py-12 sm:px-6 sm:py-14 lg:px-8 xl:px-12 2xl:px-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo size="lg" framed />
            </Link>
            <div className="space-y-1">
              <p className="font-[family-name:var(--font-display)] text-base font-extrabold tracking-[0.04em] text-[#171717] sm:text-lg">
                {BRAND.legalName}
              </p>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#2D3748]">
                SPACES CRAFTED FOR A BETTER TOMORROW.
              </p>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#4A5568]">
              End-to-end interior solutions covering design, planning, procurement,
              execution, installation, and project handover across IT campuses,
              corporate, specialized laboratory, and residential environments.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="h-2.5 w-8 rounded-full bg-[#BFE5FA]" aria-hidden="true" />
              <span className="h-2.5 w-5 rounded-full bg-[#8CCCEB]" aria-hidden="true" />
              <span className="h-2.5 w-3 rounded-full bg-[#A60000]" aria-hidden="true" />
              <span className="h-2.5 w-3 rounded-full bg-[#F5CE22]" aria-hidden="true" />
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 text-[#171717]/80 transition-colors hover:text-[#171717] hover:underline decoration-[#8CCCEB] decoration-2 underline-offset-4"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-1 font-semibold text-[#A60000] transition-colors hover:text-[#171717]"
                >
                  <span>Get a Quote</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-start gap-2 text-[#171717]/80 transition-colors hover:text-[#171717] hover:underline decoration-[#8CCCEB] decoration-2 underline-offset-4"
                  >
                    <span className="font-mono text-[11px] font-semibold text-[#4A5568] pt-0.5">
                      {service.index}
                    </span>
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]">
              Contact &amp; Socials
            </h2>
            <div className="space-y-3 text-sm text-[#4A5568]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#171717]" aria-hidden="true" />
                <span>{BRAND.contactPlaceholders.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-[#171717]" aria-hidden="true" />
                <span className="font-medium text-[#171717]">
                  {BRAND.contactPlaceholders.contactName}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#171717]" aria-hidden="true" />
                <a
                  href={BRAND.contactPlaceholders.phoneHref}
                  className="transition-colors hover:text-[#171717] hover:underline decoration-[#8CCCEB] decoration-2 underline-offset-4"
                >
                  {BRAND.contactPlaceholders.phone}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#171717]" aria-hidden="true" />
                <a
                  href={BRAND.contactPlaceholders.emailHref}
                  className="break-all transition-colors hover:text-[#171717] hover:underline decoration-[#8CCCEB] decoration-2 underline-offset-4"
                >
                  {BRAND.contactPlaceholders.email}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[#4A5568]">
                Social Channels
              </p>
              <div className="flex flex-wrap gap-2">
                {BRAND.contactPlaceholders.socials.map((social) => (
                  <Link
                    key={social.name}
                    to="/contact"
                    title={social.handle}
                    className="rounded-full border border-[#8CCCEB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#171717] transition-colors hover:bg-[#BFE5FA]"
                  >
                    {social.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#8CCCEB]/55 pt-8 text-xs text-[#4A5568] sm:flex-row sm:items-center">
          <p>
            &copy; {year} {BRAND.legalName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-[#4A5568]">
            TURNKEY INTERIOR SOLUTIONS &bull; CHENNAI, INDIA
          </p>
        </div>
      </div>
    </footer>
  );
}
