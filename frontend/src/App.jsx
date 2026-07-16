import { useEffect, useState } from 'react';
import CodeInput from './components/CodeInput';
import ReviewResult from './components/ReviewResult';
import History from './components/History';
import { submitReview, fetchReviews, fetchReviewById } from './api';
import { Code2 } from "lucide-react";

export default function App() {
  const [currentReview, setCurrentReview] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadHistory = async () => {
    try {
      const { data } = await fetchReviews();
      setReviews(data);
    } catch (err) {
      console.error('Failed to load history', err);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleSubmit = async (payload) => {
    setLoading(true);
    setError('');
    try {
      const { data } = await submitReview(payload);
      setCurrentReview(data);
      loadHistory();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectHistory = async (id) => {
    try {
      const { data } = await fetchReviewById(id);
      setCurrentReview(data);
    } catch (err) {
      console.error('Failed to load review', err);
    }
  };

  return (
    <div className="app">
  <header className="text-center mb-8">
  <Code2 className="mx-auto mb-3 h-10 w-10 text-blue-600" />

  <h1 className="text-4xl font-bold">
    AI Code Reviewer
  </h1>

  <p className="mt-2 text-gray-500">
    Review your code with AI and improve it instantly.
  </p>
</header>

      <main>
        <section className="left-panel">
          <CodeInput onSubmit={handleSubmit} loading={loading} />
          {error && <p className="error-message">{error}</p>}

          <h4>History</h4>
          <History reviews={reviews} onSelect={handleSelectHistory} activeId={currentReview?._id} />
        </section>

        <section className="right-panel">
          {loading && <p className="loading-message">Analyzing your code...</p>}
          {!loading && currentReview && <ReviewResult review={currentReview} />}
          {!loading && !currentReview && (
            <p className="placeholder">Your review will appear here.</p>
          )}
        </section>
      </main>
    </div>
  );
}
