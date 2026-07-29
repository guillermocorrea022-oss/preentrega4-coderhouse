import dotenv from 'dotenv';

dotenv.config();

const REQUIRED_VARS = ['PORT', 'NODE_ENV'];

const missingVars = REQUIRED_VARS.filter((varName) => !process.env[varName]);

if (missingVars.length > 0) {
  console.error(
    `[env.config] Error: faltan variables de entorno requeridas: ${missingVars.join(', ')}.\n` +
    'Cree un archivo .env en la raiz del proyecto (puede usar .env.example como base).'
  );
  process.exit(1);
}

export const config = {
  port: Number(process.env.PORT),
  nodeEnv: process.env.NODE_ENV,
};