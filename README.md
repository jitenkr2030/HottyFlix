# HottyFlix - Premium OTT Streaming Platform

## Project Overview

HottyFlix is a full-featured Over-The-Top (OTT) streaming platform built with modern technologies, designed for regional content creators and bold entertainment enthusiasts. The platform supports subscription-based models, short episodic content, adaptive bitrate streaming, and a complete creator ecosystem.

## Tech Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| Frontend | Next.js 14 (App Router) | SEO-optimized, PWA-ready UI with streaming layouts |
| Backend Core | Django 5 + DRF | User management, subscriptions, payments, admin CMS |
| Streaming Engine | Sanic | High-speed video APIs, WebSocket, real-time analytics |
| Database | PostgreSQL 16 | Primary data store with Redis for caching |
| Storage | MinIO/S3 Compatible | Video assets, thumbnails, user uploads |
| CDN | Cloudflare | Global content delivery with signed URLs |
| Video Processing | FFmpeg + Shaka Packager | HLS transcoding, adaptive bitrate segments |
| Payments | Razorpay + Stripe | Subscription billing, UPI/cards/wallets |
| Container | Docker + Kubernetes | Orchestrated deployment |

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        Cloudflare CDN                            │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                      Nginx API Gateway                          │
│                   (Load Balancing + SSL)                         │
└────────────────────────────┬────────────────────────────────────┘
                             │
        ┌────────────────────┴────────────────────┐
        ▼                                         ▼
┌───────────────┐                        ┌───────────────┐
│  Django Core  │                        │ Sanic Stream  │
│  (Port 8000) │                        │  (Port 7000)  │
└───────┬───────┘                        └───────┬───────┘
        │                                        │
        ▼                                        ▼
┌───────────────┐                        ┌───────────────┐
│  PostgreSQL   │                        │     Redis     │
│  (Primary DB) │                        │   (Cache)    │
└───────────────┘                        └───────────────┘
        │
        ▼
┌─────────────────────────────────────────────────────────────────┐
│                     MinIO / S3 Storage                           │
│              (Videos, Thumbnails, Assets)                       │
└─────────────────────────────────────────────────────────────────┘
```

## Features

### User Features
- OTP login via SMS
- Email/password authentication
- JWT token management
- Multi-device support (up to 3 devices)
- Profile management (up to 5 profiles per account)
- Watch history tracking
- Continue watching section
- Favorites/bookmarks
- Download for offline viewing
- Personalized recommendations

### Streaming Features
- HLS adaptive bitrate streaming (360p/480p/720p/1080p)
- Multi-audio track support
- Subtitle support (SRT/VTT)
- Episode autoplay (5-second countdown)
- Intro skip functionality
- Resume playback from last position
- Playback speed control (0.5x - 2x)
- Quality selection (Auto/Manual)

### Content Management
- Drama series with episodes
- Movies and short films
- Regional originals
- Creator exclusives
- Reality content
- Genre-based categorization
- Actor/director profiles
- Trending and new releases

### Subscription System
- Weekly plan (₹29/week)
- Monthly plan (₹99/month)
- Quarterly plan (₹249/quarter)
- Annual plan (₹799/year)
- Free tier with limited content
- Coupon/promotion support
- Payment methods: UPI, Cards, Wallets

### Creator Features
- Creator dashboard
- Content upload portal
- Analytics and revenue tracking
- Audience insights
- Content performance metrics
- Payout management

### Admin Features
- Content management (upload, schedule, edit)
- Banner management
- Subscription management
- User moderation
- Analytics dashboard
- Revenue reports
- Content moderation queue
- Creator management

## Database Models

### Core Models
- `User`: Authentication, profiles, preferences
- `Profile`: Multi-profile support per user
- `Subscription`: Plan, status, billing cycle
- `Payment`: Transaction history, invoices
- `Device`: Registered devices, limits

### Content Models
- `Movie`: Full-length content
- `Series`: Series metadata
- `Episode`: Individual episodes
- `Genre`: Content categorization
- `Actor`: Actor/director profiles
- `Studio`: Content studio management
- `Creator`: Creator accounts

### Engagement Models
- `WatchHistory`: Viewing progress
- `Favorite`: User favorites
- `Rating`: Content ratings
- `Comment`: User comments
- `Notification`: User notifications

## API Endpoints

### Authentication
- `POST /api/auth/otp/send` - Send OTP
- `POST /api/auth/otp/verify` - Verify OTP
- `POST /api/auth/register` - Email registration
- `POST /api/auth/login` - Email login
- `POST /api/auth/refresh` - Refresh JWT
- `POST /api/auth/logout` - Logout

### User
- `GET /api/users/me` - Current user
- `PUT /api/users/me` - Update profile
- `GET /api/profiles` - List profiles
- `POST /api/profiles` - Create profile
- `GET /api/devices` - Registered devices
- `DELETE /api/devices/{id}` - Remove device

### Content
- `GET /api/content` - List content (with filters)
- `GET /api/content/{id}` - Content details
- `GET /api/series/{id}` - Series details
- `GET /api/episodes/{id}` - Episode details
- `GET /api/search` - Search content
- `GET /api/recommendations` - Personalized picks

### Streaming
- `GET /api/stream/{id}` - Get stream URL
- `GET /api/stream/{id}/subtitles` - Get subtitles
- `POST /api/stream/{id}/progress` - Report progress

### Subscription
- `GET /api/subscription/plans` - List plans
- `POST /api/subscription/subscribe` - Subscribe
- `GET /api/subscription/status` - Current status
- `POST /api/subscription/cancel` - Cancel subscription
- `POST /api/subscription/apply-coupon` - Apply coupon

### Watchlist
- `GET /api/watchlist` - User watchlist
- `POST /api/watchlist` - Add to watchlist
- `DELETE /api/watchlist/{id}` - Remove from watchlist
- `GET /api/history` - Watch history
- `POST /api/history` - Update history

## Security Features

- JWT token authentication with refresh tokens
- Signed URLs for video content (15-minute expiry)
- Device registration and limits
- Geo-blocking for content restrictions
- Rate limiting on API endpoints
- Input validation and sanitization
- XSS and CSRF protection
- Content watermarking (user-specific)

## Deployment

### Docker Compose (Development)
```bash
cd docker
docker-compose up -d
```

### Kubernetes (Production)
```bash
cd kubernetes
kubectl apply -f .
```

### Environment Variables
See `.env.example` files in each service.

## Development

### Prerequisites
- Node.js 20+
- Python 3.12+
- PostgreSQL 16+
- Redis 7+
- FFmpeg 6+
- MinIO or AWS S3

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Streaming Service
```bash
cd streaming
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python main.py
```

## License

Proprietary - All rights reserved