# Contributing to Start X

Thank you for helping scale the Start X startup hub! Please check the guidelines below for developing and submitting updates:

---

## Technical Standards

1. **TypeScript Typing:**
   Avoid utilizing the `any` keyword unless absolutely required by third-party wrappers. Define clear interfaces for custom startup profile forms, messages, and schedules.

2. **Clean Component Architecture:**
   - Put all reusable layout wrappers and overlays inside `frontend/src/components`.
   - Maintain Next.js standard App Router directory layouts inside `frontend/src/app`.

3. **Styling and Gradients:**
   - Styling parameters use **Tailwind CSS v4** styling tokens.
   - Utilize variables (like `--color-primary`, `.glass` backgrounds, and `.hover-card` transitions) defined inside `frontend/src/app/globals.css`.

4. **Express Controller Guidelines:**
   - Handle database transactions using Prisma Client helpers.
   - Ensure proper error blocks and HTTP response codes inside backend controllers.

---

## How to Submit Changes

1. Fork the GitHub repository and clone it to your local environment.
2. Initialize environment configurations:
   - Configure a local PostgreSQL connection.
   - Run Prisma database migrations.
3. Test your changes locally to ensure compilation does not yield TypeScript errors.
4. Open a clean pull request detailing your improvements.
