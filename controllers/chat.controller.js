const Chat = require("../models/chat.model");
const getYamwaResponse = require("../services/chatbotLogic.service");
const {
  scheduleAssistantFeatureHandler,
} = require("../services/chatFeatures.service");

exports.chatBot = async (req, res) => {
  const { message, userId } = req.body;

  if (!message)
    return res
      .status(400)
      .json({ status: "failed", error: "Message is required." });

  try {
    // Save user message
    await Chat.create({
      user: userId,
      message,
      sender: "user",
    });

    const response = await getYamwaResponse(message);
    let botReply = "";
            console.log("Filter", response?.db_filter)


    if (response?.type === "chat") {
      botReply = response?.message;
    } else if (response?.type === "feature") {
      if (response?.feature === "schedule_assistant") {
        const scheduleAssistantResponse = await scheduleAssistantFeatureHandler(
          response,
          userId
        );
        botReply = scheduleAssistantResponse?.message;
      }
    } else {
      botReply = "Oops, I can’t help with that one 😅.";
    }

    console.log(`Bot Reply:`, response);

    // Save bot reply
    const newResponse = await Chat.create({
      message: botReply,
      sender: "bot",
      user: userId,
    });

    res.status(200).json(newResponse);
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ error: "Failed to get a response from the chatbot." });
  }
};

exports.getUserConversation = async (req, res) => {
  try {
    const { userId } = req.params;

    const conversation = await Chat.find({ user: userId });

    res.status(200).json({ status: "succcess", conversation });
  } catch (error) {
    console.log("API Error:", error);
    res
      .status(500)
      .json({ error: "Failed to get a response from the chatbot." });
  }
};
