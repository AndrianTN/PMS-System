# Git commands used to emulate GitFlow release

```bash
git init
git checkout -b main
git add .
git commit -m "Initial PMS skeleton project"

git checkout -b develop
git commit --allow-empty -m "Start development branch"

git checkout -b feature/backend-api
git commit --allow-empty -m "Add backend API for tasks"
git checkout develop
git merge --no-ff feature/backend-api -m "Merge backend API feature"

git checkout -b feature/frontend-board
git commit --allow-empty -m "Add frontend task board"
git checkout develop
git merge --no-ff feature/frontend-board -m "Merge frontend board feature"

git checkout -b release/v1.0
git commit --allow-empty -m "Prepare release v1.0"
git checkout main
git merge --no-ff release/v1.0 -m "Release v1.0 to production"
git tag v1.0

git checkout -b hotfix/security-headers main
git commit --allow-empty -m "Hotfix security headers"
git checkout main
git merge --no-ff hotfix/security-headers -m "Apply production hotfix"
git checkout develop
git merge --no-ff hotfix/security-headers -m "Sync hotfix back to develop"
```
