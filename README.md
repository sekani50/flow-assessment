# Flowva Rewards Hub

A React + TypeScript application built with Vite and Supabase for managing rewards and points.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Update `.env.local` with your Supabase credentials:
```
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

3. Run the development server:
```bash
npm run dev
```

## Database Schema

See `supabase-schema.sql` for the required database tables and policies.

## Supabase Setup

1. Run the SQL from `supabase-schema.sql` in your Supabase SQL editor to create the necessary tables.

2. Update `.env.local` with your Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_url_here
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
   ```

## Cloudinary Setup

Screenshots for Reclaim claims are uploaded to Cloudinary. The upload function is configured with:
- Cloud name: `*******`
- Upload preset: `*******`

The function automatically handles image uploads and returns the secure URL which is stored in the database.

