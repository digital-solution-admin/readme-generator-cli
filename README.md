# README Generator CLI

![License](https://img.shields.io/badge/license-MIT-blue.svg)

## Description

A powerful CLI tool that generates professional README.md files through interactive prompts. Simplify your documentation process and create clean, well-structured READMEs for any type of project.

## Features

- 🚀 **Interactive Prompts** - Step-by-step questions to gather project information
- 🎨 **Multiple Tones** - Professional, technical, or casual documentation styles
- 📦 **Project Type Detection** - Optimized templates for web apps, libraries, APIs, mobile apps, and CLI tools
- 🔧 **Customizable** - Save preferences for future use
- 📋 **GitHub Integration** - Auto-generate badges and repository links
- ✨ **Clean Output** - Professional markdown formatting with proper structure

## Installation

```bash
# Install globally via npm
npm install -g readme-generator-cli

# Or clone and install locally
git clone https://github.com/your-username/readme-generator-cli.git
cd readme-generator-cli
npm install
```

## Usage

```bash
# Run the generator
readme-gen

# Or if installed locally
npm start
```

The tool will guide you through a series of questions:

1. **Project Information** - Name, description, and type
2. **Documentation Style** - Choose your preferred tone
3. **Installation & Usage** - Provide or auto-generate instructions
4. **Optional Sections** - Contributing guidelines, roadmap, badges
5. **Preferences** - Save settings for future projects

## Project Structure

```
readme-generator-cli/
├── src/
│   ├── templateEngine.js    # Handles README generation logic
│   └── configManager.js     # Manages user preferences
├── index.js                 # Main CLI entry point
├── package.json
└── README.md
```

## Supported Project Types

- **Web Applications** - React, Vue, Angular, etc.
- **Libraries/Packages** - npm packages, Python libraries
- **APIs/Backend** - REST APIs, GraphQL, microservices
- **Mobile Apps** - React Native, Flutter, native apps
- **CLI Tools** - Command-line utilities and scripts
- **Other** - Custom project types

## Configuration

The tool saves your preferences in `~/.readme-generator/config.json` including:

- Default license preference
- Preferred documentation tone
- Author information
- Badge preferences

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**README Generator CLI Team**