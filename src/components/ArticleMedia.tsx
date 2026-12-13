import React from 'react';

interface ArticleMediaProps {
  videoUrl?: string;
  videoTitle?: string;
  videoDescription?: string;
  uploadDate: string;
  articleTitle: string;
  articleDescription: string;
}

export const ArticleMedia: React.FC<ArticleMediaProps> = ({
  videoUrl,
  videoTitle,
  videoDescription,
  uploadDate,
  articleTitle,
  articleDescription,
}) => {
  if (!videoUrl) return null;

  
  const formattedUploadDate = uploadDate.includes('T') && !uploadDate.endsWith('Z') && !uploadDate.includes('+')
    ? `${uploadDate}Z`
    : uploadDate;

  
  const videoSchema = videoUrl ? {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    'name': videoTitle || articleTitle,
    'description': videoDescription || articleDescription,
    'thumbnailUrl': [
      
      'https://www.socialsecurityguidecalc.com/images/og-default.jpg'
    ],
    'uploadDate': formattedUploadDate,
    'contentUrl': videoUrl,
    'embedUrl': videoUrl.includes('youtube.com') 
      ? videoUrl.replace('watch?v=', 'embed/') 
      : videoUrl,
  } : null;

  return (
    <div className="article-media-container my-6 space-y-4">
      
      {videoUrl && (
        <div className="video-wrapper aspect-video w-full rounded-xl overflow-hidden shadow-lg">
          {videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be') ? (
            <iframe
              src={videoUrl.replace('watch?v=', 'embed/')}
              title={videoTitle || articleTitle}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video controls className="w-full h-full">
              <source src={videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          )}
        </div>
      )}

      
      {videoSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
        />
      )}
    </div>
  );
};