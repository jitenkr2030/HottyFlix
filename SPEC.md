# HottyFlix - Complete Technical Specification

## Project Overview

**Project Name:** HottyFlix  
**Type:** Premium OTT Streaming Platform  
**Core Functionality:** A full-featured over-the-top (OTT) streaming platform for regional entertainment, supporting subscription-based models, short episodic content, adaptive bitrate streaming, and a complete creator ecosystem.  
**Target Users:** Regional content consumers, creators, and studios seeking a platform for bold entertainment and short-format premium content.

## Technical Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                CLIENT LAYER                                  │
│  ┌─────────────────────┐  ┌─────────────────────┐  ┌─────────────────────┐│
│  │   Next.js Web App   │  │  React Native Mobile │  │   Smart TV Apps     ││
│  │   (PWA Enabled)      │  │   (iOS & Android)    │  │   (Android TV, TV)  ││
│  └─────────────────────┘  └─────────────────────┘  └─────────────────────┘│
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                              CDN LAYER                                       │
│  ┌─────────────────────────────────────────────────────────────────────────┐│
│  │                    Cloudflare / S3 CloudFront                           ││
│  │         (Static Assets, Video Segments, Signed URLs)                    ││
│  └─────────────────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           API GATEWAY LAYER                                  │
│  ┌─────────────────────┐                                                    │
│  │   Nginx Reverse     │  ┌──────────────────────────────────────────────┐│
│  │   Proxy & Load      │  │  Rate Limiting | SSL Termination | Caching   ││
│  │   Balancer          │  └──────────────────────────────────────────────┘│
│  └─────────────────────┘                                                    │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                    ┌───────────────┴───────────────┐
                    ▼                               ▼
    ┌───────────────────────────┐    ┌───────────────────────────┐
    │     Django Core API        │    │    Sanic Streaming API    │
    │     (Port: 8000)           │    │    (Port: 7000)           │
    │  ┌─────────────────────┐   │    │  ┌─────────────────────┐   │
    │  │  User Management    │   │    │  │  Video Streaming   │   │
    │  │  Subscription Mgmt   │   │    │  │  HLS Delivery      │   │
    │  │  Content Metadata    │   │    │  │  Adaptive Bitrate   │   │
    │  │  Payment Gateway     │   │    │  │  Progress Tracking  │   │
    │  │  Admin CMS           │   │    │  │  WebSocket Events   │   │
    │  └─────────────────────┘   │    │  └─────────────────────┘   │
    └───────────────────────────┘    └───────────────────────────┘
                    │                               │
                    ▼                               ▼
    ┌───────────────────────────┐    ┌───────────────────────────┐
    │       PostgreSQL           │    │         Redis             │
    │  (Primary Database)        │    │  (Sessions, Cache, Pub/Sub)│
    │  - Users, Profiles         │    │  - JWT Session Cache       │
    │  - Content, Episodes        │    │  - API Response Cache      │
    │  - Subscriptions, Payments │    │  - Stream Session State    │
    │  - Watch History, etc.      │    │  - Real-time Analytics     │
    └───────────────────────────┘    └───────────────────────────┘
                    │
                    ▼
    ┌─────────────────────────────────────────────────────────────────────────┐
    │                           STORAGE LAYER                                 │
    │  ┌─────────────────────┐  ┌─────────────────────┐  ┌─────────────────────┐
    │  │    MinIO / S3        │  │   Video Processing   │  │    CDN Cache        │
    │  │  - Original Videos   │  │   - FFmpeg Workers   │  │  - HLS Segments     │
    │  │  - HLS Output        │  │  - Transcoding Jobs  │  │  - Thumbnails       │
    │  │  - Thumbnails        │  │  - Thumbnail Gen      │  │  - Static Assets    │
    │  │  - Subtitles         │  │  - Watermarking       │  │                     │
    │  └─────────────────────┘  └─────────────────────┘  └─────────────────────┘
    └─────────────────────────────────────────────────────────────────────────┘
```

## Frontend Specification (Next.js 14)

### Technology Stack
- **Framework:** Next.js 14 with App Router
- **Language:** TypeScript 5.4+
- **Styling:** Tailwind CSS 3.4 with custom configuration
- **State Management:** Zustand for global state, React Query for server state
- **Video Player:** Video.js with HLS.js integration
- **Forms:** React Hook Form with Zod validation
- **Animations:** Framer Motion
- **Notifications:** React Hot Toast / Sonner

### Directory Structure
```
frontend/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── otp-verify/
│   │   │   └── forgot-password/
│   │   ├── (main)/
│   │   │   ├── browse/
│   │   │   ├── movies/
│   │   │   ├── series/
│   │   │   ├── watch/
│   │   │   ├── profiles/
│   │   │   ├── search/
│   │   │   └── downloads/
│   │   ├── subscription/
│   │   │   ├── plans/
│   │   │   ├── checkout/
│   │   │   └── success/
│   │   ├── settings/
│   │   │   ├── account/
│   │   │   ├── profiles/
│   │   │   ├── devices/
│   │   │   ├── notifications/
│   │   │   └── playback/
│   │   ├── creator/
│   │   │   ├── dashboard/
│   │   │   ├── upload/
│   │   │   ├── analytics/
│   │   │   └── earnings/
│   │   ├── admin/
│   │   │   ├── dashboard/
│   │   │   ├── content/
│   │   │   ├── users/
│   │   │   ├── creators/
│   │   │   ├── subscriptions/
│   │   │   ├── payments/
│   │   │   └── reports/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── modal.tsx
│   │   │   ├── dropdown.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── skeleton.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── toast.tsx
│   │   │   └── tooltip.tsx
│   │   ├── layout/
│   │   │   ├── header.tsx
│   │   │   ├── footer.tsx
│   │   │   ├── sidebar.tsx
│   │   │   ├── mobile-nav.tsx
│   │   │   └── profile-switcher.tsx
│   │   ├── content/
│   │   │   ├── content-card.tsx
│   │   │   ├── content-row.tsx
│   │   │   ├── content-grid.tsx
│   │   │   ├── content-detail.tsx
│   │   │   ├── episode-list.tsx
│   │   │   ├── season-selector.tsx
│   │   │   ├── genre-tag.tsx
│   │   │   ├── rating-display.tsx
│   │   │   └── maturity-badge.tsx
│   │   ├── player/
│   │   │   ├── video-player.tsx
│   │   │   ├── player-controls.tsx
│   │   │   ├── quality-selector.tsx
│   │   │   ├── subtitle-selector.tsx
│   │   │   ├── audio-selector.tsx
│   │   │   ├── playback-speed.tsx
│   │   │   └── progress-bar.tsx
│   │   ├── auth/
│   │   │   ├── login-form.tsx
│   │   │   ├── otp-input.tsx
│   │   │   ├── register-form.tsx
│   │   │   └── password-input.tsx
│   │   ├── subscription/
│   │   │   ├── plan-card.tsx
│   │   │   ├── payment-form.tsx
│   │   │   ├── razorpay-button.tsx
│   │   │   └── subscription-status.tsx
│   │   └── common/
│   │       ├── infinite-scroll.tsx
│   │       ├── lazy-image.tsx
│   │       ├── error-boundary.tsx
│   │       └── loading-spinner.tsx
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useContent.ts
│   │   ├── useSubscription.ts
│   │   ├── useWatchlist.ts
│   │   ├── usePlayer.ts
│   │   └── useInfiniteScroll.ts
│   ├── store/
│   │   ├── auth-context.tsx
│   │   ├── player-context.tsx
│   │   └── ui-context.tsx
│   ├── lib/
│   │   ├── api.ts
│   │   ├── auth-utils.ts
│   │   ├── formatters.ts
│   │   ├── validators.ts
│   │   └── constants.ts
│   └── types/
│       └── index.ts
├── public/
│   ├── manifest.json
│   ├── icons/
│   └── og-image.jpg
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
└── postcss.config.js
```

### Page Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Landing page with banners, trending, recommendations |
| `/browse` | Browse | Full content library with filters |
| `/movies` | Movies | Movie listing with genre filters |
| `/movies/[id]` | MovieDetail | Full movie details and player |
| `/series` | Series | Series listing |
| `/series/[id]` | SeriesDetail | Series info, seasons, episodes |
| `/watch/[id]` | Player | Video player with controls |
| `/search` | Search | Full-text search with suggestions |
| `/profiles` | Profiles | Profile management |
| `/subscription/plans` | Plans | Subscription plan comparison |
| `/subscription/checkout` | Checkout | Payment processing |
| `/settings/*` | Settings | User settings pages |
| `/downloads` | Downloads | Download management |
| `/creator/*` | Creator | Creator dashboard routes |
| `/admin/*` | Admin | Admin dashboard routes |

### Key Components

#### 1. Video Player Component
- Custom Video.js wrapper with HLS support
- Adaptive bitrate quality selection
- Subtitle track selection (SRT/VTT)
- Audio track selection
- Playback speed control (0.5x - 2x)
- Keyboard shortcuts
- Progress bar with preview thumbnails
- Resume playback functionality
- Intro skip button
- Episode autoplay with countdown

#### 2. Content Cards
- Horizontal and vertical layouts
- Lazy loading images
- Hover preview (for series)
- Progress indicator for continue watching
- Premium badge
- Maturity rating badge
- Rating display
- Quick add to watchlist

#### 3. Authentication Flow
- OTP via phone (Twilio)
- Email/password registration
- Social login (Google, Facebook)
- Multi-device session management
- PIN-protected profiles

#### 4. Subscription Flow
- Plan comparison
- Razorpay integration
- UPI/Card/Wallet payments
- Coupon/promotion codes
- Subscription status display
- Auto-renewal management

## Backend Specification (Django)

### Technology Stack
- **Framework:** Django 5.0 with Django REST Framework
- **Database:** PostgreSQL 16
- **Cache:** Redis
- **Authentication:** JWT with PyJWT
- **Task Queue:** Celery with Redis broker
- **File Storage:** Boto3 for S3/MinIO

### Django Apps Structure
```
backend/
├── config/
│   ├── settings/
│   │   ├── base.py
│   │   ├── development.py
│   │   ├── production.py
│   │   └── test.py
│   ├── urls.py
│   ├── wsgi.py
│   └── asgi.py
├── apps/
│   ├── core/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── permissions.py
│   ├── accounts/
│   │   ├── models.py (User, Profile, Device)
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── managers.py
│   ├── content/
│   │   ├── models.py (Movie, Series, Episode, Genre, Actor)
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── filters.py
│   ├── streaming/
│   │   ├── models.py (StreamSession, WatchProgress)
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   ├── subscription/
│   │   ├── models.py (Plan, Subscription, Coupon)
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── webhooks.py
│   ├── payments/
│   │   ├── models.py (Payment, Transaction)
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── gateways/
│   │       ├── razorpay.py
│   │       └── stripe.py
│   ├── watchlist/
│   │   ├── models.py (Watchlist, WatchHistory, Favorite)
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   ├── creator/
│   │   ├── models.py (Creator, Studio, ContentAnalytics)
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   ├── notifications/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── tasks.py
│   └── admin_panel/
│       ├── views.py
│       ├── urls.py
│       └── reports.py
├── middleware/
│   ├── ratelimit.py
│   ├── security.py
│   └── cors.py
├── utils/
│   ├── storage.py
│   ├── transcoding.py
│   ├── encryption.py
│   └── helpers.py
├── tasks/
│   ├── transcoding.py
│   ├── analytics.py
│   ├── notifications.py
│   └── subscriptions.py
├── tests/
│   ├── unit/
│   └── integration/
├── requirements.txt
└── manage.py
```

### Database Models

#### User & Authentication
```python
class User(AbstractBaseUser, PermissionsMixin):
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15, unique=True, null=True)
    name = models.CharField(max_length=255)
    avatar = models.URLField(null=True)
    is_verified = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    last_login = models.DateTimeField(null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    # ... relationships

class Profile(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    avatar = models.CharField(max_length=50)  # Predefined avatars
    is_kids = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    pin_enabled = models.BooleanField(default=False)
    pin = models.CharField(max_length=6, null=True)  # Encrypted

class Device(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    device_id = models.CharField(max_length=255, unique=True)
    name = models.CharField(max_length=255)
    type = models.CharField(choices=DEVICE_TYPES)
    last_active = models.DateTimeField(auto_now=True)
    is_current = models.BooleanField(default=False)
```

#### Content
```python
class Genre(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)
    description = models.TextField(null=True)
    image = models.URLField(null=True)

class Actor(models.Model):
    name = models.CharField(max_length=255)
    bio = models.TextField(null=True)
    avatar = models.URLField()
    birth_date = models.DateField(null=True)
    filmography = models.JSONField(default=list)

class Movie(models.Model):
    title = models.CharField(max_length=500)
    description = models.TextField()
    thumbnail = models.URLField()
    poster = models.URLField(null=True)
    trailer_url = models.URLField(null=True)
    duration = models.IntegerField()  # in seconds
    release_date = models.DateField()
    maturity_rating = models.CharField(choices=RATINGS)
    is_premium = models.BooleanField(default=True)
    is_free = models.BooleanField(default=False)
    view_count = models.BigIntegerField(default=0)
    rating = models.DecimalField(max_digits=3, decimal_places=2, default=0)
    genres = models.ManyToManyField(Genre)
    actors = models.ManyToManyField(Actor, through='MovieActor')
    director = models.ForeignKey(Actor, on_delete=models.SET_NULL, null=True, related_name='directed_movies')
    studio = models.ForeignKey('Studio', on_delete=models.SET_NULL, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    # ... video fields

class Series(models.Model):
    title = models.CharField(max_length=500)
    description = models.TextField()
    thumbnail = models.URLField()
    poster = models.URLField(null=True)
    trailer_url = models.URLField(null=True)
    maturity_rating = models.CharField(choices=RATINGS)
    is_premium = models.BooleanField(default=True)
    is_free = models.BooleanField(default=False)
    total_episodes = models.IntegerField(default=0)
    view_count = models.BigIntegerField(default=0)
    rating = models.DecimalField(max_digits=3, decimal_places=2, default=0)
    genres = models.ManyToManyField(Genre)
    studio = models.ForeignKey('Studio', on_delete=models.SET_NULL, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

class Season(models.Model):
    series = models.ForeignKey(Series, on_delete=models.CASCADE)
    season_number = models.IntegerField()
    title = models.CharField(max_length=255)
    description = models.TextField(null=True)
    release_date = models.DateField(null=True)

class Episode(models.Model):
    series = models.ForeignKey(Series, on_delete=models.CASCADE)
    season = models.ForeignKey(Season, on_delete=models.CASCADE)
    episode_number = models.IntegerField()
    title = models.CharField(max_length=500)
    description = models.TextField()
    thumbnail = models.URLField()
    duration = models.IntegerField()  # in seconds
    stream_url = models.URLField()
    subtitle_tracks = models.JSONField(default=list)
    audio_tracks = models.JSONField(default=list)
    is_premium = models.BooleanField(default=True)
    release_date = models.DateField()
    # ... HLS playlist URL
```

#### Subscription & Payments
```python
class SubscriptionPlan(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    currency = models.CharField(default='INR')
    duration_days = models.IntegerField()
    features = models.JSONField(default=list)
    is_active = models.BooleanField(default=True)

class Subscription(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    plan = models.ForeignKey(SubscriptionPlan, on_delete=models.CASCADE)
    status = models.CharField(choices=STATUS_CHOICES)
    start_date = models.DateTimeField()
    end_date = models.DateTimeField()
    auto_renew = models.BooleanField(default=True)
    payment_method = models.CharField(null=True)
    razorpay_subscription_id = models.CharField(max_length=255, null=True)

class Coupon(models.Model):
    code = models.CharField(max_length=50, unique=True)
    discount_type = models.CharField(choices=[('percentage', 'Percentage'), ('fixed', 'Fixed')])
    discount_value = models.DecimalField(max_digits=10, decimal_places=2)
    min_amount = models.DecimalField(max_digits=10, decimal_places=2, null=True)
    max_uses = models.IntegerField(null=True)
    current_uses = models.IntegerField(default=0)
    valid_from = models.DateTimeField()
    valid_until = models.DateTimeField()
    is_active = models.BooleanField(default=True)

class Payment(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    subscription = models.ForeignKey(Subscription, on_delete=models.SET_NULL, null=True)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    currency = models.CharField(default='INR')
    status = models.CharField(choices=PAYMENT_STATUS)
    method = models.CharField(choices=PAYMENT_METHODS)
    transaction_id = models.CharField(max_length=255, null=True)
    razorpay_order_id = models.CharField(max_length=255, null=True)
    razorpay_payment_id = models.CharField(max_length=255, null=True)
    invoice_url = models.URLField(null=True)
    created_at = models.DateTimeField(auto_now_add=True)
```

#### Engagement
```python
class WatchHistory(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    profile = models.ForeignKey(Profile, on_delete=models.CASCADE)
    content_type = models.CharField(choices=[('movie', 'Movie'), ('episode', 'Episode')])
    content_id = models.PositiveIntegerField()
    position = models.IntegerField()  # seconds
    duration = models.IntegerField()  # seconds
    completed = models.BooleanField(default=False)
    last_watched = models.DateTimeField(auto_now=True)

class Watchlist(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    profile = models.ForeignKey(Profile, on_delete=models.CASCADE)
    content_type = models.CharField(choices=[('movie', 'Movie'), ('series', 'Series')])
    content_id = models.PositiveIntegerField()
    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'profile', 'content_type', 'content_id')

class Favorite(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    profile = models.ForeignKey(Profile, on_delete=models.CASCADE)
    content_type = models.CharField(choices=[('movie', 'Movie'), ('series', 'Series')])
    content_id = models.PositiveIntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

class Rating(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    content_type = models.CharField(choices=[('movie', 'Movie'), ('series', 'Series')])
    content_id = models.PositiveIntegerField()
    rating = models.IntegerField()  # 1-5
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
```

### API Endpoints

#### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/otp/send` | Send OTP to phone |
| POST | `/api/auth/otp/verify` | Verify OTP and get tokens |
| POST | `/api/auth/register` | Register with email |
| POST | `/api/auth/login` | Login with email/password |
| POST | `/api/auth/refresh` | Refresh access token |
| POST | `/api/auth/logout` | Logout and invalidate tokens |
| POST | `/api/auth/forgot-password` | Request password reset |
| POST | `/api/auth/reset-password` | Reset password with token |

#### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/me` | Get current user |
| PUT | `/api/users/me` | Update user profile |
| DELETE | `/api/users/me` | Delete account |

#### Profiles
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/profiles` | List user profiles |
| POST | `/api/profiles` | Create profile |
| PUT | `/api/profiles/{id}` | Update profile |
| DELETE | `/api/profiles/{id}` | Delete profile |

#### Devices
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/devices` | List registered devices |
| DELETE | `/api/devices/{id}` | Remove device |
| DELETE | `/api/devices` | Remove all other devices |

#### Content
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/content` | List content (paginated) |
| GET | `/api/content/{id}` | Content details |
| GET | `/api/content/trending` | Trending content |
| GET | `/api/content/new-releases` | New releases |
| GET | `/api/movies/{id}` | Movie details |
| GET | `/api/series/{id}` | Series details |
| GET | `/api/series/{id}/seasons` | Series seasons |
| GET | `/api/series/{id}/episodes` | Season episodes |
| GET | `/api/episodes/{id}` | Episode details |
| GET | `/api/search` | Search content |
| GET | `/api/recommendations` | Personalized recommendations |

#### Genres & Actors
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/genres` | List all genres |
| GET | `/api/genres/{id}` | Genre details |
| GET | `/api/genres/{id}/content` | Genre content |
| GET | `/api/actors` | List actors |
| GET | `/api/actors/{id}` | Actor details |

#### Streaming
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/stream/{content_id}` | Get signed stream URL |
| GET | `/api/stream/{content_id}/subtitles` | Get subtitle tracks |
| POST | `/api/stream/{content_id}/progress` | Report watch progress |

#### Subscription
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/subscription/plans` | List subscription plans |
| GET | `/api/subscription/status` | Current subscription status |
| POST | `/api/subscription/subscribe` | Create subscription |
| POST | `/api/subscription/cancel` | Cancel subscription |
| POST | `/api/subscription/apply-coupon` | Apply coupon code |
| POST | `/api/subscription/create-order` | Create Razorpay order |

#### Payments
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/payments/verify` | Verify payment |
| GET | `/api/payments/history` | Payment history |
| GET | `/api/payments/invoice/{id}` | Get invoice |

#### Watchlist & History
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/watchlist` | User watchlist |
| POST | `/api/watchlist` | Add to watchlist |
| DELETE | `/api/watchlist/{content_id}` | Remove from watchlist |
| GET | `/api/history` | Watch history |
| POST | `/api/history` | Update watch progress |
| DELETE | `/api/history` | Clear watch history |

#### Favorites
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/favorites` | User favorites |
| POST | `/api/favorites` | Add to favorites |
| DELETE | `/api/favorites/{content_id}` | Remove from favorites |

#### Notifications
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notifications` | List notifications |
| PUT | `/api/notifications/{id}/read` | Mark as read |
| PUT | `/api/notifications/read-all` | Mark all as read |
| DELETE | `/api/notifications/{id}` | Delete notification |

## Streaming Service Specification (Sanic)

### Technology Stack
- **Framework:** Sanic 24.x
- **Language:** Python 3.12
- **Purpose:** High-performance video streaming and real-time services

### Features
1. HLS segment delivery
2. Adaptive bitrate streaming
3. Signed URL generation
4. Progress tracking via WebSocket
5. Real-time analytics collection
6. CDN cache invalidation

### Endpoints
```
GET /stream/{content_id} - Get HLS manifest
GET /stream/{content_id}/{quality}/{segment}.ts - Get video segment
GET /stream/{content_id}/subtitles/{track}.vtt - Get subtitle track
WS /ws/progress - WebSocket for progress updates
GET /health - Health check
```

## Video Processing Specification

### Transcoding Pipeline
1. **Input:** Raw video upload (MP4, MKV, AVI, MOV, WebM)
2. **Process:** FFmpeg transcoding with multiple quality levels
3. **Output:** HLS segments at 360p, 480p, 720p, 1080p
4. **Storage:** S3/MinIO with CDN distribution

### FFmpeg Commands
```bash
# 1080p
ffmpeg -i input.mp4 -c:v libx264 -preset fast -crf 23 -c:a aac -b:a 128k \
  -vf "scale=-2:1080" -f hls -hls_time 6 -hls_list_size 0 \
  -hls_segment_filename "1080p_%03d.ts" output/1080p.m3u8

# 720p
ffmpeg -i input.mp4 -c:v libx264 -preset fast -crf 24 -c:a aac -b:a 96k \
  -vf "scale=-2:720" -f hls -hls_time 6 -hls_list_size 0 \
  -hls_segment_filename "720p_%03d.ts" output/720p.m3u8

# 480p
ffmpeg -i input.mp4 -c:v libx264 -preset fast -crf 25 -c:a aac -b:a 64k \
  -vf "scale=-2:480" -f hls -hls_time 6 -hls_list_size 0 \
  -hls_segment_filename "480p_%03d.ts" output/480p.m3u8

# 360p
ffmpeg -i input.mp4 -c:v libx264 -preset fast -crf 26 -c:a aac -b:a 48k \
  -vf "scale=-2:360" -f hls -hls_time 6 -hls_list_size 0 \
  -hls_segment_filename "360p_%03d.ts" output/360p.m3u8
```

### Thumbnail Generation
```bash
ffmpeg -i input.mp4 -vf "fps=1/60,scale=320:-1" -vframes 60 thumb_%03d.jpg
ffmpeg -i input.mp4 -ss 00:05:00 -vframes 1 -q:v 2 poster.jpg
```

## Security Specification

### Authentication
- JWT tokens with 15-minute expiry
- Refresh tokens with 7-day expiry
- Token rotation on refresh
- Device fingerprinting

### Video Security
- Signed URLs with 15-minute expiry
- IP-based access restrictions
- Geo-blocking support
- User-specific watermarking
- DRM integration (Widevine, FairPlay - future)

### API Security
- Rate limiting (60 requests/minute)
- CORS configuration
- Input validation and sanitization
- XSS and CSRF protection
- SQL injection prevention

## Payment Integration

### Razorpay Integration
1. Create plan in Razorpay Dashboard
2. Create subscription via API
3. Handle webhook for payment events
4. Manage renewals and cancellations

### Payment Flow
```
User selects plan
    │
    ▼
Create Razorpay Order
    │
    ▼
Show Razorpay Checkout
    │
    ▼
Handle payment success webhook
    │
    ▼
Activate subscription
    │
    ▼
Send confirmation email
```

## Deployment Specification

### Docker Configuration
```yaml
# docker-compose.yml
version: '3.8'

services:
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf
      - ./nginx/ssl:/etc/nginx/ssl
    depends_on:
      - frontend
      - backend
      - streaming

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    environment:
      - NODE_ENV=production
      - API_URL=http://backend:8000
    depends_on:
      - backend

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    environment:
      - DEBUG=False
      - DATABASE_URL=postgresql://user:pass@db:5432/hottyflix
      - REDIS_URL=redis://redis:6379/0
    depends_on:
      - db
      - redis

  streaming:
    build:
      context: ./streaming
      dockerfile: Dockerfile
    ports:
      - "7000:7000"

  db:
    image: postgres:16-alpine
    environment:
      - POSTGRES_DB=hottyflix
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=pass
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data

  minio:
    image: minio/minio
    environment:
      - MINIO_ROOT_USER=minio
      - MINIO_ROOT_PASSWORD=minio123
    volumes:
      - minio_data:/data
    command: server /data --console-address ":9001"

  celery:
    build:
      context: ./backend
    command: celery -A config worker -l info
    depends_on:
      - redis
      - db

volumes:
  postgres_data:
  redis_data:
  minio_data:
```

### Nginx Configuration
```nginx
# nginx/nginx.conf

worker_processes auto;
error_log /var/log/nginx/error.log;
pid /var/run/nginx.pid;

events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    log_format main '$remote_addr - $remote_user [$time_local] "$request" '
                    '$status $body_bytes_sent "$http_referer" '
                    '"$http_user_agent" "$http_x_forwarded_for"';

    access_log /var/log/nginx/access.log;

    sendfile on;
    tcp_nopush on;
    tcp_nodelay on;
    keepalive_timeout 65;
    types_hash_max_size 2048;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_types text/plain text/css text/xml application/json application/javascript application/rss+xml application/atom+xml image/svg+xml;

    # Rate limiting
    limit_req_zone $binary_remote_addr zone=api:10m rate=60r/m;
    limit_req_zone $binary_remote_addr zone=stream:10m rate=120r/m;

    upstream frontend {
        server frontend:3000;
    }

    upstream backend {
        server backend:8000;
    }

    upstream streaming {
        server streaming:7000;
    }

    server {
        listen 80;
        server_name hottyflix.com www.hottyflix.com;
        return 301 https://$server_name$request_uri;
    }

    server {
        listen 443 ssl http2;
        server_name hottyflix.com www.hottyflix.com;

        ssl_certificate /etc/nginx/ssl/cert.pem;
        ssl_certificate_key /etc/nginx/ssl/key.pem;
        ssl_protocols TLSv1.2 TLSv1.3;
        ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256;
        ssl_prefer_server_ciphers on;

        # Frontend
        location / {
            limit_req zone=api burst=20 nodelay;
            proxy_pass http://frontend;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # Backend API
        location /api/ {
            limit_req zone=api burst=20 nodelay;
            proxy_pass http://backend;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # Streaming API
        location /streaming/ {
            limit_req zone=stream burst=50 nodelay;
            proxy_pass http://streaming;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_buffering off;
            proxy_cache off;
        }

        # Video segments (CDN cacheable)
        location /videos/ {
            proxy_pass http://streaming;
            proxy_set_header Host $host;
            proxy_cache_valid 200 7d;
            add_header Cache-Control "public, max-age=604800";
        }

        # Static assets
        location /static/ {
            proxy_pass http://backend;
            proxy_cache_valid 200 1y;
            add_header Cache-Control "public, max-age=31536000, immutable";
        }

        # Health check
        location /health {
            return 200 'OK';
            add_header Content-Type text/plain;
        }
    }
}
```

## Implementation Priorities

### Phase 1: Core Infrastructure (Weeks 1-4)
1. Project setup and configuration
2. Database schema implementation
3. User authentication system
4. Content management system
5. Basic video player

### Phase 2: Streaming Features (Weeks 5-8)
1. HLS streaming implementation
2. Adaptive bitrate quality selection
3. Progress tracking
4. Continue watching feature

### Phase 3: Subscription System (Weeks 9-12)
1. Subscription plan management
2. Razorpay integration
3. Payment processing
4. Coupon system

### Phase 4: User Features (Weeks 13-16)
1. Watchlist management
2. Watch history
3. Favorites
4. Multi-profile support

### Phase 5: Creator Platform (Weeks 17-20)
1. Creator dashboard
2. Content upload system
3. Analytics and reporting
4. Revenue tracking

### Phase 6: Advanced Features (Weeks 21-24)
1. Recommendations engine
2. Search optimization
3. Download functionality
4. Push notifications

### Phase 7: Mobile Apps (Weeks 25-28)
1. React Native apps (iOS/Android)
2. Smart TV apps
3. Casting support

### Phase 8: Optimization (Weeks 29-32)
1. Performance optimization
2. CDN configuration
3. Security hardening
4. Analytics dashboard

## Quality Standards

### Code Quality
- TypeScript strict mode enabled
- ESLint + Prettier configuration
- Python type hints
- Comprehensive docstrings
- Unit test coverage > 80%

### Performance Targets
- First Contentful Paint < 1.5s
- Time to Interactive < 3s
- Lighthouse Score > 90
- API response time < 200ms
- Video start time < 3s

### Security Standards
- OWASP Top 10 compliance
- Regular security audits
- Penetration testing
- Data encryption at rest and in transit

### Accessibility
- WCAG 2.1 Level AA compliance
- Screen reader support
- Keyboard navigation
- Color contrast ratios