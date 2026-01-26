import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { SkillBadge } from '../ui/SkillBadge';
import { useProfile } from '../../hooks/useConfig';

export function Skills() {
  const profile = useProfile();
  const { skills } = profile;

  return (
    <Section id="skills">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="heading-2 text-slate-900 dark:text-white mb-4">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills?.map((category, index) => (
            <Card key={index} className="p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6 flex items-center">
                <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                {category.category}
              </h3>
              <div className="space-y-4">
                {category.items?.map((skill, skillIndex) => (
                  <SkillBadge
                    key={skillIndex}
                    name={skill.name}
                    level={skill.level}
                    showLevel={true}
                  />
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
