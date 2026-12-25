import ai from "../configs/ai.js";
import Resume from "../models/Resume.js";


export const uploadResumeAI = async (req, res) => {
  try {
    const userId = req.userId;
    const file = req.file;
    const { title } = req.body;

    if (!file) {
      return res.status(400).json({ message: "File missing" });
    }


    const resume = await Resume.create({
      userId,
      title,
    });

    return res.status(200).json({
      message: "Uploaded successfully",
      resumeId: resume._id,
    });

  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};


export const enhanceSummary = async (req, res) => {

  try {
    const { userContent } = req.body;

    if (!userContent) {
      return res.status(400).json({ message: "Missing content" });
    }

    const response = await ai.chat.completions.create({
      model: process.env.GEMINI_MODEL,
      messages: [
        {
          role: "system",
          content:
            "Enhance the professional summary in 1-2 ATS-friendly sentences. Return only text.",
        },
        {
          role: "user",
          content: userContent,
        },
      ],
      temperature: 0.7,
    });

    return res.json({
      enhancedContent: response.choices[0].message.content,
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


export const enhanceJobDescription = async (req, res) => {
  try {
    const { userContent } = req.body;

    if (!userContent) {
      return res.status(400).json({ message: "Missing content" });
    }

    const response = await ai.chat.completions.create({
      model: process.env.GEMINI_MODEL,
      messages: [
        {
          role: "system",
          content:
            "Enhance job description with action verbs and measurable results. Return only text.",
        },
        {
          role: "user",
          content: userContent,
        },
      ],
      temperature: 0.7,
    });

    return res.json({
      enhancedContent: response.choices[0].message.content,
    });

  } catch (error) {
    res.status(400).json({ message: error.message });

}
}