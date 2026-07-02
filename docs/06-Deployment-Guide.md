# 06 - Deployment Guide

## 1. Cover Page
**Project Name:** Aether Studio  
**Version:** 1.0.0 | **Date:** July 2, 2026  
**Author:** Principal Solutions Architect  

## 2. Infrastructure Overview
Aether Studio is a hybrid application deployed across two primary managed platforms:
- **Compute & CDN:** Vercel (Next.js Edge Middleware + Serverless Node Functions).
- **Database & Identity:** Supabase (PostgreSQL + GoTrue Auth).

## 3. Local Development Setup
1. **Clone Repo:** `git clone <repo>`
2. **Install Deps:** `npm install`
3. **Set Environment:** Copy `.env.example` to `.env.local` and populate Supabase keys (`DATABASE_URL`, `DIRECT_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`).
4. **Database Initialization:** Run `npm run db:setup` to push schema, generate Prisma, and seed the admin user.
5. **Start Dev Server:** `npm run dev`

## 4. Production Deployment (Vercel)
### 4.1 Environment Variables
In the Vercel dashboard, configure the following secrets:
- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (Keep hidden)
- `DATABASE_URL` (Use Port 6543 for PgBouncer)
- `DIRECT_URL` (Use Port 5432 for Migrations)

### 4.2 Build Commands
- **Build Command:** `prisma generate && next build`
- **Install Command:** `npm install`
- **Output Directory:** `.next`

### 4.3 Database Migrations
Prisma migrations should be executed automatically during the Vercel Build phase or manually via a GitHub Action before the Vercel build triggers:
`npx prisma migrate deploy`

## 5. Rollback Strategy
- **Application Rollbacks:** Vercel provides instant 1-click rollbacks to previous successful deployments.
- **Database Rollbacks:** Schema migrations are strictly designed to be forward-only and non-destructive. If a migration must be reverted, a new "down" migration is authored and deployed. In catastrophic scenarios, Supabase PITR (Point in Time Recovery) is utilized.

## 6. Monitoring & Logging
- Edge and Serverless execution logs are aggregated via Vercel Logs.
- Database query latency and connection limits are monitored via the Supabase Dashboard.
