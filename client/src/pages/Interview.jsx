import React, { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { motion } from 'framer-motion';
import { Video, Mic, StopCircle, PlayCircle, ChevronRight, CheckCircle } from 'lucide-react';
import api from '../services/api';

const Interview = () => {
  const webcamRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const [capturing, setCapturing] = useState(false);
  const [recordedChunks, setRecordedChunks] = useState([]);
  
  const [sessionStarted, setSessionStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [interviewId, setInterviewId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const startInterview = async () => {
    setLoading(true);
    try {
      const res = await api.post('/interview/start', { jobRole: 'Software Engineer' });
      setQuestions(res.data.questions);
      setInterviewId(res.data._id);
      setSessionStarted(true);
    } catch (error) {
      console.error('Failed to start interview', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDataAvailable = useCallback(
    ({ data }) => {
      if (data.size > 0) {
        setRecordedChunks((prev) => prev.concat(data));
      }
    },
    [setRecordedChunks]
  );

  const startCaptureClick = useCallback(() => {
    setCapturing(true);
    mediaRecorderRef.current = new MediaRecorder(webcamRef.current.stream, {
      mimeType: 'video/webm'
    });
    mediaRecorderRef.current.addEventListener('dataavailable', handleDataAvailable);
    mediaRecorderRef.current.start();
  }, [webcamRef, setCapturing, mediaRecorderRef, handleDataAvailable]);

  const stopCaptureClick = useCallback(() => {
    mediaRecorderRef.current.stop();
    setCapturing(false);
  }, [mediaRecorderRef, setCapturing]);

  const submitAnswer = async () => {
    if (recordedChunks.length) {
      const blob = new Blob(recordedChunks, { type: 'video/webm' });
      const formData = new FormData();
      formData.append('video', blob, 'answer.webm');
      formData.append('questionIndex', currentQuestionIndex);

      try {
        setLoading(true);
        const res = await api.post(`/interview/${interviewId}/submit`, formData);
        setFeedback(res.data.analysis);
        setRecordedChunks([]); // Reset for next question
      } catch (error) {
        console.error('Failed to submit answer', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setFeedback(null);
    } else {
      setSessionCompleted(true);
    }
  };

  if (sessionCompleted) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Interview Completed!</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
          Great job! Your answers have been recorded and analyzed. Check your dashboard for the full report.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {!sessionStarted ? (
        <div className="text-center max-w-2xl mx-auto py-16">
          <div className="bg-primary/10 p-4 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
            <Video className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">AI Mock Interview</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Practice answering real interview questions. Our AI will analyze your facial expressions, eye contact, and speech fluency in real-time.
          </p>
          <button 
            onClick={startInterview}
            disabled={loading}
            className="px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold text-lg shadow-lg shadow-primary/30 transition-all disabled:opacity-70"
          >
            {loading ? 'Preparing Session...' : 'Start Interview Now'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-black rounded-2xl overflow-hidden relative shadow-lg aspect-video flex items-center justify-center">
              <Webcam 
                audio={true} 
                ref={webcamRef} 
                mirrored={true}
                className="w-full h-full object-cover" 
              />
              
              <div className="absolute top-4 right-4 flex gap-2">
                {capturing && (
                  <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-2 animate-pulse">
                    <div className="w-2 h-2 bg-white rounded-full"></div> REC
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 flex justify-center gap-4">
              {!capturing ? (
                <button 
                  onClick={startCaptureClick}
                  className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-full font-bold shadow-lg transition-colors"
                >
                  <PlayCircle className="h-5 w-5" /> Start Recording Answer
                </button>
              ) : (
                <button 
                  onClick={stopCaptureClick}
                  className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-900 text-white rounded-full font-bold shadow-lg transition-colors"
                >
                  <StopCircle className="h-5 w-5" /> Stop Recording
                </button>
              )}

              {recordedChunks.length > 0 && !capturing && !feedback && (
                <button 
                  onClick={submitAnswer}
                  disabled={loading}
                  className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full font-bold shadow-lg transition-colors disabled:opacity-70"
                >
                  <CheckCircle className="h-5 w-5" /> {loading ? 'Analyzing...' : 'Submit Answer'}
                </button>
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 h-fit">
            <div className="mb-2 text-sm font-bold text-primary uppercase tracking-wider">
              Question {currentQuestionIndex + 1} of {questions.length}
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              {questions[currentQuestionIndex].question}
            </h2>

            {feedback && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-6"
              >
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">AI Feedback</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600 dark:text-gray-400">Confidence</span>
                      <span className="font-bold text-primary">{feedback.confidenceScore}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: `${feedback.confidenceScore}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600 dark:text-gray-400">Fluency</span>
                      <span className="font-bold text-blue-500">{feedback.fluencyScore}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${feedback.fluencyScore}%` }}></div>
                    </div>
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-100 dark:border-blue-800">
                    <p className="text-sm text-blue-800 dark:text-blue-300">"{feedback.feedback}"</p>
                  </div>
                </div>

                <button 
                  onClick={nextQuestion}
                  className="w-full mt-6 flex items-center justify-center gap-2 py-3 bg-gray-900 hover:bg-black dark:bg-gray-700 dark:hover:bg-gray-600 text-white rounded-xl font-bold transition-colors"
                >
                  {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Interview'} <ChevronRight className="h-5 w-5" />
                </button>
              </motion.div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Interview;
