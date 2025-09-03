# Usage Guide - README Generator CLI

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the generator:**
   ```bash
   node index.js
   # or
   npm start
   ```

3. **Follow the interactive prompts** to generate your README.md

## Installation Options

### Option 1: Global Installation (Recommended)
```bash
npm install -g readme-generator-cli
readme-gen
```

### Option 2: Local Installation
```bash
git clone <repository-url>
cd readme-generator-cli
npm install
npm start
```

## Interactive Prompts

The CLI will ask you the following questions:

### Required Information
- **Project name** - Your project's name
- **Description** - Brief description of what your project does
- **Project type** - Choose from: Web App, Library, API, Mobile App, CLI Tool, Other
- **Documentation tone** - Professional, Technical, or Casual

### Installation & Usage
- **Installation instructions** - Custom instructions or auto-generated based on project type
- **Usage example** - Custom usage or auto-generated examples
- **License** - Choose from common licenses (MIT, Apache-2.0, GPL-3.0, etc.)

### Optional Sections
- **Author name** - Your name or organization
- **GitHub badges** - Include build status, license, and star badges
- **Contributing section** - Guidelines for contributors
- **Roadmap section** - Future plans and features
- **Repository URL** - For badge generation and links

### Preferences
- **Save preferences** - Save your settings for future projects

## Project Type Templates

### Web Application
- **Installation:** npm/yarn install commands
- **Usage:** npm/yarn start commands
- **Tone adaptations:** Framework-specific examples

### Library/Package
- **Installation:** Package manager install commands
- **Usage:** Import/require examples
- **Focus:** API documentation and examples

### API/Backend
- **Installation:** Server setup commands
- **Usage:** Endpoint examples and server startup
- **Focus:** API documentation and deployment

### Mobile App
- **Installation:** Platform-specific setup
- **Usage:** Build and run commands for iOS/Android
- **Focus:** Platform requirements and setup

### CLI Tool
- **Installation:** Global installation commands
- **Usage:** Command-line examples and help
- **Focus:** Command documentation and options

## Generated README Structure

The generated README will always include:

1. **Title** - Project name as H1 header
2. **Badges** (optional) - License, issues, stars
3. **Description** - Project overview with tone-specific additions
4. **Installation** - Setup instructions
5. **Usage** - How to use the project
6. **Contributing** (optional) - Contribution guidelines
7. **Roadmap** (optional) - Future plans
8. **License** - License information
9. **Author** (optional) - Author/maintainer info

## Configuration

User preferences are saved in `~/.readme-generator/config.json`:

```json
{
  "tone": "professional",
  "license": "MIT",
  "author": "Your Name",
  "includeBadges": true,
  "projectType": "webapp"
}
```

## Examples

See the `examples/` directory for sample generated READMEs:
- `sample-webapp-readme.md` - Web application example
- `sample-library-readme.md` - Library/package example

## Tips

1. **Project Detection:** The CLI auto-detects your current directory name as the default project name
2. **Auto-generation:** Leave installation/usage empty to use smart defaults based on project type
3. **Badges:** Provide a GitHub repository URL for automatic badge generation
4. **Overwrite Protection:** The CLI will ask before overwriting existing README.md files
5. **Preferences:** Save your common settings to speed up future README generation

## Troubleshooting

### Common Issues

**"Module not found" errors:**
```bash
npm install
```

**Permission errors on global install:**
```bash
sudo npm install -g readme-generator-cli
# or use a Node version manager like nvm
```

**Config file issues:**
- Config is stored in `~/.readme-generator/config.json`
- Delete this file to reset preferences

### Getting Help

Run the test script to verify everything is working:
```bash
node test-cli.js
```

## Advanced Usage

### Custom Templates
The template engine in `src/templateEngine.js` can be extended to support additional project types or custom formatting.

### Batch Generation
While not currently supported, the CLI architecture allows for future batch processing of multiple projects.

### Integration
The CLI can be integrated into project scaffolding tools or CI/CD pipelines for automated documentation generation.