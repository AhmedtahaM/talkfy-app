import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // General
      "Features": "Features",
      "About Talkfy": "About Talkfy",
      "history": "History",
      "About": "About",
      "Logout": "Logout",
      "Get Started": "Get Started",
      "Page Not Found": "Page Not Found",
      "Go Home": "Go Home",
      // Features page
      "Real-time Speech-to-Text": "Real-time Speech-to-Text",
      "Speak in your native language and see your words transcribed instantly, making communication seamless.": "Speak in your native language and see your words transcribed instantly, making communication seamless.",
      "Instant Translation": "Instant Translation",
      "Get real-time translations to the host countrys language, breaking down language barriers on the spot.": "Get real-time translations to the host country's language, breaking down language barriers on the spot.",
      "Essential Phrasebooks": "Essential Phrasebooks",
      "Access simple phrasebooks for medical, legal, housing, and daily needs—always ready when you need them.": "Access simple phrasebooks for medical, legal, housing, and daily needs—always ready when you need them.",
      "Conversation History": "Conversation History",
      "Review your previous conversations and translations to track your progress and revisit important information.": "Review your previous conversations and translations to track your progress and revisit important information.",
      "Secure & Private": "Secure & Private",
      "Your data is safe, secure, and only accessible to you. Privacy and dignity are at the core of Talkfy.": "Your data is safe, secure, and only accessible to you. Privacy and dignity are at the core of Talkfy.",
    }
  },
  ar: {
    translation: {
      // General
      "Features": "الميزات",
      "About Talkfy": "حول Talkfy",
      "history": "السجل",
      "About": "حول",
      "Logout": "تسجيل الخروج",
      "Get Started": "ابدأ الآن",
      "Page Not Found": "الصفحة غير موجودة",
      "Go Home": "العودة إلى الصفحة الرئيسية",
      // Features page
      "Real-time Speech-to-Text": "تحويل الكلام إلى نص في الوقت الفعلي",
      "Speak in your native language and see your words transcribed instantly, making communication seamless.": "تحدث بلغتك الأم وشاهد كلماتك تتحول إلى نص فورًا، مما يجعل التواصل سلسًا.",
      "Instant Translation": "الترجمة الفورية",
      "Get real-time translations to the host countrys language, breaking down language barriers on the spot.": "احصل على ترجمات فورية إلى لغة البلد المضيف، لتتجاوز حواجز اللغة فورًا.",
      "Essential Phrasebooks": "عبارات أساسية",
      "Access simple phrasebooks for medical, legal, housing, and daily needs—always ready when you need them.": "احصل على عبارات بسيطة للاحتياجات الطبية والقانونية والسكنية واليومية—جاهزة دائمًا عند الحاجة.",
      "Conversation History": "سجل المحادثات",
      "Review your previous conversations and translations to track your progress and revisit important information.": "راجع محادثاتك وترجماتك السابقة لتتبع تقدمك والعودة إلى المعلومات المهمة.",
      "Secure & Private": "آمن وخاص",
      "Your data is safe, secure, and only accessible to you. Privacy and dignity are at the core of Talkfy.": "بياناتك آمنة وخاصة ولا يمكن الوصول إليها إلا من قبلك. الخصوصية والكرامة في صميم Talkfy.",
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n; 