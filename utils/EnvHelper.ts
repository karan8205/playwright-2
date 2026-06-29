import dotenv from 'dotenv';

dotenv.config();

const getEnv = (name: string) => {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
};

export const env = {
  baseUrl: getEnv('SAUCEDEMO_BASE_URL'),
  username: getEnv('SAUCEDEMO_USERNAME'),
  password: getEnv('SAUCEDEMO_PASSWORD')
};