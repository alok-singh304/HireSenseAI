import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { FileText, Video, Activity, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Welcome back, {user?.name.split(' ')[0]}!
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Here's an overview of your interview preparation progress.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard 
          icon={<FileText className="h-6 w-6 text-blue-500" />}
          title="Resumes Evaluated"
          value="0"
          bgColor="bg-blue-50 dark:bg-blue-900/20"
        />
        <StatCard 
          icon={<Video className="h-6 w-6 text-purple-500" />}
          title="Mock Interviews"
          value="0"
          bgColor="bg-purple-50 dark:bg-purple-900/20"
        />
        <StatCard 
          icon={<Activity className="h-6 w-6 text-green-500" />}
          title="Avg. ATS Score"
          value="--%"
          bgColor="bg-green-50 dark:bg-green-900/20"
        />
        <StatCard 
          icon={<Users className="h-6 w-6 text-orange-500" />}
          title="Jobs Recommended"
          value="0"
          bgColor="bg-orange-50 dark:bg-orange-900/20"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-primary/10 p-3 rounded-xl">
              <FileText className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Resume ATS Analyzer</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Scan and score your resume against job descriptions.</p>
            </div>
          </div>
          <Link 
            to="/resume-analyzer"
            className="block w-full py-3 px-4 bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 text-center font-medium text-gray-900 dark:text-white rounded-xl transition-colors mt-6"
          >
            Go to Analyzer
          </Link>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-primary/10 p-3 rounded-xl">
              <Video className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">AI Mock Interview</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Practice with our real-time AI avatar and get feedback.</p>
            </div>
          </div>
          <Link 
            to="/interview"
            className="block w-full py-3 px-4 bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 text-center font-medium text-gray-900 dark:text-white rounded-xl transition-colors mt-6"
          >
            Start Practice
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, title, value, bgColor }) => (
  <motion.div 
    whileHover={{ y: -2 }}
    className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4"
  >
    <div className={`${bgColor} p-4 rounded-xl`}>
      {icon}
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
      <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
    </div>
  </motion.div>
);

export default Dashboard;
