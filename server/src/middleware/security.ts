import { Express, Request, Response, NextFunction } from 'express';

export const setupSecurity = (app: Express) => {
  // Additional security can be configured here if needed
  // Currently handled by Helmet and HPP in server.ts
};

// XSS Protection middleware
export const xssProtection = (req: Request, res: Response, next: NextFunction) => {
  const oldJson = res.json.bind(res);
  res.json = function (body: any) {
    if (typeof body === 'string') {
      body = sanitizeString(body);
    } else if (typeof body === 'object' && body !== null) {
      body = sanitizeObject(body);
    }
    return oldJson.call(res, body);
  };
  next();
};

// Sanitize strings to prevent XSS
const sanitizeString = (str: string): string => {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

// Recursively sanitize object values
const sanitizeObject = (obj: any): any => {
  if (typeof obj === 'string') return sanitizeString(obj);
  if (Array.isArray(obj)) return obj.map(sanitizeObject);
  if (typeof obj === 'object' && obj !== null) {
    const sanitized: any = {};
    for (const [key, value] of Object.entries(obj)) {
      sanitized[key] = sanitizeObject(value);
    }
    return sanitized;
  }
  return obj;
};