const Chat = require("../models/chat.model");
const getFarmwiseResponse = require("../services/chatbotLogic.service");
const { handleEscalteQuery } = require("../services/chatFeatures.service");

exports.chatBot = async (req, res) => {
  const { message, userId } = req.body;

  if (!message) {
    return res
      .status(400)
      .json({ status: "failed", error: "Muyenera kulemba uthenga." });
  }

  try {
    // Save user message
    await Chat.create({
      user: userId,
      message,
      sender: "user",
    });

    // 🔑 Fetch last 10 messages for context
    const history = await Chat.find({ user: userId })
      .sort({ createdAt: 1 })
      .limit(10)
      .lean();

    // Get bot response with history
    const response = await getFarmwiseResponse(message, history);

    const botReply =
      response?.type === "chat"
        ? response?.message
        : "Zikuwoneka kuti sindingakuthandizeni ndi zimenezo 😅.";

    // Save bot reply
    const newResponse = await Chat.create({
      user: userId,
      message: botReply,
      sender: "bot",
    });

    res.status(200).json(newResponse);
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({
        error: "Sindikwanitsa kupeza yankho kuchokera ku Farmwise Bot.",
      });
  }
};

exports.getUserConversation = async (req, res) => {
  try {
    const { userId } = req.params;

    const conversation = await Chat.find({ user: userId });

    res.status(200).json({ status: "succcess", conversation });
  } catch (error) {
    console.log("API Error:", error);
    res.status(500).json({
      error: "Sindikwanitsa kupeza zokambirana za wogwiritsa ntchito.",
    });
  }
};
