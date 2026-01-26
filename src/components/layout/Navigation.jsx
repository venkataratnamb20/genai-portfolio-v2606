import { useState, useEffect } from 'react';
import { useSettings } from '../../hooks/useConfig';

export function Navigation({ isMobile = false, onItemClick }) {
  const settings = useSettings();
  const [activeSection, setActiveSection] = useState('');

  // Get enabled sections from settings
  const sections = settings?.layout?.sections
    ?.filter(section => section.enabled)
    .sort((a, b) => a.order - b.order) || [];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once on mount

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const handleClick = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    if (onItemClick) onItemClick();
  };

  const linkClass = (sectionId) => {
    const baseClass = 'transition-colors duration-300 font-medium';
    const isActive = activeSection === sectionId;

    if (isMobile) {
      return `${baseClass} block py-3 px-4 rounded-lg ${
        isActive
          ? 'bg-primary text-white'
          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
      }`;
    }

    return `${baseClass} ${
      isActive
        ? 'text-primary dark:text-primary-400'
        : 'text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary-400'
    }`;
  };

  return (
    <nav className={isMobile ? 'flex flex-col space-y-1' : 'flex items-center space-x-8'}>
      {sections.map(section => (
        <button
          key={section.id}
          onClick={() => handleClick(section.id)}
          className={linkClass(section.id)}
        >
          {section.title}
        </button>
      ))}
    </nav>
  );
}
