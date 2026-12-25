import React, { useState } from "react";
import { Briefcase, Loader2, Plus, Sparkles, Trash2 } from "lucide-react";
import { useSelector } from "react-redux";
import api from "../configs/api";
import toast from "react-hot-toast";

const ExperienceForm = ({ data, onChange }) => {
  const { token } = useSelector((state) => state.auth || {});
  const [generatingIndex, setGeneratingIndex] = useState(-1);

  const addExperience = () => {
    const newExperience = {
      company: "",
      position: "",
      start_date: "",
      end_date: "",
      description: "",
      is_current: false,
    };
    onChange([...data, newExperience]);
  };

  const removeExperience = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
  };

  const updateExperience = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const generateDescription = async (index) => {
    setGeneratingIndex(index);
    const experience = data[index];
    const prompt = `enhance this job description ${experience.description} for the position of ${experience.position} at ${experience.company}`;
    try {
      const res = await api.post(
        "/api/ai/enhance-pro-desc",
        { userContent: prompt },
        { headers: { Authorization: token } }
      );
      updateExperience(index, "description", res?.data?.enhancedContent || "");
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setGeneratingIndex(-1);
    }
  };

  return (
    <div className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="flex items-center gap-2 text-xl font-semibold text-gray-900">
            <Briefcase className="h-5 w-5 text-purple-600" />
            Professional Experience
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Add your work history, job roles, and achievements.
          </p>
        </div>

        <button
          onClick={addExperience}
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-purple-700 active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" />
          Add Experience
        </button>
      </div>

      {data.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-6 py-10 text-center">
          <Briefcase className="mx-auto mb-3 h-12 w-12 text-gray-300" />
          <p className="text-base font-medium text-gray-700">
            No work experience added yet
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {data.map((experience, index) => (
            <div
              key={index}
              className="rounded-2xl border border-gray-200 bg-linear-to-br from-white to-gray-50 p-5 shadow-sm transition-all hover:shadow-md"
            >
              <div className="mb-5 flex items-start justify-between">
                <h4 className="text-base font-semibold text-gray-900">
                  Experience #{index + 1}
                </h4>
                <button
                  type="button"
                  onClick={() => removeExperience(index)}
                  className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3">
                { }
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Company</label>
                  <input
                    value={experience.company || ""}
                    onChange={(e) => updateExperience(index, "company", e.target.value)}
                    placeholder="e.g. Google"
                    className="w-full p-2 border border-gray-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-500"
                  />
                </div>

                { }
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Position</label>
                  <input
                    value={experience.position || ""}
                    onChange={(e) => updateExperience(index, "position", e.target.value)}
                    placeholder="e.g. Frontend Engineer"
                    className="w-full p-2 border border-gray-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-500"
                  />
                </div>

                { }
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700">Start Date</label>
                    <input
                      type="month"
                      value={experience.start_date || ""}
                      onChange={(e) => updateExperience(index, "start_date", e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700">End Date</label>
                    <input
                      type="month"
                      value={experience.end_date || ""}
                      onChange={(e) => updateExperience(index, "end_date", e.target.value)}
                      disabled={experience.is_current}
                      className="w-full p-2 border border-gray-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-500 disabled:opacity-40 disabled:cursor-not-allowed"
                    />
                  </div>
                </div>

                { }
                <label className="flex items-center gap-2 cursor-pointer select-none w-fit">
                  <input
                    type="checkbox"
                    checked={experience.is_current || false}
                    onChange={(e) => updateExperience(index, "is_current", e.target.checked)}
                    className="accent-purple-600 w-4 h-4"
                  />
                  <span className="text-sm text-gray-600">I currently work here</span>
                </label>

                { }
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Description</label>
                  <textarea
                    value={experience.description || ""}
                    onChange={(e) => updateExperience(index, "description", e.target.value)}
                    placeholder="Describe your responsibilities and achievements..."
                    rows={4}
                    className="w-full p-2 border border-gray-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-500 resize-none"
                  />
                </div>

                { }
                <button
                  onClick={() => generateDescription(index)}
                  disabled={
                    generatingIndex === index ||
                    !experience.position ||
                    !experience.company ||
                    !experience.description
                  }
                  className="flex items-center gap-2 px-3 py-1.5 bg-purple-100 text-purple-700 rounded-lg text-sm disabled:opacity-50 hover:bg-purple-200 transition-colors"
                >
                  {generatingIndex === index ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                  {generatingIndex === index ? "Enhancing..." : "Enhance with AI"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExperienceForm;