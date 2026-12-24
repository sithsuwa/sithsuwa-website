# Clinic Marketing Website (Standalone Repo)

Independent, modular, bilingual (English / සිංහල) public hospital & clinic website repository.

- **Zero coupling to the ERP repository** — deploys independently on Vercel to your root domain (`yourdomain.com` & `www.yourdomain.com`).
- **Zero public links or references to the private ERP subdomain** (`app.yourdomain.com`).
- **100% Modular Branding** — edit a single file (`src/config/hospital.ts`) and swap logos in `public/assets/` to re-brand for any clinic or hospital.

## Local Development & Deployment
```bash
npm install
npm run dev       # http://localhost:3001
npm run typecheck
npm run build
```

Push this `website/` folder to its own GitHub repository and import directly into Vercel with root directory `.` (default).
