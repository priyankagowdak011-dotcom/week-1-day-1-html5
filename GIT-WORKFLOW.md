# Git & GitHub Workflow – Week 1 Day 5

## 1. Branching
- Use separate branches for each feature or task.
- Keep the master branch stable.
- Use descriptive branch names.

## 2. Committing
- Stage changes using git add.
- Commit changes with clear messages.
- Follow Conventional Commit format.

Example:
git commit -m "feat: add responsive design"

## 3. Git Rebase
- Rebase helps create a cleaner commit history.
- Use interactive rebase to squash multiple commits.

Example:
git rebase -i HEAD~2

## 4. Pull Requests
A professional Pull Request should include:
- Clear title and description
- Summary of changes
- Reason for the changes
- Testing details
- Review checklist

## 5. Merge Conflict Resolution
1. Run git status to identify conflicts.
2. Open the conflicted file.
3. Review both versions.
4. Choose or combine the required changes.
5. Remove conflict markers.
6. Stage the resolved file.
7. Commit the merge resolution.

## 6. .gitignore
The Node.js .gitignore excludes:
- node_modules/
- Environment files
- Log files
- Build output
- Operating system files

## 7. Tools Used
- Git
- GitHub
- Visual Studio Code
- PowerShell
