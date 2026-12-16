import React, { useState, useEffect } from 'react';
import { API_URL } from "../../config";

const UserTexts = () => {
  const [texts, setTexts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const userId = localStorage.getItem("userId");
  useEffect(() => {
    const fetchTexts = async () => {
      try {
        const response = await fetch(`${API_URL}/api/texts/user/${userId}`, {
          method: "GET",
          redirect: "follow"
        });
        
        const result = await response.json();
        
        if (result.success) {
          setTexts(result.texts);
        } else {
          setError(result.message || 'Failed to fetch texts');
        }
      } catch (error) {
        console.error(error);
        setError('An error occurred while fetching texts');
      } finally {
        setLoading(false);
      }
    };

    fetchTexts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border border-blue-500/20">
        <div className="p-6 md:p-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-blue-400 mb-1">
              User Texts
            </h1>
            <p className="text-gray-400">
              View your saved text translations
            </p>
          </div>

          {/* Status */}
          {loading && (
            <div className="mb-6 p-3 rounded-lg text-center bg-blue-900/50 text-blue-400">
              <p className="font-medium">Loading your texts...</p>
            </div>
          )}

          {error && (
            <div className="mb-6 p-3 rounded-lg text-center bg-red-900/50 text-red-400">
              <p className="font-medium">{error}</p>
            </div>
          )}

          {/* Texts List */}
          <div className="space-y-4">
            {texts.length > 0 ? (
              texts.map((textItem) => (
                <div 
                  key={textItem.id} 
                  className="bg-gray-700/50 rounded-lg p-4 border border-blue-500/20 hover:bg-gray-700/70 transition-colors"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-sm font-medium text-blue-400 mb-1">Original Text</h3>
                      <p className="text-gray-300">{textItem.text}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-blue-400 mb-1">Translation</h3>
                      <p className="text-gray-300">{textItem.translate}</p>
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-gray-500">
                    Created: {new Date(textItem.createdAt).toLocaleString()}
                  </div>
                </div>
              ))
            ) : (
              !loading && !error && (
                <div className="text-center py-8 text-gray-400">
                  No texts found for this user
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserTexts;