import dotenv from 'dotenv';
dotenv.config();

export const env = {
  port: parseInt(process.env.PORT || '3001', 10),
  databaseUrl: process.env.DATABASE_URL || 'postgres://monitor:monitor_dev@localhost:5432/monitor_idro',
  nodeEnv: process.env.NODE_ENV || 'development',
  cfrBaseUrl: 'https://cfr.toscana.it/monitoraggio',
};
