import React, { useState } from "react";

interface ImageWithFallbackTextProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackText?: string;
}

const ImageWithFallbackText: React.FC<ImageWithFallbackTextProps> = ({
  fallbackText = "Image not available",
  alt,
  ...props
}) => {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="flex items-center justify-center w-full h-full text-gray-400 text-center text-sm bg-gray-100 rounded">
        {fallbackText}
      </div>
    );
  }

  return (
    <img
      {...props}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setError(true)}
    />
  );
};

export default ImageWithFallbackText;
