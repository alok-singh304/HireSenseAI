import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, CheckCircle, XCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import api from '../services/api';

const ResumeAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setError('');
    } else {
      setFile(null);
      setError('Please upload a valid PDF file.');
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === 'application/pdf') {
      setFile(droppedFile);
      setError('');
    } else {
      setError('Please upload a valid PDF file.');
    }
  };

  const handleAnalyze = async () => {
    if (!file) return setError('Please upload your resume.');
    if (!jobDescription.trim()) return setError('Please paste the job description.');

    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('resume', file);
    formData.append('jobDescription', jobDescription);

    try {
      const response = await api.post('/resume/analyze', formData);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error analyzing resume.');
    } finally {
      setLoading(false);
    }
  };

  const resetAnalysis = () => {
    setResult(null);
    setFile(null);
    setJobDescription('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 text-center max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          ATS Resume Analyzer
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Upload your resume and paste the job description to see how well you match the role and discover missing keywords.
        </p>
      </div>

      {!result ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 h-full flex flex-col"
          >
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">1. Upload Resume</h2>
            
            <div 
              className={`flex-1 border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-all ${file ? 'border-primary bg-primary/5' : 'border-gray-300 dark:border-gray-600 hover:border-primary/50'}`}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept=".pdf" 
                onChange={handleFileChange} 
              />
              
              {file ? (
                <div className="text-center">
                  <FileText className="h-16 w-16 text-primary mx-auto mb-4" />
                  <p className="font-medium text-gray-900 dark:text-white">{file.name}</p>
                  <p className="text-sm text-gray-500 mt-2">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  <button 
                    className="mt-4 text-sm text-primary hover:text-primary-dark"
                    onClick={(e) => { e.stopPropagation(); setFile(null); }}
                  >
                    Remove file
                  </button>
                </div>
              ) : (
                <div className="text-center cursor-pointer">
                  <div className="bg-gray-100 dark:bg-gray-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Upload className="h-8 w-8 text-gray-500 dark:text-gray-400" />
                  </div>
                  <p className="font-medium text-gray-900 dark:text-white">Click or drag PDF to upload</p>
                  <p className="text-sm text-gray-500 mt-2">Maximum file size 5MB</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Job Description Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 h-full flex flex-col"
          >
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">2. Job Description</h2>
            <textarea
              className="flex-1 w-full p-4 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none min-h-[250px]"
              placeholder="Paste the target job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />

            {error && (
              <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg text-sm flex items-center gap-2">
                <AlertCircle className="h-4 w-4" /> {error}
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full py-3 px-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold transition-all disabled:opacity-70 flex items-center justify-center gap-2 mt-4 shadow-lg shadow-primary/30"
            >
              {loading ? (
                <>
                  <RefreshCw className="h-5 w-5 animate-spin" /> Analyzing...
                </>
              ) : (
                'Analyze Match'
              )}
            </button>
          </motion.div>
        </div>
      ) : (
        /* Results Dashboard */
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 lg:p-8 shadow-sm border border-gray-100 dark:border-gray-700"
        >
          <div className="flex justify-between items-center mb-8 border-b border-gray-200 dark:border-gray-700 pb-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Analysis Results</h2>
            <button 
              onClick={resetAnalysis}
              className="text-primary hover:text-primary-dark font-medium flex items-center gap-2"
            >
              <RefreshCw className="h-4 w-4" /> New Analysis
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Score Column */}
            <div className="lg:col-span-1 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-700/30 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">ATS Match Score</h3>
              <div className="h-64 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Match', value: result.score },
                        { name: 'Gap', value: 100 - result.score }
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={90}
                      startAngle={90}
                      endAngle={-270}
                      dataKey="value"
                      stroke="none"
                    >
                      <Cell fill="#aa3bff" />
                      <Cell fill="rgba(170, 59, 255, 0.1)" />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="text-4xl font-bold text-primary">{result.score}%</span>
                </div>
              </div>
              <p className="text-center font-medium text-gray-700 dark:text-gray-300 mt-4">
                {result.recommendation}
              </p>
            </div>

            {/* Skills Column */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" /> Matching Skills
                </h3>
                {result.matching_skills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {result.matching_skills.map((skill, index) => (
                      <span key={index} className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No matching skills found.</p>
                )}
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-red-500" /> Missing Keywords
                </h3>
                {result.missing_skills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {result.missing_skills.map((skill, index) => (
                      <span key={index} className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">Your resume contains all the required keywords!</p>
                )}
              </div>
              
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
                <h4 className="font-bold text-blue-800 dark:text-blue-300 mb-1">Action Plan</h4>
                <p className="text-sm text-blue-600 dark:text-blue-400">
                  Update your resume to naturally include the missing keywords highlighted above. Ensure they are placed in context, such as in your experience section or skills summary, rather than just listing them.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ResumeAnalyzer;
