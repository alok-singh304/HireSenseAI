const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    jobRole: {
        type: String,
        required: true,
        default: 'General Software Engineer'
    },
    questions: [{
        question: String,
        answerAudioUrl: String,
        confidenceScore: Number,
        fluencyScore: Number,
        emotions: [String],
        feedback: String
    }],
    overallCommunicationScore: {
        type: Number,
        default: 0
    },
    status: {
        type: String,
        enum: ['pending', 'in-progress', 'completed'],
        default: 'pending'
    }
}, { timestamps: true });

const Interview = mongoose.model('Interview', interviewSchema);
module.exports = Interview;
