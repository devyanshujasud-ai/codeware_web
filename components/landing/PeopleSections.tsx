import { LEADERSHIP, type ClubPerson } from '@/lib/data/people';
import CoreTeamStrip from './CoreTeamStrip';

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

function PeopleCards({ people }: { people: ClubPerson[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {people.map((person) => (
        <article
          key={person.id}
          className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.22)]"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{person.role}</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">{person.name}</h3>
          {person.department && <p className="mt-2 text-sm text-white/60">{person.department}</p>}
        </article>
      ))}
    </div>
  );
}

function PeopleEmptyState({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] via-white/[0.025] to-transparent p-7 sm:p-10">
      <span aria-hidden="true" className="pointer-events-none absolute -right-4 -top-16 select-none font-display text-[9rem] font-black leading-none text-white/[0.025] sm:text-[13rem]">
        CW
      </span>
      <div className="relative max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">{label}</p>
        <h3 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">{title}</h3>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">{description}</p>
      </div>
    </div>
  );
}

export default function PeopleSections() {
  return (
    <>
      <CoreTeamStrip />
      <section id="leadership" className="px-4 sm:px-6 lg:px-10 py-14 sm:py-20 md:py-28 bg-[#09090b]">
        <div className="max-w-7xl mx-auto">
          <LeadershipHeader />
          {LEADERSHIP.length > 0 ? (
            <PeopleCards people={LEADERSHIP} />
          ) : (
            <PeopleEmptyState
              label="Faculty and club guidance"
              title="Leadership details are coming soon."
              description="Confirmed faculty and club leadership information will be shared here."
            />
          )}
        </div>
      </section>
    </>
  );
}
