# Productivity Suite — Starter (with Microsoft Login + Graph Health)

This starter includes:
- **apps/web** (Next.js): NextAuth Azure AD login + protected page
- **apps/api** (NestJS): Microsoft Graph health and /me endpoints
- **packages/shared**

## Quickstart (Windows PowerShell)
```powershell
# Install Node LTS from https://nodejs.org/en/download
npm i -g pnpm@9

# Install deps
cd productivity-suite-starter-auth
pnpm install --recursive

# Web (Next.js): set env and run
cd apps/web
copy ..\..\.env.example .env.local
# Fill AZURE_AD_* and NEXTAUTH_SECRET in .env.local
pnpm dev  # http://localhost:3000

# API (NestJS): set env and run (new terminal)
cd ..\..\apps\api
copy ..\..\.env.example .env
# Fill AZURE_AD_* to enable /api/ms/health and pass a user token to /api/ms/me
pnpm start:dev  # http://localhost:3001/api/health
```
