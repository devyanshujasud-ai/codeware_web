'use client';

import LeadershipPortrait from './LeadershipPortrait';
import Link from 'next/link';
import { MENTOR, PRESIDENT } from '@/lib/data/people';
import CoreTeamStrip from './CoreTeamStrip';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/hooks/useGSAPAnimation';

function LeadershipHeader() {
  return (
    <div className="leadership-header text-center mb-8 md:mb-14">
      {/* Decorative line */}
      <div className="flex items-center justify-center gap-4 mb-5">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#00D4FF]/40" />
        <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#00D4FF]/50">
          Codeware · YCCE
        </span>
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00D4FF]/40" />
      </div>

      {/* Main Heading */}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
        <span className="text-white">Our </span>
        <span
          style={{
            background: 'linear-gradient(135deg, #00D4FF, #0099CC, #00D4FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Leadership
        </span>
      </h2>

      <p className="mt-4 text-[#A1A6B4] text-sm md:text-base max-w-md mx-auto leading-relaxed">
        Visionaries driving innovation, collaboration, and technical excellence
      </p>
    </div>
  );
}

function LeadershipCard({ person }: { person: typeof MENTOR | typeof PRESIDENT }) {
  const { name, role, image, socials } = person;
  const isMentor = 'interests' in person;
  const tags = isMentor
    ? ['Research', 'Guidance', 'Innovation', 'Mentorship', 'Technology', 'Academia']
    : [person.domain, ...person.languages.split(', '), person.project.name];

  return (
    <div
      className="leader-card group relative flex flex-col overflow-hidden rounded-[20px] sm:rounded-[24px] md:rounded-[32px] border border-white/[0.06] w-full"
      style={{
        background: 'linear-gradient(155deg, #111315 0%, #0c0d0f 50%, #101214 100%)',
        minHeight: 'clamp(420px, 60vw, 680px)',
      }}
    >
      <div className="relative z-30 px-4 sm:px-6 md:px-10 pt-4 sm:pt-6 md:pt-8">
        <div className="flex flex-wrap items-center gap-2 md:gap-3 text-[8px] sm:text-[9px] md:text-[10px] uppercase tracking-[0.25em] text-[#A1A6B4]/60">
          {tags.map((tag, i) => (
            <span key={tag} className="flex items-center gap-2 md:gap-3 shrink-0">
              <span className="hover:text-[#00D4FF]/70 transition-colors duration-300 cursor-default">{tag}</span>
              {i !== tags.length - 1 && (
                <span className="text-[#00D4FF]/30">•</span>
              )}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-30 px-4 sm:px-6 md:px-10 mt-5 sm:mt-6 md:mt-10 flex flex-col md:flex-row justify-between items-start gap-2 md:gap-4">
        <div>
          <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-[2.2rem] font-bold text-[#F1F3F5] tracking-tight leading-tight">
            {isMentor ? name : (
              <Link href={`/team#${person.id}`} className="hover:text-primary">{name}</Link>
            )}
          </h3>
          <p className="text-[#A1A6B4] text-xs sm:text-sm md:text-[15px] mt-1">
            {role}
          </p>
        </div>

        <div className="text-left md:text-right max-w-[220px]">
          <p className="text-[#A1A6B4]/80 text-xs sm:text-sm leading-relaxed">
            {isMentor ? person.department : `${person.branch}, ${person.year} Year`}
          </p>
        </div>
      </div>

      <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="text-[70px] sm:text-[100px] md:text-[170px] lg:text-[210px] font-black tracking-tight leading-none uppercase"
          style={{
            color: 'transparent',
            WebkitTextStroke: '1.5px rgba(255,255,255,0.10)',
          }}
        >
          {isMentor ? 'MENTOR' : 'LEADER'}
        </span>
      </div>

      <LeadershipPortrait variant={isMentor ? 'mentor' : 'president'} src={image} name={name} />

      <div className="relative mt-auto bg-gradient-to-t from-[#0c0d0f] via-[#0c0d0f]/90 to-transparent lg:pt-20 z-30 px-4 sm:px-6 md:px-10 pb-4 sm:pb-6 md:pb-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-3 md:gap-4 mb-3 md:mb-5">
          <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-[#A1A6B4]">
            {'github' in socials && (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="w-[5px] h-[5px] sm:w-[6px] sm:h-[6px] rounded-full bg-[#00D4FF]/50" />
                <a className="hover:text-primary" href={socials.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              </div>
            )}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="w-[5px] h-[5px] sm:w-[6px] sm:h-[6px] rounded-full bg-[#00D4FF]/30" />
              <a className="hover:text-primary" href={socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            </div>
          </div>

          <h4 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight leading-none text-[#F1F3F5]/90">
            {isMentor ? 'Club Mentor' : 'Club President'}
          </h4>
        </div>

        <div className="relative border-t border-white/[0.08] pt-3 md:pt-4">
          <p className="text-[#A1A6B4] text-[11px] sm:text-xs md:text-[13px] leading-relaxed max-w-3xl">
            {isMentor ? (
              <>
                <span className="mr-2 font-bold text-primary">Research interests</span>
                {person.interests.join(' · ')}
              </>
            ) : (
              <>
                <a href={person.project.repository} target="_blank" rel="noopener noreferrer" className="mr-2 font-bold text-primary hover:underline">
                  {person.project.name} ↗
                </a>
                {person.project.description}
              </>
            )}
          </p>
        </div>
      </div>

      <div
        className="absolute inset-0 rounded-[20px] sm:rounded-[24px] md:rounded-[32px] pointer-events-none z-40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          border: '1px solid rgba(0,212,255,0.12)',
          boxShadow: 'inset 0 0 60px rgba(0,212,255,0.02)',
        }}
      />
    </div>
  );
}

function LeadershipSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.from('.leader-card', {
      opacity: 0,
      y: 80,
      duration: 1.2,
      stagger: 0.3,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
      },
    });

    gsap.from('.leadership-header', {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 85%',
      },
    });
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      id="leadership"
      className="px-4 sm:px-6 lg:px-10 py-14 sm:py-20 md:py-28 bg-[#09090b]"
    >
      <div className="max-w-7xl mx-auto">
        <LeadershipHeader />

        <div className="flex flex-col gap-6 sm:gap-8 md:gap-10">
          <LeadershipCard person={MENTOR} />
          <LeadershipCard person={PRESIDENT} />
        </div>
      </div>
    </section>
  );
}

export default function PeopleSections() {
  return (
    <>
      <CoreTeamStrip />
      <LeadershipSection />
    </>
  );
}
