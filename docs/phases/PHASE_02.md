# Phase 02: Install Dependencies

## 1. Phase Number
**Phase 02 of 25**

## 2. Phase Title
**Install Dependencies**

## 3. Objective
Install and lock compatible dependencies for both the Expo React Native TypeScript mobile application and the Express/Mongoose/JWT backend API.

## 4. Requirements
- Install Expo, React, React Native, Expo Router, TypeScript, Expo Location, AsyncStorage, Vector Icons, and ESLint in mobile/.
- Install Express, Mongoose, JSON Web Token, bcryptjs, CORS, Helmet, Morgan, dotenv, express-rate-limit, and Zod in backend/.
- Install dev/test tooling (Supertest, ESLint, Jest/tsx or Node test runner).
- Verify zero fatal dependency conflicts and generate lockfiles.

## 5. Development Tasks
1. Configure pinned compatible dependency versions in mobile/package.json and backend/package.json.
2. Run npm install in mobile/ and backend/.
3. Configure mobile/eslint.config.js and backend/eslint.config.js.
4. Configure mobile/babel.config.js and mobile/tsconfig.json paths.
5. Run TypeScript and ESLint sanity checks.

## 6. Files to Create / Modify
- `mobile/package.json`
- `mobile/package-lock.json`
- `mobile/babel.config.js`
- `mobile/eslint.config.js`
- `backend/package.json`
- `backend/package-lock.json`
- `backend/eslint.config.js`

## 7. Expected Output
Installed and locked mobile and backend dependencies with working ESLint and TypeScript configs.

## 8. Testing Procedure
Run npm run lint and npm run typecheck in mobile/ and backend/ (exit code 0).

## 9. Completion Checklist
- [ ] Read phase specification
- [ ] Inspect existing codebase
- [ ] Implement all requirements
- [ ] Integrate with prior phases
- [ ] Run automated tests / lint / validation
- [ ] Update PHASE_02.md status
- [ ] Update PHASE_PROGRESS.md
- [ ] Update PROJECT_REPORT.md
- [ ] Commit single phase change and push to origin

## 10. Git Commit Message
```
chore(phase-02): install mobile and backend dependencies
```

## Execution Status
- **Status:** PENDING
- **Verification Output:** Pending execution
