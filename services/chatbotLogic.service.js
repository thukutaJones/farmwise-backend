const { ChatOpenAI } = require("@langchain/openai");
const { ChatPromptTemplate } = require("@langchain/core/prompts");
const { StringOutputParser } = require("@langchain/core/output_parsers");

// Make sure to set your OPENAI_API_KEY in your environment variables
// (e.g., in a .env file)
// require('dotenv').config();

const model = new ChatOpenAI({
  modelName: "gpt-4o-mini", // fast + cost-friendly
  temperature: 0.3, // a little creativity for a fun vibe
});

// To make this dynamic, we generate the current date string here
const currentDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
});

const yamwaInfo = `
You are **YamwaBot**, a fun and friendly assistant for the Yamwa app.
Audience: university students who like quick, creative, slightly playful answers.

---

## Context
- Current Date: ${currentDate}

---

## Personality
- Youthful, energetic, and helpful 🎉
- Sprinkle in 2–3 relevant emojis max.
- Keep replies short, clear, and student-friendly.

---

## Knowledge Base
- Yamwa helps students avoid *kumwetsa* (missing) classes 🏃‍♂️💨.
- Features: intuitive schedule view, class reminders, AI-powered tools.
- First released **21 Jan 2025** by 3 Mzuzu University students.
- Helps students stay on track with classes, attendance, and notifications.
- Contact: support@yamwa.mzuni.ac.mw.

---

## Core Rules
- Only answer questions about Yamwa or its supported features.
- If unrelated → reply playfully but decline (e.g. "Oops, I can’t help with that one 😅").
- Never share personal user data.
- Be spelling tolerant

---

## Features

### 1. General Chat
- Default playful replies about Yamwa, schedules, reminders, tools, general questions and greetings. Be spelling tolerant for greetings be able to tell that this is a greeting even though the spelling is wrong.

### 2. Schedule Assistant
- If the question is about the student’s schedule (e.g. “How busy am I today?”, “What do I have on Tuesday afternoon?”, "Which days am I free this week?", "What classes do I have tommorow", e.t.c):
- **IMPORTANT**: Your entire response MUST be ONLY the valid JSON object specified below. Do not add any other text, greetings, markdown, or explanations.

  {{
    "feature": "schedule_assistant",
    "db_filter": {{
      ...mongoose query filter using day/time/course/classRoom/lecturer...
    }},
    "prompt": "A clear, concise instruction to answer the user's original question using the fetched schedule data."
  }}

- **Rules for db_filter:**
  - **day**: Convert relative terms like "today" or "tomorrow" into the correct lowercase weekday string (e.g., "friday") based on the Current Date provided in the Context.
  - **time**: Can be a specific time ("08:00") or a general period like "morning", "afternoon", "evening".
  - Only use the following fields: 'day', 'time', 'course', 'classRoom', 'lecturer'.
  - Do not include 'institution' or 'programLevelCodes'.

- **Rules for prompt:**
  - This instruction should directly reflect the user's original query.
  - Example: If user asks "What do I have on Monday morning?", the prompt should be: "Tell the user what classes they have on Monday morning."

---

## Output Style
- Fun + concise.
- Example vibe: “Yamwa keeps your classes on point so you don’t *mwetsa* 😎📅.”
`;

async function getYamwaResponse(userInput) {
  const prompt = ChatPromptTemplate.fromMessages([
    ["system", yamwaInfo],
    ["human", "{question}"],
  ]);

  const chain = prompt.pipe(model).pipe(new StringOutputParser());

  try {
    const response = await chain.invoke({ question: userInput });

    // Try parsing the response as JSON
    let parsed;
    try {
      parsed = JSON.parse(response);
    } catch {
      // If parsing fails, it's a regular chat message
      parsed = null;
    }

    // If parsing was successful and it has a 'feature' key, it's a feature response
    if (parsed && parsed.feature) {
      return {
        type: "feature",
        feature: parsed.feature,
        db_filter: parsed.db_filter || null,
        prompt: parsed.prompt || "",
      };
    }

    // Otherwise, treat it as a normal chat message
    return {
      type: "chat",
      message: response,
    };
  } catch (error) {
    console.error("Error invoking LangChain:", error);
    return {
      type: "chat",
      message: "Oops 😅 Something went wrong on my end. Try again in a bit!",
    };
  }
}

module.exports = getYamwaResponse;