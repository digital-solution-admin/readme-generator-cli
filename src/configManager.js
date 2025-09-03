const fs = require('fs-extra');
const path = require('path');
const os = require('os');

class ConfigManager {
  constructor() {
    this.configDir = path.join(os.homedir(), '.readme-generator');
    this.configFile = path.join(this.configDir, 'config.json');
  }

  async loadConfig() {
    try {
      await fs.ensureDir(this.configDir);
      
      if (await fs.pathExists(this.configFile)) {
        const config = await fs.readJson(this.configFile);
        return config;
      }
      
      return {};
    } catch (error) {
      console.warn('Could not load config:', error.message);
      return {};
    }
  }

  async saveConfig(data) {
    try {
      await fs.ensureDir(this.configDir);
      
      // Only save preferences, not project-specific data
      const configToSave = {
        tone: data.tone,
        license: data.license,
        author: data.author,
        includeBadges: data.includeBadges,
        projectType: data.projectType
      };
      
      await fs.writeJson(this.configFile, configToSave, { spaces: 2 });
    } catch (error) {
      console.warn('Could not save config:', error.message);
    }
  }

  async clearConfig() {
    try {
      if (await fs.pathExists(this.configFile)) {
        await fs.remove(this.configFile);
        return true;
      }
      return false;
    } catch (error) {
      console.warn('Could not clear config:', error.message);
      return false;
    }
  }
}

module.exports = ConfigManager;