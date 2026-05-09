# CollegeCompass

A modern College Discovery + Decision Platform built with Next.js 15, React, Tailwind CSS, PostgreSQL, and Prisma.

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 1. Install Dependencies
Run the following command to install all required packages:
```bash
npm install
```

### 2. Neon PostgreSQL Database Setup
1. Go to [Neon.tech](https://neon.tech/) and sign up for a free account.
2. Create a new project and database.
3. Once created, copy the connection string from the Neon dashboard. It should look like this: `postgresql://user:password@endpoint.neon.tech/dbname?sslmode=require`.

### 3. Environment Variables
Create a `.env` file in the root of the project and add your Neon database URL:
```env
DATABASE_URL="your-neon-database-url-here"
JWT_SECRET="your-super-secret-jwt-key"
```

### 4. Prisma Migration & Seeding
Once the `.env` file is set up, run the following commands to create the database tables and populate them with the initial 15 Indian colleges:

```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```

### 5. Run the Application Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Vercel Deployment Steps
1. Push your code to a GitHub repository.
2. Go to [Vercel](https://vercel.com/) and click "Add New..." -> "Project".
3. Import your GitHub repository.
4. In the "Environment Variables" section, add:
   - `DATABASE_URL` (your Neon connection string)
   - `JWT_SECRET` (a strong random string)
5. The build command will automatically be detected as `npm run build`.
6. Click **Deploy**.

> **Note**: The application uses robust mock data fallbacks in the API and UI. This means even if you run `npm run dev` before configuring your Neon DB, the UI will still render beautifully to show the design and layout of the MVP!
