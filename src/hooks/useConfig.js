import { useContext } from 'react';
import { ConfigContext } from '../context/ConfigContext';

/**
 * Custom hook to access configuration data
 * @returns {{profile: Object, settings: Object}}
 */
export function useConfig() {
  const config = useContext(ConfigContext);

  if (!config) {
    throw new Error('useConfig must be used within ConfigProvider');
  }

  return config;
}

/**
 * Custom hook to access profile data
 * @returns {Object} Profile configuration
 */
export function useProfile() {
  const { profile } = useConfig();
  return profile;
}

/**
 * Custom hook to access settings data
 * @returns {Object} Settings configuration
 */
export function useSettings() {
  const { settings } = useConfig();
  return settings;
}
