const axios = require('axios');

// @desc    Get job recommendations based on skills
// @route   POST /api/jobs/recommend
// @access  Private
const getRecommendations = async (req, res) => {
    try {
        const { skills } = req.body;

        if (!skills || !Array.isArray(skills)) {
            return res.status(400).json({ message: 'Skills array is required' });
        }

        const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';
        
        const response = await axios.post(`${ML_SERVICE_URL}/api/recommend-jobs`, {
            skills
        });

        res.json(response.data);
    } catch (error) {
        console.error('Error fetching job recommendations:', error.response?.data || error.message);
        res.status(500).json({ 
            message: 'Error fetching recommendations', 
            details: error.response?.data || error.message 
        });
    }
};

module.exports = { getRecommendations };
