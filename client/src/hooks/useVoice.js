const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

import { useState, useEffect, useRef } from 'react';

export const useVoice = () => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [micPermission, setMicPermission] = useState('prompt');
  const [supported, setSupported] = useState(false);
  
  // Waveform visualization refs
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Check Speech Recognition & Synthesis support
    if (SpeechRecognition && window.speechSynthesis) {
      setSupported(true);
      
      // Initialize Recognition
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setTranscript('');
        setInterimTranscript('');
      };

      recognition.onresult = (event) => {
        let final = '';
        let interim = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            final += event.results[i][0].transcript;
          } else {
            interim += event.results[i][0].transcript;
          }
        }

        if (final) {
          setTranscript(prev => prev + ' ' + final);
        }
        setInterimTranscript(interim);
      };

      recognition.onerror = (event) => {
        console.error('Speech Recognition Error:', event.error);
        if (event.error === 'not-allowed') {
          setMicPermission('denied');
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        setInterimTranscript('');
      };

      recognitionRef.current = recognition;
    } else {
      console.warn('Web Speech API is not supported in this browser.');
    }

    // Check permission status if API is available
    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: 'microphone' }).then((result) => {
        setMicPermission(result.state);
        result.onchange = () => {
          setMicPermission(result.state);
        };
      }).catch(err => {
        console.warn('Microphone permission query not supported', err);
      });
    }

    return () => {
      stopAudioAnalysis();
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Web Audio Context for Waveform Visualization
  const startAudioAnalysis = async () => {
    try {
      if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
        await audioContextRef.current.resume();
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      setMicPermission('granted');

      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new AudioContextClass();
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;

      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyser);

      audioContextRef.current = audioCtx;
      analyserRef.current = analyser;
    } catch (err) {
      console.error('Error starting audio analysis:', err);
      setMicPermission('denied');
    }
  };

  const stopAudioAnalysis = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    analyserRef.current = null;
  };

  // Start capturing speech
  const startListening = async () => {
    if (!supported || !recognitionRef.current) return;
    
    // Stop speaking if AI is talking
    cancelSpeech();
    
    await startAudioAnalysis();
    
    try {
      recognitionRef.current.start();
    } catch (err) {
      // recognition may already be running
      console.warn('Recognition start warning:', err.message);
    }
  };

  // Stop capturing speech
  const stopListening = () => {
    if (!supported || !recognitionRef.current) return;
    try {
      recognitionRef.current.stop();
    } catch (err) {
      console.warn('Recognition stop warning:', err.message);
    }
    stopAudioAnalysis();
  };

  // Speaks output text to candidate
  const speak = (text, onEndCallback) => {
    if (!window.speechSynthesis) return;

    window.speechSynthesis.cancel(); // Stop any current speech

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Attempt to pick a premium natural English voice
    const voices = window.speechSynthesis.getVoices();
    // Prefer Google US English, Microsoft Zira, or standard english female voices
    const selectVoice = voices.find(v => v.lang.includes('US') || v.lang.includes('GB')) || voices[0];
    if (selectVoice) {
      utterance.voice = selectVoice;
    }

    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    utterance.onstart = () => {
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      if (onEndCallback) {
        onEndCallback();
      }
    };

    utterance.onerror = (e) => {
      console.error('SpeechSynthesis Error:', e);
      setIsSpeaking(false);
      // Fallback: still fire callback so dialogue loop doesn't hang
      if (onEndCallback) {
        onEndCallback();
      }
    };

    window.speechSynthesis.speak(utterance);
  };

  // Cancel any active speech output
  const cancelSpeech = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  return {
    supported,
    isListening,
    isSpeaking,
    transcript,
    interimTranscript,
    micPermission,
    analyser: analyserRef.current,
    startListening,
    stopListening,
    speak,
    cancelSpeech
  };
};
