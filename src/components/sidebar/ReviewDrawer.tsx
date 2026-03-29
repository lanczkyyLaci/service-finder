import { Drawer } from 'vaul';
import { MessageSquare, ThumbsUp, Crown } from 'lucide-react';
import type { Store } from '../../stores';

interface ReviewDrawerProps {
  store: Store | null;
  isOpen: boolean;
  onClose: () => void;
}

const ReviewDrawer = ({ store, isOpen, onClose }: ReviewDrawerProps) => {
  if (!store) return null;

  return (
    <Drawer.Root open={isOpen} onOpenChange={(open) => !open && onClose()} shouldScaleBackground={false}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40 z-[120] backdrop-blur-sm" />
        <Drawer.Content className="bg-bg-sidebar flex flex-col rounded-t-[32px] h-[90dvh] mt-24 fixed bottom-0 left-0 right-0 z-[130] outline-none">
          <div className="flex-1 overflow-hidden relative">
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-1.5 rounded-full bg-white/40 backdrop-blur-md z-[150] cursor-pointer" />
            
            {/* Scrollable content area */}
            <div className="h-full overflow-y-auto stores-list-scrollbar p-4">
              <div className="max-w-2xl mx-auto w-full px-4 pt-8">
                <div className={`bg-card-bg border rounded-3xl p-6 mb-8 flex items-center gap-8 shadow-xl relative overflow-hidden ${
                  store.isFeatured 
                    ? 'border-amber-500/50 shadow-[0_8px_30px_rgba(245,158,11,0.15)] bg-amber-500/5' 
                    : 'border-border-custom'
                }`}>
                  {store.isFeatured && (
                    <div className="absolute top-0 left-0 w-24 h-24 pointer-events-none overflow-hidden z-20">
                      <div className="absolute top-0 left-0 w-[140%] h-6 bg-gradient-to-r from-amber-400 to-amber-600 text-black text-[9px] font-black flex items-center justify-center uppercase tracking-wider shadow-lg border-b border-amber-200/30 -rotate-45 -translate-x-[32%] translate-y-[20px] gap-1">
                        <Crown size={10} className="fill-black" />
                        Kiemelt
                      </div>
                    </div>
                  )}
                  <div className={`text-center border-r pr-8 ${store.isFeatured ? 'border-amber-500/20' : 'border-border-custom'}`}>
                    <div className="text-5xl font-bold text-text-primary mb-1">{store.rating}</div>
                    <div className="flex justify-center text-[#fbbf24] mb-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-lg">
                          {i < Math.floor(store.rating) ? '★' : '☆'}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-text-primary mb-1">{store.name}</div>
                    <div className="text-lg font-medium text-text-primary/80 mb-0.5">{store.reviewCount} értékelés</div>
                    <div className="text-text-secondary text-sm">{store.reviews.length} hozzászólás</div>
                  </div>
                </div>

                <div className="flex flex-col gap-4 pb-12">
                  {store.reviews.length > 0 ? (
                    store.reviews.map((review) => (
                      <div key={review.id} className={`bg-card-bg border rounded-3xl p-6 transition-all group ${
                        store.isFeatured 
                          ? 'border-amber-500/20 hover:border-amber-500/50 hover:bg-amber-500/5' 
                          : 'border-border-custom hover:border-accent/30'
                      }`}>
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-bg-dark rounded-full flex items-center justify-center text-accent font-bold text-lg border border-accent/20">
                              {review.userName.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <div className="font-bold text-text-primary text-lg">{review.userName}</div>
                              <div className="text-text-secondary text-sm">{review.date}</div>
                            </div>
                          </div>
                          <div className="flex text-[#fbbf24]">
                            {[...Array(5)].map((_, i) => (
                              <span key={i} className="text-sm">
                                {i < review.rating ? '★' : '☆'}
                              </span>
                            ))}
                          </div>
                        </div>
                        <p className="text-text-primary leading-relaxed mb-6 text-base">
                          {review.comment}
                        </p>
                        <button className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors text-sm font-medium group-hover:text-text-primary">
                          <ThumbsUp size={16} />
                          Hasznos ({review.helpfulCount})
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-20 bg-card-bg border border-dashed border-border-custom rounded-3xl">
                      <div className="w-16 h-16 bg-bg-dark rounded-full flex items-center justify-center text-text-secondary mx-auto mb-4">
                        <MessageSquare size={32} />
                      </div>
                      <p className="text-text-secondary font-medium text-lg">Még nem érkezett hozzászólás.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
};

export default ReviewDrawer;
