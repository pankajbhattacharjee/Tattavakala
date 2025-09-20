"use client";

import { Mic } from 'lucide-react';
import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '../ui/button';
import { useAuth } from '@/hooks/use-auth';

// Define SpeechRecognition type for window object
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export function VoiceAssistant() {
  const [isListening, setIsListening] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const router = useRouter();
  const { isLoggedIn } = useAuth();

  const processCommand = useCallback((command: string) => {
    const lowerCaseCommand = command.toLowerCase();
    if (lowerCaseCommand.includes('home')) {
      router.push('/');
    } else if (lowerCaseCommand.includes('upload') || lowerCaseCommand.includes('add product')) {
      router.push('/upload');
    } else if (lowerCaseCommand.includes('dashboard') || lowerCaseCommand.includes('insights')) {
      router.push('/dashboard');
    } else if (lowerCaseCommand.includes('story')) {
      router.push('/storytelling');
    } else if (lowerCaseCommand.includes('marketing')) {
      router.push('/marketing-kit');
    } else {
       setFeedback(`Unknown command: "${command}"`);
       setShowFeedback(true);
       setTimeout(() => setShowFeedback(false), 3000);
    }
  }, [router]);

  useEffect(() => {
    if (typeof window === 'undefined' || (!window.SpeechRecognition && !window.webkitSpeechRecognition)) {
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      setFeedback('Listening...');
      setShowFeedback(true);
    };

    recognition.onend = () => {
      setIsListening(false);
      setShowFeedback(false);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setFeedback(`Error: ${event.error}`);
      setTimeout(() => setShowFeedback(false), 3000);
    };

    recognition.onresult = (event: any) => {
      const command = event.results[0][0].transcript;
      setFeedback(`Heard: "${command}"`);
      processCommand(command);
      setTimeout(() => setShowFeedback(false), 2000);
    };

    const toggleListening = () => {
      if (isListening) {
        recognition.stop();
      } else {
        recognition.start();
      }
    };
    
    const voiceButton = document.getElementById('voice-btn');
    if (voiceButton) {
      voiceButton.addEventListener('click', toggleListening);
    }

    return () => {
      if(voiceButton) {
        voiceButton.removeEventListener('click', toggleListening);
      }
      recognition.abort();
    };
  }, [isListening, processCommand]);

  if (!isLoggedIn) return null;

  return (
    <>
      <div className="fixed bottom-24 right-4 z-50 sm:bottom-6 sm:right-6">
        <Button
          id="voice-btn"
          size="icon"
          className={`h-16 w-16 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg transition-transform hover:scale-110 ${isListening ? 'listening' : ''}`}
        >
          <Mic className="h-8 w-8" />
        </Button>
      </div>
      {showFeedback && (
        <div className="fixed bottom-44 right-4 z-50 rounded-lg bg-card p-4 shadow-xl sm:bottom-24">
          <p className="text-foreground">{feedback}</p>
        </div>
      )}
    </>
  );
}
