# Git Commands for Uploading DEDOG to GitHub

## First Time Setup

If you haven't initialized git in this project yet:

```bash
# Initialize git repository
git init

# Add the remote repository
git remote add origin https://github.com/shigost/DEDOG.git

# Check that remote was added correctly
git remote -v
```

## Upload All Files

```bash
# Check what files will be committed
git status

# Add all files to staging
git add .

# Or add specific files if needed
git add App.tsx components/ utils/ styles/ README.md

# Commit with a descriptive message
git commit -m "Add environmental variety: beach, office themes, larger plants, lower platforms"

# Push to GitHub (first time)
git push -u origin main

# Or if the branch is called master
git push -u origin master
```

## Subsequent Updates

After making changes:

```bash
# Check what changed
git status

# See detailed changes
git diff

# Add changed files
git add .

# Commit changes
git commit -m "Your descriptive message here"

# Push to GitHub
git push
```

## Useful Commands

```bash
# View commit history
git log --oneline

# View current branch
git branch

# Create a new branch for features
git checkout -b feature-name

# Switch back to main
git checkout main

# Undo uncommitted changes to a file
git checkout -- filename

# See remote repository URL
git remote -v

# Pull latest changes from GitHub
git pull origin main
```

## Common Commit Message Examples

```bash
# For this update:
git commit -m "Add beach and office environments with larger plants and lower platforms"

# Future updates:
git commit -m "Fix: collision detection on barriers"
git commit -m "Add: sound effects for wag attacks"
git commit -m "Update: character animations"
git commit -m "Refactor: level generation system"
```

## .gitignore Recommendations

Create a `.gitignore` file with:

```
# Dependencies
node_modules/
.pnp
.pnp.js

# Testing
coverage/

# Production
build/
dist/

# Misc
.DS_Store
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Editor
.vscode/
.idea/
*.swp
*.swo
*~

# OS
Thumbs.db
```

## Quick Reference

| Command | Description |
|---------|-------------|
| `git status` | See what files have changed |
| `git add .` | Stage all changes |
| `git commit -m "message"` | Commit staged changes |
| `git push` | Upload to GitHub |
| `git pull` | Download from GitHub |
| `git log` | View commit history |
| `git diff` | See what changed in files |

## Troubleshooting

### If you get "fatal: not a git repository"
```bash
git init
git remote add origin https://github.com/shigost/DEDOG.git
```

### If you get "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/shigost/DEDOG.git
```

### If push is rejected (branch diverged)
```bash
git pull origin main --rebase
git push origin main
```

### To force push (⚠️ use carefully!)
```bash
git push -f origin main
```

---

**Your Repository:** https://github.com/shigost/DEDOG.git

Happy coding! 🚀
