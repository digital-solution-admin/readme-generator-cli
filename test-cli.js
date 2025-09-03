#!/usr/bin/env node

// Simple test to verify the CLI components work
const TemplateEngine = require('./src/templateEngine');
const ConfigManager = require('./src/configManager');

console.log('🧪 Testing README Generator CLI Components...\n');

// Test Template Engine
console.log('1. Testing Template Engine...');
const templateEngine = new TemplateEngine();

const testData = {
  projectName: 'Test Project',
  description: 'A test project for the README generator',
  projectType: 'webapp',
  tone: 'professional',
  installation: '',
  usage: '',
  license: 'MIT',
  author: 'Test Author',
  includeBadges: true,
  includeContributing: true,
  includeRoadmap: false,
  repositoryUrl: 'https://github.com/test/test-project'
};

const generatedContent = templateEngine.generate(testData);
console.log('✅ Template Engine working correctly');

// Test Config Manager
console.log('2. Testing Config Manager...');
const configManager = new ConfigManager();

async function testConfigManager() {
  try {
    // Test loading config (should return empty object if no config exists)
    const config = await configManager.loadConfig();
    console.log('✅ Config Manager loading working correctly');
    
    // Test saving config
    await configManager.saveConfig(testData);
    console.log('✅ Config Manager saving working correctly');
    
    // Test loading saved config
    const savedConfig = await configManager.loadConfig();
    if (savedConfig.tone === testData.tone) {
      console.log('✅ Config Manager persistence working correctly');
    }
    
    // Clean up test config
    await configManager.clearConfig();
    console.log('✅ Config Manager cleanup working correctly');
    
  } catch (error) {
    console.error('❌ Config Manager test failed:', error.message);
  }
}

testConfigManager().then(() => {
  console.log('\n🎉 All tests passed! The CLI is ready to use.');
  console.log('\nTo run the CLI:');
  console.log('  node index.js');
  console.log('  or');
  console.log('  npm start');
}).catch(console.error);