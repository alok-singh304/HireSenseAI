const User = require('../models/User');
const Interview = require('../models/Interview');

// @desc    Get comprehensive system analytics for Admin
// @route   GET /api/admin/analytics
// @access  Private/Admin
const getSystemAnalytics = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({ role: 'student' });
        const totalInterviews = await Interview.countDocuments();
        const completedInterviews = await Interview.countDocuments({ status: 'completed' });
        
        // Mock analytics data for charts
        const interviewTrends = [
            { name: 'Mon', count: 12 },
            { name: 'Tue', count: 19 },
            { name: 'Wed', count: 15 },
            { name: 'Thu', count: 22 },
            { name: 'Fri', count: 28 },
            { name: 'Sat', count: 35 },
            { name: 'Sun', count: 42 }
        ];

        // Fetch recent users
        const recentUsers = await User.find({ role: 'student' })
            .select('-password')
            .sort({ createdAt: -1 })
            .limit(5);

        res.json({
            stats: {
                totalUsers,
                totalInterviews,
                completedInterviews,
                averageConfidence: 82 // Mocked aggregate
            },
            trends: interviewTrends,
            recentUsers
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getSystemAnalytics };
