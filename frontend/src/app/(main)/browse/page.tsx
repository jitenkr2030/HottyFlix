'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ContentCard, ContentRow } from '@/components/content/content-card';
import { SkeletonBanner, SkeletonRow } from '@/components/ui/skeleton';
import { getDemoData } from '@/lib/demo-data';
import {
  Play,
  Search,
  ChevronDown,
  Bell,
  User,
  Settings,
  LogOut,
  Home,
  Compass,
  Download,
} from 'lucide-react';

export default function BrowsePage() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [banners, setBanners] = useState<any[]>([]);
  const [trending, setTrending] = useState<any[]>([]);
  const [continueWatching, setContinueWatching] = useState<any[]>([]);
  const [newReleases, setNewReleases] = useState<any[]>([]);
  const [recommended, setRecommended] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load demo data for testing without backend
    const loadDemoContent = () => {
      setIsLoading(true);
      const data = getDemoData();
      
      setBanners(data.banners);
      setTrending(data.trending);
      setContinueWatching(data.continueWatching);
      setNewReleases(data.newReleases);
      setRecommended(data.trending.slice(0, 5));
      setIsLoading(false);
    };
    
    loadDemoContent();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleContentClick = (id: string, type: string) => {
    if (type === 'movie') {
      router.push(`/movies/${id}`);
    } else {
      router.push(`/series/${id}`);
    }
  };

  return (
    <div className="min-h-screen bg-hotty-black pb-20">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-hotty-dark/95 backdrop-blur-md border-b border-hotty-border">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-hotty-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">H</span>
              </div>
              <span className="text-xl font-bold text-white hidden sm:block">HottyFlix</span>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6 ml-8">
              <Link href="/browse" className="text-white hover:text-primary-400 transition-colors font-medium">
                Home
              </Link>
              <Link href="/browse?type=series" className="text-hotty-muted hover:text-primary-400 transition-colors">
                TV Shows
              </Link>
              <Link href="/browse?type=movie" className="text-hotty-muted hover:text-primary-400 transition-colors">
                Movies
              </Link>
              <Link href="/browse?genre=drama" className="text-hotty-muted hover:text-primary-400 transition-colors">
                Drama
              </Link>
            </nav>

            {/* Search & Actions */}
            <div className="flex items-center gap-3">
              <form onSubmit={handleSearch} className="hidden sm:block relative">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-48 lg:w-64 bg-hotty-card border border-hotty-border rounded-full px-4 py-2 pl-10 text-sm text-hotty-light placeholder:text-hotty-muted focus:outline-none focus:border-primary-500 transition-colors"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-hotty-muted" />
              </form>

              <button className="p-2 text-hotty-muted hover:text-white transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-hotty-accent rounded-full"></span>
              </button>

              {/* Profile Menu */}
              <div className="relative">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center gap-2 p-1 rounded-full hover:bg-hotty-card transition-colors"
                >
                  <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">D</span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-hotty-muted" />
                </button>

                {isMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-64 bg-hotty-card border border-hotty-border rounded-xl shadow-xl overflow-hidden z-50">
                    <div className="p-4 border-b border-hotty-border">
                      <p className="font-medium text-white">Demo User</p>
                      <p className="text-sm text-hotty-muted">demo@hottyflix.com</p>
                      <span className="inline-block mt-2 px-2 py-0.5 text-xs bg-primary-500/20 text-primary-400 rounded-full">
                        Premium
                      </span>
                    </div>
                    <div className="p-2">
                      <Link
                        href="/profiles"
                        className="flex items-center gap-3 px-3 py-2 text-hotty-light hover:bg-hotty-border rounded-lg transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <User className="w-4 h-4" />
                        Manage Profiles
                      </Link>
                      <Link
                        href="/settings"
                        className="flex items-center gap-3 px-3 py-2 text-hotty-light hover:bg-hotty-border rounded-lg transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <Settings className="w-4 h-4" />
                        Settings
                      </Link>
                      <button
                        onClick={() => {
                          router.push('/');
                          setIsMenuOpen(false);
                        }}
                        className="flex items-center gap-3 px-3 py-2 text-hotty-light hover:bg-hotty-border rounded-lg transition-colors w-full"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16">
        {/* Hero Banner */}
        {isLoading ? (
          <SkeletonBanner />
        ) : banners.length > 0 ? (
          <section className="relative h-[450px] md:h-[500px]">
            <div className="absolute inset-0">
              <Image
                src={banners[0].thumbnail}
                alt={banners[0].title}
                fill
                className="object-cover"
                priority
                onError={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-hotty-black via-hotty-black/60 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-hotty-black via-transparent to-transparent" />
            </div>
            <div className="relative z-10 container mx-auto px-4 h-full flex items-end pb-16">
              <div className="max-w-2xl">
                <span className="inline-block px-3 py-1 bg-hotty-accent text-white text-sm font-semibold rounded-full mb-4">
                  {banners[0].isPremium ? 'PREMIUM' : 'FREE'}
                </span>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  {banners[0].title}
                </h1>
                <p className="text-hotty-light text-lg mb-6 line-clamp-2">
                  {banners[0].description}
                </p>
                <div className="flex gap-3">
                  <Button
                    variant="hotty"
                    leftIcon={<Play className="w-5 h-5" />}
                    onClick={() => handleContentClick(banners[0].id, banners[0].type)}
                  >
                    Play
                  </Button>
                  <Button variant="secondary">More Info</Button>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {/* Content Rows */}
        <div className="container mx-auto px-4 py-8 space-y-12">
          {/* Continue Watching */}
          {continueWatching.length > 0 && (
            <ContentRow
              title="Continue Watching"
              contents={continueWatching.map((item) => ({
                id: item.id,
                type: item.type,
                title: item.title,
                thumbnail: item.thumbnail,
                poster: item.poster,
                rating: item.rating,
                progress: item.progress,
                isPremium: item.isPremium,
                duration: item.duration,
                totalEpisodes: item.totalEpisodes,
              }))}
              onContentClick={(id) => {
                const item = continueWatching.find((c) => c.id === id);
                if (item) handleContentClick(id, item.type);
              }}
              onSeeAllClick={() => router.push('/browse?tab=continue')}
            />
          )}

          {/* Trending */}
          {trending.length > 0 && (
            <ContentRow
              title="Trending Now"
              contents={trending.map((item) => ({
                id: item.id,
                type: item.type,
                title: item.title,
                thumbnail: item.thumbnail,
                poster: item.poster,
                rating: item.rating,
                isPremium: item.isPremium,
                duration: item.duration,
                totalEpisodes: item.totalEpisodes,
              }))}
              onContentClick={(id) => {
                const item = trending.find((c) => c.id === id);
                if (item) handleContentClick(id, item.type);
              }}
              onSeeAllClick={() => router.push('/browse?tab=trending')}
            />
          )}

          {/* New Releases */}
          {newReleases.length > 0 && (
            <ContentRow
              title="New Releases"
              contents={newReleases.map((item) => ({
                id: item.id,
                type: item.type,
                title: item.title,
                thumbnail: item.thumbnail,
                poster: item.poster,
                rating: item.rating,
                isPremium: item.isPremium,
                duration: item.duration,
                totalEpisodes: item.totalEpisodes,
              }))}
              onContentClick={(id) => {
                const item = newReleases.find((c) => c.id === id);
                if (item) handleContentClick(id, item.type);
              }}
              onSeeAllClick={() => router.push('/browse?tab=new')}
            />
          )}

          {/* Recommended */}
          {recommended.length > 0 && (
            <ContentRow
              title="Recommended For You"
              contents={recommended.map((item) => ({
                id: item.id,
                type: item.type,
                title: item.title,
                thumbnail: item.thumbnail,
                poster: item.poster,
                rating: item.rating,
                isPremium: item.isPremium,
                duration: item.duration,
                totalEpisodes: item.totalEpisodes,
              }))}
              onContentClick={(id) => {
                const item = recommended.find((c) => c.id === id);
                if (item) handleContentClick(id, item.type);
              }}
              onSeeAllClick={() => router.push('/browse?tab=recommended')}
            />
          )}

          {/* Demo Mode Banner */}
          <div className="bg-gradient-to-r from-primary-500/20 to-hotty-accent/20 border border-primary-500/30 rounded-xl p-6 text-center">
            <h3 className="text-xl font-bold text-white mb-2">Demo Mode Active</h3>
            <p className="text-hotty-muted mb-4">
              You are viewing the platform with demo data. Connect to the backend API for full functionality.
            </p>
            <Link href="/subscription/plans">
              <Button variant="primary">Upgrade to Premium</Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Bottom Navigation (Mobile) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-hotty-dark/95 backdrop-blur-md border-t border-hotty-border md:hidden">
        <div className="flex items-center justify-around py-2">
          <Link href="/browse" className="flex flex-col items-center gap-1 p-2 text-primary-400">
            <Home className="w-5 h-5" />
            <span className="text-xs">Home</span>
          </Link>
          <Link href="/browse" className="flex flex-col items-center gap-1 p-2 text-hotty-muted hover:text-white">
            <Compass className="w-5 h-5" />
            <span className="text-xs">Explore</span>
          </Link>
          <Link href="/downloads" className="flex flex-col items-center gap-1 p-2 text-hotty-muted hover:text-white">
            <Download className="w-5 h-5" />
            <span className="text-xs">Downloads</span>
          </Link>
          <Link href="/search" className="flex flex-col items-center gap-1 p-2 text-hotty-muted hover:text-white">
            <Search className="w-5 h-5" />
            <span className="text-xs">Search</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}