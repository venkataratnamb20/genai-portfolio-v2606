import { FiDownload, FiArrowDown } from 'react-icons/fi';
import { Button } from '../ui/Button';
import { Section } from '../ui/Section';
import { useProfile } from '../../hooks/useConfig';

export function Hero() {
  const profile = useProfile();
  const { personal } = profile;

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Section id="hero" className="min-h-screen flex items-center pt-16">
      <div className="w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="heading-1 text-slate-900 dark:text-white mb-4 animate-fade-in">
              {personal?.name}
            </h1>
            <h2 className="text-2xl md:text-3xl lg:text-4xl text-primary dark:text-primary-400 font-semibold mb-6 animate-fade-in">
              {personal?.title}
            </h2>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl animate-fade-in">
              {personal?.bio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in">
              <Button onClick={scrollToProjects} size="lg">
                View Projects
              </Button>
              {personal?.resumeUrl && (
                <Button
                  variant="outline"
                  size="lg"
                  as="a"
                  href={personal.resumeUrl}
                  download
                >
                  <FiDownload className="mr-2" />
                  Download Resume
                </Button>
              )}
            </div>
          </div>

          {/* Profile Image */}
          {personal?.avatar && (
            <div className="flex-shrink-0 animate-fade-in">
              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/20 shadow-xl">
                  <img
                    src={personal.avatar}
                    alt={personal.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(personal.name)}&size=320&background=3b82f6&color=fff`;
                    }}
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute -z-10 top-4 left-4 w-full h-full rounded-full bg-primary/10"></div>
              </div>
            </div>
          )}
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-16 animate-bounce">
          <button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-slate-400 dark:text-slate-600 hover:text-primary dark:hover:text-primary-400 transition-colors"
            aria-label="Scroll down"
          >
            <FiArrowDown className="w-8 h-8" />
          </button>
        </div>
      </div>
    </Section>
  );
}
