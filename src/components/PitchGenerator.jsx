import React, { useState } from 'react';
import { Wand2, Copy, User, Briefcase } from 'lucide-react';

const PitchGenerator = () => {
  const [formData, setFormData] = useState({
    skillType: '',
    experience: '',
    specialty: '',
    targetClient: ''
  });
  const [generatedPitch, setGeneratedPitch] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const skillTypes = [
    'Content Writing',
    'Social Media Management',
    'Data Entry',
    'Graphic Design',
    'Virtual Assistant',
    'Web Development',
    'Digital Marketing',
    'Translation'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const generatePitch = () => {
    setIsGenerating(true);
    
    // Simulate AI generation delay
    setTimeout(() => {
      const pitch = `Hi! I'm a ${formData.experience} ${formData.skillType.toLowerCase()} specialist with expertise in ${formData.specialty}. I help ${formData.targetClient} achieve their goals through high-quality, results-driven work.

My approach focuses on:
• Understanding your unique needs and objectives
• Delivering work that exceeds expectations
• Maintaining clear communication throughout the project
• Providing revisions until you're 100% satisfied

I'd love to discuss how I can help bring your vision to life. Let's connect and talk about your project!

Best regards,
[Your Name]`;

      setGeneratedPitch(pitch);
      setIsGenerating(false);
    }, 1500);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPitch);
    alert('Pitch copied to clipboard!');
  };

  const isFormValid = Object.values(formData).every(value => value.trim() !== '');

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold text-white mb-2">Profile & Pitch Builder</h2>
        <p className="text-white/80 text-sm">Create compelling pitches that land you more gigs</p>
      </div>

      <div className="bg-white/95 backdrop-blur-sm rounded-lg p-6 shadow-card">
        <div className="space-y-4">
          {/* Skill Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Briefcase className="w-4 h-4 inline mr-1" />
              What service do you offer?
            </label>
            <select
              value={formData.skillType}
              onChange={(e) => handleInputChange('skillType', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
            >
              <option value="">Select a skill...</option>
              {skillTypes.map(skill => (
                <option key={skill} value={skill}>{skill}</option>
              ))}
            </select>
          </div>

          {/* Experience Level */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <User className="w-4 h-4 inline mr-1" />
              Experience Level
            </label>
            <select
              value={formData.experience}
              onChange={(e) => handleInputChange('experience', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
            >
              <option value="">Select experience...</option>
              <option value="beginner">Beginner (0-1 years)</option>
              <option value="intermediate">Intermediate (2-4 years)</option>
              <option value="experienced">Experienced (5+ years)</option>
            </select>
          </div>

          {/* Specialty */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Specialty/Niche
            </label>
            <input
              type="text"
              value={formData.specialty}
              onChange={(e) => handleInputChange('specialty', e.target.value)}
              placeholder="e.g., tech startups, e-commerce, health & wellness"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
            />
          </div>

          {/* Target Client */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Who is your ideal client?
            </label>
            <input
              type="text"
              value={formData.targetClient}
              onChange={(e) => handleInputChange('targetClient', e.target.value)}
              placeholder="e.g., small business owners, marketing agencies, entrepreneurs"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
            />
          </div>

          {/* Generate Button */}
          <button
            onClick={generatePitch}
            disabled={!isFormValid || isGenerating}
            className="w-full flex items-center justify-center px-4 py-3 bg-primary text-white rounded-md hover:bg-primary/90 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all font-medium"
          >
            {isGenerating ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Generating...
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4 mr-2" />
                Generate Pitch
              </>
            )}
          </button>
        </div>
      </div>

      {/* Generated Pitch */}
      {generatedPitch && (
        <div className="bg-white/95 backdrop-blur-sm rounded-lg p-6 shadow-card animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Your Generated Pitch</h3>
            <button
              onClick={copyToClipboard}
              className="flex items-center px-3 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-all text-sm"
            >
              <Copy className="w-4 h-4 mr-2" />
              Copy
            </button>
          </div>
          <div className="bg-gray-50 rounded-md p-4">
            <pre className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed font-sans">
              {generatedPitch}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default PitchGenerator;