'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

// Mock data for demonstration (keeping as fallback)
const mockIdeas = [
  {
    id: 1,
    platform: 'Twitter',
    platformIcon: 'twitter',
    content: '10 productivity hacks that actually work (not the usual generic advice)',
    aspectRatio: '1:1',
    expandedContent: 'Thread breakdown: 1) Time-blocking with buffer zones 2) The 2-minute rule for small tasks 3) Batch similar activities 4) Use noise-cancelling headphones as a focus signal 5) Schedule deep work during your peak energy hours',
    hashtags: '#productivity #lifehacks #timemanagement #focus #worksmarter',
    thumbnailKeyword: 'productivity workspace'
  },
  {
    id: 2,
    platform: 'Instagram',
    platformIcon: 'instagram',
    content: 'Behind-the-scenes of my morning routine that transformed my energy levels',
    aspectRatio: '4:3',
    expandedContent: 'Show your audience the real, unfiltered moments: messy hair, the struggle to get out of bed, your actual breakfast (not just the perfect shot), and how you gradually build momentum throughout the morning.',
    hashtags: '#morningroutine #wellness #authentic #behindthescenes #energyboost',
    thumbnailKeyword: 'morning routine'
  }
];

const platformIcons = {
  twitter: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  instagram: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  ),
  linkedin: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  tiktok: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
    </svg>
  ),
  youtube: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  )
};



// Modal Component for Expanded Card
const CardModal = ({ idea, isOpen, onClose, loadingStates }) => {
  const [isClosing, setIsClosing] = useState(false);
  const [modalContent, setModalContent] = useState('');
  
  useEffect(() => {
    if (isOpen && idea) {
      // Simulate AI summary generation
      const summary = idea.expandedContent || `Discover the full potential of this ${idea.platform} content idea. This concept focuses on engaging your audience with authentic, valuable content that drives real engagement. Perfect for building your brand presence and connecting with your target audience in meaningful ways.`;
      setModalContent(summary);
    }
  }, [isOpen, idea]);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 400);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isOpen && !isClosing) return null;

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-500 ${
        isOpen && !isClosing ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={handleBackdropClick}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-md" />
      
      {/* Modal Card */}
      <div 
        className={`relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden transform transition-all duration-400 ease-out ${
          isOpen && !isClosing 
            ? 'scale-100 opacity-100' 
            : 'scale-75 opacity-0'
        }`}
        style={{
          transformOrigin: 'center',
        }}
      >
        {/* Header */}
        <div className="bg-white px-6 py-5 border-b border-gray-100">
          <div className="flex items-center justify-between">
            {/* Platform Capsule */}
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 px-4 py-2 rounded-full flex items-center gap-2 text-white shadow-lg">
                {platformIcons[idea?.platformIcon] || (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                )}
                <span className="font-semibold text-sm">{idea?.platform}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleClose}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-full transition-colors duration-200 text-sm"
              >
                Back
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-medium rounded-full transition-all duration-200 shadow-md hover:shadow-lg text-sm flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Visit
              </button>
            </div>
          </div>
        </div>

        {/* Content - Scrollable */}
        <div className="p-8 max-h-96 overflow-y-auto">
          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900 mb-8 leading-relaxed">
            {idea?.content}
          </h1>
          
          {/* AI Summary */}
          <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              AI-Generated Summary
            </h3>
            <p className="text-gray-700 leading-relaxed text-base">
              {loadingStates.expanding === idea?.id ? (
                <div className="flex items-center gap-3">
                  <svg className="animate-spin w-5 h-5 text-yellow-500" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                    <path fill="currentColor" className="opacity-75" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Generating detailed summary...</span>
                </div>
              ) : (
                modalContent
              )}
            </p>
          </div>

          {/* Hashtags */}
          {idea?.hashtags && (
            <div>
              <h3 className="text-base font-semibold text-gray-700 mb-4">Suggested Hashtags</h3>
              <div className="flex flex-wrap gap-2">
                {idea.hashtags.split(' ').map((tag, index) => (
                  <span key={index} className="px-4 py-2 bg-yellow-50 border border-yellow-200 text-yellow-700 rounded-full text-sm font-medium hover:bg-yellow-100 transition-colors cursor-pointer">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer - Removed for cleaner design */}
      </div>
    </div>
  );
};
// Enhanced Idea Card Component
const IdeaCard = ({ idea, onExpand, loadingStates, index }) => {
  const [isHovering, setIsHovering] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const cardRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setTimeout(() => {
            setHasAnimated(true);
          }, index * 100); // Staggered delay based on index
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [index, hasAnimated]);

  return (
    <div 
      ref={cardRef}
      className={`bg-white border border-gray-200 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-700 overflow-hidden break-inside-avoid mb-6 transform ${
        hasAnimated ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
      } hover:-translate-y-1`}
      style={{ transitionDelay: hasAnimated ? '0ms' : `${index * 50}ms` }}
    >
      {/* Top Section */}
      <div className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 p-2 rounded-full text-white shadow-lg">
            {platformIcons[idea.platformIcon] || (
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            )}
          </div>
          <span className="font-semibold text-gray-700">{idea.platform}</span>
        </div>
        <div className="relative">
          <button className="text-gray-400 hover:text-gray-700 transition-colors duration-200">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-5 pb-5">
        <h3 className="font-bold text-lg text-gray-900 mb-4 leading-relaxed">{idea.content}</h3>

        {/* Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onExpand(idea)}
            disabled={loadingStates.expanding === idea.id}
            className="px-4 py-2 border border-gray-200 hover:bg-gray-100 text-gray-800 text-sm font-semibold rounded-full transition-all duration-200 disabled:opacity-50 flex-grow text-center hover:border-gray-300"
          >
            {loadingStates.expanding === idea.id ? (
              <div className="flex items-center justify-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                  <path fill="currentColor" className="opacity-75" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Loading...
              </div>
            ) : (
              'Expand'
            )}
          </button>
          <button
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            className="px-4 py-2 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-black hover:to-gray-800 text-white text-sm font-semibold rounded-full transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
          >
            <svg className={`w-4 h-4 transition-transform duration-300 ${isHovering ? 'transform -rotate-45' : ''}`} fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            <span className={`transition-all duration-300 overflow-hidden ${isHovering ? 'max-w-xs' : 'max-w-0'}`}>
              <span className="pr-1">Visit</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

// Back to Top Button Component
const BackToTopButton = ({ isVisible }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0 pointer-events-none'
      }`}
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </button>
  );
};

export default function HomePage() {
  const [topic, setTopic] = useState('');
  const [ideas, setIdeas] = useState([]); // All ideas to display
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [loadingStates, setLoadingStates] = useState({
    expanding: null,
    hashtags: null
  });
  const [currentTopic, setCurrentTopic] = useState('');
  const [tokenUsage, setTokenUsage] = useState({
    totalTokens: 0,
    promptTokens: 0,
    candidatesTokens: 0
  });
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [contentReady, setContentReady] = useState(false); // Track if content is rendered
  const [batchNumber, setBatchNumber] = useState(0); // Track batch number for consistent data
  
  const digButtonRef = useRef();
  const IDEAS_PER_BATCH = 48; // Total ideas to fetch per API call

  // Back to top intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowBackToTop(!entry.isIntersecting);
      },
      { threshold: 0 }
    );

    if (digButtonRef.current) {
      observer.observe(digButtonRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Block scrolling when content is loading
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [loading]);

  // Set content ready after ideas are loaded and rendered
  useEffect(() => {
    if (ideas.length > 0 && !loading) {
      const timer = setTimeout(() => {
        setContentReady(true);
      }, 1000); // Give time for cards to animate in

      return () => clearTimeout(timer);
    } else {
      setContentReady(false);
    }
  }, [ideas, loading]);

  const generateIdeas = async (topicToSearch, batchNum, append = false) => {
    try {
      // Simulate API call - replace with actual API endpoint
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          topic: topicToSearch.trim(),
          count: IDEAS_PER_BATCH, // Request 48 ideas
          batch: batchNum // Include batch number for consistent generation
        })
      });

      const data = await response.json();
      
      if (!response.ok) {
        console.error('API Response Error:', data);
        throw new Error(data.error || `HTTP ${response.status}: ${response.statusText}`);
      }
      
      if (data.error) {
        console.error('API Error Details:', data);
        throw new Error(`${data.error}${data.details ? ': ' + data.details : ''}`);
      }

      let newIdeas = [];
      if (data.fallback) {
        console.log('Using fallback ideas from API');
        // Generate 48 mock ideas with batch-specific content
        const baseIndex = append ? ideas.length : 0;
        newIdeas = Array.from({ length: IDEAS_PER_BATCH }, (_, i) => ({
          ...mockIdeas[i % mockIdeas.length],
          id: baseIndex + i + 1,
          content: `${mockIdeas[i % mockIdeas.length].content} (Batch ${batchNum + 1}, Item ${i + 1})`
        }));
        setError('AI response parsing failed, showing fallback ideas.');
      } else if (data.ideas && data.ideas.length > 0) {
        console.log('Successfully received', data.ideas.length, 'ideas from API');
        newIdeas = data.ideas;
      } else {
        throw new Error('No ideas received from API');
      }

      // Update token usage
      if (data.tokenUsage) {
        setTokenUsage(prev => ({
          totalTokens: prev.totalTokens + data.tokenUsage.totalTokens,
          promptTokens: prev.promptTokens + data.tokenUsage.promptTokens,
          candidatesTokens: prev.candidatesTokens + data.tokenUsage.candidatesTokens
        }));
      }

      return newIdeas;
      
    } catch (err) {
      console.error('Error generating ideas:', err);
      const errorMessage = err.message || 'Unknown error occurred';
      
      if (!append) {
        setError(`Failed to generate ideas: ${errorMessage}`);
        // Fallback to mock data for initial load only
        console.log('Falling back to mock data...');
        const fallbackIdeas = Array.from({ length: IDEAS_PER_BATCH }, (_, i) => ({
          ...mockIdeas[i % mockIdeas.length],
          id: i + 1,
          content: `${mockIdeas[i % mockIdeas.length].content} (Batch ${batchNum + 1}, Item ${i + 1})`
        }));
        return fallbackIdeas;
      }
      
      throw err;
    }
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError('');
    setIdeas([]);
    setSelectedIdea(null);
    setModalOpen(false);
    setCurrentTopic(topic.trim());
    setTokenUsage({ totalTokens: 0, promptTokens: 0, candidatesTokens: 0 });
    setContentReady(false);
    setBatchNumber(0); // Reset batch number for new search

    try {
      const newIdeas = await generateIdeas(topic.trim(), 0, false);
      setIdeas(newIdeas);
      setBatchNumber(1); // First batch loaded
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = async () => {
    if (!currentTopic || loadingMore || !contentReady) return; // Block if content not ready

    setLoadingMore(true);

    try {
      const newIdeas = await generateIdeas(currentTopic, batchNumber, true);
      setIdeas(prev => [...prev, ...newIdeas]); // Append new ideas without affecting existing ones
      setBatchNumber(prev => prev + 1); // Increment batch number
    } catch (err) {
      console.error('Error loading more ideas:', err);
      setError(`Failed to load more ideas: ${err.message}`);
    } finally {
      setLoadingMore(false);
    }
  };

  const handleExpand = async (idea) => {
    setSelectedIdea(idea);
    setModalOpen(true);
    setLoadingStates(prev => ({ ...prev, expanding: idea.id }));
    
    try {
      // Simulate API call for detailed content expansion
      const response = await fetch('/api/expand', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          content: idea.content, 
          platform: idea.platform 
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to expand idea');
      }

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }

      // Update the idea with expanded content
      setIdeas(prevIdeas => 
        prevIdeas.map(i => 
          i.id === idea.id 
            ? { ...i, expandedContent: data.expandedContent || idea.expandedContent }
            : i
        )
      );

      // Update selected idea for modal
      setSelectedIdea(prev => ({
        ...prev,
        expandedContent: data.expandedContent || prev.expandedContent
      }));
      
    } catch (error) {
      console.error('Error expanding idea:', error);
      // Keep modal open with existing content
    } finally {
      setLoadingStates(prev => ({ ...prev, expanding: null }));
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setTimeout(() => {
      setSelectedIdea(null);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 text-black">
      {/* Header */}
      <header className="border-b border-white/20 bg-white/30 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-8 h-8 text-yellow-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
              <h1 className="text-2xl font-bold font-['Roboto_Slab']">Quarry</h1>
            </div>
            
            {tokenUsage.totalTokens > 0 && (
              <div className="text-sm text-gray-600 bg-white/50 backdrop-blur-sm px-3 py-1 rounded-lg border border-white/30">
                <span className="font-medium">Tokens:</span> {tokenUsage.totalTokens.toLocaleString()}
                <span className="ml-2 text-xs">
                  (Prompt: {tokenUsage.promptTokens} • Response: {tokenUsage.candidatesTokens})
                </span>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center py-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <svg className="w-12 h-12 text-yellow-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
            <h1 className="text-5xl font-bold font-['Roboto_Slab'] text-black">
              Quarry
            </h1>
          </div>
          <p className="text-xl text-gray-600 font-['Inter'] max-w-2xl mx-auto">
            Unearth brilliant content ideas from any topic.
          </p>
        </div>

        {/* Search Section */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="space-y-4">
            <div>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit(e)}
                placeholder="Enter a topic to start mining..."
                className="w-full px-6 py-4 text-lg border border-gray-200 rounded-lg bg-white/80 backdrop-blur-sm text-black placeholder-gray-500 focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            
            <button
              ref={digButtonRef}
              onClick={handleSubmit}
              disabled={loading || !topic.trim()}
              className="w-full px-6 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 disabled:from-yellow-400 disabled:to-yellow-400 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                    <path fill="currentColor" className="opacity-75" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Digging...</span>
                </>
              ) : (
                'Dig for Ideas'
              )}
            </button>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-50/80 backdrop-blur-sm border border-red-200 rounded-lg">
              <p className="text-red-600 text-center">{error}</p>
            </div>
          )}
        </div>

        {/* Ideas Section */}
        {(ideas.length > 0 || loading) && (
          <div className="pb-16">
            <h2 className="text-3xl font-bold font-['Roboto_Slab'] text-center mb-12 text-black">
              Freshly Mined Ideas
            </h2>
            
            {loading ? (
              <div className="text-center py-16">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="bg-white/50 backdrop-blur-sm rounded-full p-3">
                    <svg className="animate-spin w-8 h-8 text-yellow-500" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                      <path fill="currentColor" className="opacity-75" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                  </div>
                  <span className="text-gray-600 font-medium text-lg">
                    Digging for brilliant ideas...
                  </span>
                </div>
              </div>
            ) : (
              <div className="columns-1 md:columns-2 lg:columns-4 gap-6">
                {ideas.map((idea, index) => (
                  <IdeaCard
                    key={`${idea.id}-${index}`}
                    idea={idea}
                    onExpand={handleExpand}
                    loadingStates={loadingStates}
                    index={index}
                  />
                ))}
              </div>
            )}

            {/* Load More Button */}
            {!loading && ideas.length > 0 && contentReady && (
              <div className="text-center py-12">
                <button
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                  className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 disabled:from-yellow-400 disabled:to-yellow-400 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl disabled:cursor-not-allowed flex items-center gap-3 mx-auto"
                >
                  {loadingMore ? (
                    <>
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                        <path fill="currentColor" className="opacity-75" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Mining More...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      <span>Load More</span>
                    </>
                  )}
                </button>
                <p className="text-gray-500 text-sm mt-4">
                  Discovered {ideas.length} gems so far ✨
                </p>
              </div>
            )}

            {/* Content Loading Message */}
            {!loading && ideas.length > 0 && !contentReady && (
              <div className="text-center py-12">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <svg className="animate-spin w-6 h-6 text-yellow-500" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                    <path fill="currentColor" className="opacity-75" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span className="text-gray-600 font-medium">
                    Rendering ideas...
                  </span>
                </div>
                <p className="text-gray-500 text-sm">
                  Please wait while we display all {ideas.length} ideas
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Back to Top Button */}
      <BackToTopButton isVisible={showBackToTop} />

      {/* Card Modal */}
      <CardModal
        idea={selectedIdea}
        isOpen={modalOpen}
        onClose={handleCloseModal}
        loadingStates={loadingStates}
      />
      
      {/* Custom Styles */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}