import { type ReactNode, type CSSProperties } from 'react';
import Image from 'next/image';
import { cn, getMaturityLabel } from '@/lib/utils';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  fallbackSrc?: string;
  sizes?: string;
}

export function LazyImage({
  src,
  alt,
  className,
  width,
  height,
  priority = false,
  fallbackSrc = '/placeholder.jpg',
  sizes,
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = React.useState(false);
  const [hasError, setHasError] = React.useState(false);

  const handleLoad = () => setIsLoaded(true);
  const handleError = () => {
    setHasError(true);
    setIsLoaded(true);
  };

  return (
    <div className={cn('relative overflow-hidden bg-hotty-card', className)}>
      {!isLoaded && (
        <div className="absolute inset-0 animate-pulse bg-hotty-card" />
      )}
      <Image
        src={hasError ? fallbackSrc : src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes={sizes}
        className={cn(
          'object-cover transition-opacity duration-300',
          isLoaded ? 'opacity-100' : 'opacity-0'
        )}
        onLoad={handleLoad}
        onError={handleError}
      />
    </div>
  );
}

import React from 'react';

interface ContentCardProps {
  id: string;
  type: 'movie' | 'series';
  title: string;
  thumbnail: string;
  poster?: string;
  rating?: number;
  maturityRating?: string;
  isPremium?: boolean;
  duration?: number;
  totalEpisodes?: number;
  progress?: number;
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ContentCard({
  id,
  type,
  title,
  thumbnail,
  poster,
  rating,
  maturityRating,
  isPremium,
  duration,
  totalEpisodes,
  progress,
  onClick,
  className,
  size = 'md',
}: ContentCardProps) {
  const sizeClasses = {
    sm: { wrapper: 'w-32', image: 'aspect-[2/3]', info: 'p-2' },
    md: { wrapper: 'w-44', image: 'aspect-[2/3]', info: 'p-3' },
    lg: { wrapper: 'w-56', image: 'aspect-[2/3]', info: 'p-4' },
  };

  const classes = sizeClasses[size];

  return (
    <div
      className={cn(
        'group cursor-pointer flex-shrink-0',
        classes.wrapper,
        className
      )}
      onClick={onClick}
    >
      <div className={cn('relative overflow-hidden rounded-lg', classes.image)}>
        <LazyImage
          src={poster || thumbnail}
          alt={title}
          className="w-full h-full"
          fallbackSrc="/placeholder-poster.jpg"
        />
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Premium badge */}
        {isPremium && (
          <div className="absolute top-2 right-2">
            <span className="px-2 py-1 text-xs font-semibold bg-hotty-accent text-white rounded">
              PREMIUM
            </span>
          </div>
        )}
        
        {/* Progress bar */}
        {progress !== undefined && progress > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700">
            <div
              className="h-full bg-primary-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
        
        {/* Duration/Episodes */}
        <div className="absolute bottom-2 right-2">
          {type === 'movie' && duration && (
            <span className="px-2 py-1 text-xs font-medium bg-black/70 text-white rounded">
              {formatDuration(duration)}
            </span>
          )}
          {type === 'series' && totalEpisodes && (
            <span className="px-2 py-1 text-xs font-medium bg-black/70 text-white rounded">
              {totalEpisodes} Episodes
            </span>
          )}
        </div>
      </div>
      
      <div className={classes.info}>
        <h3 className="text-sm font-medium text-hotty-light line-clamp-2 group-hover:text-primary-400 transition-colors">
          {title}
        </h3>
        <div className="flex items-center gap-2 mt-1.5 text-xs text-hotty-muted">
          {rating && (
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
              {rating.toFixed(1)}
            </span>
          )}
          {maturityRating && (
            <span className="px-1.5 py-0.5 bg-hotty-border rounded text-xs">
              {maturityRating}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

interface ContentRowProps {
  title: string;
  contents: ContentCardProps[];
  onContentClick?: (id: string) => void;
  onSeeAllClick?: () => void;
  className?: string;
}

export function ContentRow({
  title,
  contents,
  onContentClick,
  onSeeAllClick,
  className,
}: ContentRowProps) {
  return (
    <div className={cn('space-y-4', className)}>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-hotty-light">{title}</h2>
        {onSeeAllClick && (
          <button
            onClick={onSeeAllClick}
            className="text-sm text-primary-400 hover:text-primary-300 transition-colors"
          >
            See All
          </button>
        )}
      </div>
      <div className="relative group">
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
          {contents.map((content) => (
            <ContentCard
              key={content.id}
              {...content}
              onClick={() => onContentClick?.(content.id)}
              size="md"
            />
          ))}
        </div>
        {/* Gradient fade edges */}
        <div className="absolute left-0 top-0 bottom-2 w-8 bg-gradient-to-r from-hotty-black to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-2 w-8 bg-gradient-to-l from-hotty-black to-transparent pointer-events-none" />
      </div>
    </div>
  );
}

interface ContentGridProps {
  contents: ContentCardProps[];
  onContentClick?: (id: string) => void;
  className?: string;
  columns?: 2 | 3 | 4 | 5 | 6;
}

export function ContentGrid({
  contents,
  onContentClick,
  className,
  columns = 5,
}: ContentGridProps) {
  const gridCols = {
    2: 'grid-cols-2',
    3: 'grid-cols-2 sm:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
    5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
    6: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6',
  };

  return (
    <div className={cn('grid gap-4', gridCols[columns], className)}>
      {contents.map((content) => (
        <ContentCard
          key={content.id}
          {...content}
          onClick={() => onContentClick?.(content.id)}
          size="md"
        />
      ))}
    </div>
  );
}

function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}