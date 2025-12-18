import { useEffect, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';
import { ClothingCard } from '@/components/ClothingCard';
import { useAnalysis } from '@/contexts/AnalysisContext';
import { useTryOn } from '@/contexts/TryOnContext';
import { clothingInventory } from '@/data/clothingInventory';
import { getMatchingClothes } from '@/utils/colorMatching';
import { ArrowRight, Sparkles, RefreshCw } from 'lucide-react';

export default function SuggestionsPage() {
  const navigate = useNavigate();
  const { analysisResult, capturedImage } = useAnalysis();
  const { tryOnList } = useTryOn();

  useEffect(() => {
    if (!analysisResult) {
      navigate('/capture');
    }
  }, [analysisResult, navigate]);

  const { items: matchedItems, recommendation } = useMemo(() => {
    if (!analysisResult) {
      return { items: [], recommendation: null };
    }
    return getMatchingClothes(clothingInventory, analysisResult.depth, analysisResult.undertone);
  }, [analysisResult]);

  if (!analysisResult) {
    return null;
  }

  const depthLabels = {
    light: 'Light',
    medium: 'Medium',
    deep: 'Deep',
  };

  const undertoneLabels = {
    warm: 'Warm',
    cool: 'Cool',
    neutral: 'Neutral',
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header />
      
      <main className="pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Analysis Result Section */}
          <section className="mb-12">
            <div className="glass-card p-6 md:p-8 animate-fade-in">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Photo Preview */}
                {capturedImage && (
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden flex-shrink-0 shadow-elevated">
                    <img
                      src={capturedImage}
                      alt="Your photo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Analysis Details */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-6 h-6 text-primary" />
                    <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                      Your Color Analysis
                    </h1>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <span className="inline-flex items-center px-4 py-2 rounded-full bg-secondary text-secondary-foreground font-medium">
                      {depthLabels[analysisResult.depth]} Skin
                    </span>
                    <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary/20 text-foreground font-medium">
                      {undertoneLabels[analysisResult.undertone]} Undertone
                    </span>
                    <span className="inline-flex items-center px-4 py-2 rounded-full bg-mint/30 text-foreground font-medium">
                      {Math.round(analysisResult.confidence * 100)}% Confidence
                    </span>
                  </div>

                  {recommendation && (
                    <p className="text-muted-foreground leading-relaxed">
                      {recommendation.description}
                    </p>
                  )}

                  <div className="pt-2">
                    <Link to="/capture">
                      <Button variant="outline" size="sm">
                        <RefreshCw className="w-4 h-4" />
                        Analyze Again
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Clothing Recommendations */}
          <section>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display text-3xl font-bold text-foreground">
                  Recommended For You
                </h2>
                <p className="text-muted-foreground mt-1">
                  {matchedItems.length} items match your skin tone
                </p>
              </div>

              {tryOnList.length > 0 && (
                <Link to="/try-on-list">
                  <Button variant="hero" className="group">
                    View Try-On List ({tryOnList.length})
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {matchedItems.map((item, index) => (
                <div
                  key={item.id}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <ClothingCard item={item} />
                </div>
              ))}
            </div>

            {matchedItems.length === 0 && (
              <div className="glass-card p-12 text-center">
                <p className="text-muted-foreground text-lg">
                  No matching items found. Try analyzing a different photo.
                </p>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
