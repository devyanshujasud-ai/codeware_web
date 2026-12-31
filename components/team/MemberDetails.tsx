'use client';

import { useRef } from 'react';
import { X } from 'lucide-react';
import type { TeamMember } from '@/lib/types';

// Use the template's yellow callout for long project descriptions.
export default function MemberDetails({ member }: { member: TeamMember }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const project = member.project;
  const label = project ? 'View project' : 'View profile';
  const titleId = `${member.id}-title`;

  return (
    <>
      <button
        type="button"
        aria-label={`${label} for ${member.name}`}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="cursor-pointer text-right font-mono font-black uppercase tracking-tight text-[clamp(0.46rem,3.5cqw,0.72rem)] hover:underline after:absolute after:inset-0"
      >
        {label} ↗
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        data-lenis-prevent
        className="fixed m-auto w-[calc(100%_-_2rem)] max-w-md max-h-[85dvh] overflow-y-auto overscroll-contain rounded-2xl border-[3px] border-[#0e1713] bg-yellow-300 p-6 text-[#0e1713] shadow-[6px_6px_0px_#0e1713] backdrop:bg-black/75 select-text"
      >
        <form method="dialog" className="float-right ml-3">
          <button className="flex size-8 cursor-pointer items-center justify-center rounded-full border-2 border-[#0e1713] bg-white" aria-label="Close details">
            <X size={18} aria-hidden />
          </button>
        </form>
        <h3 id={titleId} className="text-xl font-black leading-tight">{member.name}</h3>
        <p className="mt-1 text-sm font-bold">{member.role}</p>
        <p className="mt-1 text-sm">{member.branch} · {member.year} · {member.domain}</p>
        {member.languages && <p className="mt-2 text-sm"><strong>Languages</strong> · {member.languages}</p>}
        {project && (
          <div className="mt-4 border-t-2 border-[#0e1713] pt-4">
            <h4 className="font-black leading-tight">{project.name}</h4>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed">{project.description}</p>
            {project.technologies && (
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed">
                <strong>Technologies</strong> · {project.technologies}
              </p>
            )}
            {project.repository && (
              <a className="mt-4 inline-block text-sm font-black underline underline-offset-4" href={project.repository} target="_blank" rel="noopener noreferrer">
                View on GitHub ↗
              </a>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
