import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import {
  ArrowLeftIcon,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  DownloadIcon,
  EyeIcon,
  EyeOffIcon,
  FileText,
  FolderIcon,
  GraduationCap,
  Share2Icon,
  Sparkles,
  UserIcon,
} from "lucide-react";


import PersonalInfoForm from "../components/PersonalInfoForm";
import ResumePreview from "../components/ResumePreview";
import TemplateSelector from "../components/TemplateSelector";
import ColorPicker from "../components/ColorPicker";
import ProfessionalSummary from "../components/ProfessionalSummary";
import ExperienceForm from "../components/ExperienceForm";
import EducationForm from "../components/EducationForm";
import ProjectForm from "../components/ProjectForm";
import SkillsForm from "../components/SkillsForm";
import api from "../configs/api";

const ResumeBuilder = () => {
  const { resumeId } = useParams();
  const { token } = useSelector((state) => state.auth);

  const [resumeData, setResumeData] = useState({
    _id: "",
    title: "",
    personal_info: {},
    professional_summary: "",
    experience: [],
    education: [],
    project: [],
    skills: [],
    template: "classic",
    accent_color: "#22C55E",
    public: false,
  });

  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [removeBackground, setRemoveBackground] = useState(false);

  const sections = [
    {
      id: "personal",
      name: "Personal Info",
      icon: <UserIcon className="size-4" />,
    },
    { id: "summary", name: "Summary", icon: <FileText className="size-4" /> },
    {
      id: "experience",
      name: "Experience",
      icon: <Briefcase className="size-4" />,
    },
    {
      id: "education",
      name: "Education",
      icon: <GraduationCap className="size-4" />,
    },
    {
      id: "project",
      name: "Projects",
      icon: <FolderIcon className="size-4" />,
    },
    { id: "skills", name: "Skills", icon: <Sparkles className="size-4" /> },
  ];

  const activeSection = sections[activeSectionIndex];

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const { data } = await api.get(`/api/resumes/get/${resumeId}`, {
          headers: { Authorization: token },
        });

        if (data.resume) {
          setResumeData(data.resume);
          document.title = data.resume.title || "Cvora Editor";
        }
      } catch (error) {
        console.error(error.message);
      }
    };

    if (resumeId) fetchResume();
  }, [resumeId, token]);


  const changeResumeVisibilty = async () => {
    try {
      const formData = new FormData();
      formData.append("resumeId", resumeId);
      formData.append(
        "resumeData",
        JSON.stringify({ public: !resumeData.public }),
      );

      const { data } = await api.put("/api/resumes/update", formData, {
        headers: { Authorization: token },
      });

      setResumeData((prev) => ({
        ...prev,
        public: !prev.public,
      }));

      toast.success(data.message);
    } catch {
      toast.error("Visibility update failed");
    }
  };

  const handleShare = () => {
    const frontendUrl = window.location.href.split("/app/")[0];
    const resumeUrl = `${frontendUrl}/view/${resumeId}`;

    if (navigator.share) {
      navigator.share({ url: resumeUrl, title: "My Resume" });
    } else {
      navigator.clipboard.writeText(resumeUrl);
      toast.success("Link copied!");
    }
  };

  const downloadResume = () => window.print();


  const saveResume = async () => {
    try {
      let updated = structuredClone(resumeData);


      if (
        updated.personal_info &&
        typeof updated.personal_info.image === "object"
      ) {
        delete updated.personal_info.image;
      }

      const formData = new FormData();


      formData.append("resumeId", resumeId);
      formData.append("resumeData", JSON.stringify(updated));


      if (removeBackground === true) {
        formData.append("removeBackground", "yes");
      }


      if (
        resumeData.personal_info &&
        typeof resumeData.personal_info.image === "object"
      ) {
        formData.append("image", resumeData.personal_info.image);
      }

      const { data } = await api.put("/api/resumes/update", formData, {
        headers: { Authorization: token },
      });

      setResumeData(data.resume);
       setRemoveBackground(false);

      return data;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Save failed");
      throw err;
    }
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-white selection:bg-purple-500/30">
      { }
      <nav className="sticky top-0 z-50 border-b border-slate-800 bg-[#070b14]/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/app" className="group flex items-center gap-2">
            <ArrowLeftIcon className="size-4 text-slate-400 group-hover:text-purple-400 transition-colors" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 group-hover:text-white transition-colors">
              Dashboard
            </span>
          </Link>
          <div className="font-black uppercase tracking-widest text-xl bg-linear-to-r from-[#9333ea] to-[#4f46e5] bg-clip-text text-transparent">
            CVORA_OS
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-12 gap-8">
          { }
          <div className="lg:col-span-5">
            <div className="bg-[#0f172a] border border-slate-800 rounded-4xl shadow-2xl relative overflow-hidden">
              { }
              <div className="absolute left-0 right-0 top-0 h-0.75 bg-slate-800/50">
                <div
                  className="h-full bg-linear-to-r from-[#9333ea] to-indigo-500 shadow-[0_0_15px_#9333ea] transition-all duration-700"
                  style={{
                    width: `${(activeSectionIndex * 100) / (sections.length - 1)}%`,
                  }}
                />
              </div>

              <div className="p-6">
                { }
                <div className="mb-8 flex items-center justify-between border-b border-slate-800/50 pb-6">
                  <div className="flex gap-3">
                    <TemplateSelector
                      selectedTemplate={resumeData.template}
                      onChange={(t) =>
                        setResumeData((p) => ({ ...p, template: t }))
                      }
                    />
                    <ColorPicker
                      selectedColor={resumeData.accent_color}
                      onChange={(c) =>
                        setResumeData((p) => ({ ...p, accent_color: c }))
                      }
                    />
                  </div>

                  <div className="flex gap-2">
                    {activeSectionIndex !== 0 && (
                      <button
                        onClick={() =>
                          setActiveSectionIndex((p) => Math.max(p - 1, 0))
                        }
                        className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-800 text-slate-400 hover:bg-white hover:text-black transition-all duration-300"
                      >
                        <ChevronLeft className="size-4" />
                        <span className="text-[9px] font-bold uppercase tracking-widest">
                          Prev
                        </span>
                      </button>
                    )}
                    <button
                      onClick={() =>
                        setActiveSectionIndex((p) =>
                          Math.min(p + 1, sections.length - 1),
                        )
                      }
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-linear-to-br from-[#9333ea] to-[#6b21a8] text-[9px] font-bold uppercase tracking-[0.2em] text-white hover:shadow-[0_0_20px_rgba(147,51,234,0.4)] active:scale-95 transition-all"
                      disabled={activeSectionIndex === sections.length-1}
                    >
                      Next <ChevronRight className="size-4" />
                    </button>
                  </div>
                </div>

                { }
                <div className="mb-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 mb-3">
                    <span className="text-[10px] font-black text-purple-400 uppercase tracking-tighter italic">
                      Phase 0{activeSectionIndex + 1}
                    </span>
                  </div>
                  <h2 className="flex items-center gap-4 text-3xl font-black uppercase tracking-widest text-white leading-none">
                    <span className="p-2 bg-white/5 rounded-xl border border-white/10">
                      {activeSection.icon}
                    </span>
                    {activeSection.name}
                  </h2>
                </div>

                { }
                <div className="min-h-112.5 rounded-3xl bg-slate-50 p-6 shadow-inner text-slate-900 border border-white/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 size-32 bg-purple-200/40 blur-[60px] rounded-full z-0 pointer-events-none" />

                  <div className="relative z-10 space-y-6">
                    {activeSection.id === "personal" && (
                      <PersonalInfoForm
                        data={resumeData.personal_info}
                        onChange={(d) =>
                          setResumeData((p) => ({ ...p, personal_info: d }))
                        }
                        removeBackground={removeBackground}
                        setRemoveBackground={setRemoveBackground}
                        template={resumeData.template}
                      />
                    )}
                    {activeSection.id === "summary" && (
                      <ProfessionalSummary
                        data={resumeData.professional_summary}
                        onChange={(d) =>
                          setResumeData((p) => ({
                            ...p,
                            professional_summary: d,
                          }))
                        }
                      />
                    )}
                    {activeSection.id === "experience" && (
                      <ExperienceForm
                        data={resumeData.experience}
                        onChange={(d) =>
                          setResumeData((p) => ({ ...p, experience: d }))
                        }
                      />
                    )}
                    {activeSection.id === "education" && (
                      <EducationForm
                        data={resumeData.education}
                        onChange={(d) =>
                          setResumeData((p) => ({ ...p, education: d }))
                        }
                      />
                    )}
                    {activeSection.id === "project" && (
                      <ProjectForm
                        data={resumeData.project}
                        onChange={(d) =>
                          setResumeData((p) => ({ ...p, project: d }))
                        }
                      />
                    )}
                    {activeSection.id === "skills" && (
                      <SkillsForm
                        data={resumeData.skills}
                        onChange={(d) =>
                          setResumeData((p) => ({ ...p, skills: d }))
                        }
                      />
                    )}
                  </div>
                </div>

                { }
                <div className="mt-8">
                  <button
                    onClick={async (e) => {
                      const btn = e.currentTarget;

                      if (btn.disabled) return;

                      try {
                        btn.disabled = true;

                        await toast.promise(saveResume(), {
                          loading: "Syncing...",
                          success: "Changes Saved",
                          error: "Save Failed",
                        });
                      } finally {
                        btn.disabled = false;
                      }
                    }}
                    className="group relative w-full py-4 rounded-2xl bg-white text-black overflow-hidden transition-all duration-500 hover:text-white disabled:opacity-60 disabled:cursor-not-allowed">
                    <div className="absolute inset-0 bg-linear-to-r from-[#9333ea] to-[#4f46e5] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />

                    <span className="relative z-10 text-[10px] font-bold tracking-[0.3em] uppercase">
                      Commit Changes
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          { }
          <div className="lg:col-span-7">
            <div className="sticky top-24 space-y-4">
              { }
              <div className="flex items-center justify-between bg-[#0f172a]/40 backdrop-blur-2xl border border-white/5 p-4 rounded-3xl">
                <div className="flex gap-4 px-2 items-center">
                  <div className="relative">
                    <div
                      className={`absolute inset-0 rounded-full blur-sm ${resumeData.public ? "bg-emerald-500" : "bg-slate-500"}`}
                    />
                    <div
                      className={`relative h-2.5 w-2.5 rounded-full border border-white/20 ${resumeData.public ? "bg-emerald-400" : "bg-slate-400"}`}
                    />
                  </div>
                  <span className="text-[10px] font-black tracking-widest uppercase text-white/50">
                    STATUS:{" "}
                    <span
                      className={
                        resumeData.public
                          ? "text-emerald-400"
                          : "text-slate-400"
                      }
                    >
                      {resumeData.public ? "LIVE" : "PRIVATE"}
                    </span>
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={changeResumeVisibilty}
                    className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-white transition-all"
                  >
                    {resumeData.public ? (
                      <EyeIcon size={18} />
                    ) : (
                      <EyeOffIcon size={18} />
                    )}
                  </button>
                  <button
                    onClick={handleShare}
                    className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-purple-400 transition-all"
                  >
                    <Share2Icon size={18} />
                  </button>
                  <button
                    onClick={downloadResume}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white text-black text-[10px] font-black tracking-widest uppercase hover:bg-emerald-500 hover:text-white transition-all"
                  >
                    <DownloadIcon size={14} /> EXPORT PDF
                  </button>
                </div>
              </div>

              { }
              <div className="rounded-[2.5rem] border border-white/10 bg-white p-2 shadow-2xl overflow-hidden shadow-purple-500/5">
                <div className="rounded-4xl overflow-hidden border border-slate-100">
                  <ResumePreview
                    data={resumeData}
                    template={resumeData.template}
                    accentColor={resumeData.accent_color}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
