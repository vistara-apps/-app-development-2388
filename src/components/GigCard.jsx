import React from 'react';
import { ExternalLink, Star, MapPin, Clock } from 'lucide-react';

const GigCard = ({ gig }) => {
  const handleGigClick = () => {
    window.open(gig.url, '_blank');
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-lg p-6 shadow-card hover:shadow-lg transition-all duration-200 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-4">
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg font-semibold text-gray-900 leading-tight">{gig.title}</h3>
            {gig.vetted && (
              <div className="flex items-center ml-2">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-xs text-gray-600 ml-1">Vetted</span>
              </div>
            )}
          </div>
          <p className="text-gray-700 text-sm leading-relaxed mb-3">{gig.description}</p>
          
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600">
            <div className="flex items-center">
              <MapPin className="w-3 h-3 mr-1" />
              {gig.source}
            </div>
            <div className="flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              {new Date(gig.postedDate).toLocaleDateString()}
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-2">
          <div className="text-right">
            <span className="text-lg font-bold text-primary">{gig.payRate}</span>
          </div>
          <button
            onClick={handleGigClick}
            className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-all text-sm font-medium"
          >
            View Gig
            <ExternalLink className="w-4 h-4 ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GigCard;