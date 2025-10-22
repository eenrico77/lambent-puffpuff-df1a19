import { Player } from '../types';

// Map player names to their real uploaded photos
const PLAYER_PHOTOS: Record<Player, string | null> = {
  'Andrea Ciocca': '/players/image.png',
  'Enrico Gnocato': '/Immagine WhatsApp 2025-07-09 ore 15.58.33_36b5fcb9.jpg',
  'Chiara Miatto': '/players/chiara miatto.png',
  'Alessandra Zampieri': '/players/alessandra zampieri.png',
  'Elisa Valentini': null,
  'Pietrangelo Ardis': null,
  'Geremia Vinattieri': '/players/Geremia Vinattieri.png',
  'Daniele Lessio': null,
  'Mattia Lo Curto': null,
  'Andrea Gamba': null,
};

export function getPlayerPhoto(player: Player): string {
  const photo = PLAYER_PHOTOS[player];
  if (!photo) return '';
  
  // Log for debugging
  console.log(`Getting photo for ${player}: ${photo}`);
  return photo;
}

export function getPlayerInitials(player: Player): string {
  return player
    .split(' ')
    .map(name => name.charAt(0))
    .join('')
    .toUpperCase();
}

export function hasPlayerPhoto(player: Player): boolean {
  const hasPhoto = Boolean(PLAYER_PHOTOS[player]);
  console.log(`${player} has photo: ${hasPhoto} (${PLAYER_PHOTOS[player]})`);
  return hasPhoto;
}