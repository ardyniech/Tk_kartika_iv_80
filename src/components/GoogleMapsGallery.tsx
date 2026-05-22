import { useEffect, useState } from 'react';
import { APIProvider, useMapsLibrary } from '@vis.gl/react-google-maps';
import { motion } from 'motion/react';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

interface MapPhoto {
  url: string;
  album: string;
}

function PhotosFetcher({ onPhotosFetched }: { onPhotosFetched: (photos: MapPhoto[]) => void }) {
  const placesLib = useMapsLibrary('places');

  useEffect(() => {
    if (!placesLib) return;

    const fetchPhotos = async () => {
      // Find the place first
      const request = {
        textQuery: 'TK Kartika IV-80 Malang',
        fields: ['id', 'displayName', 'photos'],
      };

      try {
        const { places } = await placesLib.Place.searchByText(request);
        if (places && places.length > 0) {
          const place = places[0];
          await place.fetchFields({ fields: ['photos'] });

          if (place.photos) {
            const fetchedPhotos = place.photos.map((photo: any) => ({
              url: photo.getURI({ maxWidth: 800 }),
              album: 'Google Maps'
            }));
            onPhotosFetched(fetchedPhotos);
          }
        }
      } catch (error) {
        console.error('Error fetching Google Maps photos:', error);
      }
    };

    fetchPhotos();
  }, [placesLib]);

  return null;
}

export default function GoogleMapsGallery({ onPhotosFetched }: { onPhotosFetched: (photos: MapPhoto[]) => void }) {
  if (!hasValidKey) {
    return null;
  }

  return (
    <APIProvider apiKey={API_KEY} version="weekly">
      <PhotosFetcher onPhotosFetched={onPhotosFetched} />
    </APIProvider>
  );
}
