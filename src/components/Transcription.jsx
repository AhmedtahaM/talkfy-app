import React, { useState, useEffect, useRef } from "react";

const Transcription = () => {
  const [transcript, setTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [status, setStatus] = useState("Press Start to begin");
  const [selectedLanguage, setSelectedLanguage] = useState("auto");
  const [outputLanguage, setOutputLanguage] = useState("en-US");
  const [outputText, setOutputText] = useState("");
  const [isSupported, setIsSupported] = useState(true);
  const recognitionRef = useRef(null);
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const maxRetries = 3;
  const retryDelay = 5000; // 5 seconds
  const userId = localStorage.getItem("userId"); 

  const languages = [
    { code: "auto", name: "Auto Detect", flag: "🌐" },
    { code: "en-US", name: "English (US)", flag: "🇺🇸" },
    { code: "en-GB", name: "English (UK)", flag: "🇬🇧" },
    { code: "es-ES", name: "Spanish", flag: "🇪🇸" },
    { code: "fr-FR", name: "French", flag: "🇫🇷" },
    { code: "de-DE", name: "German", flag: "🇩🇪" },
    { code: "it-IT", name: "Italian", flag: "🇮🇹" },
    { code: "pt-PT", name: "Portuguese", flag: "🇵🇹" },
    { code: "ru-RU", name: "Russian", flag: "🇷🇺" },
    { code: "ja-JP", name: "Japanese", flag: "🇯🇵" },
    { code: "ko-KR", name: "Korean", flag: "🇰🇷" },
    { code: "zh-CN", name: "Chinese", flag: "🇨🇳" },
    { code: "hi-IN", name: "Hindi", flag: "🇮🇳" },
    { code: "ar-SA", name: "Arabic", flag: "🇸🇦" }
  ];

  const saveToServer = (text, translation) => {
    if (!userId) {
      console.error("No user ID found");
      setStatus("Error: User not authenticated");
      return;
    }

    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      userId: userId,
      text: text,
      translate: translation
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    fetch("http://localhost:3000/api/texts/save", requestOptions)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((result) => {
        console.log("Save successful:", result);
        setStatus(result.message);
      })
      .catch((error) => {
        console.error("Save error:", error);
        setStatus(`Error saving translation: ${error.message}`);
      });
  };

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setIsSupported(false);
      setStatus("Speech recognition is not supported in your browser. Please try Chrome or Edge.");
      return;
    }

    try {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = selectedLanguage === "auto" ? undefined : selectedLanguage;

      recognitionRef.current.onstart = () => {
        setStatus(selectedLanguage === "auto" ? "Auto-detecting language..." : "Listening... Speak now");
      };

      recognitionRef.current.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map(result => result[0])
          .map(result => result.transcript)
          .join('');
        
        setTranscript(transcript);
        setStatus("Processing speech...");
      };

      recognitionRef.current.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        if (event.error === 'not-allowed') {
          setStatus("Error: Microphone access denied. Please allow microphone access and try again.");
        } else {
          setStatus(`Error: ${event.error}`);
        }
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        if (isListening) {
          if (recognitionRef.current && !recognitionRef.current.stopped) {
            try {
              recognitionRef.current.start();
            } catch (error) {
              console.error("Error restarting recognition:", error);
              setIsListening(false);
              setStatus("Error: Could not restart recognition. Please try again.");
            }
          }
        } else {
          setStatus("Ready to listen");
        }
      };
    } catch (error) {
      console.error("Error initializing speech recognition:", error);
      setIsSupported(false);
      setStatus("Error: Could not initialize speech recognition. Please try again later.");
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (error) {
          console.error("Error stopping recognition:", error);
        }
      }
    };
  }, [selectedLanguage]);

  const handleTranslation = async () => {
    if (transcript.trim() !== "") {
      setStatus("Translating...");
      
      const targetLanguage = languages.find(lang => lang.code === outputLanguage)?.name || "English";
      
      const makeTranslationRequest = async () => {
        const geminiHeaders = new Headers();
        geminiHeaders.append("Content-Type", "application/json");

        const geminiRaw = JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Translate the following text to ${targetLanguage}. Only return the translated text, nothing else: ${transcript}`,
                },
              ],
            },
          ],
        });

        const geminiRequestOptions = {
          method: "POST",
          headers: geminiHeaders,
          body: geminiRaw,
          redirect: "follow",
        };

        try {
          const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyA6MZjAr2KHDAhuAisXgWyiT72Bzd-0vUI",
            geminiRequestOptions
          );

          if (response.status === 429) {
            if (retryCount < maxRetries) {
              setIsRateLimited(true);
              setStatus(`Rate limited. Retrying in ${retryDelay/1000} seconds... (${retryCount + 1}/${maxRetries})`);
              await new Promise(resolve => setTimeout(resolve, retryDelay));
              setRetryCount(prev => prev + 1);
              return makeTranslationRequest();
            } else {
              throw new Error("Too many requests. Please try again later.");
            }
          }

          if (!response.ok) {
            throw new Error(`Translation failed: ${response.status}`);
          }

          const result = await response.json();
          
          if (result.candidates && result.candidates.length > 0) {
            const translatedText = result.candidates[0].content.parts[0].text.trim();
            setOutputText(translatedText);
            setStatus("Translation complete");
            setIsRateLimited(false);
            setRetryCount(0);
            
            // Save to server after successful translation
            saveToServer(transcript, translatedText);
          } else {
            throw new Error("No translation result received");
          }
        } catch (error) {
          console.error("Translation Error:", error);
          setStatus(`Translation error: ${error.message}`);
          setOutputText("");
          setIsRateLimited(false);
          setRetryCount(0);
        }
      };

      makeTranslationRequest();
    } else {
      setStatus("Ready to listen");
    }
  };

  const toggleListening = () => {
    if (!isSupported) {
      setStatus("Speech recognition is not supported in your browser.");
      return;
    }

    if (isListening) {
      try {
        if (recognitionRef.current) {
          recognitionRef.current.stopped = true;
        }
        recognitionRef.current.stop();
        setIsListening(false);
        handleTranslation();
      } catch (error) {
        console.error("Error stopping recognition:", error);
        setStatus("Error: Could not stop recognition. Please refresh the page.");
      }
    } else {
      // Clear previous content
      setTranscript("");
      setOutputText("");
      
      try {
        if (recognitionRef.current) {
          recognitionRef.current.stopped = false;
        }
        // Set language before starting
        recognitionRef.current.lang = selectedLanguage === "auto" ? undefined : selectedLanguage;
        
        recognitionRef.current.start();
        setIsListening(true);
        setStatus(selectedLanguage === "auto" 
          ? "Auto-detecting language... Speak now" 
          : `Listening in ${languages.find(lang => lang.code === selectedLanguage)?.name}... Speak now`);
      } catch (error) {
        console.error("Error starting recognition:", error);
        setStatus("Error: Could not start recognition. Please try again.");
      }
    }
  };

  const handleLanguageChange = (e) => {
    const newLanguage = e.target.value;
    setSelectedLanguage(newLanguage);
    
    if (isListening) {
      try {
        // Stop current recognition
        recognitionRef.current.stop();
        
        // Update language
        recognitionRef.current.lang = newLanguage === "auto" ? undefined : newLanguage;
        
        // Clear previous transcript
        setTranscript("");
        setOutputText("");
        
        // Start new recognition with updated language
        recognitionRef.current.start();
        
        // Update status
        setStatus(newLanguage === "auto" 
          ? "Auto-detecting language... Speak now" 
          : `Listening in ${languages.find(lang => lang.code === newLanguage)?.name}... Speak now`);
      } catch (error) {
        console.error("Error changing language:", error);
        setStatus("Error: Could not change language. Please try again.");
        setIsListening(false);
      }
    } else {
      // Just update the status message if not listening
      setStatus(newLanguage === "auto" 
        ? "Ready to auto-detect language" 
        : `Ready to listen in ${languages.find(lang => lang.code === newLanguage)?.name}`);
    }
  };

  const renderRateLimitWarning = () => {
    if (isRateLimited) {
      return (
        <div className="bg-yellow-900/50 text-yellow-400 p-3 rounded-lg mb-4">
          <p className="font-medium">Rate limit reached. Please wait a moment...</p>
        </div>
      );
    }
    return null;
  };

  if (!isSupported) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border border-blue-500/20 p-6">
          <h1 className="text-3xl font-bold text-blue-400 mb-4">Talkfy App</h1>
          <div className="bg-red-900/50 text-red-400 p-4 rounded-lg">
            <p className="font-medium">{status}</p>
          </div>
        </div>
      </div>
    );
  }

  return (<>
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border border-blue-500/20">
        <div className="p-6 md:p-8">
          <div className="mb-4">
            <h1 className="text-3xl font-bold text-blue-400 mb-1">
              Talkfy App
            </h1>
            <p className="text-gray-400">
              Click the button to start/stop speech recognition
            </p>
          </div>

          {/* Language Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-blue-400 mb-2">
              Select Language
            </label>
            <select
              value={selectedLanguage}
              onChange={handleLanguageChange}
              className="block w-full p-3 border border-blue-500/30 rounded-lg bg-gray-700 text-gray-200 shadow-sm focus:ring-blue-500 focus:border-blue-500"
              disabled={isListening}
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.name}
                </option>
              ))}
            </select>
          </div>

          {/* Control Buttons */}
          <div className="flex justify-center gap-4 mb-6">
            <button
              onClick={toggleListening}
              className={`px-8 py-4 rounded-full text-lg font-semibold flex items-center transition-all ${
                isListening
                  ? "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white"
                  : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
              } shadow-lg hover:shadow-xl`}
            >
              {isListening ? (
                <>
                  <span className="animate-pulse mr-2">●</span> Stop Listening
                </>
              ) : (
                <>
                  <span className="mr-2">🎤</span> Start Listening
                </>
              )}
            </button>
            
            {!isListening && transcript.trim() !== "" && (
              <button
                onClick={handleTranslation}
                className="px-8 py-4 rounded-full text-lg font-semibold flex items-center transition-all bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg hover:shadow-xl"
              >
                <span className="mr-2">✓</span> Done
              </button>
            )}
          </div>

          {/* Status */}
          <div className={`mb-6 p-3 rounded-lg text-center ${
            status.includes("Error") ? "bg-red-900/50 text-red-400" : 
            isListening ? "bg-blue-900/50 text-blue-400" : 
            "bg-gray-700/50 text-gray-400"
          }`}>
            <p className="font-medium">{status}</p>
          </div>

          {/* Add rate limit warning */}
          {renderRateLimitWarning()}

          {/* Text Areas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Input Text Area */}
            <div className="bg-gray-700/50 rounded-lg p-6 border border-blue-500/20">
              <h2 className="text-lg font-semibold text-blue-400 mb-2">Inputted Text:</h2>
              <textarea
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                className="w-full h-40 p-3 bg-gray-800/50 text-gray-300 rounded-lg border border-blue-500/30 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder={isListening ? 'Listening...' : 'Click the microphone to start speaking'}
              />
            </div>

            {/* Output Text Area */}
            <div className="bg-gray-700/50 rounded-lg p-6 border border-blue-500/20">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg font-semibold text-blue-400">Output Text:</h2>
                <select
                  value={outputLanguage}
                  onChange={(e) => setOutputLanguage(e.target.value)}
                  className="p-2 bg-gray-800/50 text-gray-300 rounded-lg border border-blue-500/30 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {languages.filter(lang => lang.code !== "auto").map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                value={outputText}
                readOnly
                className="w-full h-40 p-3 bg-gray-800/50 text-gray-300 rounded-lg border border-blue-500/30 resize-none"
                placeholder="Translated text will appear here"
              />
            </div>
          </div>
        </div>
      </div>

    </div>

    </>
  );
};

export default Transcription;