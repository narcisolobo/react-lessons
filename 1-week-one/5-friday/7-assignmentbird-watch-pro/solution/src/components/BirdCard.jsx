function BirdCard({ bird, onDelete, onToggleWatched }) {
  return (
    <div className="card">
      <img
        src={bird.image}
        alt={bird.type}
        className="card-img-top"
        width={400}
        height={400}
      />
      <div className="card-body">
        <div className="card-title fw-bold fs-4">{`${bird.type} (${
          bird.watched ? "Watched" : "Not watched"
        })`}</div>
        <p className="card-text fs-5">{bird.description}</p>
      </div>
      <div className="card-footer d-flex justify-content-end gap-2 align-items-center">
        <button
          className="btn btn-sm btn-warning"
          onClick={() => onToggleWatched(bird.id)}>
          {bird.watched ? "Mark as not watched" : "Mark as watched"}
        </button>
        <button
          className="btn btn-sm btn-danger"
          onClick={() => onDelete(bird.id)}>
          Delete bird
        </button>
      </div>
    </div>
  );
}

export default BirdCard;
