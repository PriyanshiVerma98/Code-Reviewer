export default function History({ reviews, onSelect, activeId }) {
  if (!reviews.length) {
    return <p className="empty-history">No reviews yet. Submit some code to get started.</p>;
  }

  return (
    <ul className="history-list">
      {reviews.map((r) => (
        <li
          key={r._id}
          className={r._id === activeId ? 'active' : ''}
          onClick={() => onSelect(r._id)}
        >
          <span className="history-name">{r.fileName}</span>
          <span className="history-lang">{r.language}</span>
          {r.score !== undefined && <span className="history-score">{r.score}/10</span>}
        </li>
      ))}
    </ul>
  );
}
