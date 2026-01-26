import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { useProfile } from '../../hooks/useConfig';
import { FiMapPin, FiMail, FiPhone } from 'react-icons/fi';

export function About() {
  const profile = useProfile();
  const { personal, education } = profile;

  return (
    <Section id="about" background="alt">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="heading-2 text-slate-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        {/* Bio */}
        <div className="mb-12">
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed text-center">
            {personal?.bio}
          </p>
        </div>

        {/* Contact Info */}
        <Card className="p-6 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {personal?.location && (
              <div className="flex items-center space-x-3">
                <FiMapPin className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-slate-700 dark:text-slate-300">
                  {personal.location}
                </span>
              </div>
            )}
            {personal?.email && (
              <div className="flex items-center space-x-3">
                <FiMail className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href={`mailto:${personal.email}`}
                  className="text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary-400 transition-colors"
                >
                  {personal.email}
                </a>
              </div>
            )}
            {personal?.phone && (
              <div className="flex items-center space-x-3">
                <FiPhone className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href={`tel:${personal.phone}`}
                  className="text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary-400 transition-colors"
                >
                  {personal.phone}
                </a>
              </div>
            )}
          </div>
        </Card>

        {/* Education */}
        {education && education.length > 0 && (
          <div>
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <Card key={index} className="p-6" hover={false}>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <h4 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h4>
                    <span className="text-sm text-primary font-medium">
                      {edu.year}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 mb-2">
                    {edu.institution}
                  </p>
                  {edu.description && (
                    <p className="text-sm text-slate-500 dark:text-slate-500">
                      {edu.description}
                    </p>
                  )}
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}
