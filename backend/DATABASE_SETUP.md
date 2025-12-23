# Database Setup Guide

## Prerequisites

- MySQL or MariaDB server running on localhost:3306
- Database user: `root`
- Database password: `W1ndowsXP,`

## Setup Steps

### 1. Create the `.env` file

Create a `.env` file in the `backend/` directory with the following content:

```env
# Database
# Note: Password contains a comma, so it's URL encoded as %2C
DATABASE_URL="mysql://root:W1ndowsXP%2C@localhost:3306/dms_ukc_ts"

# Server
PORT=3000
NODE_ENV=development

# Frontend URL for CORS
FRONTEND_URL=http://localhost:5173
```

**Important**: The password `W1ndowsXP,` contains a comma, which needs to be URL-encoded as `%2C` in the connection string.

### 2. Create the Database

Run the database creation script:

```bash
cd backend
npm run db:create
```

This will create the `dms_ukc_ts` database if it doesn't exist.

### 3. Run Prisma Setup

Run the complete database setup (creates DB, generates client, and runs migrations):

```bash
npm run db:setup
```

Or run the steps individually:

```bash
# Generate Prisma client
npm run prisma:generate

# Run migrations (creates tables)
npm run prisma:migrate
```

### 4. Verify Connection

You can verify the connection by:

1. Testing the Prisma connection:
   ```bash
   npm run db:test
   ```

2. Opening Prisma Studio:
   ```bash
   npm run prisma:studio
   ```

3. Or checking the database directly:
   ```bash
   mysql -u root -p -e "USE dms_ukc_ts; SHOW TABLES;"
   ```

## Troubleshooting

### Connection Errors

If you get connection errors:

1. **Check MySQL is running**:
   ```bash
   sudo systemctl status mysql
   # or
   sudo systemctl status mariadb
   ```

2. **Verify credentials**: Make sure the username and password are correct

3. **Check port**: Default MySQL port is 3306

4. **URL encoding**: Special characters in passwords must be URL-encoded:
   - Comma `,` → `%2C`
   - At sign `@` → `%40`
   - Colon `:` → `%3A`
   - Slash `/` → `%2F`
   - Hash `#` → `%23`
   - Question mark `?` → `%3F`
   - Ampersand `&` → `%26`
   - Equals `=` → `%3D`
   - Plus `+` → `%2B`
   - Space ` ` → `%20` or `+`

### Database Already Exists

If the database already exists, the script will not fail - it uses `CREATE DATABASE IF NOT EXISTS`.

### Migration Issues

If migrations fail:

1. Make sure the database exists
2. Check that the DATABASE_URL in `.env` is correct
3. Verify you have the necessary permissions

