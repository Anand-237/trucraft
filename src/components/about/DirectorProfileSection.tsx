import { motion, useReducedMotion } from 'framer-motion';
import { Award, Briefcase, GraduationCap, Mail, MessageCircle, Phone } from 'lucide-react';
import { DIRECTOR_PROFILE, MANAGING_DIRECTOR_PROFILE } from '../../data/siteData';
import { ClientLogoMarquee } from '../common/ClientLogoMarquee';
import { KineticHeading } from '../common/KineticHeading';
import { MagneticButton } from '../common/MagneticButton';
import { KINETIC_EASE } from '../../utils/kinetic';

export function DirectorProfileSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="director-profile"
      aria-labelledby="leadership-section-heading"
      className="relative overflow-hidden border-y border-[#8CCCEB]/35 bg-[#F7FAFC] py-14 sm:py-20 lg:py-24"
    >
      <div
        className="arch-grid-bg-fine pointer-events-none absolute inset-0 opacity-65"
        aria-hidden="true"
      />

      <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Shared Leadership Section Header */}
        <div className="mb-12 max-w-2xl space-y-3 sm:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8CCCEB]/65 bg-[#DFF2FC] px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#A60000]"
              aria-hidden="true"
            />
            {MANAGING_DIRECTOR_PROFILE.eyebrow}
          </span>

          <KineticHeading
            as="h2"
            id="leadership-section-heading"
            trigger="inView"
            segments={[
              { text: 'Meet Our' },
              {
                text: 'Leadership',
                underline: true,
                underlineColor: '#8CCCEB',
              },
            ]}
            className="text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#171717] sm:text-4xl lg:text-[2.75rem]"
          />
        </div>

        {/* 1. Managing Director — Janakiraman V */}
        <article
          id="managing-director-profile"
          aria-labelledby="managing-director-name"
        >
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* LEFT SIDE: Portrait + Name & Designation */}
            <div className="lg:col-span-5">
              <motion.figure
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: KINETIC_EASE }}
                className="mx-auto w-full max-w-sm rounded-[28px] border border-[#8CCCEB]/65 bg-white p-3.5 shadow-[0_14px_36px_-18px_rgba(23,23,23,0.1)] lg:max-w-[400px]"
              >
                <motion.div
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { clipPath: 'inset(6% 0% 6% 0%)', opacity: 0.6 }
                  }
                  whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden rounded-[20px] bg-[#EFF8FD]"
                >
                  <img
                    src={MANAGING_DIRECTOR_PROFILE.photoSrc}
                    alt={MANAGING_DIRECTOR_PROFILE.photoAlt}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </motion.div>

                <figcaption className="mt-3.5 rounded-[16px] bg-[#EFF8FD] px-5 py-4 text-center">
                  <p className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#171717]">
                    {MANAGING_DIRECTOR_PROFILE.fullName}
                  </p>
                  <p className="mt-1 text-xs font-medium leading-snug text-[#4A5568] sm:text-sm">
                    {MANAGING_DIRECTOR_PROFILE.designation}
                  </p>
                  <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2D3748]">
                    {MANAGING_DIRECTOR_PROFILE.credentialsLine}
                  </p>
                  <div
                    className="mx-auto mt-3 flex h-[2.5px] w-16 overflow-hidden rounded-full"
                    aria-hidden="true"
                  >
                    <span className="h-full w-1/3 bg-[#A60000]" />
                    <span className="h-full w-1/3 bg-[#F5CE22]" />
                    <span className="h-full w-1/3 bg-[#8CCCEB]" />
                  </div>
                </figcaption>
              </motion.figure>
            </div>

            {/* RIGHT SIDE: Name, Designation, Credentials, Biography, Areas of Expertise */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.08, ease: KINETIC_EASE }}
                className="flex flex-col gap-4 border-b border-[#8CCCEB]/45 pb-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3
                    id="managing-director-name"
                    className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#171717] sm:text-[1.75rem]"
                  >
                    {MANAGING_DIRECTOR_PROFILE.fullName}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#4A5568] sm:text-base">
                    {MANAGING_DIRECTOR_PROFILE.designation}
                  </p>
                  <p className="mt-1.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#2D3748]">
                    {MANAGING_DIRECTOR_PROFILE.credentialsLine}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 sm:shrink-0 sm:flex-nowrap">
                  <div className="inline-flex items-center gap-3 rounded-2xl border border-[#8CCCEB]/75 bg-[#EFF8FD] px-4 py-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8CCCEB]/60 bg-white text-[#171717]"
                      aria-hidden="true"
                    >
                      <GraduationCap className="h-5 w-5 text-[#A60000]" />
                    </div>
                    <div className="leading-tight">
                      <p className="font-[family-name:var(--font-display)] text-lg font-extrabold tracking-tight text-[#171717]">
                        {MANAGING_DIRECTOR_PROFILE.qualification}
                      </p>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4A5568]">
                        Qualification
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-3 rounded-2xl border border-[#8CCCEB]/75 bg-[#EFF8FD] px-4 py-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8CCCEB]/60 bg-white text-[#171717]"
                      aria-hidden="true"
                    >
                      <Briefcase className="h-5 w-5 text-[#A60000]" />
                    </div>
                    <div className="leading-tight">
                      <p className="font-[family-name:var(--font-display)] text-lg font-extrabold tracking-tight text-[#171717]">
                        {MANAGING_DIRECTOR_PROFILE.experienceValue}
                      </p>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4A5568]">
                        {MANAGING_DIRECTOR_PROFILE.experienceLabel}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Professional Biography */}
              <div className="space-y-4">
                {MANAGING_DIRECTOR_PROFILE.biography.map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.1 + idx * 0.07,
                      ease: KINETIC_EASE,
                    }}
                    className="text-base leading-[1.75] text-[#4A5568]"
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Areas of Expertise */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.18, ease: KINETIC_EASE }}
                className="rounded-[22px] border border-[#8CCCEB]/60 bg-white p-5 sm:p-6"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2D3748]">
                  Areas of Expertise
                </p>
                <ul className="mt-3.5 flex flex-wrap gap-2.5">
                  {MANAGING_DIRECTOR_PROFILE.areasOfExpertise.map((area) => (
                    <li
                      key={area}
                      className="rounded-full border border-[#8CCCEB]/65 bg-[#EFF8FD] px-3.5 py-1.5 text-xs font-semibold text-[#171717] transition-colors duration-200 hover:border-[#8CCCEB] hover:bg-[#DFF2FC] sm:text-sm"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Direct Contact Card */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.22, ease: KINETIC_EASE }}
                className="rounded-[22px] border border-[#8CCCEB]/60 bg-white p-5 sm:p-6"
              >
                <div className="flex flex-col gap-5">
                  <div className="space-y-1">
                    <p className="font-[family-name:var(--font-display)] text-base font-bold text-[#171717]">
                      {MANAGING_DIRECTOR_PROFILE.fullName}
                    </p>
                    <p className="text-xs font-medium text-[#4A5568] sm:text-sm">
                      {MANAGING_DIRECTOR_PROFILE.designation}
                    </p>
                    <p className="pt-1 font-mono text-sm font-semibold text-[#171717]">
                      Phone:{' '}
                      <a
                        href={MANAGING_DIRECTOR_PROFILE.phoneHref}
                        className="underline decoration-[#8CCCEB] underline-offset-4 transition-colors hover:decoration-[#171717]"
                      >
                        {MANAGING_DIRECTOR_PROFILE.phoneDisplay}
                      </a>
                    </p>
                    <p className="font-mono text-sm font-semibold text-[#171717] break-all">
                      Email:{' '}
                      <a
                        href={MANAGING_DIRECTOR_PROFILE.emailHref}
                        className="underline decoration-[#8CCCEB] underline-offset-4 transition-colors hover:decoration-[#171717]"
                      >
                        {MANAGING_DIRECTOR_PROFILE.email}
                      </a>
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <MagneticButton
                      href={MANAGING_DIRECTOR_PROFILE.phoneHref}
                      variant="primary"
                      className="w-full justify-center sm:w-auto"
                      ariaLabel={`Call ${MANAGING_DIRECTOR_PROFILE.fullName} at ${MANAGING_DIRECTOR_PROFILE.phoneDisplay}`}
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call Now</span>
                    </MagneticButton>
                    <MagneticButton
                      href={MANAGING_DIRECTOR_PROFILE.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      className="w-full justify-center sm:w-auto"
                      ariaLabel={`Contact ${MANAGING_DIRECTOR_PROFILE.fullName} on WhatsApp`}
                    >
                      <MessageCircle className="h-4 w-4 text-[#171717]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </MagneticButton>
                    <MagneticButton
                      href={MANAGING_DIRECTOR_PROFILE.emailHref}
                      variant="outline"
                      className="w-full justify-center sm:w-auto"
                      ariaLabel={`Email ${MANAGING_DIRECTOR_PROFILE.fullName} at ${MANAGING_DIRECTOR_PROFILE.email}`}
                    >
                      <Mail className="h-4 w-4 text-[#171717]" aria-hidden="true" />
                      <span>Email</span>
                    </MagneticButton>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Managing Director Experience Highlights */}
          <div className="mt-10 sm:mt-12">
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
              {MANAGING_DIRECTOR_PROFILE.experienceHighlights.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: KINETIC_EASE,
                  }}
                  className={`rounded-[20px] border border-[#8CCCEB]/60 bg-white p-5 transition-colors duration-200 hover:border-[#8CCCEB] hover:bg-[#EFF8FD]/60 ${
                    idx === 0 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <div
                    className={`mb-3 h-[3px] w-10 rounded-full ${
                      idx === 0 ? 'bg-[#F5CE22]' : 'bg-[#8CCCEB]'
                    }`}
                    aria-hidden="true"
                  />
                  <p className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#171717] sm:text-xl">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#4A5568] sm:text-sm">
                    {item.subtitle}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </article>

        {/* Architectural Divider Between Leadership Profiles */}
        <div
          className="my-14 border-t border-[#8CCCEB]/55 sm:my-20 lg:my-24"
          role="separator"
          aria-hidden="true"
        />

        {/* 2. Director — Rajibalochan Swain */}
        <article
          id="director-turnkey-profile"
          aria-labelledby="director-turnkey-name"
        >
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* LEFT SIDE: Portrait + Name & Designation */}
            <div className="lg:col-span-5">
              <motion.figure
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: KINETIC_EASE }}
                className="mx-auto w-full max-w-sm rounded-[28px] border border-[#8CCCEB]/65 bg-white p-3.5 shadow-[0_14px_36px_-18px_rgba(23,23,23,0.1)] lg:max-w-[400px]"
              >
                <motion.div
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { clipPath: 'inset(6% 0% 6% 0%)', opacity: 0.6 }
                  }
                  whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden rounded-[20px] bg-[#EFF8FD]"
                >
                  <img
                    src={DIRECTOR_PROFILE.photoSrc}
                    alt={DIRECTOR_PROFILE.photoAlt}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </motion.div>

                <figcaption className="mt-3.5 rounded-[16px] bg-[#EFF8FD] px-5 py-4 text-center">
                  <p className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#171717]">
                    {DIRECTOR_PROFILE.fullName}
                  </p>
                  <p className="mt-1 text-xs font-medium leading-snug text-[#4A5568] sm:text-sm">
                    {DIRECTOR_PROFILE.designation}
                  </p>
                  <div
                    className="mx-auto mt-3 flex h-[2.5px] w-16 overflow-hidden rounded-full"
                    aria-hidden="true"
                  >
                    <span className="h-full w-1/3 bg-[#A60000]" />
                    <span className="h-full w-1/3 bg-[#F5CE22]" />
                    <span className="h-full w-1/3 bg-[#8CCCEB]" />
                  </div>
                </figcaption>
              </motion.figure>
            </div>

            {/* RIGHT SIDE: Name, Designation, Experience, Biography, Contact */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.08, ease: KINETIC_EASE }}
                className="flex flex-col gap-4 border-b border-[#8CCCEB]/45 pb-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3
                    id="director-turnkey-name"
                    className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#171717] sm:text-[1.75rem]"
                  >
                    {DIRECTOR_PROFILE.fullName}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#4A5568] sm:text-base">
                    {DIRECTOR_PROFILE.designation}
                  </p>
                </div>

                <div className="inline-flex shrink-0 items-center gap-3 self-start rounded-2xl border border-[#8CCCEB]/75 bg-[#EFF8FD] px-4 py-3 sm:self-center">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8CCCEB]/60 bg-white text-[#171717]"
                    aria-hidden="true"
                  >
                    <Award className="h-5 w-5 text-[#A60000]" />
                  </div>
                  <div className="leading-tight">
                    <p className="font-[family-name:var(--font-display)] text-lg font-extrabold tracking-tight text-[#171717]">
                      {DIRECTOR_PROFILE.experienceValue}
                    </p>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4A5568]">
                      {DIRECTOR_PROFILE.experienceLabel}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Professional Biography */}
              <div className="space-y-4">
                {DIRECTOR_PROFILE.biography.map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.12 + idx * 0.08,
                      ease: KINETIC_EASE,
                    }}
                    className="text-base leading-[1.75] text-[#4A5568]"
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Areas of Expertise */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.18, ease: KINETIC_EASE }}
                className="rounded-[22px] border border-[#8CCCEB]/60 bg-white p-5 sm:p-6"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2D3748]">
                  Areas of Expertise
                </p>
                <ul className="mt-3.5 flex flex-wrap gap-2.5">
                  {DIRECTOR_PROFILE.areasOfExpertise.map((area) => (
                    <li
                      key={area.title}
                      title={area.description}
                      className="rounded-full border border-[#8CCCEB]/65 bg-[#EFF8FD] px-3.5 py-1.5 text-xs font-semibold text-[#171717] transition-colors duration-200 hover:border-[#8CCCEB] hover:bg-[#DFF2FC] sm:text-sm"
                    >
                      {area.title}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Direct Contact Card */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.2, ease: KINETIC_EASE }}
                className="rounded-[22px] border border-[#8CCCEB]/60 bg-white p-5 sm:p-6"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <p className="font-[family-name:var(--font-display)] text-base font-bold text-[#171717]">
                      {DIRECTOR_PROFILE.fullName}
                    </p>
                    <p className="text-xs font-medium text-[#4A5568] sm:text-sm">
                      {DIRECTOR_PROFILE.designation}
                    </p>
                    <p className="pt-1 font-mono text-sm font-semibold text-[#171717]">
                      Phone:{' '}
                      <a
                        href={DIRECTOR_PROFILE.phoneHref}
                        className="underline decoration-[#8CCCEB] underline-offset-4 transition-colors hover:decoration-[#171717]"
                      >
                        {DIRECTOR_PROFILE.phoneDisplay}
                      </a>
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 sm:shrink-0 sm:flex-row">
                    <MagneticButton
                      href={DIRECTOR_PROFILE.phoneHref}
                      variant="primary"
                      className="w-full justify-center sm:w-auto"
                      ariaLabel={`Call ${DIRECTOR_PROFILE.fullName} at ${DIRECTOR_PROFILE.phoneDisplay}`}
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call Now</span>
                    </MagneticButton>
                    <MagneticButton
                      href={DIRECTOR_PROFILE.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      className="w-full justify-center sm:w-auto"
                      ariaLabel={`Contact ${DIRECTOR_PROFILE.fullName} on WhatsApp`}
                    >
                      <MessageCircle className="h-4 w-4 text-[#171717]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </MagneticButton>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Director Experience Highlights */}
          <div className="mt-10 sm:mt-12">
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
              {DIRECTOR_PROFILE.experienceHighlights.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: KINETIC_EASE,
                  }}
                  className={`rounded-[20px] border border-[#8CCCEB]/60 bg-white p-5 transition-colors duration-200 hover:border-[#8CCCEB] hover:bg-[#EFF8FD]/60 ${
                    idx === 0 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <div
                    className={`mb-3 h-[3px] w-10 rounded-full ${
                      idx === 0 ? 'bg-[#F5CE22]' : 'bg-[#8CCCEB]'
                    }`}
                    aria-hidden="true"
                  />
                  <p className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#171717] sm:text-xl">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#4A5568] sm:text-sm">
                    {item.subtitle}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Client Experience Logos — Dual-Lane Counter-Scrolling Marquee */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: KINETIC_EASE }}
            className="mt-12 border-t border-[#8CCCEB]/45 pt-10 sm:mt-14 sm:pt-12"
          >
            <div className="mb-7 text-center">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#4A5568]">
                Client Experience
              </span>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
                {DIRECTOR_PROFILE.clientsHeading}
              </h3>
            </div>

            <ClientLogoMarquee
              items={DIRECTOR_PROFILE.clients}
              ariaLabel={DIRECTOR_PROFILE.clientsHeading}
            />
          </motion.div>
        </article>
      </div>
    </section>
  );
}
