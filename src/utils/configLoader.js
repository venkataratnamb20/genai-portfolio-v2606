import yaml from 'js-yaml';

/**
 * Loads and parses a YAML configuration file
 * @param {string} path - Path to the YAML file
 * @returns {Promise<Object>} Parsed YAML data
 */
export async function loadYamlConfig(path) {
  try {
    const response = await fetch(path);

    if (!response.ok) {
      throw new Error(`Failed to load ${path}: ${response.statusText}`);
    }

    const yamlText = await response.text();
    const data = yaml.load(yamlText);

    return data;
  } catch (error) {
    console.error(`Error loading YAML config from ${path}:`, error);
    throw error;
  }
}

/**
 * Loads all configuration files
 * @returns {Promise<{profile: Object, settings: Object}>}
 */
export async function loadAllConfigs() {
  try {
    const [profile, settings] = await Promise.all([
      loadYamlConfig('/profile.yml'),
      loadYamlConfig('/settings.yml')
    ]);

    return { profile, settings };
  } catch (error) {
    console.error('Error loading configurations:', error);
    throw error;
  }
}

/**
 * Validates required fields in profile config
 * @param {Object} profile - Profile configuration object
 * @returns {boolean}
 */
export function validateProfile(profile) {
  const requiredFields = ['personal', 'social', 'skills', 'projects'];

  for (const field of requiredFields) {
    if (!profile[field]) {
      console.warn(`Missing required field in profile.yml: ${field}`);
      return false;
    }
  }

  return true;
}

/**
 * Validates required fields in settings config
 * @param {Object} settings - Settings configuration object
 * @returns {boolean}
 */
export function validateSettings(settings) {
  const requiredFields = ['theme', 'layout', 'features'];

  for (const field of requiredFields) {
    if (!settings[field]) {
      console.warn(`Missing required field in settings.yml: ${field}`);
      return false;
    }
  }

  return true;
}
