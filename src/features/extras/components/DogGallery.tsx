import React from 'react';
import { useDogImage } from '../hooks/useExtras';
import Loader from '../../../components/common/Loader';
import ErrorMessage from '../../../components/common/ErrorMessage';
import './DogGallery.css';

const DogGallery: React.FC = () => {
  const { data: dogImage, isLoading, error, refetch } = useDogImage();

  return (
    <div className="dog-gallery-module">
      <div className="module-header">
        <div>
          <h1 className="module-title">🐕 Random Dog Gallery</h1>
          <p className="module-subtitle">Get your daily dose of cuteness!</p>
        </div>
        <button className="refresh-button" onClick={() => refetch()} disabled={isLoading}>
          {isLoading ? '⏳' : '🔄'} New Dog
        </button>
      </div>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message={error.message} retry={() => refetch()} />
      ) : dogImage ? (
        <div className="dog-display">
          <div className="dog-image-container">
            <img src={dogImage.message} alt="Random dog" className="dog-image" />
          </div>
          <div className="dog-actions">
            <button className="action-button primary" onClick={() => refetch()}>
              🎲 Show Another Dog
            </button>
            <a
              href={dogImage.message}
              target="_blank"
              rel="noopener noreferrer"
              className="action-button secondary"
            >
              📥 View Full Size
            </a>
          </div>
          <p className="dog-tip">💡 Tip: Click "New Dog" to see more adorable pups!</p>
        </div>
      ) : null}
    </div>
  );
};

export default DogGallery;