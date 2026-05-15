import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Target, Search, AlertCircle, TrendingUp, Sparkles } from 'lucide-react';
import api from '../services/api';

const Recommendations = () => {
  const [skillsInput, setSkillsInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!skillsInput.trim()) return;

    // Split by comma and clean up whitespace
    const skillsArray = skillsInput.split(',').map(s => s.trim()).filter(s => s);
    
    if (skillsArray.length === 0) {
      return setError('Please enter at least one skill.');
    }

    setLoading(true);
    setError('');

    try {
      const res = await api.post('/jobs/recommend', { skills: skillsArray });
      setResults(res.data);
    } catch (err) {
      setError('Failed to fetch recommendations. Try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-10 text-center max-w-2xl mx-auto">
        <div className="bg-primary/10 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
          <Briefcase className="h-10 w-10 text-primary" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          AI Job Recommendations
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Enter your current skills, and our AI will recommend the best job titles for you and identify exactly what you need to learn next.
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 mb-8 max-w-3xl mx-auto">
        <form onSubmit={handleSearch} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Skills (comma separated)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Target className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-4 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder="e.g. React, Node.js, Python, CSS"
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
              />
            </div>
          </div>
          
          {error && <p className="text-red-500 text-sm flex items-center gap-1"><AlertCircle className="h-4 w-4"/> {error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gray-900 hover:bg-black dark:bg-white dark:hover:bg-gray-200 text-white dark:text-gray-900 rounded-xl font-bold transition-all disabled:opacity-70 flex items-center justify-center gap-2 shadow-lg"
          >
            {loading ? <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-current"></div> : <Search className="h-5 w-5" />}
            {loading ? 'Analyzing...' : 'Find My Ideal Roles'}
          </button>
        </form>
      </div>

      {results && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Left Column: Roles */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" /> Top Recommended Roles
            </h2>
            
            {results.recommendations.length > 0 ? results.recommendations.map((job, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{job.title}</h3>
                  <div className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-3 py-1 rounded-full text-sm font-bold">
                    {job.matchPercentage}% Match
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-2">Skills you have:</p>
                    <div className="flex flex-wrap gap-2">
                      {job.matchedSkills.map(s => (
                        <span key={s} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-2">Skills to learn:</p>
                    <div className="flex flex-wrap gap-2">
                      {job.missingSkills.map(s => (
                        <span key={s} className="px-2 py-1 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900 rounded text-xs">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )) : (
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center border border-gray-100 dark:border-gray-700">
                <p className="text-gray-500 dark:text-gray-400">No matching roles found. Try adding more skills.</p>
              </div>
            )}
          </div>

          {/* Right Column: Skill Gaps */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-primary/10 to-blue-500/10 rounded-2xl p-6 border border-primary/20 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-primary" /> What to Learn Next
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                Based on your target roles, mastering these skills will significantly increase your match rate:
              </p>
              
              <div className="space-y-3">
                {results.skill_gaps.map((skill, idx) => (
                  <div key={idx} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm flex justify-between items-center">
                    <span className="font-bold text-gray-900 dark:text-white capitalize">{skill}</span>
                    <button className="text-xs font-bold text-primary hover:text-primary-dark uppercase tracking-wider">
                      Find Courses
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Recommendations;
