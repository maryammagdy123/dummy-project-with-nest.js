export default () => ({
  port: parseInt(process.env.PORT as string, 10) || 3000,

  database: {
    url: process.env.DB_URI,
  },

  hashing: {
    salt: parseInt(process.env.SALT as string, 10),
  },

  encryption: {
    secretKey: process.env.ENCRYPTION_SECRET_KEY,
    ivLength: parseInt(process.env.IV_LENGTH as string, 10),
  },

  redis: {
    url: process.env.REDIS_URL,
  },

  jwt: {
    accessSecret: process.env.ACCESS_TOKEN_SECRET,
    refreshSecret: process.env.REFRESH_TOKEN_SECRET_KEY,

    adminAccessSecret: process.env.ADMIN_ACCESS_TOKEN_SECRET,

    adminRefreshSecret: process.env.ADMIN_REFRESH_TOKEN_SECRET_KEY,

    expiresIn: process.env.TOKEN_EXPIRES_IN,

    refreshExpiresIn: process.env.REFRESH_EXPIRES_IN,
  },

  smtp: {
    user: process.env.SMTP_USER,
    password: process.env.SMTP_PASSWORD_KEY,
    port: parseInt(process.env.SMTP_PORT as string, 10),
  },
});
