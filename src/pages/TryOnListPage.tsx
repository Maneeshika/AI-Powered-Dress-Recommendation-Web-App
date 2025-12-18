import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';
import { useTryOn } from '@/contexts/TryOnContext';
import { Trash2, ArrowLeft, Sparkles, ShoppingBag } from 'lucide-react';

export default function TryOnListPage() {
  const { tryOnList, removeFromTryOn, clearTryOn } = useTryOn();

  const totalPrice = tryOnList.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header />
      
      <main className="pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <Link to="/suggestions" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4">
                <ArrowLeft className="w-4 h-4" />
                Back to suggestions
              </Link>
              <h1 className="font-display text-4xl font-bold text-foreground">
                Your Try-On List
              </h1>
              <p className="text-muted-foreground mt-1">
                {tryOnList.length} item{tryOnList.length !== 1 ? 's' : ''} selected
              </p>
            </div>

            {tryOnList.length > 0 && (
              <Button variant="outline" onClick={clearTryOn}>
                Clear All
              </Button>
            )}
          </div>

          {tryOnList.length === 0 ? (
            <div className="glass-card p-12 text-center animate-fade-in">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="w-10 h-10 text-muted-foreground" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-foreground mb-3">
                Your try-on list is empty
              </h2>
              <p className="text-muted-foreground mb-6">
                Add items from the suggestions page to try them on in-store
              </p>
              <Link to="/suggestions">
                <Button variant="hero">
                  Browse Recommendations
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Items List */}
              <div className="space-y-4">
                {tryOnList.map((item, index) => (
                  <div
                    key={item.id}
                    className="glass-card p-4 flex items-center gap-4 animate-fade-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="w-20 h-24 rounded-xl overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-lg font-semibold text-foreground truncate">
                        {item.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <div
                          className="w-4 h-4 rounded-full border-2 border-card shadow-sm"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-sm text-muted-foreground">
                          {item.colorName}
                        </span>
                        <span className="text-sm text-muted-foreground">•</span>
                        <span className="text-sm text-muted-foreground capitalize">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <p className="font-semibold text-foreground">${item.price}</p>
                    </div>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFromTryOn(item.id)}
                      className="text-muted-foreground hover:text-destructive flex-shrink-0"
                    >
                      <Trash2 className="w-5 h-5" />
                    </Button>
                  </div>
                ))}
              </div>

              {/* Summary Card */}
              <div className="glass-card p-6 md:p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-rose/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-mint/10 rounded-full blur-3xl" />
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-lg text-muted-foreground">
                      Total ({tryOnList.length} items)
                    </span>
                    <span className="font-display text-3xl font-bold text-foreground">
                      ${totalPrice}
                    </span>
                  </div>

                  <div className="bg-gradient-mint rounded-2xl p-6 text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Sparkles className="w-5 h-5 text-accent-foreground" />
                      <span className="font-display text-xl font-semibold text-accent-foreground">
                        Ready for the Fitting Room!
                      </span>
                    </div>
                    <p className="text-accent-foreground/80">
                      Show this list to our staff and they'll prepare these items for you to try on.
                    </p>
                  </div>

                  <div className="mt-6 text-center text-sm text-muted-foreground">
                    <p>
                      Bring these items to the fitting room. Our stylists are here to help!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
