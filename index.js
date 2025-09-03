#!/usr/bin/env node

const inquirer = require('inquirer');
const chalk = require('chalk');
const fs = require('fs-extra');
const path = require('path');
const TemplateEngine = require('./src/templateEngine');
const ConfigManager = require('./src/configManager');

class ReadmeGenerator {
  constructor() {
    this.templateEngine = new TemplateEngine();
    this.configManager = new ConfigManager();
  }

  async run() {
    console.log(chalk.blue.bold('\n🚀 README Generator CLI\n'));
    console.log(chalk.gray('Generate professional README.md files in seconds!\n'));

    try {
      // Load saved preferences
      const savedConfig = await this.configManager.loadConfig();
      
      // Get project information through interactive prompts
      const answers = await this.promptUser(savedConfig);
      
      // Generate README content
      const readmeContent = this.templateEngine.generate(answers);
      
      // Write README.md file
      await this.writeReadme(readmeContent);
      
      // Save preferences if requested
      if (answers.savePreferences) {
        await this.configManager.saveConfig(answers);
      }
      
      console.log(chalk.green.bold('\n✅ README.md generated successfully!'));
      console.log(chalk.gray('File created: README.md\n'));
      
    } catch (error) {
      console.error(chalk.red.bold('\n❌ Error generating README:'), error.message);
      process.exit(1);
    }
  }

  async promptUser(savedConfig = {}) {
    const questions = [
      {
        type: 'input',
        name: 'projectName',
        message: 'Project name:',
        default: savedConfig.projectName || path.basename(process.cwd()),
        validate: (input) => input.trim() !== '' || 'Project name is required'
      },
      {
        type: 'input',
        name: 'description',
        message: 'Project description:',
        validate: (input) => input.trim() !== '' || 'Description is required'
      },
      {
        type: 'list',
        name: 'projectType',
        message: 'Project type:',
        choices: [
          { name: 'Web Application', value: 'webapp' },
          { name: 'Library/Package', value: 'library' },
          { name: 'API/Backend', value: 'api' },
          { name: 'Mobile App', value: 'mobile' },
          { name: 'CLI Tool', value: 'cli' },
          { name: 'Other', value: 'other' }
        ],
        default: savedConfig.projectType || 'webapp'
      },
      {
        type: 'list',
        name: 'tone',
        message: 'Documentation tone:',
        choices: [
          { name: 'Professional', value: 'professional' },
          { name: 'Technical', value: 'technical' },
          { name: 'Casual', value: 'casual' }
        ],
        default: savedConfig.tone || 'professional'
      },
      {
        type: 'input',
        name: 'installation',
        message: 'Installation instructions (or press Enter to auto-generate):',
        default: ''
      },
      {
        type: 'input',
        name: 'usage',
        message: 'Usage example (or press Enter to auto-generate):',
        default: ''
      },
      {
        type: 'list',
        name: 'license',
        message: 'License:',
        choices: ['MIT', 'Apache-2.0', 'GPL-3.0', 'BSD-3-Clause', 'ISC', 'Other'],
        default: savedConfig.license || 'MIT'
      },
      {
        type: 'input',
        name: 'author',
        message: 'Author name (optional):',
        default: savedConfig.author || ''
      },
      {
        type: 'confirm',
        name: 'includeBadges',
        message: 'Include GitHub badges?',
        default: savedConfig.includeBadges !== undefined ? savedConfig.includeBadges : true
      },
      {
        type: 'confirm',
        name: 'includeContributing',
        message: 'Include Contributing section?',
        default: false
      },
      {
        type: 'confirm',
        name: 'includeRoadmap',
        message: 'Include Roadmap section?',
        default: false
      },
      {
        type: 'input',
        name: 'repositoryUrl',
        message: 'Repository URL (optional):',
        default: ''
      },
      {
        type: 'confirm',
        name: 'savePreferences',
        message: 'Save these preferences for future use?',
        default: false
      }
    ];

    return await inquirer.prompt(questions);
  }

  async writeReadme(content) {
    const readmePath = path.join(process.cwd(), 'README.md');
    
    // Check if README.md already exists
    if (await fs.pathExists(readmePath)) {
      const { overwrite } = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'overwrite',
          message: 'README.md already exists. Overwrite?',
          default: false
        }
      ]);
      
      if (!overwrite) {
        console.log(chalk.yellow('Operation cancelled.'));
        process.exit(0);
      }
    }
    
    await fs.writeFile(readmePath, content, 'utf8');
  }
}

// Run the CLI
if (require.main === module) {
  const generator = new ReadmeGenerator();
  generator.run().catch(console.error);
}

module.exports = ReadmeGenerator;