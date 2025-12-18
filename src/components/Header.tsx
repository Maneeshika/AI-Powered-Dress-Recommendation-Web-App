import { Link, useLocation } from 'react-router-dom';
import { useTryOn } from '@/contexts/TryOnContext';
import { ShoppingBag, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  const location = useLocation();
  const { tryOnList } = useTryOn();
  const isHome = location.pathname === '/';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary" />
          <span className="font-display text-xl font-semibold text-foreground">
            ColorMatch
          </span>
        </Link>

        <nav className="flex items-center gap-4">
          {!isHome && (
            <Link to="/">
              <Button variant="ghost" size="sm">
                Home
              </Button>
            </Link>
          )}
          
          <Link to="/try-on-list" className="relative">
            <Button variant="glass" size="icon" className="relative">
              <ShoppingBag className="w-5 h-5" />
              {tryOnList.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center animate-scale-in">
                  {tryOnList.length}
                </span>
              )}
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
