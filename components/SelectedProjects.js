import Link from 'next/link';
import MediaFrame from './MediaFrame';
import { SELECTED_PROJECTS } from '../lib/projects';

export default function SelectedProjects({ compact = false }) {
  const items = compact ? SELECTED_PROJECTS.slice(0, 3) : SELECTED_PROJECTS;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
        {items.map((project, idx) => (
          <article
            key={project.id}
            style={{ transitionDelay: `${idx * 70}ms` }}
            className="reveal rounded-md overflow-hidden bg-[#ffffff] dark:bg-[#131d18] border border-[#141c18]/15 dark:border-white/15 flex flex-col"
          >
            <MediaFrame
              src={project.image}
              alt={project.alt}
              ratio="16:9"
              sizes="(max-width: 768px) 100vw, 420px"
              badge={project.sector}
              caption={project.isPlaceholder ? 'Placeholder Slot' : undefined}
              className="rounded-none border-0"
            />

            <div className="p-5 flex flex-col flex-1 justify-between gap-4">
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-[0.12em] text-[#059669] dark:text-[#34d399]">
                  {project.province}
                </div>
                <h3 className="text-lg font-bold uppercase tracking-tight text-[#141c18] dark:text-white font-heading">
                  {project.title}
                </h3>
                <p className="text-sm text-[#141c18]/75 dark:text-white/75 leading-relaxed">
                  {project.scope}
                </p>
              </div>

              <div className="pt-3 border-t border-[#141c18]/10 dark:border-white/10 text-xs font-mono text-[#141c18]/80 dark:text-white/80">
                {project.outcome}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="text-center">
        <Link
          href="/contact"
          className="text-xs font-mono uppercase tracking-[0.2em] text-[#141c18] dark:text-white hover:text-[#d4891a] dark:hover:text-[#fbbf24] inline-flex items-center gap-2"
        >
          <span>Request Project References or Tender Dossier</span>
          <i className="ti ti-arrow-right" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
