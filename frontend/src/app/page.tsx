import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Play, Users, Shield, Zap } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-hotty-black">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-hotty-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">H</span>
            </div>
            <span className="text-2xl font-bold text-white">HottyFlix</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/auth/register">
              <Button variant="primary">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-hotty-black/50 to-hotty-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-500/20 via-transparent to-transparent" />
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-display">
            Bold Entertainment,<br />
            <span className="text-gradient">Unlimited Streaming</span>
          </h1>
          <p className="text-xl text-hotty-muted max-w-2xl mx-auto mb-8">
            Stream regional dramas, short episodic content, and exclusive creator shows.
            Watch anywhere, anytime on any device.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register">
              <Button size="xl" variant="hotty" leftIcon={<Play className="w-5 h-5" />}>
                Start Free Trial
              </Button>
            </Link>
            <Link href="/browse">
              <Button size="xl" variant="secondary">
                Browse Content
              </Button>
            </Link>
          </div>
          
          <p className="text-sm text-hotty-muted mt-4">
            No credit card required. Cancel anytime.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-hotty-dark">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-white mb-16">
            Why Choose <span className="text-gradient">HottyFlix</span>?
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Play className="w-8 h-8" />,
                title: 'HD Streaming',
                description: 'Crystal clear video quality with adaptive bitrate streaming for smooth playback.',
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: 'Multi-Profile',
                description: 'Create up to 5 profiles per account with personalized recommendations.',
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: 'Secure & Private',
                description: 'Your data is protected with enterprise-grade security and encryption.',
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: 'Instant Access',
                description: 'Start watching immediately after signup. No waiting, no delays.',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-hotty-card border border-hotty-border hover:border-primary-500/50 transition-colors"
              >
                <div className="w-14 h-14 bg-primary-500/20 rounded-lg flex items-center justify-center text-primary-400 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-hotty-muted">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Categories */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-white mb-16">
            Explore Our <span className="text-gradient">Content</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Regional Dramas', image: '/images/drama.jpg', count: '500+ Titles' },
              { title: 'Short Films', image: '/images/shorts.jpg', count: '200+ Films' },
              { title: 'Creator Exclusives', image: '/images/exclusive.jpg', count: '100+ Shows' },
            ].map((category, index) => (
              <Link
                key={index}
                href={`/browse?category=${category.title.toLowerCase().replace(' ', '-')}`}
                className="group relative h-80 rounded-xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
                <div className="absolute inset-0 bg-hotty-card group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                  <span className="text-sm text-primary-400 font-medium">{category.count}</span>
                  <h3 className="text-2xl font-bold text-white mt-2">{category.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-hotty-dark">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-white mb-4">
            Simple, Transparent <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-center text-hotty-muted mb-16 max-w-2xl mx-auto">
            Choose the plan that works best for you. All plans include unlimited streaming,
            multiple profiles, and offline downloads.
          </p>
          
          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { name: 'Weekly', price: '₹29', period: '/week', features: ['HD Streaming', '1 Profile', 'Watch on Mobile'] },
              { name: 'Monthly', price: '₹99', period: '/month', features: ['HD Streaming', '2 Profiles', 'Watch on All Devices', 'Download 30/month'] },
              { name: 'Quarterly', price: '₹249', period: '/quarter', features: ['Full HD Streaming', '3 Profiles', 'Watch on All Devices', 'Download 100/month', 'Early Access'] },
              { name: 'Annual', price: '₹799', period: '/year', features: ['4K Streaming', '5 Profiles', 'Watch on All Devices', 'Unlimited Downloads', 'Priority Support', 'Exclusive Content'] },
            ].map((plan, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl border ${
                  index === 3
                    ? 'bg-gradient-to-b from-primary-500/20 to-hotty-card border-primary-500/50 relative'
                    : 'bg-hotty-card border-hotty-border'
                }`}
              >
                {index === 3 && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary-500 text-white text-sm font-medium rounded-full">
                    Best Value
                  </span>
                )}
                <h3 className="text-xl font-bold text-white mb-4">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-hotty-muted">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2 text-sm text-hotty-light">
                      <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href="/subscription/plans">
                  <Button
                    variant={index === 3 ? 'primary' : 'secondary'}
                    fullWidth
                  >
                    Choose {plan.name}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Watching?
          </h2>
          <p className="text-xl text-hotty-muted mb-8 max-w-2xl mx-auto">
            Join thousands of viewers enjoying premium regional content.
            Your first month is on us.
          </p>
          <Link href="/auth/register">
            <Button size="xl" variant="hotty">
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-hotty-dark border-t border-hotty-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-hotty-accent rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">H</span>
                </div>
                <span className="text-2xl font-bold text-white">HottyFlix</span>
              </div>
              <p className="text-hotty-muted">
                Premium regional entertainment streaming platform for bold and diverse content.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Browse</h4>
              <ul className="space-y-2 text-hotty-muted">
                <li><Link href="/browse?type=movie" className="hover:text-primary-400 transition-colors">Movies</Link></li>
                <li><Link href="/browse?type=series" className="hover:text-primary-400 transition-colors">Series</Link></li>
                <li><Link href="/browse?genre=drama" className="hover:text-primary-400 transition-colors">Dramas</Link></li>
                <li><Link href="/browse?genre=romance" className="hover:text-primary-400 transition-colors">Romance</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-hotty-muted">
                <li><Link href="/help" className="hover:text-primary-400 transition-colors">Help Center</Link></li>
                <li><Link href="/contact" className="hover:text-primary-400 transition-colors">Contact Us</Link></li>
                <li><Link href="/faq" className="hover:text-primary-400 transition-colors">FAQ</Link></li>
                <li><Link href="/devices" className="hover:text-primary-400 transition-colors">Device Support</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-hotty-muted">
                <li><Link href="/privacy" className="hover:text-primary-400 transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-primary-400 transition-colors">Terms of Service</Link></li>
                <li><Link href="/cookies" className="hover:text-primary-400 transition-colors">Cookie Policy</Link></li>
                <li><Link href="/copyright" className="hover:text-primary-400 transition-colors">Copyright</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-hotty-border flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-hotty-muted text-sm">
              © 2024 HottyFlix. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-hotty-muted hover:text-primary-400 transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.226 1.27 4.335 2.995 5.047-1.056.277-2.202.422-3.33.422-.52 0-1.038-.052-1.529-.152 1.56 2.238 3.978 3.64 6.625 3.686-2.115 1.668-4.798 2.658-7.705 2.658-.502 0-.998-.045-1.484-.068 2.762 1.775 6.054 2.81 9.587 2.81 11.487 0 17.768-9.507 17.768-17.768 0-.271 0-.541-.019-.81C22.388 6.166 23.273 5.427 24 4.557z"/></svg>
              </a>
              <a href="#" className="text-hotty-muted hover:text-primary-400 transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/></svg>
              </a>
              <a href="#" className="text-hotty-muted hover:text-primary-400 transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}