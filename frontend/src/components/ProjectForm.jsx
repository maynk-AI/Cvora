import React from "react";
import { FolderKanban, Plus, Trash2 } from "lucide-react";

const ProjectForm = ({ data=[], onChange }) => {
  const addProject = () => {
    const newProject = {
      name: "",
      type: "",
      description: "",
    };

    onChange([...data, newProject]);
  };

  const removeProject = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
  };

  const updateProject = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      { }
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-xl font-semibold text-gray-900">
            <FolderKanban className="h-5 w-5 text-purple-600" />
            Projects
          </h3>
          <p className="mt-1 text-sm text-gray-500">Add your project details.</p>
        </div>

        <button onClick={addProject} type="button" className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-purple-700 active:scale-[0.98]">
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      <div className="mt-6 space-y-5">
        {data.map((project, index) => (
          <div key={index} className="rounded-2xl border border-gray-200 bg-linear-to-br from-white to-gray-50 p-5 shadow-sm transition-all hover:shadow-md">
            { }
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h4 className="text-base font-semibold text-gray-900">Project #{index + 1}</h4>
                <p className="text-xs text-gray-500">Enter your project details</p>
              </div>

              <button type="button" onClick={() => removeProject(index)} className="rounded-lg p-2 text-red-500 transition-colors hover:bg-red-50 hover:text-red-700">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            { }
            <div className="grid gap-4 md:grid-cols-2">
              { }
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Project Name</label>
                <input onChange={(e) => updateProject(index, "name", e.target.value)} value={project.name || ""} type="text" placeholder="e.g. Resume Builder App" className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100" />
              </div>

              { }
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Project Type</label>
                <input onChange={(e) => updateProject(index, "type", e.target.value)} value={project.type || ""} type="text" placeholder="e.g. Web App / Full Stack" className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100" />
              </div>

              { }
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Project Description</label>
                <textarea onChange={(e) => updateProject(index, "description", e.target.value)} value={project.description || ""} rows={4} placeholder="Describe your project, tech stack, and features..." className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectForm;