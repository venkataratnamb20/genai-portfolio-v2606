import { useState } from 'react';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { SimpleBadge } from '../ui/SkillBadge';
import { Button } from '../ui/Button';
import { useProfile } from '../../hooks/useConfig';

export function Projects() {
  const profile = useProfile();
  const { projects } = profile;
  const [showAll, setShowAll] = useState(false);

  const featuredProjects = projects?.filter(p => p.featured) || [];
  const displayedProjects = showAll ? projects : featuredProjects;

  return (
    <Section id="projects" background="alt">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="heading-2 text-slate-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="text-slate-600 dark:text-slate-400 mt-4 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and experience.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {displayedProjects?.map((project, index) => (
            <Card key={index} className="overflow-hidden">
              {/* Project Image */}
              {project.image && (
                <div className="h-48 overflow-hidden bg-slate-200 dark:bg-slate-700">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/600x400/3b82f6/ffffff?text=${encodeURIComponent(project.title)}`;
                    }}
                  />
                </div>
              )}

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies?.map((tech, techIndex) => (
                    <SimpleBadge key={techIndex}>
                      {tech}
                    </SimpleBadge>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary-400 transition-colors"
                    >
                      <FiGithub className="w-5 h-5" />
                      <span className="text-sm font-medium">Code</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary-400 transition-colors"
                    >
                      <FiExternalLink className="w-5 h-5" />
                      <span className="text-sm font-medium">Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Show All Button */}
        {projects && projects.length > featuredProjects.length && (
          <div className="text-center">
            <Button
              onClick={() => setShowAll(!showAll)}
              variant="outline"
            >
              {showAll ? 'Show Featured Only' : 'Show All Projects'}
            </Button>
          </div>
        )}
      </div>
    </Section>
  );
}
