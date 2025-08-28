'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

// Mock data for fallback - NOW WITH LINKS
const mockIdeas = [
  {
    id: 1,
    content: "Share behind-the-scenes of your daily routine",
    platform: "Instagram",
    platformIcon: "instagram",
    hashtags: "#behindthescenes #dailyroutine #authentic #lifestyle",
    link: "https://www.instagram.com/explore/tags/dailyroutine"
  },
  {
    id: 2,
    content: "Thread about common misconceptions in your industry",
    platform: "X (Twitter)",
    platformIcon: "x", 
    hashtags: "#thread #industry #facts #education",
    link: "https://twitter.com/search?q=industry%20misconceptions"
  },
  {
    id: 3,
    content: "Professional tips carousel post",
    platform: "LinkedIn",
    platformIcon: "linkedin",
    hashtags: "#professionaltips #career #business #growth",
    link: "https://www.linkedin.com/search/results/content/?keywords=professional%20tips"
  },
  {
    id: 4,
    content: "Quick tutorial or how-to video",
    platform: "TikTok",
    platformIcon: "tiktok",
    hashtags: "#tutorial #howto #tips #education",
    link: "https://www.tiktok.com/search?q=tutorial"
  },
  {
    id: 5,
    content: "Detailed explanation video with examples", 
    platform: "YouTube",
    platformIcon: "youtube",
    hashtags: "#education #tutorial #detailed #examples",
    link: "https://www.youtube.com/results?search_query=tutorial%20examples"
  }
];

const platformIcons = {
  // All icons now have consistent 24x24 size and use currentColor
  x: (
    <svg 
      width="24" 
      height="24" 
      viewBox="0 0 460.775 460.775" 
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M285.08,230.397L456.218,59.27c6.076-6.077,6.076-15.911,0-21.986L423.511,4.565c-2.913-2.911-6.866-4.55-10.992-4.55 c-4.127,0-8.08,1.639-10.993,4.55l-171.138,171.14L59.25,4.565c-2.913-2.911-6.866-4.55-10.993-4.55 c-4.126,0-8.08,1.639-10.992,4.55L4.558,37.284c-6.077,6.075-6.077,15.909,0,21.986l171.138,171.128L4.575,401.505 c-6.074,6.077-6.074,15.911,0,21.986l32.709,32.719c2.911,2.911,6.865,4.55,10.992,4.55c4.127,0,8.08-1.639,10.994-4.55 l171.117-171.12l171.118,171.12c2.913,2.911,6.866,4.55,10.993,4.55c4.128,0,8.081-1.639,10.992-4.55l32.709-32.719 c6.074-6.075,6.074-15.909,0-21.986L285.08,230.397z"/>
    </svg>
  ),
  instagram: (
    <svg 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z"
      />
      <path d="M18 5C17.4477 5 17 5.44772 17 6C17 6.55228 17.4477 7 18 7C18.5523 7 19 6.55228 19 6C19 5.44772 18.5523 5 18 5Z"/>
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M1.65396 4.27606C1 5.55953 1 7.23969 1 10.6V13.4C1 16.7603 1 18.4405 1.65396 19.7239C2.2292 20.8529 3.14708 21.7708 4.27606 22.346C5.55953 23 7.23969 23 10.6 23H13.4C16.7603 23 18.4405 23 19.7239 22.346C20.8529 21.7708 21.7708 20.8529 22.346 19.7239C23 18.4405 23 16.7603 23 13.4V10.6C23 7.23969 23 5.55953 22.346 4.27606C21.7708 3.14708 20.8529 2.2292 19.7239 1.65396C18.4405 1 16.7603 1 13.4 1H10.6C7.23969 1 5.55953 1 4.27606 1.65396C3.14708 2.2292 2.2292 3.14708 1.65396 4.27606ZM13.4 3H10.6C8.88684 3 7.72225 3.00156 6.82208 3.0751C5.94524 3.14674 5.49684 3.27659 5.18404 3.43597C4.43139 3.81947 3.81947 4.43139 3.43597 5.18404C3.27659 5.49684 3.14674 5.94524 3.0751 6.82208C3.00156 7.72225 3 8.88684 3 10.6V13.4C3 15.1132 3.00156 16.2777 3.0751 17.1779C3.14674 18.0548 3.27659 18.5032 3.43597 18.816C3.81947 19.5686 4.43139 20.1805 5.18404 20.564C5.49684 20.7234 5.94524 20.8533 6.82208 20.9249C7.72225 20.9984 8.88684 21 10.6 21H13.4C15.1132 21 16.2777 20.9984 17.1779 20.9249C18.0548 20.8533 18.5032 20.7234 18.816 20.564C19.5686 20.1805 20.1805 19.5686 20.564 18.816C20.7234 18.5032 20.8533 18.0548 20.9249 17.1779C20.9984 16.2777 21 15.1132 21 13.4V10.6C21 8.88684 20.9984 7.72225 20.9249 6.82208C20.8533 5.94524 20.7234 5.49684 20.564 5.18404C20.1805 4.43139 19.5686 3.81947 18.816 3.43597C18.5032 3.27659 18.0548 3.14674 17.1779 3.0751C16.2777 3.00156 15.1132 3 13.4 3Z"
      />
    </svg>
  ),
  linkedin: (
    <svg 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M6.5 8C7.32843 8 8 7.32843 8 6.5C8 5.67157 7.32843 5 6.5 5C5.67157 5 5 5.67157 5 6.5C5 7.32843 5.67157 8 6.5 8Z"/>
      <path d="M5 10C5 9.44772 5.44772 9 6 9H7C7.55228 9 8 9.44771 8 10V18C8 18.5523 7.55228 19 7 19H6C5.44772 19 5 18.5523 5 18V10Z"/>
      <path d="M11 19H12C12.5523 19 13 18.5523 13 18V13.5C13 12 16 11 16 13V18.0004C16 18.5527 16.4477 19 17 19H18C18.5523 19 19 18.5523 19 18V12C19 10 17.5 9 15.5 9C13.5 9 13 10.5 13 10.5V10C13 9.44771 12.5523 9 12 9H11C10.4477 9 10 9.44772 10 10V18C10 18.5523 10.4477 19 11 19Z"/>
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M20 1C21.6569 1 23 2.34315 23 4V20C23 21.6569 21.6569 23 20 23H4C2.34315 23 1 21.6569 1 20V4C1 2.34315 2.34315 1 4 1H20ZM20 3C20.5523 3 21 3.44772 21 4V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V4C3 3.44772 3.44772 3 4 3H20Z"
      />
    </svg>
  ),
  tiktok: (
    <svg 
      width="24" 
      height="24" 
      viewBox="0 0 32 32" 
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M16.656 1.029c1.637-0.025 3.262-0.012 4.886-0.025 0.054 2.031 0.878 3.859 2.189 5.213l-0.002-0.002c1.411 1.271 3.247 2.095 5.271 2.235l0.028 0.002v5.036c-1.912-0.048-3.71-0.489-5.331-1.247l0.082 0.034c-0.784-0.377-1.447-0.764-2.077-1.196l0.052 0.034c-0.012 3.649 0.012 7.298-0.025 10.934-0.103 1.853-0.719 3.543-1.707 4.954l0.020-0.031c-1.652 2.366-4.328 3.919-7.371 4.011l-0.014 0c-0.123 0.006-0.268 0.009-0.414 0.009-1.73 0-3.347-0.482-4.725-1.319l0.040 0.023c-2.508-1.509-4.238-4.091-4.558-7.094l-0.004-0.041c-0.025-0.625-0.037-1.25-0.012-1.862 0.49-4.779 4.494-8.476 9.361-8.476 0.547 0 1.083 0.047 1.604 0.136l-0.056-0.008c0.025 1.849-0.050 3.699-0.050 5.548-0.423-0.153-0.911-0.242-1.42-0.242-1.868 0-3.457 1.194-4.045 2.861l-0.009 0.030c-0.133 0.427-0.21 0.918-0.21 1.426 0 0.206 0.013 0.41 0.037 0.61l-0.002-0.024c0.332 2.046 2.086 3.59 4.201 3.59 0.061 0 0.121-0.001 0.181-0.004l-0.009 0c1.463-0.044 2.733-0.831 3.451-1.994l0.010-0.018c0.267-0.372 0.45-0.822 0.511-1.311l0.001-0.014c0.125-2.237 0.075-4.461 0.087-6.698 0.012-5.036-0.012-10.060 0.025-15.083z"/>
    </svg>
  ),
  youtube: (
    <svg 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M9.49614 7.13176C9.18664 6.9549 8.80639 6.95617 8.49807 7.13509C8.18976 7.31401 8 7.64353 8 8V16C8 16.3565 8.18976 16.686 8.49807 16.8649C8.80639 17.0438 9.18664 17.0451 9.49614 16.8682L16.4961 12.8682C16.8077 12.6902 17 12.3589 17 12C17 11.6411 16.8077 11.3098 16.4961 11.1318L9.49614 7.13176ZM13.9844 12L10 14.2768V9.72318L13.9844 12Z"
      />
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M0 12C0 8.25027 0 6.3754 0.954915 5.06107C1.26331 4.6366 1.6366 4.26331 2.06107 3.95491C3.3754 3 5.25027 3 9 3H15C18.7497 3 20.6246 3 21.9389 3.95491C22.3634 4.26331 22.7367 4.6366 23.0451 5.06107C24 6.3754 24 8.25027 24 12C24 15.7497 24 17.6246 23.0451 18.9389C22.7367 19.3634 22.3634 19.7367 21.9389 20.0451C20.6246 21 18.7497 21 15 21H9C5.25027 21 3.3754 21 2.06107 20.0451C1.6366 19.7367 1.26331 19.3634 0.954915 18.9389C0 17.6246 0 15.7497 0 12ZM9 5H15C16.9194 5 18.1983 5.00275 19.1673 5.10773C20.0989 5.20866 20.504 5.38448 20.7634 5.57295C21.018 5.75799 21.242 5.98196 21.4271 6.23664C21.6155 6.49605 21.7913 6.90113 21.8923 7.83269C21.9973 8.80167 22 10.0806 22 12C22 13.9194 21.9973 15.1983 21.8923 16.1673C21.7913 17.0989 21.6155 17.504 21.4271 17.7634C21.242 18.018 21.018 18.242 20.7634 18.4271C20.504 18.6155 20.0989 18.7913 19.1673 18.8923C18.1983 18.9973 16.9194 19 15 19H9C7.08058 19 5.80167 18.9973 4.83269 18.8923C3.90113 18.7913 3.49605 18.6155 3.23664 18.4271C2.98196 18.242 2.75799 18.018 2.57295 17.7634C2.38448 17.504 2.20866 17.0989 2.10773 16.1673C2.00275 15.1983 2 13.9194 2 12C2 10.0806 2.00275 8.80167 2.10773 7.83269C2.20866 6.90113 2.38448 6.49605 2.57295 6.23664C2.75799 5.98196 2.98196 5.75799 3.23664 5.57295C3.49605 5.38448 3.90113 5.20866 4.83269 5.10773C5.80167 5.00275 7.08058 5 9 5Z"
      />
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
              <button 
                onClick={() => idea?.link && window.open(idea.link, '_blank', 'noopener,noreferrer')}
                className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-medium rounded-full transition-all duration-200 shadow-md hover:shadow-lg text-sm flex items-center gap-2"
              >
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
            <div className="text-gray-700 leading-relaxed text-base">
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
            </div>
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
            onClick={() => idea.link && window.open(idea.link, '_blank', 'noopener,noreferrer')}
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
      // Updated to use the correct endpoint
      const response = await fetch('/api/generate-ideas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          topic: topicToSearch.trim()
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
      if (data.ideas && data.ideas.length > 0) {
        console.log('Successfully received', data.ideas.length, 'ideas from API');
        newIdeas = data.ideas;
      } else {
        throw new Error('No ideas received from API');
      }

      return newIdeas;
      
    } catch (err) {
      console.error('Error generating ideas:', err);
      const errorMessage = err.message || 'Unknown error occurred';
      
      if (!append) {
        setError(`Failed to generate ideas: ${errorMessage}`);
        // Fallback to mock data for initial load only
        console.log('Falling back to mock data...');
        const baseIndex = append ? ideas.length : 0;
        const fallbackIdeas = Array.from({ length: IDEAS_PER_BATCH }, (_, i) => {
          const mockIndex = (i + baseIndex) % mockIdeas.length;
          const baseIdea = mockIdeas[mockIndex];
          return {
            ...baseIdea,
            id: baseIndex + i + 1,
            content: `${baseIdea.content} (Topic: ${topicToSearch}, Batch ${batchNum + 1}, Item ${i + 1})`,
            link: baseIdea.link || `https://google.com/search?q=${encodeURIComponent(topicToSearch)}`
          };
        });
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
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate delay
      
      const expandedContent = `This ${idea.platform} content idea has tremendous potential for engaging your audience. The concept "${idea.content}" can be developed into a comprehensive content piece that showcases your expertise and builds authentic connections with your followers. Consider incorporating personal anecdotes, actionable tips, and interactive elements to maximize engagement and reach.`;
      
      // Update the idea with expanded content
      setIdeas(prevIdeas => 
        prevIdeas.map(i => 
          i.id === idea.id 
            ? { ...i, expandedContent }
            : i
        )
      );

      // Update selected idea for modal
      setSelectedIdea(prev => ({
        ...prev,
        expandedContent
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