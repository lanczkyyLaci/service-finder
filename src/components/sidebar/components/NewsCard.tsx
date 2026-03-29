import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import type { News } from '../../../news';

interface NewsCardProps {
  news: News;
}

const NewsCard: React.FC<NewsCardProps> = ({ news }) => {
  return (
    <div className="group bg-card-bg border border-border-custom rounded-2xl overflow-hidden mb-4 hover:border-accent/50 transition-all duration-300 flex flex-col sm:flex-row shadow-sm">
      <div className="w-full sm:w-32 h-40 sm:h-auto relative overflow-hidden shrink-0">
        <img 
          src={news.imageUrl} 
          alt={news.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute top-2 left-2 bg-accent text-bg-dark text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
          {news.category}
        </div>
      </div>
      
      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <div className="flex items-center gap-1.5 text-text-secondary text-[11px] mb-2 font-medium">
            <Calendar size={12} />
            {news.date}
          </div>
          <h3 className="text-base font-bold text-text-primary mb-1.5 leading-tight line-clamp-2">
            {news.title}
          </h3>
          <p className="text-text-secondary text-[12px] leading-relaxed line-clamp-2 mb-3">
            {news.excerpt}
          </p>
        </div>
        
          <button className="flex items-center gap-1 text-accent text-[13px] font-bold hover:gap-2 transition-all group/link bg-accent/10 dark:bg-accent/5 px-3 py-1.5 rounded-lg">
          Elolvasom 
          <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
};

export default React.memo(NewsCard);
