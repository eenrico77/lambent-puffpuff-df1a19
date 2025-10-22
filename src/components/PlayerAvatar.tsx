import React, { useState } from 'react';
import { User } from 'lucide-react';
import { Player } from '../types';
import { getPlayerPhoto, getPlayerInitials, hasPlayerPhoto } from '../utils/playerUtils';

interface PlayerAvatarProps {
  player: Player;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showName?: boolean;
  className?: string;
}

export function PlayerAvatar({ player, size = 'md', showName = false, className = '' }: PlayerAvatarProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-12 h-12 text-sm',
    lg: 'w-16 h-16 text-base',
    xl: 'w-20 h-20 text-lg'
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-10 h-10'
  };

  const hasPhoto = hasPlayerPhoto(player) && !imageError;
  const photoUrl = getPlayerPhoto(player);
  
  // Add cache busting and force reload
  const getPhotoUrlWithCacheBust = () => {
    if (!photoUrl) return '';
    return `${photoUrl}?v=${Date.now()}&cache=false`;
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`${sizeClasses[size]} rounded-full flex items-center justify-center overflow-hidden border-2 border-gray-300 shadow-md bg-gradient-to-br from-blue-100 to-green-100`}>
        {hasPhoto ? (
          <>
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-200 to-green-200 text-gray-700 font-bold animate-pulse">
                {getPlayerInitials(player)}
              </div>
            )}
            <img
              src={getPhotoUrlWithCacheBust()}
              alt={player}
              className={`w-full h-full object-cover transition-opacity duration-300 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => {
                setImageLoaded(true);
                setImageError(false);
              }}
              onError={() => {
                console.log(`Failed to load photo for ${player}: ${photoUrl}`);
                setImageError(true);
                setImageLoaded(false);
              }}
              loading="eager"
              decoding="async"
            />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-200 to-green-200 text-gray-700 font-bold">
            {getPlayerInitials(player)}
          </div>
        )}
      </div>
      {showName && (
        <span className="font-medium text-gray-800">{player}</span>
      )}
    </div>
  );
}