import {
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiMail,
  FiExternalLink
} from 'react-icons/fi';
import { useProfile } from '../../hooks/useConfig';

const iconMap = {
  github: FiGithub,
  linkedin: FiLinkedin,
  twitter: FiTwitter,
  email: FiMail,
};

export function Footer() {
  const profile = useProfile();
  const currentYear = new Date().getFullYear();

  const getIcon = (iconName) => {
    const Icon = iconMap[iconName?.toLowerCase()] || FiExternalLink;
    return <Icon className="w-5 h-5" />;
  };

  return (
    <footer className="bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-3">
              {profile?.personal?.name}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              {profile?.personal?.title}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-3">
              Quick Links
            </h3>
            <div className="flex flex-col space-y-2">
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary-400 text-sm text-left transition-colors"
              >
                Projects
              </button>
              <button
                onClick={() => document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary-400 text-sm text-left transition-colors"
              >
                Blog
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary-400 text-sm text-left transition-colors"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-3">
              Connect
            </h3>
            <div className="flex space-x-4">
              {profile?.social?.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                  aria-label={link.name}
                >
                  {getIcon(link.icon)}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700 text-center">
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            {currentYear} {profile?.personal?.name}. Built with React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
