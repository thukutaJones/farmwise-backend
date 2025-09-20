const User = require("../models/user.model");
const Schedule = require("../models/schedule.model");
const { ChatOpenAI } = require("@langchain/openai");
const { ChatPromptTemplate } = require("@langchain/core/prompts");
const { StringOutputParser } = require("@langchain/core/output_parsers");

const model = new ChatOpenAI({
  modelName: "gpt-4o-mini",
  temperature: 0.7, // ↑ slightly higher for more creativity
});

/**
 * Reusable: Ask LLM a question and return a text response
 */
async function getFeatureResponse(featurePrompt) {
  const prompt = ChatPromptTemplate.fromMessages([
    [
      "system",
      `You are a friendly and engaging academic assistant. 
You help students understand their class schedules clearly and encouragingly. 
Format responses in natural language (like a helpful tutor), not just lists. 
Highlight the times, classrooms, and courses in a clear, structured way and summarized manner make it creatively short. 
Add a touch of motivation or casual friendliness so the response feels engaging.`,
    ],
    ["human", "{question}"],
  ]);

  const chain = prompt.pipe(model).pipe(new StringOutputParser());

  try {
    return await chain.invoke({ question: featurePrompt });
  } catch (error) {
    console.error("Error invoking LangChain:", error);
    return "Oops 😅 Something went wrong on my end. Try again in a bit!";
  }
}

/**
 * Main Feature Handler: Schedule Assistant
 */
exports.scheduleAssistantFeatureHandler = async (featurePayload, userId) => {
  try {
    const userDetails = await User.findById(userId);

    if (!userDetails) {
      return {
        type: "chat",
        message: "I couldn’t find your account details. Please try again.",
      };
    }

    // DB filter from payload + user details
    const filter = {
      ...featurePayload?.db_filter,
      institution: userDetails?.institution,
      programLevelCodes: { $in: userDetails?.programLevelCodes || [] },
    };

    const schedules = await Schedule.find(filter).lean();

    // Get all weekdays for reference
    const allWeekdays = [
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
    ];

    // If the featurePrompt asks about free days
    const isFreeDayQuery = /free day|free this week|which days.*free/i.test(
      featurePayload?.prompt || ""
    );

    if (isFreeDayQuery) {
      // Get all schedules this week for the user
      const weekSchedules = await Schedule.find({
        institution: userDetails?.institution,
        programLevelCodes: { $in: userDetails?.programLevelCodes || [] },
      }).lean();

      const busyDays = [
        ...new Set(weekSchedules.map((s) => s.day?.toLowerCase())),
      ];
      const freeDays = allWeekdays.filter((d) => !busyDays.includes(d));

      if (freeDays.length === 0) {
        return {
          type: "chat",
          message: "Looks like you’ve got classes every day this week 📚🔥",
        };
      } else {
        return {
          type: "chat",
          message: `You’re free on ${freeDays.join(", ")} this week 🎉`,
        };
      }
    }

    // 📝 fallback: if normal schedule query and nothing found
    if (!schedules || schedules.length === 0) {
      return {
        type: "chat",
        message: "You don’t seem to have any scheduled classes.",
      };
    }

    // Format schedule nicely for the prompt
    const scheduleSummary = schedules
      .map(
        (s, i) =>
          `Class ${i + 1}: ${s.course} at ${s.time} in ${s.classRoom}${
            s.lecturer ? `, taught by ${s.lecturer}` : ""
          }`
      )
      .join("\n");

    const featurePrompt = `
The user asked: "${featurePayload?.prompt}"

Here is their schedule data for ${featurePayload?.db_filter?.day || "this day"}:
${scheduleSummary}

Please answer in a friendly, motivating way. 
- Present the schedule clearly. 
- Use engaging language (e.g., “kick off your morning with...”). 
- Encourage the student to be prepared. 
- Keep it concise but lively.
    `;

    const response = await getFeatureResponse(featurePrompt);

    return {
      type: "chat",
      message: response,
    };
  } catch (error) {
    console.error("Error in scheduleAssistantFeatureHandler:", error);
    return {
      type: "chat",
      message: "Oops 😅 Something went wrong while checking your schedule.",
    };
  }
};
