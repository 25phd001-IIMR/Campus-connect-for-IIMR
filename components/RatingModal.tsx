import React, { useState } from 'react';
import { Star, X, Loader2 } from 'lucide-react';
import { db } from '../utils/db';

interface RatingModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetUser: { id: string; name: string; avatar: string };
  onSuccess: () => void;
}

const RatingModal: React.FC<RatingModalProps> = ({ isOpen, onClose, targetUser, onSuccess }) => {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (rating === 0) return;
    setLoading(true);
    try {
      await db.users.rateUser(targetUser.id, rating);
      setTimeout(() => {
        setLoading(false);
        onSuccess();
        onClose();
      }, 800);
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
          <X size={20} />
        </button>

        <div className="text-center">
           <img src={targetUser.avatar} className="w-16 h-16 rounded-full mx-auto mb-3 border-2 border-slate-100" alt={targetUser.name} />
           <h3 className="text-lg font-bold text-slate-800">Rate {targetUser.name}</h3>
           <p className="text-sm text-slate-500 mb-6">How was your experience with this user?</p>

           <div className="flex justify-center gap-2 mb-8">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onMouseEnter={() => setHovered(star)}
                  onMouseLeave={() => setHovered(0)}
                  onClick={() => setRating(star)}
                  className="transition-transform hover:scale-110"
                >
                  <Star 
                    size={32} 
                    className={`${(hovered || rating) >= star ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}`} 
                  />
                </button>
              ))}
           </div>

           <button 
             onClick={handleSubmit}
             disabled={loading || rating === 0}
             className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-800 transition-colors flex justify-center"
           >
             {loading ? <Loader2 className="animate-spin" /> : 'Submit Rating'}
           </button>
        </div>
      </div>
    </div>
  );
};

export default RatingModal;