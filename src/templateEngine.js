class TemplateEngine {
  constructor() {
    this.projectTypeDefaults = {
      webapp: {
        installation: 'npm install\n# or\nyarn install',
        usage: 'npm start\n# or\nyarn start'
      },
      library: {
        installation: 'npm install [package-name]\n# or\nyarn add [package-name]',
        usage: 'const lib = require(\'[package-name]\');\n// Use the library'
      },
      api: {
        installation: 'npm install\n# or\nyarn install',
        usage: 'npm start\n# API will be available at http://localhost:3000'
      },
      mobile: {
        installation: '# Clone the repository\ngit clone [repository-url]\ncd [project-name]\nnpm install',
        usage: '# For iOS\nnpx react-native run-ios\n\n# For Android\nnpx react-native run-android'
      },
      cli: {
        installation: 'npm install -g [package-name]\n# or\nyarn global add [package-name]',
        usage: '[package-name] --help'
      },
      other: {
        installation: '# Add installation instructions here',
        usage: '# Add usage examples here'
      }
    };
  }

  generate(data) {
    const sections = [];
    
    // Title and badges
    sections.push(this.generateTitle(data));
    
    if (data.includeBadges) {
      sections.push(this.generateBadges(data));
    }
    
    // Required sections
    sections.push(this.generateDescription(data));
    sections.push(this.generateInstallation(data));
    sections.push(this.generateUsage(data));
    
    // Optional sections
    if (data.includeContributing) {
      sections.push(this.generateContributing(data));
    }
    
    if (data.includeRoadmap) {
      sections.push(this.generateRoadmap(data));
    }
    
    sections.push(this.generateLicense(data));
    
    if (data.author) {
      sections.push(this.generateAuthor(data));
    }
    
    return sections.join('\n\n');
  }

  generateTitle(data) {
    return `# ${data.projectName}`;
  }

  generateBadges(data) {
    if (!data.repositoryUrl) return '';
    
    const repoPath = this.extractRepoPath(data.repositoryUrl);
    if (!repoPath) return '';
    
    const badges = [
      `![License](https://img.shields.io/badge/license-${data.license}-blue.svg)`,
      `![GitHub issues](https://img.shields.io/github/issues/${repoPath})`,
      `![GitHub stars](https://img.shields.io/github/stars/${repoPath})`
    ];
    
    return badges.join(' ');
  }

  generateDescription(data) {
    let description = `## Description\n\n${data.description}`;
    
    // Add tone-specific content
    if (data.tone === 'technical') {
      description += '\n\nThis project follows industry best practices and modern development standards.';
    } else if (data.tone === 'casual') {
      description += '\n\nBuilt with ❤️ for the community.';
    }
    
    return description;
  }

  generateInstallation(data) {
    let installation = data.installation;
    
    if (!installation.trim()) {
      installation = this.projectTypeDefaults[data.projectType]?.installation || 
                    '# Add installation instructions here';
      
      // Replace placeholders
      installation = installation
        .replace(/\[package-name\]/g, data.projectName.toLowerCase().replace(/\s+/g, '-'))
        .replace(/\[repository-url\]/g, data.repositoryUrl || '[repository-url]')
        .replace(/\[project-name\]/g, data.projectName.toLowerCase().replace(/\s+/g, '-'));
    }
    
    return `## Installation\n\n\`\`\`bash\n${installation}\n\`\`\``;
  }

  generateUsage(data) {
    let usage = data.usage;
    
    if (!usage.trim()) {
      usage = this.projectTypeDefaults[data.projectType]?.usage || 
              '# Add usage examples here';
      
      // Replace placeholders
      usage = usage
        .replace(/\[package-name\]/g, data.projectName.toLowerCase().replace(/\s+/g, '-'))
        .replace(/\[project-name\]/g, data.projectName.toLowerCase().replace(/\s+/g, '-'));
    }
    
    return `## Usage\n\n\`\`\`bash\n${usage}\n\`\`\``;
  }

  generateContributing(data) {
    const tone = data.tone;
    let content = '';
    
    if (tone === 'casual') {
      content = `We'd love your help! Here's how you can contribute:

1. Fork the repo
2. Create a feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit your changes (\`git commit -m 'Add amazing feature'\`)
4. Push to the branch (\`git push origin feature/amazing-feature\`)
5. Open a Pull Request

Don't forget to give the project a star if you like it! ⭐`;
    } else if (tone === 'technical') {
      content = `Contributions are welcome and encouraged. Please follow these guidelines:

1. Fork the repository
2. Create a feature branch from \`main\`
3. Implement your changes with appropriate tests
4. Ensure all tests pass and code follows project standards
5. Submit a pull request with a clear description of changes

Please review our coding standards and contribution guidelines before submitting.`;
    } else {
      content = `Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to the branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request`;
    }
    
    return `## Contributing\n\n${content}`;
  }

  generateRoadmap(data) {
    return `## Roadmap

- [ ] Feature 1
- [ ] Feature 2
- [ ] Feature 3

See the [open issues](${data.repositoryUrl}/issues) for a full list of proposed features and known issues.`;
  }

  generateLicense(data) {
    return `## License

This project is licensed under the ${data.license} License - see the [LICENSE](LICENSE) file for details.`;
  }

  generateAuthor(data) {
    const tone = data.tone;
    
    if (tone === 'casual') {
      return `## Author

👨‍💻 **${data.author}**

Thanks for checking out this project!`;
    } else {
      return `## Author

**${data.author}**`;
    }
  }

  extractRepoPath(url) {
    const match = url.match(/github\.com\/([^\/]+\/[^\/]+)/);
    return match ? match[1] : null;
  }
}

module.exports = TemplateEngine;