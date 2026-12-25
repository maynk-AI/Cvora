import { Mail, Phone, MapPin, Link, Globe } from "lucide-react";

const MinimalImageTemplate = ({ data, accentColor }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
        });
    };

    return (
        <div className="max-w-5xl mx-auto bg-white text-zinc-800 overflow-hidden">
            <div className="grid grid-cols-3">

                { }
                <div className="col-span-1 py-10 flex items-center justify-center">
                    {data.personal_info?.image && typeof data.personal_info.image === "string" ? (
                        <img src={data.personal_info.image} alt="Profile" className="w-32 h-32 object-cover rounded-full mx-auto" style={{ background: accentColor + "70" }} />
                    ) : data.personal_info?.image && typeof data.personal_info.image === "object" ? (
                        <img src={URL.createObjectURL(data.personal_info.image)} alt="Profile" className="w-32 h-32 object-cover rounded-full mx-auto" />
                    ) : (
                        <div className="w-32 h-32 rounded-full mx-auto flex items-center justify-center text-3xl font-bold text-white" style={{ background: accentColor + "70" }}>
                            {data.personal_info?.full_name?.[0] || "?"}
                        </div>
                    )}
                </div>

                { }
                <div className="col-span-2 flex flex-col justify-center py-10 px-8 min-w-0">
                    <h1 className="text-4xl font-bold text-zinc-700 tracking-widest break-words">
                        {data.personal_info?.full_name || "Your Name"}
                    </h1>
                    {data.personal_info?.profession && (
                        <p className="uppercase text-zinc-500 font-medium text-sm tracking-widest mt-1 break-words">
                            {data.personal_info.profession}
                        </p>
                    )}
                </div>

                { }
                <aside className="col-span-1 border-r border-zinc-400 p-6 pt-0 min-w-0">

                    { }
                    <section className="mb-8">
                        <h2 className="text-sm font-semibold tracking-widest text-zinc-600 mb-3">CONTACT</h2>
                        <div className="space-y-2 text-sm">
                            {data.personal_info?.phone && (
                                <div className="flex items-center gap-2">
                                    <Phone size={14} style={{ color: accentColor }} className="flex-shrink-0" />
                                    <span className="break-all">{data.personal_info.phone}</span>
                                </div>
                            )}
                            {data.personal_info?.email && (
                                <div className="flex items-center gap-2">
                                    <Mail size={14} style={{ color: accentColor }} className="flex-shrink-0" />
                                    <span className="break-all">{data.personal_info.email}</span>
                                </div>
                            )}
                            {data.personal_info?.location && (
                                <div className="flex items-center gap-2">
                                    <MapPin size={14} style={{ color: accentColor }} className="flex-shrink-0" />
                                    <span className="break-words">{data.personal_info.location}</span>
                                </div>
                            )}
                            {data.personal_info?.linkedin && (
                                <div className="flex items-center gap-2">
                                    <Link size={14} style={{ color: accentColor }} className="flex-shrink-0" />
                                    <span className="break-all">{data.personal_info.linkedin}</span>
                                </div>
                            )}
                            {data.personal_info?.website && (
                                <div className="flex items-center gap-2">
                                    <Globe size={14} style={{ color: accentColor }} className="flex-shrink-0" />
                                    <span className="break-all">{data.personal_info.website}</span>
                                </div>
                            )}
                        </div>
                    </section>

                    { }
                    {data.education && data.education.length > 0 && (
                        <section className="mb-8">
                            <h2 className="text-sm font-semibold tracking-widest text-zinc-600 mb-3">EDUCATION</h2>
                            <div className="space-y-4 text-sm">
                                {data.education.map((edu, index) => (
                                    <div key={index}>
                                        <p className="font-semibold uppercase break-words">
                                            {edu.degree}{edu.field ? ` in ${edu.field}` : ""}
                                        </p>
                                        <p className="text-zinc-600 break-words">{edu.institution}</p>
                                        {edu.gpa && <p className="text-xs text-zinc-500">GPA: {edu.gpa}</p>}
                                        <p className="text-xs text-zinc-500">{formatDate(edu.graduation_date)}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    { }
                    {data.skills && data.skills.length > 0 && (
                        <section>
                            <h2 className="text-sm font-semibold tracking-widest text-zinc-600 mb-3">SKILLS</h2>
                            <ul className="space-y-1 text-sm">
                                {data.skills.map((skill, index) => (
                                    <li key={index} className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full inline-block flex-shrink-0" style={{ background: accentColor }} />
                                        <span className="break-words">{skill}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}
                </aside>

                { }
                <main className="col-span-2 p-8 pt-0 min-w-0">

                    { }
                    {data.professional_summary && (
                        <section className="mb-8">
                            <h2 className="text-sm font-semibold tracking-widest mb-3" style={{ color: accentColor }}>SUMMARY</h2>
                            <p className="text-sm text-zinc-700 leading-relaxed break-words">
                                {data.professional_summary}
                            </p>
                        </section>
                    )}

                    { }
                    {data.experience && data.experience.length > 0 && (
                        <section className="mb-8">
                            <h2 className="text-sm font-semibold tracking-widest mb-4" style={{ color: accentColor }}>EXPERIENCE</h2>
                            <div className="space-y-6">
                                {data.experience.map((exp, index) => (
                                    <div key={index}>
                                        <div className="flex justify-between items-center gap-2">
                                            <h3 className="font-semibold text-zinc-900 min-w-0 break-words">{exp.position}</h3>
                                            <span className="text-xs text-zinc-500 whitespace-nowrap flex-shrink-0">
                                                {formatDate(exp.start_date)} — {exp.is_current ? "Present" : formatDate(exp.end_date)}
                                            </span>
                                        </div>
                                        <p className="text-sm mb-2 break-words" style={{ color: accentColor }}>
                                            {exp.company}
                                        </p>
                                        {exp.description && (
                                            <ul className="list-disc list-inside text-sm text-zinc-700 leading-relaxed space-y-1">
                                                {exp.description.split("\n").filter(Boolean).map((line, i) => (
                                                    <li key={i} className="break-words">{line}</li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    { }
                    {data.project && data.project.length > 0 && (
                        <section>
                            <h2 className="text-sm uppercase tracking-widest font-semibold mb-3" style={{ color: accentColor }}>PROJECTS</h2>
                            <div className="space-y-4">
                                {data.project.map((project, index) => (
                                    <div key={index}>
                                        <h3 className="text-md font-medium text-zinc-800 break-words">{project.name}</h3>
                                        {project.type && (
                                            <p className="text-sm mb-1" style={{ color: accentColor }}>{project.type}</p>
                                        )}
                                        {project.description && (
                                            <ul className="list-disc list-inside text-sm text-zinc-700 space-y-1">
                                                {project.description.split("\n").filter(Boolean).map((line, i) => (
                                                    <li key={i} className="break-words">{line}</li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </main>
            </div>
        </div>
    );
};

export default MinimalImageTemplate;