import React, { useState, useEffect } from 'react';

const VideoCollage = () => {
  // Video data with mixed aspect ratios and positions
  const allVideos = [
    // First row - larger videos
    { 
      id: 1, 
      src: '/1.mp4', 
      thumbnail: '/thumbnails/1.jpg', 
      aspect: '16/9',
      className: 'md:col-span-2 lg:col-span-3', // Wider on larger screens
      priority: true
    },
    { 
      id: 2, 
      src: '/2.mp4', 
      thumbnail: '/thumbnails/2.jpg', 
      aspect: '9/16',
      className: 'md:row-span-2', // Taller on larger screens
      priority: true
    },
    // Second row - smaller videos
    { 
      id: 3, 
      src: '/3.mp4', 
      thumbnail: '/thumbnails/3.jpg', 
      aspect: '9/16',
      className: 'md:col-span-2',
      priority: true
    },
    { 
      id: 4, 
      src: '/4.mp4', 
      thumbnail: '/thumbnails/4.jpg', 
      aspect: '16/9',
      className: '',
      priority: true
    },
    // Additional videos for desktop
    { 
      id: 5, 
      src: '/5.mp4', 
      thumbnail: '/thumbnails/5.jpg', 
      aspect: '16/9',
      className: 'hidden md:block',
      priority: false
    },
    { 
      id: 6, 
      src: '/6.mp4', 
      thumbnail: '/thumbnails/6.jpg', 
      aspect: '16/9',
      className: 'hidden md:block',
      priority: false
    },
  ];

  const [isMobile, setIsMobile] = useState(false);
  const [videos, setVideos] = useState(allVideos);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  useEffect(() => {
    setVideos(isMobile ? allVideos.filter(v => v.priority) : allVideos);
  }, [isMobile]);

  return (
    <div className="w-full max-w-7xl mx-auto px-2 sm:px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3 auto-rows-[minmax(120px,1fr)]">
        {videos.map((video) => (
          <div 
            key={video.id}
            className={`relative group w-full overflow-hidden rounded-lg sm:rounded-xl transition-all duration-300
              ${video.aspect === '9/16' ? 'aspect-[9/16]' : 'aspect-video'}
              ${video.aspect === '9/16' ? 'row-span-2' : ''}
              ${video.className || ''}
              hover:z-10 hover:shadow-2xl`}
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              poster={video.thumbnail}
            >
              <source src={video.src} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoCollage;