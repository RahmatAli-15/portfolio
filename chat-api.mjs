import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import {
  HIRING_ASSISTANT_PROMPT,
  MAX_AI_TURNS,
} from './src/utils/hiringAssistant.js';

const DEFAULT_MODEL = 'grok-4-fast-non-reasoning';
const WHATSAPP_DISPLAY_NUMBER = '+91 79839 00475';
const EMAIL_ADDRESS = 'rahmatali20042002@gmail.com';
const GITHUB_URL = 'https://github.com/RahmatAli-15';
const LINKEDIN_URL = 'https://www.linkedin.com/in/rahmatali2002';

const ON_TOPIC_KEYWORDS = [
  'rahmat',
  'recruit',
  'hire',
  'hiring',
  'candidate',
  'experience',
  'project',
  'portfolio',
  'role',
  'fit',
  'skills',
  'skill',
  'stack',
  'education',
  'notice',
  'availability',
  'joining',
  'salary',
  'compensation',
  'ctc',
  'interview',
  'screen',
  'shortlist',
  'resume',
  'github',
  'linkedin',
  'contact',
  'whatsapp',
  'email',
  'genai',
  'ai/ml',
  'ai ml',
  'machine learning',
  'ml',
  'llm',
  'rag',
  'langchain',
  'langgraph',
  'backend',
  'frontend',
  'full stack',
  'full-stack',
  'fastapi',
  'react',
  'postgresql',
  'strength',
  'weakness',
  'ownership',
  'leadership',
  'team',
  'communication',
  'miran',
  'traderports',
  'orbitor',
];

const OFF_TOPIC_KEYWORDS = [
  'weather',
  'temperature',
  'forecast',
  'cricket',
  'football',
  'ipl',
  'movie',
  'song',
  'music',
  'joke',
  'poem',
  'story',
  'recipe',
  'restaurant',
  'travel',
  'trip',
  'hotel',
  'bitcoin',
  'crypto',
  'stock price',
  'share price',
  'math',
  'equation',
  'translate',
  'translation',
  'horoscope',
  'astrology',
  'girlfriend',
  'boyfriend',
  'love advice',
  'debug this code',
  'write code',
];

export function loadEnvironment(rootDir = process.cwd()) {
  const envFiles = ['.env.local', '.env'];
  const values = {};

  for (const fileName of envFiles) {
    const filePath = resolve(rootDir, fileName);

    if (!existsSync(filePath)) {
      continue;
    }

    const raw = readFileSync(filePath, 'utf-8');

    raw.split(/\r?\n/).forEach((line) => {
      const trimmed = line.trim();

      if (!trimmed || trimmed.startsWith('#')) {
        return;
      }

      const equalsIndex = trimmed.indexOf('=');

      if (equalsIndex === -1) {
        return;
      }

      const key = trimmed.slice(0, equalsIndex).trim();
      const value = trimmed.slice(equalsIndex + 1).trim();

      if (!(key in values)) {
        values[key] = value.replace(/^['"]|['"]$/g, '');
      }
    });
  }

  return values;
}

export function loadRuntimeConfig(rootDir = process.cwd()) {
  const env = loadEnvironment(rootDir);

  return {
    rootDir,
    env,
    apiKey: process.env.XAI_API_KEY || env.XAI_API_KEY || '',
    model: process.env.XAI_MODEL || env.XAI_MODEL || DEFAULT_MODEL,
  };
}

export async function createChatReply(body, runtimeConfig = loadRuntimeConfig()) {
  try {
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const previousResponseId =
      typeof body.previousResponseId === 'string' ? body.previousResponseId.trim() : '';
    const turnCount = Number(body.turnCount || 0);

    if (!message) {
      return {
        statusCode: 400,
        data: { error: 'Message is required.' },
      };
    }

    const localReply = buildLocalFallbackReply(message, { allowGeneric: false });

    if (localReply) {
      return {
        statusCode: 200,
        data: localReply,
      };
    }

    if (!runtimeConfig.apiKey) {
      return {
        statusCode: 200,
        data: buildLocalFallbackReply(message),
      };
    }

    if (turnCount >= MAX_AI_TURNS) {
      return {
        statusCode: 200,
        data: {
          text: `I've already covered the main highlights here. For a faster follow-up, please continue on WhatsApp at ${WHATSAPP_DISPLAY_NUMBER}.`,
          responseId: previousResponseId || null,
          exhausted: true,
        },
      };
    }

    const payload = {
      model: runtimeConfig.model,
      max_output_tokens: 260,
      input: previousResponseId
        ? [
            {
              role: 'user',
              content: message,
            },
          ]
        : [
            {
              role: 'developer',
              content: HIRING_ASSISTANT_PROMPT,
            },
            {
              role: 'user',
              content: message,
            },
          ],
    };

    if (previousResponseId) {
      payload.previous_response_id = previousResponseId;
    }

    const apiResponse = await fetch('https://api.x.ai/v1/responses', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${runtimeConfig.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = await apiResponse.json();

    if (!apiResponse.ok || result.error) {
      const rawError = result.error?.message || result.error || result.message || '';
      const shouldFallback =
        typeof rawError === 'string' &&
        /incorrect api key|invalid api key|unauthorized|authentication/i.test(rawError);

      if (shouldFallback) {
        return {
          statusCode: 200,
          data: buildLocalFallbackReply(message),
        };
      }

      return {
        statusCode: apiResponse.status || 502,
        data: {
          error: rawError || 'The Grok request failed.',
        },
      };
    }

    const text = extractResponseText(result);

    return {
      statusCode: 200,
      data: {
        text:
          text ||
          `I can help with Rahmat's experience, projects, role fit, and next steps. You can also continue on WhatsApp at ${WHATSAPP_DISPLAY_NUMBER}.`,
        responseId: result.id || previousResponseId || null,
        exhausted: false,
        model: result.model || runtimeConfig.model,
        usage: result.usage || null,
      },
    };
  } catch (error) {
    return {
      statusCode: 200,
      data: buildLocalFallbackReply(body.message),
    };
  }
}

export async function readJsonBody(request) {
  const chunks = [];

  for await (const chunk of request) {
    chunks.push(chunk);
  }

  const raw = Buffer.concat(chunks).toString('utf-8');
  return raw ? JSON.parse(raw) : {};
}

function extractResponseText(result) {
  if (!Array.isArray(result.output)) {
    return '';
  }

  return result.output
    .filter((item) => item.type === 'message')
    .flatMap((item) => item.content || [])
    .filter((item) => item.type === 'output_text' && typeof item.text === 'string')
    .map((item) => item.text.trim())
    .filter(Boolean)
    .join('\n\n');
}

function buildLocalFallbackReply(message, options = {}) {
  const normalized = normalizeMessage(message);
  const allowGeneric = options.allowGeneric ?? true;

  if (isGreetingQuery(normalized)) {
    return buildFallbackData(
      `Hi, I'm Rahmat's Assistant. I help with Rahmat's experience, projects, role fit, and hiring questions.\n\n` +
        `You can also connect on WhatsApp at ${WHATSAPP_DISPLAY_NUMBER}.`,
    );
  }

  if (isOffTopicQuery(normalized)) {
    return buildFallbackData(
      `Rahmat's Assistant is focused on recruiter and hiring questions about Rahmat's resume, projects, skills, role fit, and next steps.\n\n` +
        `For anything outside that scope, please continue on WhatsApp at ${WHATSAPP_DISPLAY_NUMBER}.`,
    );
  }

  if (includesAny(normalized, ['salary', 'compensation', 'ctc', 'pay package'])) {
    return buildFallbackData(
      `Compensation can be discussed directly based on the role scope, expectations, and process. Rahmat's Assistant does not present a salary figure here.`,
    );
  }

  if (includesAny(normalized, ['notice', 'availability', 'available', 'joining', 'join'])) {
    return buildFallbackData(
      `Rahmat's notice period is 15 days. From a hiring-readiness perspective, that makes him reasonably quick to onboard for the right opportunity.`,
    );
  }

  if (
    includesAny(normalized, [
      'location',
      'based',
      'city',
      'relocat',
      'visa',
      'authorization',
      'work permit',
      'citizenship',
    ])
  ) {
    return buildFallbackData(
      `That exact hiring detail is not listed on the portfolio. The best way to confirm it directly is on WhatsApp at ${WHATSAPP_DISPLAY_NUMBER}.`,
    );
  }

  if (
    includesAny(normalized, [
      'contact',
      'reach',
      'connect',
      'whatsapp',
      'email',
      'resume',
      'github',
      'linkedin',
      'next step',
      'next steps',
      'schedule',
    ])
  ) {
    return buildContactReply(normalized);
  }

  if (
    includesAny(normalized, [
      'interview',
      'assess',
      'evaluate',
      'screen',
      'screening',
      'question',
      'questions',
      'technical round',
    ])
  ) {
    return buildInterviewReply();
  }

  if (
    includesAny(normalized, ['strength']) &&
    includesAny(normalized, ['weakness', 'gap', 'concern', 'risk', 'limitation'])
  ) {
    return buildBalancedAssessmentReply();
  }

  if (
    includesAny(normalized, [
      'strength',
      'strongest',
      'why hire',
      'strong hire',
      'shortlist',
      'shortlisted',
      'move forward',
      'seriously consider',
      'stand out',
      'hire him',
      'hire rahmat',
    ])
  ) {
    return buildStrengthsReply();
  }

  if (
    includesAny(normalized, ['weakness', 'gap', 'concern', 'risk', 'limitation', 'improve'])
  ) {
    return buildWeaknessReply();
  }

  if (
    includesAny(normalized, [
      'ownership',
      'leader',
      'leadership',
      'team',
      'communication',
      'collaboration',
      'stakeholder',
      'independent',
    ])
  ) {
    return buildOwnershipReply();
  }

  if (
    includesAny(normalized, [
      'role fit',
      'best suited',
      'fit for',
      'suited for',
      'which role',
      'what roles',
      'genai',
      'llm',
      'rag',
      'agentic',
      'machine learning',
      'ai/ml',
      'ai ml',
      'applied ai',
      'backend',
      'frontend',
      'full stack',
      'full-stack',
      'data scientist',
      'ml engineer',
      'ai engineer',
    ])
  ) {
    return buildRoleFitReply(normalized);
  }

  const projectReply = buildProjectReply(normalized);

  if (projectReply) {
    return projectReply;
  }

  if (
    includesAny(normalized, ['summary', 'summarize', 'overview']) &&
    includesAny(normalized, ['experience', 'skills', 'education'])
  ) {
    return buildCombinedProfileReply();
  }

  if (
    includesAny(normalized, ['years of experience', 'how many years', 'seniority', 'experience level'])
  ) {
    return buildYearsReply();
  }

  if (
    includesAny(normalized, [
      'experience',
      'work history',
      'background',
      'career',
      'miran',
      'traderports',
      'orbitor',
      'professional',
    ])
  ) {
    return buildExperienceReply(normalized);
  }

  if (
    includesAny(normalized, [
      'skills',
      'skill',
      'stack',
      'tools',
      'framework',
      'frameworks',
      'technology',
      'technologies',
      'python',
      'fastapi',
      'react',
      'postgresql',
      'langchain',
      'langgraph',
    ])
  ) {
    return buildSkillsReply(normalized);
  }

  if (
    includesAny(normalized, [
      'education',
      'college',
      'university',
      'cgpa',
      'academic',
      'school',
      'b.tech',
      'btech',
      'class xii',
      '12th',
    ])
  ) {
    return buildEducationReply();
  }

  if (
    includesAny(normalized, [
      '60-second',
      '60 second',
      'hiring summary',
      'quick summary',
      'elevator pitch',
      'overview',
      'introduce',
      'tell me about',
      'summary',
    ])
  ) {
    return buildSummaryReply();
  }

  if (!allowGeneric) {
    return null;
  }

  return buildFallbackData(
    `I can help with Rahmat's experience, projects, role fit, skills, and next steps.\n\n` +
      `For direct discussion, use WhatsApp at ${WHATSAPP_DISPLAY_NUMBER}.`,
  );
}

function normalizeMessage(message) {
  return String(message || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function buildFallbackData(text) {
  return {
    text,
    responseId: null,
    exhausted: false,
    fallback: true,
  };
}

function includesAny(text, patterns) {
  return patterns.some((pattern) => text.includes(pattern));
}

function isGreetingQuery(text) {
  return (
    /^(hi|hello|hey)\b/.test(text) ||
    ['good morning', 'good afternoon', 'good evening'].includes(text) ||
    text === 'who are you' ||
    text === 'what can you do'
  );
}

function isOffTopicQuery(text) {
  return includesAny(text, OFF_TOPIC_KEYWORDS) && !includesAny(text, ON_TOPIC_KEYWORDS);
}

function buildSummaryReply() {
  return buildFallbackData(
    `Rahmat Ali is an AI/ML Engineer with strong hands-on depth in GenAI, RAG, multi-agent systems, FastAPI, React, and full-stack AI delivery.\n\n` +
      `From a hiring perspective, he stands out because he has already worked on production-facing AI systems across fashion-tech and trading workflows, not just academic prototypes. His experience includes LLM pipelines, agentic workflows, NLP systems, inference APIs, and end-to-end product implementation.\n\n` +
      `He also brings strong project depth, including market intelligence platforms, multimodal AI assistants, AI education systems, and voice-driven trading insights. Combined with a B.Tech in Information Technology and a 9.032 CGPA, he presents as a technically strong, execution-oriented candidate for practical AI product teams.`,
  );
}

function buildProjectReply(normalized) {
  if (includesAny(normalized, ['market intelligence', 'fashion market', 'trend forecasting'])) {
    return buildFallbackData(
      `The AI Fashion Market Intelligence Platform is one of Rahmat's strongest recruiter proof points. It shows agentic AI, production-grade market research workflows, measurable business impact with more than 70% manual analysis reduction, and a 40% improvement in ML trend forecasting accuracy.\n\n` +
        `For hiring teams, it is the clearest example of applied AI plus product execution.`,
    );
  }

  if (includesAny(normalized, ['multimodal', 'fashion assistant', 'vision ai'])) {
    return buildFallbackData(
      `The AI Multimodal Fashion Assistant highlights Rahmat's ability to combine Vision AI, LLMs, speech-to-text, TTS, and autonomous agents in a single user-facing system.\n\n` +
        `For a recruiter, it proves multimodal AI orchestration, product thinking, and strong implementation depth with recommendation accuracy above 90%.`,
    );
  }

  if (includesAny(normalized, ['classmate', 'education assistant', 'academic assistant'])) {
    return buildFallbackData(
      `AI ClassMate is a strong example of RAG-backed agentic AI applied to education. It covers chat, evaluations, predictions, and early-risk detection for students, teachers, and parents.\n\n` +
        `It is especially relevant if your team values practical LLM workflows tied to real user outcomes.`,
    );
  }

  if (includesAny(normalized, ['meal', 'recommender'])) {
    return buildFallbackData(
      `The AI Meal Recommender GenAI Pipeline shows multi-agent recommendation logic, persistent profiling, classification, and speech interfaces.\n\n` +
        `It is a good signal for teams looking for applied recommendation systems with conversational AI elements.`,
    );
  }

  if (includesAny(normalized, ['us academy', 'school management'])) {
    return buildFallbackData(
      `US Academy is valuable because it proves Rahmat can deliver a full-stack product beyond AI demos. It combines React, FastAPI, and PostgreSQL in a practical school management system.\n\n` +
        `For hiring teams, this supports his credibility as a full-stack AI builder, not only an isolated model developer.`,
    );
  }

  if (includesAny(normalized, ['trading insights', 'voice-driven trading', 'trading engine'])) {
    return buildFallbackData(
      `The Voice-Driven Trading Insights Engine demonstrates Rahmat's work across LLM analysis, NLP sentiment pipelines, and text-to-speech delivery for practical trader briefings.\n\n` +
        `It is a strong signal for teams hiring around NLP, applied AI decision support, or multimodal user experiences.`,
    );
  }

  if (
    includesAny(normalized, ['project', 'projects', 'portfolio']) &&
    includesAny(normalized, ['ai/ml', 'depth', 'best', 'strongest', 'highlight', 'relevant', 'portfolio'])
  ) {
    return buildFallbackData(
      `The projects that best show Rahmat's AI/ML depth are:\n\n` +
        `1. AI Fashion Market Intelligence Platform: proves agentic AI, forecasting, production workflows, and business impact with more than 70% manual analysis reduction.\n` +
        `2. AI Multimodal Fashion Assistant: shows multimodal AI, autonomous agents, speech pipelines, and recommendation quality above 90%.\n` +
        `3. Voice-Driven Trading Insights Engine: demonstrates LLM analysis, NLP sentiment systems, TTS integration, and practical decision-support delivery.\n\n` +
        `Together, these show strength across GenAI, RAG, multi-agent systems, applied ML, and product-focused execution.`,
    );
  }

  return null;
}

function buildExperienceReply(normalized) {
  if (includesAny(normalized, ['miran', 'miran world'])) {
    return buildFallbackData(
      `At Miran World, Rahmat has been working as an AI/ML Engineer since December 2025. The role highlights end-to-end GenAI pipelines, LangChain and LangGraph workflows, RAG systems, FastAPI inference APIs, PostgreSQL-backed services, and full-stack AI delivery for fashion-tech use cases.\n\n` +
        `This is the strongest signal of his current production AI ownership.`,
    );
  }

  if (normalized.includes('traderports')) {
    return buildFallbackData(
      `At TraderPorts during 2025, Rahmat worked as an AI/ML Engineer on agentic AI for trading workflows, NLP sentiment systems for market headlines, LLM commentary, voice-driven insights, and market pattern analysis.\n\n` +
        `For recruiters, this shows applied AI in a fast-moving, decision-support environment.`,
    );
  }

  if (normalized.includes('orbitor')) {
    return buildFallbackData(
      `At Orbitor, Rahmat's web development internship in late 2023 focused on HTML, CSS, and JavaScript for responsive frontend applications.\n\n` +
        `While shorter than his AI roles, it helps explain why he can also contribute to product-facing frontend delivery inside full-stack AI systems.`,
    );
  }

  return buildFallbackData(
    `Rahmat Ali is an AI/ML Engineer and GenAI-focused builder with hands-on production experience across agentic AI, RAG, FastAPI, React, and full-stack AI systems.\n\n` +
      `Experience:\n` +
      `- AI/ML Engineer at Miran World since December 2025, building GenAI pipelines, multi-agent systems, RAG workflows, LLM APIs, and AI product features for fashion-tech use cases.\n` +
      `- AI/ML Engineer at TraderPorts during 2025, working on trading automation, NLP sentiment systems, LLM commentary, and voice-driven insights.\n` +
      `- Earlier frontend internship experience at Orbitor.\n\n` +
      `This profile reads strongest for teams looking for practical AI execution rather than purely theoretical experience.`,
  );
}

function buildCombinedProfileReply() {
  return buildFallbackData(
    `Rahmat Ali is an AI/ML Engineer and GenAI-focused builder with hands-on production experience across agentic AI, RAG, FastAPI, React, and full-stack AI systems.\n\n` +
      `Experience:\n` +
      `- AI/ML Engineer at Miran World since December 2025, building GenAI pipelines, multi-agent systems, RAG workflows, LLM APIs, and AI product features for fashion-tech use cases.\n` +
      `- AI/ML Engineer at TraderPorts during 2025, working on trading automation, NLP sentiment systems, LLM commentary, and voice-driven insights.\n` +
      `- Earlier frontend internship experience at Orbitor.\n\n` +
      `Skills:\n` +
      `- GenAI, RAG, LangChain, LangGraph, OpenAI GPT, Claude, Groq\n` +
      `- Python, FastAPI, PostgreSQL, ReactJS, JavaScript\n` +
      `- ML and deep learning with Scikit-learn, TensorFlow, PyTorch, NLP, and Transformers\n\n` +
      `Education:\n` +
      `- B.Tech in Information Technology from GGSIPU with a 9.032 CGPA\n` +
      `- Class XII with 85.4 percent`,
  );
}

function buildSkillsReply(normalized) {
  if (includesAny(normalized, ['genai', 'llm', 'rag', 'langchain', 'langgraph', 'agentic'])) {
    return buildFallbackData(
      `Rahmat's strongest GenAI stack includes OpenAI GPT, Claude, Groq, prompt engineering, RAG, agentic AI, LangChain, and LangGraph.\n\n` +
        `That makes him especially relevant for teams building LLM features, retrieval systems, and multi-agent workflows.`,
    );
  }

  if (includesAny(normalized, ['backend', 'fastapi', 'api', 'postgresql', 'database'])) {
    return buildFallbackData(
      `On the backend side, Rahmat brings Python, FastAPI, API development, SQL, and PostgreSQL, with real experience building LLM inference services and production-facing AI backends.\n\n` +
        `That is a strong fit for AI teams that need reliable application-layer engineering alongside model integration.`,
    );
  }

  if (includesAny(normalized, ['frontend', 'front-end', 'react', 'javascript', 'user interface'])) {
    return buildFallbackData(
      `On the frontend side, Rahmat works with ReactJS and JavaScript, and he has earlier frontend internship experience plus product delivery experience across full-stack AI systems.\n\n` +
        `He is strongest in AI-backed product roles rather than pure frontend-only specialization.`,
    );
  }

  return buildFallbackData(
    `Rahmat's core skill groups are:\n\n` +
      `- Generative AI / LLMs: OpenAI GPT, Claude, Groq, prompt engineering, RAG, agentic AI, LangChain, LangGraph\n` +
      `- Machine Learning and Deep Learning: Scikit-learn, TensorFlow, PyTorch, NLP, statistical analysis, Transformers\n` +
      `- Product Engineering: Python, FastAPI, PostgreSQL, ReactJS, JavaScript, API development, Docker, CI/CD\n\n` +
      `That combination is why he fits well in practical AI product teams that need both model integration and engineering execution.`,
  );
}

function buildEducationReply() {
  return buildFallbackData(
    `Rahmat has a B.Tech in Information Technology from Guru Gobind Singh Indraprastha University, New Delhi, completed across 2021 to 2025 with a 9.032 CGPA.\n\n` +
      `He also completed Class XII at Jawahar Navodaya Vidyalaya, Prayagraj, with 85.4 percent.\n\n` +
      `For recruiters, this supports a strong academic foundation alongside hands-on build depth.`,
  );
}

function buildRoleFitReply(normalized) {
  if (includesAny(normalized, ['genai', 'llm', 'rag', 'agentic', 'langchain', 'langgraph'])) {
    return buildFallbackData(
      `Rahmat is a strong fit for GenAI, LLM, RAG, and agentic AI roles. His portfolio already shows production-facing work in multi-agent systems, retrieval workflows, LLM APIs, and end-to-end AI product delivery.\n\n` +
        `If your team wants someone who can move from experimentation into shipped AI features, he is worth serious consideration.`,
    );
  }

  if (includesAny(normalized, ['backend', 'fastapi', 'api', 'postgresql'])) {
    return buildFallbackData(
      `Rahmat is a strong fit for backend AI engineering roles that combine model integration with application delivery. FastAPI, PostgreSQL, inference APIs, and product-facing AI systems are already part of his experience.\n\n` +
        `He is especially relevant if the role expects AI features to be productionized, not just prototyped.`,
    );
  }

  if (includesAny(normalized, ['frontend', 'front-end', 'react', 'user interface'])) {
    return buildFallbackData(
      `Rahmat can contribute on the frontend through ReactJS, JavaScript, and prior UI internship experience, but his strongest positioning is full-stack AI engineering rather than a pure frontend-only track.\n\n` +
        `He fits best where frontend work supports AI product delivery.`,
    );
  }

  if (includesAny(normalized, ['full stack', 'full-stack'])) {
    return buildFallbackData(
      `Rahmat is a strong fit for full-stack AI engineering roles. His portfolio combines FastAPI, PostgreSQL, ReactJS, and AI system delivery across agentic workflows, RAG pipelines, and user-facing product features.\n\n` +
        `That makes him especially valuable for lean teams that want one builder who can connect model capability with product execution.`,
    );
  }

  if (includesAny(normalized, ['data scientist', 'research scientist', 'research'])) {
    return buildFallbackData(
      `Rahmat is better positioned for applied AI and AI engineering roles than for pure research-only roles. His strongest edge is building and shipping practical systems across GenAI, NLP, backend APIs, and product workflows.\n\n` +
        `If your role values implementation, experimentation, and product ownership, he is a stronger match than the title might initially suggest.`,
    );
  }

  return buildFallbackData(
    `Rahmat is best suited for AI/ML Engineer, GenAI Engineer, LLM/RAG Engineer, Applied AI Engineer, and Full-Stack AI Engineer roles.\n\n` +
      `His portfolio consistently points to practical AI product delivery: agentic systems, RAG, FastAPI backends, React frontends, and measurable project outcomes.\n\n` +
      `He is especially strong for teams that want execution, cross-functional ownership, and the ability to ship AI features quickly.`,
  );
}

function buildStrengthsReply() {
  return buildFallbackData(
    `The strongest reasons to shortlist Rahmat are:\n\n` +
      `- He already has production-facing AI/ML experience rather than only academic work.\n` +
      `- He is strong across GenAI, RAG, multi-agent systems, NLP, FastAPI, PostgreSQL, and React.\n` +
      `- He can work end to end, from AI logic and APIs to product-facing delivery.\n` +
      `- His projects show measurable outcomes, not just demos.\n` +
      `- His 9.032 CGPA reinforces strong academic consistency.\n\n` +
      `For hiring teams building practical AI products, he looks like a high-upside execution-oriented candidate.`,
  );
}

function buildBalancedAssessmentReply() {
  return buildFallbackData(
    `From a recruiter perspective, Rahmat's biggest strengths are practical AI product execution, breadth across GenAI plus engineering, and a strong academic foundation.\n\n` +
      `The main caution is that he is still early-career, so his strongest fit is with teams that value hands-on delivery, ownership, and fast ramp-up over many years of enterprise tenure.\n\n` +
      `Overall, that still makes him a strong shortlist candidate for applied AI and full-stack AI product roles.`,
  );
}

function buildWeaknessReply() {
  return buildFallbackData(
    `The honest recruiter read is that Rahmat is still an early-career candidate, so his strongest edge is applied AI product execution rather than long enterprise tenure or pure research specialization.\n\n` +
      `That usually makes him best for teams that value hands-on building, ownership, and quick ramp-up. If you need exact logistics or deeper context beyond the portfolio, the best next step is WhatsApp at ${WHATSAPP_DISPLAY_NUMBER}.`,
  );
}

function buildOwnershipReply() {
  return buildFallbackData(
    `Based on the portfolio, Rahmat's profile points to strong ownership because his work repeatedly spans pipeline design, model integration, FastAPI services, PostgreSQL-backed systems, and user-facing product delivery.\n\n` +
      `From a recruiter angle, that suggests he can operate across boundaries instead of waiting for tightly separated roles. In interview, the best validation is to ask where he made tradeoffs, how he scoped delivery, and how he turned technical work into usable outcomes.`,
  );
}

function buildInterviewReply() {
  return buildFallbackData(
    `A strong interview focus for Rahmat would be:\n\n` +
      `- RAG architecture and retrieval tradeoffs\n` +
      `- LangGraph or multi-agent orchestration decisions\n` +
      `- FastAPI service design and PostgreSQL-backed API implementation\n` +
      `- NLP, evaluation, and prompt-design choices\n` +
      `- Business impact and delivery decisions in the Market Intelligence or Multimodal Fashion projects\n\n` +
      `That combination should quickly tell you whether he can own practical AI product work in your environment.`,
  );
}

function buildContactReply(normalized) {
  if (normalized.includes('github')) {
    return buildFallbackData(`Rahmat's GitHub is ${GITHUB_URL}.`);
  }

  if (normalized.includes('linkedin')) {
    return buildFallbackData(`Rahmat's LinkedIn is ${LINKEDIN_URL}.`);
  }

  if (normalized.includes('email')) {
    return buildFallbackData(`Rahmat can be reached by email at ${EMAIL_ADDRESS}.`);
  }

  if (normalized.includes('whatsapp')) {
    return buildFallbackData(`Rahmat can be reached directly on WhatsApp at ${WHATSAPP_DISPLAY_NUMBER}.`);
  }

  if (normalized.includes('resume')) {
    return buildFallbackData(
      `Rahmat's resume is available from the website resume button. For a direct conversation after reviewing it, continue on WhatsApp at ${WHATSAPP_DISPLAY_NUMBER}.`,
    );
  }

  return buildFallbackData(
    `A strong next step would be to review Rahmat's resume, discuss the most relevant AI projects for your role, and schedule an initial technical or hiring conversation.\n\n` +
      `Direct contact paths:\n` +
      `- WhatsApp: ${WHATSAPP_DISPLAY_NUMBER}\n` +
      `- Email: ${EMAIL_ADDRESS}\n` +
      `- GitHub: ${GITHUB_URL}\n` +
      `- LinkedIn: ${LINKEDIN_URL}`,
  );
}

function buildYearsReply() {
  return buildFallbackData(
    `Rahmat has professional AI/ML experience from 2025 to present, supported by substantial project depth and an earlier frontend internship in 2023.\n\n` +
      `The better recruiter framing is early-career but already hands-on with practical AI delivery, rather than quoting an inflated generic years-of-experience number.`,
  );
}
