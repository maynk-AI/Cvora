import React from "react";
import { GraduationCap, Plus, Trash2 } from "lucide-react";

const EducationForm = ({ data = [], onChange }) => {
  const addEducation = () => {
    const newEducation = {
      institution: "",
      degree: "",
      field: "",
      graduation_date: "",
      gpa: "",
    };
    onChange([...data, newEducation]);
  };

  const removeEducation = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
  };

  const updateEducation = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-xl font-semibold text-gray-900">
            <GraduationCap className="h-5 w-5 text-purple-600" />
            Education
          </h3>
          <p className="mt-1 text-sm text-gray-500">Add your education details.</p>
        </div>

        <button onClick={addEducation} type="button" className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-purple-700 active:scale-[0.98]">
          <Plus className="h-4 w-4" />
          Add Education
        </button>
      </div>

      {data.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-6 py-10 text-center">
          <GraduationCap className="mx-auto mb-3 h-12 w-12 text-gray-300" />
          <p className="text-base font-medium text-gray-700">No education added yet.</p>
          <p className="mt-1 text-sm text-gray-500">
            Click <span className="font-medium text-purple-600">“Add Education”</span> to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {data.map((education, index) => (
            <div key={index} className="rounded-2xl border border-gray-200 bg-linear-to-br from-white to-gray-50 p-5 shadow-sm transition-all hover:shadow-md">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <h4 className="text-base font-semibold text-gray-900">Education #{index + 1}</h4>
                  <p className="text-xs text-gray-500">Enter your institution and academic details</p>
                </div>

                <button type="button" onClick={() => removeEducation(index)} className="rounded-lg p-2 text-red-500 transition-colors hover:bg-red-50 hover:text-red-700">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700">Institution Name</label>
                  <input onChange={(e) => updateEducation(index, "institution", e.target.value)} value={education.institution || ""} type="text" placeholder="e.g. Chandigarh College of Engineering" className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700">Degree</label>
                  <input onChange={(e) => updateEducation(index, "degree", e.target.value)} value={education.degree || ""} type="text" placeholder="e.g. Diploma in CSE" className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700">Field of Study</label>
                  <input onChange={(e) => updateEducation(index, "field", e.target.value)} value={education.field || ""} type="text" placeholder="e.g. Computer Science Engineering" className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700">GPA / Percentage</label>
                  <input onChange={(e) => updateEducation(index, "gpa", e.target.value)} value={education.gpa || ""} type="text" placeholder="e.g. 8.5 GPA or 85%" className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700">Graduation Date</label>
                  <input onChange={(e) => updateEducation(index, "graduation_date", e.target.value)} value={education.graduation_date || ""} type="month" className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EducationForm;