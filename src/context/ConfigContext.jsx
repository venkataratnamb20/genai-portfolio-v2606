import { createContext, useState, useEffect } from 'react';
import { loadAllConfigs, validateProfile, validateSettings } from '../utils/configLoader';

export const ConfigContext = createContext(null);

export function ConfigProvider({ children }) {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadConfigs() {
      try {
        setLoading(true);
        const { profile, settings } = await loadAllConfigs();

        // Validate configs
        const profileValid = validateProfile(profile);
        const settingsValid = validateSettings(settings);

        if (!profileValid || !settingsValid) {
          throw new Error('Configuration validation failed');
        }

        setConfig({ profile, settings });
        setError(null);
      } catch (err) {
        console.error('Failed to load configurations:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadConfigs();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-900">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400">Loading configuration...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-900">
        <div className="text-center max-w-md px-4">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-2">
            Configuration Error
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            Failed to load configuration files. Please check your YAML files.
          </p>
          <code className="block bg-slate-100 dark:bg-slate-800 p-4 rounded text-sm text-left text-red-600 dark:text-red-400">
            {error}
          </code>
        </div>
      </div>
    );
  }

  return (
    <ConfigContext.Provider value={config}>
      {children}
    </ConfigContext.Provider>
  );
}
