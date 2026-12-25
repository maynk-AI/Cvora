import {
  FilePenLineIcon,
  LoaderCircle,
  PencilIcon,
  PlusIcon,
  TrashIcon,
  UploadCloudIcon,
  XIcon,
  Sparkles,
  ChevronRight,
  Clock,
  FileText,
  SearchAlert,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import api from "../configs/api";
import toast from "react-hot-toast";

const Dashboard = () => {
  const { user, token } = useSelector((state) => state.auth);
  const [allResumes, setAllResumes] = useState([]);
  const [showCreateResume, setShowCreateResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [title, setTitle] = useState("");
  const [resume, setResume] = useState(null);
  const [editResumeId, setEditResumeId] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const deleteResume = async (resumeId) => {
    const confirmed = window.confirm("Are you sure you want to delete this resume?");
    if (!confirmed) return;
    try {
      const { data } = await api.delete(`/api/resumes/delete/${resumeId}`, {
        headers: { Authorization: token },
      });
      setAllResumes((prev) => prev.filter((r) => r._id !== resumeId));
      toast.success(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  const createResume = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/api/resumes/create", { title }, { headers: { Authorization: token } });
      setAllResumes((prev) => [...prev, data.resume]);
      setTitle("");
      setShowCreateResume(false);
      navigate(`/app/builder/${data.resume._id}`);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  const editTitle = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.put("/api/resumes/update", { resumeId: editResumeId, resumeData: { title } }, { headers: { Authorization: token } });
      setAllResumes((prev) => prev.map((r) => (r._id === editResumeId ? { ...r, title } : r)));
      setTitle("");
      setEditResumeId("");
      toast.success(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  const uploadResume = async (e) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    if (!resume) {
      toast.error("Please select a PDF file");
      return;
    }

    const formData = new FormData();
    formData.append("file", resume);
    formData.append("title", title);

    const { data } = await api.post(
      "/api/ai/upload-resume",
      formData,
      {
        headers: { Authorization: token },
      }
    );


    setTitle("");
    setResume(null);
    setShowUploadResume(false);


    navigate(`/app/builder/${data.resumeId}`);

  } catch (error) {
    toast.error(error?.response?.data?.message || "Upload failed");
  } finally {
    setIsLoading(false);
  }
};
  useEffect(() => {
    const loadAllResumes = async () => {
      try {
        const { data } = await api.get("/api/users/resumes", { headers: { Authorization: token } });
        setAllResumes(data.resumes);
      } catch (error) {
        toast.error(error?.response?.data?.message);
      }
    };
    loadAllResumes();
  }, [token]);

  return (
    <div className="min-h-screen bg-[#070b14] text-white font-sans">
      <div className="max-w-7xl mx-auto px-6 py-12">

        { }
        <header className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-slate-100">
            Welcome, <span className="text-purple-500">{user?.name || "Innovator"}</span>
          </h1>
          <p className="text-slate-400 text-lg mt-2 font-medium">Select a resume to edit or create a new professional profile.</p>
        </header>

        { }
        <div className="flex flex-wrap gap-12 mb-16">
          <div className="flex flex-col items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05, rotate: 90 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCreateResume(true)}
              className="size-32 rounded-full bg-linear-to-br from-purple-500 to-indigo-600 p-0.5 shadow-[0_0_20px_rgba(168,85,247,0.4)] cursor-pointer group"
            >
              <div className="w-full h-full rounded-full bg-[#070b14] flex items-center justify-center group-hover:bg-transparent transition-colors duration-300">
                <PlusIcon className="size-10 text-white" />
              </div>
            </motion.button>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">New Resume</span>
          </div>

          <div className="flex flex-col items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowUploadResume(true)}
              className="size-32 rounded-full border-2 border-dashed border-slate-700 hover:border-indigo-500 flex items-center justify-center bg-white/5 transition-all cursor-pointer group"
            >
              <UploadCloudIcon className="size-10 text-slate-500 group-hover:text-indigo-400 transition-colors" />
            </motion.button>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">Import PDF</span>
          </div>
        </div>

        { }
        <div className="relative flex items-center gap-4 mb-12">
            <div className="h-px bg-slate-800 flex-1"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">Your Documents</span>
            <div className="h-px bg-slate-800 flex-1"></div>
        </div>

        { }
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-8">
          <AnimatePresence>
            {allResumes.map((resume) => (
              <motion.div
                key={resume._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="group relative flex flex-col items-center"
              >
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  onClick={() => navigate(`/app/builder/${resume._id}`)}
                  className="size-32 rounded-3xl bg-linear-to-b from-slate-800/40 to-slate-900/60 border border-slate-800 flex flex-col items-center justify-center relative cursor-pointer overflow-hidden group-hover:border-purple-500/50 transition-all shadow-xl px-2"
                >
                  <FileText className="size-8 text-purple-400 group-hover:scale-110 transition-transform mb-5" />

                  { }
                  <p className="text-[10px] font-bold text-slate-200 truncate w-full text-center group-hover:text-purple-400 transition-colors">
                    {resume.title}
                  </p>

                  <div className="absolute top-2 right-2 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 ">
                    <button
                        onClick={(e) => { e.stopPropagation(); setEditResumeId(resume._id); setTitle(resume.title); }}
                        className="p-1.5 bg-slate-950/80 hover:bg-indigo-600 rounded-lg text-slate-300 transition-colors shadow-lg"
                    >
                        <PencilIcon size={12} />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); deleteResume(resume._id); }}
                        className="p-1.5 bg-slate-950/80 hover:bg-red-600 rounded-lg text-slate-300 transition-colors shadow-lg"
                    >
                        <TrashIcon size={12} />
                    </button>
                  </div>
                </motion.div>

                { }
                <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter mt-3 text-center">
                  {new Date(resume.updatedAt).toLocaleDateString()}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {allResumes.length === 0 && (
          <div className="mt-10 text-center py-20 border border-dashed border-slate-800/50 rounded-[40px] bg-white/[0.01]">
            <SearchAlert className="mx-auto text-slate-800 size-12 mb-4" />
            <p className="text-slate-600 text-sm font-bold uppercase tracking-widest">No resumes found</p>
          </div>
        )}
      </div>

      { }
      <AnimatePresence>
        {(showCreateResume || showUploadResume || editResumeId) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-100 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-[#0f172a] border border-white/5 w-full max-w-sm rounded-[32px] p-8 shadow-2xl relative"
            >
              <button
                onClick={() => { setShowCreateResume(false); setShowUploadResume(false); setEditResumeId(""); setTitle(""); setResume(null); }}
                className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors p-2"
              >
                <XIcon size={20} />
              </button>

              <h2 className="text-2xl font-bold mb-8 text-white tracking-tight">
                {showCreateResume ? "New Resume" : showUploadResume ? "Import AI" : "Edit Title"}
              </h2>

              <form onSubmit={showCreateResume ? createResume : showUploadResume ? uploadResume : editTitle} className="space-y-6">
                <div>
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 block">Document Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Google Frontend Lead"
                    className="w-full bg-black/40 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-purple-600 transition-all placeholder:text-slate-700"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                {showUploadResume && (
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 block">Source File (PDF)</label>
                    <div className="relative border-2 border-dashed border-slate-800 rounded-2xl p-10 bg-black/20 hover:border-indigo-600/50 transition-all cursor-pointer text-center group">
                        <input
                            type="file"
                            className="absolute inset-0 opacity-0 cursor-pointer"
                            accept=".pdf"
                            onChange={(e) => setResume(e.target.files?.[0] || null)}
                        />
                        {resume ? (
                            <div className="flex flex-col items-center gap-3">
                                <FileText className="text-indigo-400 size-12" />
                                <p className="text-xs text-indigo-400 font-bold truncate max-w-55">{resume.name}</p>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-3">
                                <UploadCloudIcon className="text-slate-700 size-12 group-hover:text-indigo-500 transition-colors" />
                                <p className="text-xs text-slate-600 font-bold">Select source file</p>
                            </div>
                        )}
                    </div>
                  </div>
                )}

                <button
                  disabled={isLoading}
                  className="w-full py-5 bg-linear-to-r from-purple-600 to-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-lg shadow-purple-900/20"
                >
                  {isLoading && <LoaderCircle className="animate-spin size-5" />}
                  {isLoading ? "Analyzing..." : "Confirm"}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
