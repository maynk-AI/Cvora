import Resume from "../models/Resume.js";
import ImageKit from "../configs/ImageKit.js";


export const getUserResumes = async (req, res) => {
  try {
    const userId = req.userId;

    const resumes = await Resume.find({ userId });

    return res.status(200).json({ resumes });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};


export const createResumes = async (req, res) => {
  try {
    const userId = req.userId;
    const { title } = req.body;


    const newResume = await Resume.create({ userId, title });

    return res.status(201).json({
      message: "Resume created successfully",
      resume: newResume,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};


export const deleteResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId } = req.params;

    await Resume.findOneAndDelete({ userId, _id: resumeId });

    return res.status(200).json({ message: "Deleted successfully" });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};


export const getResumeById = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId } = req.params;

    const resume = await Resume.findOne({ userId, _id: resumeId });

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.status(200).json({ resume });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};


export const getPublicResumeById = async (req, res) => {
  try {
    const { resumeId } = req.params;

    const resume = await Resume.findOne({
      public: true,
      _id: resumeId,
    });

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.status(200).json({ resume });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};


export const updateResume = async (req, res) => {
  try {
    const userId = req.userId;

    const { resumeId, resumeData, removeBackground } = req.body;
    if (!resumeId) {
      return res.status(400).json({ message: "resumeId missing" });
    }

    let resumeDataCopy;

    if (typeof resumeData === "string") {
      resumeDataCopy = JSON.parse(resumeData);
    } else {
      resumeDataCopy = structuredClone(resumeData);
    }

    const image = req.file;


    if (!resumeDataCopy.personal_info) {
      resumeDataCopy.personal_info = {};
    }
    if (image) {
      const response = await ImageKit.files.upload({
        file: image.buffer.toString("base64"),
        fileName: `resume-${userId}.jpg`,
        folder: "user-resumes",
        useUniqueFileName: false,
      });


      const tr =
        removeBackground === "yes"
          ? "e-bgremove:w-300,h-300,fo-face"
          : "w-300,h-300,fo-face";


      resumeDataCopy.personal_info.image = response.url.replace(
        "/user-resumes/",
        `/tr:${tr}/user-resumes/`,
      );
    }

    const resume = await Resume.findOneAndUpdate(
      { _id: resumeId, userId },
      resumeDataCopy,
      { returnDocument: "after" },
    );

    return res.status(200).json({
      message: "Saved successfully",
      resume,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
