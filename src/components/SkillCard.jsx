import React from 'react';
import { Lock, BookOpen, DollarSign } from 'lucide-react';

const SkillCard = ({ guide, onPremiumAccess }) => {
  const handleCardClick = () => {
    if (guide.isPremium) {
      onPremiumAccess(guide);
    } else {
      // Show free content
      alert(`Free Guide: ${guide.content}`);
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-lg p-6 shadow-card hover:shadow-lg transition-all duration-200 animate-fade-in cursor-pointer"
         onClick={handleCardClick}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center mb-2">
            <BookOpen className="w-5 h-5 text-primary mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">{guide.title}</h3>
            {guide.isPremium && (
              <Lock className="w-4 h-4 text-amber-500 ml-2" />
            )}
          </div>
          <p className="text-gray-700 text-sm leading-relaxed mb-3">{guide.content}</p>
          
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
              #{guide.skillTag}
            </span>
            
            <div className="flex items-center">
              {guide.isPremium ? (
                <span className="flex items-center text-lg font-bold text-primary">
                  <DollarSign className="w-4 h-4" />
                  {guide.price.toFixed(2)}
                </span>
              ) : (
                <span className="text-accent font-medium">Free</span>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <div className="border-t pt-4">
        <button className={`w-full py-2 px-4 rounded-md text-sm font-medium transition-all ${
          guide.isPremium 
            ? 'bg-primary text-white hover:bg-primary/90' 
            : 'bg-accent text-white hover:bg-accent/90'
        }`}>
          {guide.isPremium ? 'Unlock Guide' : 'Read Guide'}
        </button>
      </div>
    </div>
  );
};

export default SkillCard;