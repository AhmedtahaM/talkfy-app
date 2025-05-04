import React from 'react';
import { useTranslation } from 'react-i18next';

const About = () => {
  const { t } = useTranslation();
  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-gray-200">
      {/* Refugees Section */}
      <div className="mb-10 p-6 rounded-lg bg-blue-900/60 border border-blue-700 shadow-lg">
        <h1 className="text-3xl font-bold text-blue-300 mb-2">Talkfy for Refugees</h1>
        <h2 className="text-xl font-semibold text-blue-400 mb-4">Breaking Language Barriers, Building Bridges</h2>
        <p className="mb-4">
          Talkfy is an AI-powered translation and language companion designed to support refugees and displaced communities. Our mission is to make communication accessible, instant, and culturally sensitive, helping refugees overcome language obstacles in their new environments.
        </p>
        <p className="mb-4">
          Whether navigating legal processes, healthcare, education, or daily interactions, Talkfy provides:
        </p>
        <ul className="list-disc list-inside mb-4 space-y-1">
          <li>✅ Real-time speech-to-text transcription (speak in your native language)</li>
          <li>✅ Instant translation (to the host country's language)</li>
          <li>✅ Simple phrasebooks for essential needs (medical, legal, housing)</li>
          <li>✅ Offline mode for areas with limited connectivity</li>
        </ul>
        <p className="mb-4">
          Talkfy is more than a translator—it's a tool for dignity, integration, and connection. By empowering refugees with language support, we help them rebuild their lives with confidence.
        </p>
        <p className="text-blue-300 font-semibold">Speak. Be Understood. Belong.</p>
      </div>
      {/* Existing About Content */}
      <h1 className="text-3xl font-bold text-blue-400 mb-6">{t('About Talkfy')}</h1>
      <p className="mb-4 text-lg">
        <span className="font-semibold text-blue-300">Talkfy</span> {t('is your AI-powered language learning companion. Our mission is to make language learning accessible, interactive, and fun for everyone. Whether you\'re a beginner or looking to polish your skills, Talkfy provides real-time speech-to-text transcription and instant translation to help you practice and improve your language abilities.')}
      </p>
      <h2 className="text-2xl font-semibold text-blue-300 mt-8 mb-4">{t('Key Features')}</h2>
      <ul className="list-disc list-inside mb-6 space-y-2">
        <li>🎤 <span className="font-semibold">{t('Speech-to-Text')}:</span> {t('Speak and see your words transcribed instantly.')}</li>
        <li>🌐 <span className="font-semibold">{t('Instant Translation')}:</span> {t('Get real-time translations in multiple languages.')}</li>
        <li>📜 <span className="font-semibold">{t('History')}:</span> {t('Review your previous conversations and track your progress.')}</li>
        <li>🔒 <span className="font-semibold">{t('Secure & Private')}:</span> {t('Your data is safe and only accessible to you.')}</li>
      </ul>
      <p className="mb-4">
        {t('Talkfy is designed for learners, travelers, and anyone who wants to break language barriers. Start speaking, get instant feedback, and enjoy your language journey with Talkfy!')}
      </p>
      <p className="text-blue-400 font-semibold">{t('Happy learning! 🌟')}</p>
    </div>
  );
};

export default About; 