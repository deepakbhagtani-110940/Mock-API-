# Contributing to Nightwatch Mock API Framework

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to this project.

## Code of Conduct

### Our Standards

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Prioritize the community's best interests

## How to Contribute

### Reporting Bugs

1. **Check existing issues** - Search if the bug has already been reported
2. **Create a detailed report** - Include:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment details (OS, Node version, etc.)
   - Screenshots if applicable

### Suggesting Enhancements

1. **Check existing suggestions** - Avoid duplicates
2. **Provide details**:
   - Clear use case
   - Expected benefits
   - Possible implementation approach

### Pull Requests

#### Before Starting

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/your-feature-name`
3. **Keep changes focused** - One feature/fix per PR

#### Development Process

1. **Install dependencies**: `npm install`
2. **Make changes** following the code style
3. **Test your changes**: `npm test`
4. **Lint your code**: `npm run lint`
5. **Update documentation** if needed

#### Commit Messages

Follow conventional commit format:

```
type(scope): subject

body (optional)

footer (optional)
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Test changes
- `chore`: Build process or auxiliary tool changes

Examples:
```
feat(commands): add support for request headers in mocks
fix(extension): resolve race condition in rule updates
docs(readme): update installation instructions
```

#### Pull Request Guidelines

- **Title**: Clear and descriptive
- **Description**: 
  - What changes were made
  - Why they were made
  - How to test them
- **Link related issues**: Use "Fixes #123" or "Closes #123"
- **Screenshots**: Include for UI changes
- **Tests**: Add tests for new features
- **Documentation**: Update relevant docs

## Development Setup

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Chrome browser (for local testing)

### Setup Steps

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/Mock-API-.git
cd Mock-API-

# Install dependencies
npm install

# Run setup
npm run setup

# Pack extension
npm run pack-extension

# Run tests
npm test
```

## Code Style

### JavaScript

- Use ES6+ features
- Follow ESLint rules (`.eslintrc.js`)
- Use meaningful variable names
- Add comments for complex logic
- Keep functions small and focused

### File Organization

```
Mock-API-/
├── commands/       # Nightwatch custom commands
├── tests/          # Test suites
├── scripts/        # Utility scripts
├── mock-extension/ # Chrome extension code
└── page-objects/   # Page object models
```

### Naming Conventions

- **Files**: `kebab-case.js`
- **Variables**: `camelCase`
- **Constants**: `UPPER_SNAKE_CASE`
- **Classes**: `PascalCase`
- **Functions**: `camelCase`

## Testing

### Running Tests

```bash
# All tests
npm test

# Local tests
npm run test:local

# BrowserStack tests
npm run test:browserstack

# Specific test
npm run test:specific tests/your-test.js
```

### Writing Tests

- Use descriptive test names
- Follow AAA pattern (Arrange, Act, Assert)
- Add tags for categorization: `@tags: ['unit', 'integration']`
- Clean up after tests (clear mocks, close browser)

Example:
```javascript
module.exports = {
  '@tags': ['mock', 'api'],
  
  'Feature Name': function(browser) {
    // Arrange
    browser.mockNetworkRequest({ ... });
    
    // Act
    browser.url('...').click('...');
    
    // Assert
    browser.assert.containsText('...', '...');
    
    // Cleanup
    browser.clearAllMocks();
  }
};
```

## Documentation

### README Updates

Update README.md when adding:
- New features
- New configuration options
- New commands or APIs
- Breaking changes

### Code Comments

- Document complex algorithms
- Explain "why" not "what"
- Use JSDoc for functions:

```javascript
/**
 * Set up a network mock rule
 * @param {Object} config - Mock configuration
 * @param {number} config.id - Unique rule ID
 * @param {string} config.urlPattern - URL pattern to match
 * @param {Object} config.responseBody - Mock response data
 * @returns {Object} Browser instance for chaining
 */
module.exports.command = function(config) {
  // ...
};
```

## Release Process

### Version Numbering

Follow Semantic Versioning (SemVer):
- **Major** (1.0.0): Breaking changes
- **Minor** (0.1.0): New features (backward compatible)
- **Patch** (0.0.1): Bug fixes

### Release Steps

1. Update version in `package.json`
2. Update `CHANGELOG.md`
3. Create release tag: `git tag -a v1.0.0 -m "Release v1.0.0"`
4. Push tags: `git push origin v1.0.0`
5. Create GitHub release

## Questions?

- Open an issue for questions
- Tag with `question` label
- Be patient - maintainers are volunteers

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Acknowledged in documentation

Thank you for contributing! 🎉
