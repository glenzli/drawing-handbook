import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ArtworkImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  alt?: string;
}

export const ArtworkImage: React.FC<ArtworkImageProps> = ({ src, alt = '', className, ...props }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div 
        className={`artwork-placeholder ${className || ''}`} 
        style={{ 
          minHeight: '200px', 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          padding: '2rem',
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-md)',
          margin: '1rem 0'
        }}
      >
        <ImageOff size={32} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
        <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', textAlign: 'center', lineHeight: '1.5' }}>
          由于维基百科资源库链接失效或网络限制，无法加载艺术品原图
          <br/>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.5rem', display: 'block' }}>
            【 {alt || '未知作品'} 】
          </span>
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
      {...props}
    />
  );
};
