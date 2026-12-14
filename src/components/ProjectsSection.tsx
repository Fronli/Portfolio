import { ArrowUpRight, Github, Server } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { MediaPlaceholder } from './MediaPlaceholder';
import { SectionDivider } from './SectionDivider';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

function ProjectActionBar({ project }: { project: ProjectItem }) {
  // Conditional Link Handling: when url is null, never render a broken href="#"
  if (!project.url) {
    return (
      <div className="flex items-center justify-between pt-3.5 border-t border-white/[0.06]">
        <span className="inline-flex items-center gap-2 micro-label text-[#777777] select-none">
          <Server className="w-3.5 h-3.5 text-[#EA5826]" strokeWidth={1.5} />
          <span>{project.statusLabel ?? 'SELF-HOSTED INFRASTRUCTURE'}</span>
        </span>
      </div>
    );
  }

  const isRepo = project.urlKind === 'repo';

  return (
    <div className="flex items-center justify-between pt-3.5 border-t border-white/[0.06]">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-1.5 micro-label font-semibold text-[#EA5826] hover:text-[#F5F5F5] transition-colors duration-200"
      >
        <span>{isRepo ? 'VIEW REPOSITORY' : 'VIEW PROJECT'}</span>
        <ArrowUpRight
          className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.75}
        />
      </a>

      {isRepo && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} on GitHub`}
          className="w-8 h-8 rounded-lg bg-[#1D1D1D] hover:bg-[#252525] border border-white/[0.08] hover:border-white/[0.18] flex items-center justify-center text-[#A1A1A1] hover:text-[#F5F5F5] transition-colors duration-200"
        >
          <Github className="w-4 h-4" strokeWidth={1.5} />
        </a>
      )}
    </div>
  );
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [leadProject, ...secondaryProjects] = projects;

  return (
    <section id="projects" className="space-y-5 scroll-mt-10" aria-label="Featured Projects">
      <SectionDivider leftLabel="FEATURED PROJECTS" rightLabel="SELECTED WORK" />

      {/* Lead Featured Project Card (Wide 12-column Bento Layout) */}
      {leadProject && (
        <article className="bento-card p-5 sm:p-6 md:p-7 transition-colors duration-200 ease-out hover:border-white/[0.12]">
          <div className="flex items-center justify-between mb-4">
            <span className="micro-label text-[#666666]">FEATURED</span>
            <span className="micro-label text-[#555555]">01</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
            <div className="md:col-span-7 min-w-0">
              <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/[0.08] bg-[#111111]">
                <MediaPlaceholder
                  bannerPath={leadProject.banner}
                  alt={leadProject.title}
                  label={leadProject.title}
                  category={leadProject.category}
                  projectId={leadProject.id}
                />
              </div>
            </div>

            <div className="md:col-span-5 min-w-0 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <p className="micro-label text-[#777777]">{leadProject.category}</p>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-[-0.03em] text-[#F5F5F5] leading-tight">
                  {leadProject.title}
                </h2>
                <p className="text-sm text-[#8A8A8A] leading-relaxed">
                  {leadProject.description}
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="micro-label text-[#555555]">STACK</p>
                  <div className="flex flex-wrap gap-1.5">
                    {leadProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-md bg-[#202020] border border-white/[0.06] text-[#C8C8C8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <ProjectActionBar project={leadProject} />
              </div>
            </div>
          </div>
        </article>
      )}

      {/* Secondary Featured Projects (2-Column Bento Row) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {secondaryProjects.map((project, index) => {
          const bannerFrame = (
            <div className="aspect-video rounded-xl overflow-hidden border border-white/[0.07] bg-[#111111]">
              <MediaPlaceholder
                bannerPath={project.banner}
                alt={project.title}
                label={project.title}
                category={project.category}
                projectId={project.id}
                className={
                  project.url
                    ? 'transition-transform duration-300 ease-out group-hover/media:scale-[1.02]'
                    : ''
                }
              />
            </div>
          );

          return (
            <article
              key={project.id}
              className="bento-card p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors duration-200 ease-out hover:border-white/[0.14]"
            >
              <div className="space-y-5">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/media block focus:outline-none"
                    aria-label={`Open ${project.title}`}
                  >
                    {bannerFrame}
                  </a>
                ) : (
                  bannerFrame
                )}

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="micro-label text-[#777777] truncate">
                      {project.category}
                    </span>
                    <span className="micro-label text-[#555555] shrink-0">
                      {String(index + 2).padStart(2, '0')}
                    </span>
                  </div>

                  {project.url ? (
                    <h3 className="text-lg sm:text-xl font-bold tracking-[-0.025em] text-[#F5F5F5]">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#EA5826] transition-colors duration-200"
                      >
                        {project.title}
                      </a>
                    </h3>
                  ) : (
                    <h3 className="text-lg sm:text-xl font-bold tracking-[-0.025em] text-[#F5F5F5]">
                      {project.title}
                    </h3>
                  )}

                  <p className="text-sm text-[#8A8A8A] leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-md bg-[#202020] border border-white/[0.06] text-[#C8C8C8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ProjectActionBar project={project} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
