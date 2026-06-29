const Interview = require('../models/interview.model');
const openaiService = require('../services/openai.service');

// @desc    Start a new interview
// @route   POST /api/interview/start
// @access  Private
exports.startInterview = async (req, res) => {
  try {
    const targetRole = req.user.targetRole || 'Software Engineer';
    
    // Greeting question
    const greeting = "Hello. Welcome to today's interview. Let's begin. Tell me about yourself.";

    // Create Interview session in DB
    const interview = await Interview.create({
      userId: req.user._id,
      targetRole,
      questions: [greeting],
      answers: [],
      status: 'ongoing',
    });

    res.status(201).json({
      success: true,
      interviewId: interview._id,
      question: greeting,
      targetRole,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Process a turn in the interview (User Answer -> Next AI Question)
// @route   POST /api/interview/message
// @access  Private
exports.submitAnswer = async (req, res) => {
  try {
    const { interviewId, answer } = req.body;

    if (!interviewId || answer === undefined) {
      return res.status(400).json({ success: false, message: 'Please provide interviewId and answer' });
    }

    const interview = await Interview.findById(interviewId);
    if (!interview) {
      return res.status(404).json({ success: false, message: 'Interview session not found' });
    }

    // Security check: ensure interview belongs to the logged-in user
    if (interview.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized to access this interview' });
    }

    if (interview.status === 'completed') {
      return res.status(400).json({ success: false, message: 'This interview has already ended' });
    }

    // Save user's answer
    interview.answers.push(answer);
    await interview.save();

    // Check if we should end the interview (e.g., after 8 answers)
    const MAX_QUESTIONS = 8;
    if (interview.answers.length >= MAX_QUESTIONS) {
      // Trigger the end and feedback generation
      const feedback = await openaiService.generateFeedback(
        interview.targetRole,
        interview.questions,
        interview.answers
      );

      interview.status = 'completed';
      interview.overallScore = feedback.overallScore;
      interview.feedback = feedback;
      await interview.save();

      return res.json({
        success: true,
        isEnded: true,
        message: "Thank you, that concludes the interview. Processing feedback...",
        feedback,
      });
    }

    // Generate next question
    const nextQuestion = await openaiService.generateNextQuestion(
      interview.targetRole,
      interview.questions,
      interview.answers
    );

    // Save next question
    interview.questions.push(nextQuestion);
    await interview.save();

    res.json({
      success: true,
      isEnded: false,
      question: nextQuestion,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Manually end interview and generate feedback
// @route   POST /api/interview/end
// @access  Private
exports.endInterview = async (req, res) => {
  try {
    const { interviewId, duration } = req.body;

    const interview = await Interview.findById(interviewId);
    if (!interview) {
      return res.status(404).json({ success: false, message: 'Interview session not found' });
    }

    if (interview.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    // Set duration if provided
    if (duration) {
      interview.duration = duration;
    }

    if (interview.status === 'completed') {
      return res.json({
        success: true,
        feedback: interview.feedback,
        overallScore: interview.overallScore,
      });
    }

    // Generate feedback based on what's been recorded so far
    // (Could be fewer than MAX_QUESTIONS if ended early)
    const feedback = await openaiService.generateFeedback(
      interview.targetRole,
      interview.questions,
      interview.answers
    );

    interview.status = 'completed';
    interview.overallScore = feedback.overallScore;
    interview.feedback = feedback;
    await interview.save();

    res.json({
      success: true,
      feedback,
      overallScore: interview.overallScore,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get interview history
// @route   GET /api/interview/history
// @access  Private
exports.getHistory = async (req, res) => {
  try {
    const interviews = await Interview.find({ userId: req.user._id, status: 'completed' })
      .sort({ date: -1 })
      .select('date duration targetRole overallScore feedback');

    res.json({
      success: true,
      count: interviews.length,
      data: interviews,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single interview details
// @route   GET /api/interview/:id
// @access  Private
exports.getInterviewDetails = async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      return res.status(404).json({ success: false, message: 'Interview not found' });
    }

    if (interview.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    res.json({
      success: true,
      data: interview,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
