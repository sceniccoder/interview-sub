const { OpenAI } = require('openai');

let openai = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

// Predefined interview templates for Mock Mode
const ROLE_QUESTIONS = {
  software_engineer: [
    "Tell me about yourself and your background.",
    "Why should we hire you for this role?",
    "Can you explain the core concepts of Object-Oriented Programming (OOP) and why they are useful?",
    "How do you design and optimize database queries for scale? Can you compare SQL and NoSQL?",
    "Tell me about a challenging technical problem you solved, and the approach you took.",
    "Explain how asynchronous operations, like Async/Await or the event loop, work in JavaScript/Node.js.",
    "Where do you see yourself in five years in terms of your career and technical growth?",
    "What motivates you, and how do you handle tight deadlines or stressful situations?",
    "Great. That concludes the questions. Do you have any questions for me, or anything else you'd like to highlight?"
  ],
  default: [
    "Tell me about yourself and your background.",
    "Why should we hire you for this role?",
    "What do you think is the most important skill or trait for this target role?",
    "How do you approach learning new tools, frameworks, or methodologies when starting a project?",
    "Tell me about a challenging project problem you solved, and the approach you took.",
    "How do you prioritize tasks when you have multiple deadlines or competing priorities?",
    "Where do you see yourself in five years in terms of your career and technical growth?",
    "What motivates you, and how do you handle tight deadlines or stressful situations?",
    "Great. That concludes the questions. Do you have any questions for me, or anything else you'd like to highlight?"
  ]
};

const getRoleKey = (role) => {
  if (!role) return 'default';
  const norm = role.toLowerCase();
  if (norm.includes('software') || norm.includes('developer') || norm.includes('engineer') || norm.includes('coder')) {
    return 'software_engineer';
  }
  return 'default';
};

/**
 * Generate the next question in the interview flow.
 */
exports.generateNextQuestion = async (targetRole, questions = [], answers = []) => {
  const numTurns = questions.length;
  
  // Real OpenAI Call
  if (openai) {
    try {
      const history = [];
      for (let i = 0; i < questions.length; i++) {
        history.push({ role: 'assistant', content: questions[i] });
        if (answers[i]) {
          history.push({ role: 'user', content: answers[i] });
        }
      }

      const systemPrompt = `You are an experienced technical recruiter conducting a professional voice interview for a "${targetRole}" position.
Rules:
- Never answer your own questions.
- Always wait for the user's response.
- Ask exactly ONE question at a time.
- Generate follow-up questions naturally based on the user's previous answers.
- Keep the response short and highly conversational (1-2 sentences), as it will be spoken aloud to the candidate via Text-to-Speech.
- Do not behave like a generic chatbot. Behave like a real recruiter.
- The total interview should consist of about 8-10 questions.
- Current turn index: ${numTurns + 1}/9.
- If the current turn is the 9th turn, ask a final wrapping question (e.g., "Do you have any questions for me?").
- If the interview has exceeded 9 questions, say: "Thank you for sharing that. It was great talking to you today. We will review your responses and get back to you with feedback. Have a wonderful day!" to conclude.`;

      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo', // or gpt-4o for higher fidelity
        messages: [
          { role: 'system', content: systemPrompt },
          ...history
        ],
        max_tokens: 150,
        temperature: 0.7,
      });

      return response.choices[0].message.content.trim();
    } catch (error) {
      console.error('OpenAI generateNextQuestion Error, falling back to mock:', error.message);
    }
  }

  // Mock Mode Fallback
  const roleKey = getRoleKey(targetRole);
  const pool = ROLE_QUESTIONS[roleKey] || ROLE_QUESTIONS.default;

  if (numTurns === 0) {
    return "Hello. Welcome to today's interview. Let's begin. Tell me about yourself.";
  }

  // If candidate just answered the last question
  if (numTurns >= pool.length) {
    return "Thank you for sharing that. It was great talking to you today. We will review your responses and get back to you with detailed feedback. Have a wonderful day!";
  }

  // Get current prompt question
  let nextQ = pool[numTurns];

  // Add small dynamic context based on user's last answer to simulate follow-up
  const lastAnswer = answers[answers.length - 1] || '';
  if (lastAnswer.length > 5 && numTurns > 1 && numTurns < pool.length - 1) {
    const keywords = ['react', 'node', 'javascript', 'database', 'mongodb', 'sql', 'dsa', 'algorithm', 'challenge', 'team'];
    const foundKeyword = keywords.find(k => lastAnswer.toLowerCase().includes(k));
    
    if (foundKeyword) {
      const transitions = [
        `Interesting points on ${foundKeyword}. Moving forward, `,
        `That makes sense regarding ${foundKeyword}. Let me ask you: `,
        `I appreciate your insights on ${foundKeyword}. Let's discuss: `
      ];
      const randTrans = transitions[Math.floor(Math.random() * transitions.length)];
      nextQ = randTrans + nextQ.toLowerCase();
    }
  }

  return nextQ;
};

/**
 * Generate final feedback report at the end of the interview.
 */
exports.generateFeedback = async (targetRole, questions = [], answers = []) => {
  if (openai) {
    try {
      const interviewTranscript = questions.map((q, idx) => `Q: ${q}\nA: ${answers[idx] || '[No Answer]'}`).join('\n\n');

      const systemPrompt = `You are an expert technical interviewer and placement cell coach. Evaluate the following interview transcription for a "${targetRole}" candidate.
Analyze their communication style, confidence, technical knowledge, strengths, weaknesses, and key areas for improvement.
You must return a valid JSON response with the following format. Ensure there is no extra text or Markdown formatting except valid JSON.

{
  "overallScore": 82,
  "communication": {
    "score": 85,
    "details": "Clear structure, but spoke too quickly during technical answers."
  },
  "confidence": {
    "score": 80,
    "details": "Maintained composure but had occasional long pauses."
  },
  "technicalKnowledge": {
    "score": 81,
    "details": "Strong understanding of core language features, but needs more depth in database scaling principles."
  },
  "strengths": [
    "Strong grasp of React context and hooks.",
    "Good problem-solving structure."
  ],
  "weaknesses": [
    "Vague explanations of index optimization.",
    "Occasional filler words."
  ],
  "suggestions": [
    "Practice database performance tuning scenarios.",
    "Vary speaking speed to emphasize key points."
  ]
}

The overallScore must be the average of the communication, confidence, and technicalKnowledge scores, rounded to the nearest integer.`;

      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: interviewTranscript }
        ],
        max_tokens: 800,
        temperature: 0.5,
      });

      const responseText = response.choices[0].message.content.trim();
      // Remove possible code block wrappers (e.g. ```json ... ```)
      const cleanJson = responseText.replace(/^```json/, '').replace(/```$/, '').trim();
      return JSON.parse(cleanJson);
    } catch (error) {
      console.error('OpenAI generateFeedback Error, falling back to mock:', error.message);
    }
  }

  // Mock Mode Fallback Feedback Generator
  // Compute some basic statistics from length of answers, roles, etc.
  let wordCount = 0;
  let hasLongAnswers = false;
  let hasTechnicalTerms = false;

  const techTerms = ['react', 'node', 'dbms', 'sql', 'mongodb', 'oop', 'dsa', 'javascript', 'api', 'state', 'promise'];
  
  answers.forEach(ans => {
    wordCount += ans.split(/\s+/).filter(Boolean).length;
    if (ans.split(/\s+/).length > 25) hasLongAnswers = true;
    if (techTerms.some(t => ans.toLowerCase().includes(t))) hasTechnicalTerms = true;
  });

  const avgAnsLen = answers.length ? wordCount / answers.length : 0;
  
  let commScore = 70 + Math.min(15, Math.round(avgAnsLen * 0.8));
  let confScore = 75 + (hasLongAnswers ? 10 : 5) + (answers.length > 5 ? 5 : 0);
  let techScore = 70 + (hasTechnicalTerms ? 15 : 5);

  // Bounds check (max 95 for mock mode)
  commScore = Math.min(commScore, 95);
  confScore = Math.min(confScore, 92);
  techScore = Math.min(techScore, 94);

  const overallScore = Math.round((commScore + confScore + techScore) / 3);

  // Role-specific customized response advice
  const roleKey = getRoleKey(targetRole);

  const strengths = [
    "Good structure when answering behavioral questions.",
    "Successfully mapped academic experience to role expectations."
  ];
  const weaknesses = [
    "Struggled to detail production optimization techniques.",
    "Exhibited minor hesitation when discussing complex topics."
  ];
  const suggestions = [
    "Incorporate the STAR methodology (Situation, Task, Action, Result) in behavioral scenarios.",
    "Improve familiarity with system design and caching configurations."
  ];

  if (roleKey === 'software_engineer') {
    strengths.push("Demonstrated comfortable familiarity with JavaScript ES6 and React mechanics.");
    weaknesses.push("Could expand more on database query profiling and index management.");
    suggestions.push("Focus on studying Big-O complexities and DBMS transactional isolations.");
  } else {
    strengths.push("Articulated project timelines and deliverables effectively.");
    weaknesses.push("Answers lacked metric-driven outcomes or specific project KPIs.");
    suggestions.push("Focus on framing contributions using quantifiable metrics and outcomes.");
  }

  return {
    overallScore,
    communication: {
      score: commScore,
      details: avgAnsLen > 15 
        ? "Excellent verbal fluency and description detail. Expressed answers clearly with a rich vocabulary."
        : "Communication was direct, but answers could benefit from more detailed examples and elaborations."
    },
    confidence: {
      score: confScore,
      details: hasLongAnswers 
        ? "Maintained composure under questioning and expanded on details without excessive filler words."
        : "Answers were slightly brief, suggesting minor hesitation or nervousness. Practice expanding on answers."
    },
    technicalKnowledge: {
      score: techScore,
      details: hasTechnicalTerms 
        ? "Demonstrated good comprehension of core architectural concepts and terminology relevant to this position."
        : "Used general descriptions rather than technical vocabulary. Study core definitions and domain terms."
    },
    strengths,
    weaknesses,
    suggestions
  };
};
