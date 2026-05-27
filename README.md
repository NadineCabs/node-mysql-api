# node-mysql-api

Express + Sequelize API for accounts/auth with MySQL/TiDB Cloud.

## Requirements

- Node.js 18+
- MySQL-compatible database (local MySQL or TiDB Cloud)

## Setup

1. Install dependencies

   npm install

2. Create a .env file (example)

   DB_HOST=your-db-host
   DB_PORT=3306
   DB_USER=your-db-user
   DB_PASSWORD=your-db-password
   DB_NAME=node_mysql_api

   JWT_SECRET=your-secret

   RESEND*API_KEY=re*\*\*\*
   EMAIL_FROM=verified@your-domain.com
   TEST_EMAIL_TO=

   # Optional SMTP override

   SMTP*HOST=smtp.resend.com
   SMTP_PORT=465
   SMTP_SECURE=true
   SMTP_USER=resend
   SMTP_PASS=re*\*\*\*

   # Enable TLS for TiDB Cloud

   DB_SSL=true

3. Start the server

   npm start

The API listens on:

- Local: http://localhost:4000
- Production: process.env.PORT (Render sets this)

## Routes

- POST /accounts/register
- POST /accounts/authenticate
- POST /accounts/refresh-token
- POST /accounts/verify-email
- POST /accounts/forgot-password
- POST /accounts/reset-password
- GET /accounts (admin only)

Swagger UI:

- /api-docs

## Notes

- The refresh token is stored in an httpOnly cookie.
- For cross-site usage (Vercel frontend + Render API), cookies require:
  - SameSite=None and Secure (handled in production)
  - HTTPS
- If email sending is slow or failing, check Render env vars and SMTP access.

## Deploy (Render)

- Set all environment variables in Render (Render does not load local .env).
- Ensure DB_SSL=true when using TiDB Cloud.
- Redeploy after env changes.
