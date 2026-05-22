# Skill: Git Workflow

## 🎯 Purpose
SOP for atomic commits, branching, and handling merge conflicts.

## 📋 Standard Operating Procedures
1. **Nested Project Initialization**:
   - Ensure a `projects/` directory exists at the root.
   - Add `projects/` to the root `.gitignore`.
   - Create the project-specific directory inside `projects/`.
   - Initialize a new git repository inside the project directory: `cd projects/[dir] && git init`.
2. **Branching**: Always branch from `dev` for new components or features within the nested project.
3. **Atomic Commits**: Use small, focused commits with clear, descriptive messages.
4. **Merge Conflicts**: Locally merge your feature branch back into `dev` to resolve conflicts before pushing.
5. **Git Hygiene**: Ensure `.env` is listed in the nested project's `.gitignore` before every commit.
