require('dotenv').config({ path: '../.env' });
const openaiService = require('../services/openai.service');

const runTest = async () => {
  console.log('====================================');
  console.log('Testing OpenAI Service & Fallback...');
  console.log('Using API Key:', process.env.OPENAI_API_KEY ? 'Present' : 'Not Present (Running in Mock Fallback Mode)');
  console.log('====================================\n');

  try {
    // 1. Test greeting/initial turn
    console.log('--- Test Turn 1 (Greeting) ---');
    const q1 = await openaiService.generateNextQuestion('Software Engineer', [], []);
    console.log('Recruiter Q1:', q1);
    console.log('');

    // 2. Test turn 2 (Follow-up)
    console.log('--- Test Turn 2 (Follow-up) ---');
    const questions = [q1];
    const answers = ["I am a software engineer specializing in JavaScript and React."];
    const q2 = await openaiService.generateNextQuestion('Software Engineer', questions, answers);
    console.log('Recruiter Q2:', q2);
    console.log('');

    // 3. Test feedback generation
    console.log('--- Test Feedback Generation ---');
    const finalQuestions = [q1, q2];
    const finalAnswers = [
      "I am a software engineer specializing in JavaScript and React.",
      "I use composition and inheritance. I prefer composition because it avoids deep hierarchy coupling."
    ];
    console.log('Sending transcript to feedback generator...');
    const feedback = await openaiService.generateFeedback('Software Engineer', finalQuestions, finalAnswers);
    console.log('Feedback Output:');
    console.log(JSON.stringify(feedback, null, 2));
    console.log('\n====================================');
    console.log('OpenAI Service Test Completed Successfully!');
  } catch (error) {
    console.error('Test Failed:', error);
  }
};

runTest();
