# HottyFlix Backend

## Tech Stack
- Django 5.0
- Django REST Framework 3.15
- PostgreSQL 16
- Redis
- Celery
- PyJWT

## Installation

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Run development server
python manage.py runserver
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
DATABASE_URL=postgresql://user:password@localhost:5432/hottyflix_db
REDIS_URL=redis://localhost:6379/0
SECRET_KEY=your-secret-key-here
DEBUG=True
```

## API Documentation

API docs available at `/api/docs/` when DEBUG=True.

## Key Apps

- `accounts` - User authentication, profiles, devices
- `content` - Movies, series, episodes, genres
- `subscription` - Plans, subscriptions, coupons
- `payments` - Payment processing with Razorpay
- `streaming` - Video streaming URLs and progress
- `watchlist` - Watchlist, history, favorites
- `notifications` - User notifications

## Running Tests

```bash
python manage.py test
```

## Production Deployment

See Docker and Kubernetes configurations in `/docker` and `/kubernetes` directories.