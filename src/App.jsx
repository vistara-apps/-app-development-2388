import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Search, Filter, Star, ExternalLink, BookOpen, User, Zap, DollarSign } from 'lucide-react';
import AppShell from './components/AppShell';
import GigCard from './components/GigCard';
import SkillCard from './components/SkillCard';
import PitchGenerator from './components/PitchGenerator';
import Paywall from './components/Paywall';

function App() {
  const [activeTab, setActiveTab] = useState('gigs');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showPaywall, setShowPaywall] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState(null);

  // Mock data - in real app this would come from Supabase
  const mockGigs = [
    {
      gigId: 1,
      title: "Content Writer for Tech Blog",
      description: "Write engaging articles about emerging tech trends. 2-3 articles per week.",
      url: "https://example.com/gig1",
      source: "Upwork",
      category: "writing",
      payRate: "$50-100/article",
      vetted: true,
      postedDate: "2024-01-15"
    },
    {
      gigId: 2,
      title: "Social Media Manager - Remote",
      description: "Manage Instagram and TikTok accounts for lifestyle brand. 20hrs/week.",
      url: "https://example.com/gig2",
      source: "Fiverr",
      category: "marketing",
      payRate: "$15-25/hour",
      vetted: true,
      postedDate: "2024-01-14"
    },
    {
      gigId: 3,
      title: "Data Entry Specialist",
      description: "Clean and organize customer database. Flexible hours, reliable internet required.",
      url: "https://example.com/gig3",
      source: "Remote.co",
      category: "data",
      payRate: "$12-18/hour",
      vetted: true,
      postedDate: "2024-01-13"
    }
  ];

  const mockSkillGuides = [
    {
      guideId: 1,
      title: "Master Cold Email Outreach",
      content: "Learn the exact templates and strategies that land high-paying clients.",
      skillTag: "sales",
      price: 1.50,
      isPremium: true
    },
    {
      guideId: 2,
      title: "Social Media Content Calendar",
      content: "Complete guide to planning and scheduling content that converts.",
      skillTag: "marketing",
      price: 0,
      isPremium: false
    },
    {
      guideId: 3,
      title: "Freelance Rate Calculator",
      content: "How to price your services competitively and profitably.",
      skillTag: "business",
      price: 2.00,
      isPremium: true
    }
  ];

  const categories = [
    { id: 'all', name: 'All Gigs', icon: '🎯' },
    { id: 'writing', name: 'Writing', icon: '✍️' },
    { id: 'marketing', name: 'Marketing', icon: '📱' },
    { id: 'data', name: 'Data', icon: '📊' },
    { id: 'design', name: 'Design', icon: '🎨' }
  ];

  const filteredGigs = selectedCategory === 'all' 
    ? mockGigs 
    : mockGigs.filter(gig => gig.category === selectedCategory);

  const handlePremiumAccess = (guide) => {
    setSelectedGuide(guide);
    setShowPaywall(true);
  };

  const handlePaymentSuccess = () => {
    setShowPaywall(false);
    // In real app, unlock the premium content
    alert(`Access granted to: ${selectedGuide?.title}`);
  };

  return (
    <AppShell>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            GigFlow
          </h1>
          <p className="text-white/80 text-sm sm:text-base">Your curated path to online earning</p>
        </div>
        <ConnectButton />
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 mb-6 bg-white/10 rounded-lg p-1 backdrop-blur-sm">
        <button
          onClick={() => setActiveTab('gigs')}
          className={`flex-1 px-3 sm:px-4 py-2 rounded-md text-sm font-medium transition-all ${
            activeTab === 'gigs' 
              ? 'bg-white text-primary' 
              : 'text-white/80 hover:text-white hover:bg-white/10'
          }`}
        >
          <Zap className="w-4 h-4 inline mr-2" />
          Gigs
        </button>
        <button
          onClick={() => setActiveTab('skills')}
          className={`flex-1 px-3 sm:px-4 py-2 rounded-md text-sm font-medium transition-all ${
            activeTab === 'skills' 
              ? 'bg-white text-primary' 
              : 'text-white/80 hover:text-white hover:bg-white/10'
          }`}
        >
          <BookOpen className="w-4 h-4 inline mr-2" />
          Skills
        </button>
        <button
          onClick={() => setActiveTab('pitch')}
          className={`flex-1 px-3 sm:px-4 py-2 rounded-md text-sm font-medium transition-all ${
            activeTab === 'pitch' 
              ? 'bg-white text-primary' 
              : 'text-white/80 hover:text-white hover:bg-white/10'
          }`}
        >
          <User className="w-4 h-4 inline mr-2" />
          Pitch
        </button>
      </div>

      {/* Content */}
      {activeTab === 'gigs' && (
        <div className="space-y-6">
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search gigs..."
                className="w-full pl-10 pr-4 py-3 bg-white rounded-lg border-0 focus:ring-2 focus:ring-accent text-sm"
              />
            </div>
            <button className="flex items-center justify-center px-4 py-3 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-all backdrop-blur-sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </button>
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category.id
                    ? 'bg-accent text-white'
                    : 'bg-white/20 text-white/80 hover:bg-white/30'
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>

          {/* Gigs List */}
          <div className="grid gap-4">
            {filteredGigs.map((gig) => (
              <GigCard key={gig.gigId} gig={gig} />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'skills' && (
        <div className="space-y-6">
          <div className="text-center mb-6">
            <h2 className="text-xl font-semibold text-white mb-2">Micro-Skill Guides</h2>
            <p className="text-white/80 text-sm">Quick, actionable guides to start earning online</p>
          </div>

          <div className="grid gap-4">
            {mockSkillGuides.map((guide) => (
              <SkillCard 
                key={guide.guideId} 
                guide={guide} 
                onPremiumAccess={() => handlePremiumAccess(guide)}
              />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'pitch' && (
        <PitchGenerator />
      )}

      {/* Paywall Modal */}
      {showPaywall && (
        <Paywall
          guide={selectedGuide}
          onClose={() => setShowPaywall(false)}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}
    </AppShell>
  );
}

export default App;