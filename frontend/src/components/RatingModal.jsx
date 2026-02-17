import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

export default function RatingModal({ targetUserId, context, onClose }) {
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { token } = useAuth();

  const submitRating = async () => {
    setLoading(true);
    try {
      console.log("Token being sent:", token);
      const response = await fetch("http://localhost:4000/api/user/rating", {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ targetUserId, rating, context }),
      });

      if (!response.ok) throw new Error('Failed to submit rating');

      const data = await response.json();
      console.log('Rating submitted:', data);
      setSuccess(true);
      setTimeout(() => onClose(), 1000); //auto-close after success
    } catch (err) {
      console.error('Error submitting rating:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Rate {context === 'buyer' ? 'Buyer' : 'Seller'}</h2>
        {success ? (
          <p className="text-green-600 font-semibold">Rating submitted!</p>
        ) : (
          <>
            <input
              type="range"
              min="1"
              max="5"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
            />
            <p>{rating} stars</p>
            <button onClick={submitRating} disabled={loading}>
              Submit
            </button>
            <button onClick={onClose}>Cancel</button>
          </>
        )}
      </div>
    </div>
  );
}
