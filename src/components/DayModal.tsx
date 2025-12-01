import { useState } from 'react';
import { X, Sparkles, Heart } from 'lucide-react';

interface DayModalProps {
  date: Date;
  onClose: () => void;
  onSave: (success: boolean, note?: string) => void;
  userColor: 'rose' | 'emerald';
}

export default function DayModal({ date, onClose, onSave, userColor }: DayModalProps) {
  const [showNote, setShowNote] = useState(false);
  const [note, setNote] = useState('');

  const formattedDate = date.toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleSuccess = () => {
    onSave(true);
  };

  const handleSlipUp = () => {
    if (!showNote) {
      setShowNote(true);
    } else {
      onSave(false, note);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 relative animate-scale-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <Sparkles className="w-10 h-10 text-amber-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            {formattedDate}
          </h3>
          <p className="text-gray-600 text-lg">Did you survive today?</p>
        </div>

        {!showNote ? (
          <div className="space-y-3">
            <button
              onClick={handleSuccess}
              className={`w-full py-4 rounded-2xl font-semibold text-white transition-all transform hover:scale-105 shadow-lg ${
                userColor === 'rose'
                  ? 'bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-500 hover:to-teal-500'
                  : 'bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-500 hover:to-teal-500'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5" />
                Yes, I'm Clean!
                <Sparkles className="w-5 h-5" />
              </span>
            </button>
            <button
              onClick={handleSlipUp}
              className="w-full py-4 rounded-2xl font-semibold bg-gradient-to-r from-rose-400 to-pink-400 text-white hover:from-rose-500 hover:to-pink-500 transition-all transform hover:scale-105 shadow-lg"
            >
              Oops, I slipped up 😔
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                What happened? (optional)
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Makan donat satu biji..."
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-rose-300 focus:outline-none resize-none"
                rows={3}
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowNote(false);
                  setNote('');
                }}
                className="flex-1 py-3 rounded-2xl font-semibold bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleSlipUp}
                className="flex-1 py-3 rounded-2xl font-semibold bg-gradient-to-r from-rose-400 to-pink-400 text-white hover:from-rose-500 hover:to-pink-500 transition-all"
              >
                Save
              </button>
            </div>
          </div>
        )}

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500 flex items-center justify-center gap-1">
            Every day is a new chance <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
          </p>
        </div>
      </div>
    </div>
  );
}
