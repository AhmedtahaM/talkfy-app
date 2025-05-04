import React from 'react';
import { useTranslation } from 'react-i18next';

const features = [
  {
    icon: '🎤',
    title: 'Real-time Speech-to-Text',
    description: 'Speak in your native language and see your words transcribed instantly, making communication seamless.'
  },
  {
    icon: '🌐',
    title: 'Instant Translation',
    description: 'Get real-time translations to the host countrys language, breaking down language barriers on the spot.'
  },
  {
    icon: '📖',
    title: 'Essential Phrasebooks',
    description: 'Access simple phrasebooks for medical, legal, housing, and daily needs—always ready when you need them.'
  },

  {
    icon: '📜',
    title: 'Conversation History',
    description: 'Review your previous conversations and translations to track your progress and revisit important information.'
  },
  {
    icon: '🔒',
    title: 'Secure & Private',
    description: 'Your data is safe, secure, and only accessible to you. Privacy and dignity are at the core of Talkfy.'
  },
];

const Features = () => {
  const { t } = useTranslation();
  return (
    <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-gray-200">
      <h1 className="text-3xl font-bold text-blue-400 mb-8 text-center">{t('Features')}</h1>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, idx) => (
          <div key={idx} className="bg-blue-900/60 border border-blue-700 rounded-lg p-6 shadow-lg flex flex-col items-center text-center">
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h2 className="text-xl font-semibold text-blue-300 mb-2">{t(feature.title)}</h2>
            <p className="text-gray-300">{t(feature.description)}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features; 