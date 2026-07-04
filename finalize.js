const fs = require('fs');
const path = require('path');

const files = {
  '.gitignore': `node_modules/
dist/
.env
*.log
.DS_Store
coverage/
*.local
`,
  'server/.gitignore': `node_modules/
dist/
.env
*.log
.DS_Store
`,
  'client/.gitignore': `node_modules/
dist/
.env
*.log
.DS_Store
*.local
`,
  'server/src/types/index.ts': `import { Request } from 'express';

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    role: string;
    email: string;
  };
}
`,
  'client/src/types/index.ts': `export interface User {
  id: string;
  fullName: string;
  username: string;
  email: string;
  role: 'user' | 'admin';
  avatar?: string;
  emailVerified: boolean;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: Array<{ field: string; message: string }>;
}
`,
  'client/src/vite-env.d.ts': `/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
`,
  'server/.env.example': `NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/secauth
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this-in-production
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM=noreply@secauth.com
BCRYPT_SALT_ROUNDS=12
COOKIE_SECRET=your-super-secret-cookie-key-change-this-in-production
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
`,
}

Object.entries(files).forEach(([filePath, content]) => {
  const fullPath = path.join(process.cwd(), filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log(`Created: ${filePath}`);
});

console.log('Finalization complete!');