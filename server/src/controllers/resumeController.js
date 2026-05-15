const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');

// @desc    Upload and analyze resume against job description
// @route   POST /api/resume/analyze
// @access  Private
const analyzeResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No resume file uploaded' });
        }
        if (!req.body.jobDescription) {
            return res.status(400).json({ message: 'Job description is required' });
        }

        // Prepare form data to send to ML service
        const formData = new FormData();
        formData.append('file', fs.createReadStream(req.file.path));
        formData.append('job_description', req.body.jobDescription);

        // Call ML microservice
        const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';
        
        const response = await axios.post(`${ML_SERVICE_URL}/api/analyze-resume`, formData, {
            headers: {
                ...formData.getHeaders(),
            },
        });

        // Clean up the uploaded file from Node server after sending to ML service
        fs.unlinkSync(req.file.path);

        // Optional: Save analysis result to MongoDB for user history here
        
        res.json(response.data);

    } catch (error) {
        // Clean up on error
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        
        console.error('Error in analyzeResume:', error.response?.data || error.message);
        res.status(500).json({ 
            message: 'Error analyzing resume', 
            details: error.response?.data || error.message 
        });
    }
};

module.exports = { analyzeResume };
