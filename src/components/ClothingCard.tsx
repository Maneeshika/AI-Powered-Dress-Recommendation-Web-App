import { ClothingItem } from '@/data/clothingInventory';
import { useTryOn } from '@/contexts/TryOnContext';
import { Button } from '@/components/ui/button';
import { Check, Plus } from 'lucide-react';

interface ClothingCardProps {
  item: ClothingItem;
}

export function ClothingCard({ item }: ClothingCardProps) {
  const { addToTryOn, removeFromTryOn, isInTryOn } = useTryOn();
  const isAdded = isInTryOn(item.id);

  const handleToggle = () => {
    if (isAdded) {
      removeFromTryOn(item.id);
    } else {
      addToTryOn(item);
    }
  };

  return (
    <div className="group glass-card overflow-hidden animate-fade-in">
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Color badge */}
        <div className="absolute top-4 right-4 flex items-center gap-2 glass-card px-3 py-1.5">
          <div
            className="w-4 h-4 rounded-full border-2 border-card shadow-sm"
            style={{ backgroundColor: item.color }}
          />
          <span className="text-xs font-medium text-foreground">{item.colorName}</span>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground line-clamp-1">
            {item.name}
          </h3>
          <p className="text-sm text-muted-foreground capitalize">{item.category}</p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-foreground">${item.price}</span>
          
          <Button
            variant={isAdded ? "mint" : "default"}
            size="sm"
            onClick={handleToggle}
            className="gap-1.5"
          >
            {isAdded ? (
              <>
                <Check className="w-4 h-4" />
                Added
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                Try On
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
