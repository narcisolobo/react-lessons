import { useState } from 'react';
import { birdData as initialBirdData } from '../data';
import BirdCard from './BirdCard';

function BirdList() {
  const [birds, setBirds] = useState(initialBirdData);
  const [hideWatched, setHideWatched] = useState(false);

  const toggleHideWatched = () => {
    setHideWatched((prevHideWatched) => !prevHideWatched);
  };

  const displayedBirds = hideWatched
    ? birds.filter((bird) => bird.watched === false)
    : birds;

  const handleToggleWatched = (idToToggle) => {
    const birdsCopy = birds.map((bird) => {
      if (bird.id === idToToggle) {
        return { ...bird, watched: !bird.watched };
      }
      return bird;
    });
    setBirds(birdsCopy);
  };

  const handleDelete = (idToDelete) => {
    setBirds((prevBirds) =>
      [...prevBirds].filter((bird) => bird.id !== idToDelete)
    );
  };

  return (
    <main>
      <h1 className="display-3">BirdWatch Pro</h1>
      <div className="d-flex justify-content-end align-items-center mb-3 bg-secondary-subtle rounded p-3">
        <button className="btn btn-sm btn-primary" onClick={toggleHideWatched}>
          {hideWatched ? 'View all' : 'Hide watched'}
        </button>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '20px',
        }}>
        {displayedBirds.map((bird) => (
          <BirdCard
            key={bird.id}
            bird={bird}
            onDelete={handleDelete}
            onToggleWatched={handleToggleWatched}
          />
        ))}
      </div>
    </main>
  );
}

export default BirdList;
