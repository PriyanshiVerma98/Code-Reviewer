import ReactMarkdown from 'react-markdown';

export default function ReviewResult({ review }) {
  if (!review) return null;

  return (
    <div className="review-result">
      <div className="review-header">
        <h3>{review.fileName}</h3>
        {review.score !== undefined && (
          <span className={`score-badge score-${review.score >= 7 ? 'good' : review.score >= 4 ? 'ok' : 'bad'}`}>
            {review.score}/10
          </span>
        )}
      </div>
      <div className="markdown-body">
        <ReactMarkdown>{review.feedback}</ReactMarkdown>
      </div>
    </div>
  );
}
