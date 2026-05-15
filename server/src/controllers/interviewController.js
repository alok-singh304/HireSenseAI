const Interview = require('../models/Interview');

// @desc    Start a new interview session
// @route   POST /api/interview/start
// @access  Private
const startInterview = async (req, res) => {
    try {
        const { jobRole } = req.body;
        
        // Generate mock questions based on role
        // In a real scenario, this would call OpenAI or a LLM service
        const mockQuestions = [
            { question: `Tell me about yourself and your experience with ${jobRole || 'Software Engineering'}.` },
            { question: "Describe a time when you had to overcome a difficult technical challenge." },
            { question: "Where do you see yourself in 5 years?" }
        ];

        const interview = await Interview.create({
            user: req.user._id,
            jobRole: jobRole || 'General',
            questions: mockQuestions,
            status: 'in-progress'
        });

        res.status(201).json(interview);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Submit interview answer for analysis
// @route   POST /api/interview/:id/submit
// @access  Private
const submitAnswer = async (req, res) => {
    try {
        console.log('--- submitAnswer called ---');
        console.log('req.body:', req.body);
        console.log('req.file:', req.file);
        const questionIndex = parseInt(req.body.questionIndex, 10);
        const interviewId = req.params.id;
        
        if (!req.file) {
            return res.status(400).json({ message: 'No media file uploaded' });
        }

        // Mock ML Analysis Response
        const analysisResult = {
            confidenceScore: Math.floor(Math.random() * (95 - 60 + 1)) + 60,
            fluencyScore: Math.floor(Math.random() * (95 - 60 + 1)) + 60,
            emotions: ['neutral', 'happy'],
            feedback: 'Good eye contact. Try to reduce filler words.'
        };

        // Clean up the uploaded video chunk from server
        const fs = require('fs');
        if (fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }

        // Update database
        const interview = await Interview.findById(interviewId);
        if (interview && interview.questions[questionIndex]) {
            interview.questions[questionIndex].confidenceScore = analysisResult.confidenceScore;
            interview.questions[questionIndex].fluencyScore = analysisResult.fluencyScore;
            interview.questions[questionIndex].emotions = analysisResult.emotions;
            interview.questions[questionIndex].feedback = analysisResult.feedback;
            
            await interview.save();
            res.json({ message: 'Answer analyzed successfully', analysis: analysisResult });
        } else {
            res.status(404).json({ message: 'Interview or question not found' });
        }
    } catch (error) {
        const fs = require('fs');
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        res.status(500).json({ message: error.message });
    }
};

module.exports = { startInterview, submitAnswer };
