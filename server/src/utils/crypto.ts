import crypto from 'crypto';

export const generateSecureToken = (length: number = 32): string => {
  return crypto.randomBytes(length).toString('hex');
};

export const hashToken = (token: string): string => {
  return crypto.createHash('sha256').update(token).digest('hex');
};

export const compareToken = (token: string, hashedToken: string): boolean => {
  return hashToken(token) === hashedToken;
};