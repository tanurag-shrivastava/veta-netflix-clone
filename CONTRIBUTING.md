# Contributing to VETA Netflix Clone

Thank you for your interest in contributing to VETA! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account or local MongoDB
- TMDB API key
- Git

### Development Setup

1. **Fork and Clone**
   ```bash
   git clone https://github.com/yourusername/veta-netflix-clone.git
   cd veta-netflix-clone
   ```

2. **Install Dependencies**
   ```bash
   npm install
   cd frontend && npm install && cd ..
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   # Fill in your environment variables
   ```

4. **Start Development Servers**
   ```bash
   # Terminal 1 - Backend
   npm run dev
   
   # Terminal 2 - Frontend
   cd frontend && npm run dev
   ```

## 📋 Development Guidelines

### Code Style
- Use ES6+ features
- Follow existing code formatting
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Frontend Guidelines
- Use functional components with hooks
- Implement proper error boundaries
- Follow React best practices
- Use Tailwind CSS for styling
- Ensure responsive design

### Backend Guidelines
- Use async/await for asynchronous operations
- Implement proper error handling
- Validate input data
- Use middleware for common functionality
- Follow RESTful API conventions

### Git Workflow

1. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make Your Changes**
   - Write clean, documented code
   - Test your changes thoroughly
   - Follow the existing code style

3. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

4. **Push and Create PR**
   ```bash
   git push origin feature/your-feature-name
   ```

### Commit Message Format
Use conventional commits:
- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

## 🐛 Bug Reports

When reporting bugs, please include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Environment details (OS, Node version, etc.)

## 💡 Feature Requests

For new features:
- Describe the feature clearly
- Explain the use case
- Consider implementation complexity
- Check if it aligns with project goals

## 🧪 Testing

- Write tests for new features
- Ensure existing tests pass
- Test on different screen sizes
- Verify API endpoints work correctly

## 📝 Documentation

- Update README.md if needed
- Document new API endpoints
- Add inline code comments
- Update environment variable examples

## 🔍 Code Review Process

1. All changes require a pull request
2. At least one maintainer review required
3. All CI checks must pass
4. Address review feedback promptly

## 🚫 What Not to Contribute

- Breaking changes without discussion
- Features that don't align with project goals
- Code that doesn't follow style guidelines
- Commits with sensitive information

## 📞 Getting Help

- Open an issue for questions
- Check existing issues and PRs
- Be respectful and patient

## 📄 License

By contributing, you agree that your contributions will be licensed under the ISC License.

Thank you for contributing to VETA! 🎬