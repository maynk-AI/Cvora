import { Mail, Phone, MapPin, Link, Globe } from "lucide-react";

const ModernTemplate = ({ data, accentColor }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short"
        });
    };

    return (
        <div className="w-full max-w-4xl mx-auto bg-white text-gray-800 leading-snug print:w-[210mm] print:mx-0 overflow-hidden font-sans">

            { }
            <header className="p-10 text-white" style={{ backgroundColor: accentColor }}>
                <h1 className="text-4xl font-bold mb-1 tracking-tight uppercase break-words">
                    {data.personal_info?.full_name || "Your Name"}
                </h1>
                {data.personal_info?.profession && (
                    <p className="text-[14px] font-medium mb-4 opacity-90 tracking-wide break-words">
                        {data.personal_info.profession}
                    </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[13px] opacity-95">
                    {data.personal_info?.email && (
                        <div className="flex items-center gap-2 min-w-0">
                            <Mail className="size-4 opacity-80 flex-shrink-0" />
                            <span className="break-all">{data.personal_info.email}</span>
                        </div>
                    )}
                    {data.personal_info?.phone && (
                        <div className="flex items-center gap-2">
                            <Phone className="size-4 opacity-80 flex-shrink-0" />
                            <span>{data.personal_info.phone}</span>
                        </div>
                    )}
                    {data.personal_info?.location && (
                        <div className="flex items-center gap-2">
                            <MapPin className="size-4 opacity-80 flex-shrink-0" />
                            <span>{data.personal_info.location}</span>
                        </div>
                    )}
                    {data.personal_info?.linkedin && (
                        <div className="flex items-center gap-2 min-w-0">
                            <Link className="size-4 opacity-80 flex-shrink-0" />
                            <span className="break-all">{data.personal_info.linkedin}</span>
                        </div>
                    )}
                    {data.personal_info?.website && (
                        <div className="flex items-center gap-2 min-w-0">
                            <Globe className="size-4 opacity-80 flex-shrink-0" />
                            <span className="break-all">{data.personal_info.website}</span>
                        </div>
                    )}
                </div>
            </header>

            <div className="p-10">

                { }
                {data.professional_summary && (
                    <section className="mb-6 resume-section">
                        <h2 className="text-[15px] font-bold uppercase tracking-widest mb-3 pb-1 border-b-2" style={{ borderColor: accentColor, color: accentColor }}>
                            About Me
                        </h2>
                        <p className="text-[13px] text-gray-700 leading-relaxed text-justify break-words">
                            {data.professional_summary}
                        </p>
                    </section>
                )}

                { }
                {data.experience && data.experience.length > 0 && (
                    <section className="mb-6 resume-section">
                        <h2 className="text-[15px] font-bold uppercase tracking-widest mb-4 pb-1 border-b-2" style={{ borderColor: accentColor, color: accentColor }}>
                            Work Experience
                        </h2>
                        <div className="space-y-6">
                            {data.experience.map((exp, index) => (
                                <div key={index} className="relative pl-6 border-l-2" style={{ borderLeftColor: accentColor }}>
                                    <div className="flex justify-between items-start gap-3">
                                        <div className="min-w-0">
                                            <h3 className="text-[15px] font-bold text-gray-900 break-words">{exp.position}</h3>
                                            <p className="text-[13px] font-bold mb-2 uppercase tracking-wide break-words" style={{ color: accentColor }}>
                                                {exp.company}
                                            </p>
                                        </div>
                                        <div className="text-[11px] font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded uppercase tracking-wider whitespace-nowrap flex-shrink-0">
                                            {formatDate(exp.start_date)} — {exp.is_current ? "Present" : formatDate(exp.end_date)}
                                        </div>
                                    </div>
                                    {exp.description && (
                                        <ul className="space-y-1">
                                            {exp.description.split("\n").filter(Boolean).map((line, i) => (
                                                <li key={i} className="text-[12.5px] text-gray-700 leading-relaxed break-words">
                                                    {line}
                                                </li>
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
                    <section className="mb-6 resume-section">
                        <h2 className="text-[15px] font-bold uppercase tracking-widest mb-4 pb-1 border-b-2" style={{ borderColor: accentColor, color: accentColor }}>
                            Featured Projects
                        </h2>
                        <div className="space-y-4">
                            {data.project.map((p, index) => (
                                <div key={index} className="relative pl-6 border-l-2 border-gray-200">
                                    <h3 className="text-[14px] font-bold text-gray-900 break-words">{p.name}</h3>
                                    {p.type && (
                                        <p className="text-[11px] font-medium mb-1" style={{ color: accentColor }}>
                                            {p.type}
                                        </p>
                                    )}
                                    {p.description && (
                                        <ul className="space-y-1">
                                            {p.description.split("\n").filter(Boolean).map((line, i) => (
                                                <li key={i} className="text-[12.5px] text-gray-700 leading-snug break-words">
                                                    {line}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                { }
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 resume-section">
                    { }
                    {data.education && data.education.length > 0 && (
                        <section>
                            <h2 className="text-[15px] font-bold uppercase tracking-widest mb-4 pb-1 border-b-2" style={{ borderColor: accentColor, color: accentColor }}>
                                Education
                            </h2>
                            <div className="space-y-4">
                                {data.education.map((edu, index) => (
                                    <div key={index}>
                                        <div className="flex justify-between items-baseline gap-2">
                                            <h3 className="text-[13px] font-bold text-gray-900 leading-tight min-w-0 break-words">
                                                {edu.degree}{edu.field ? ` in ${edu.field}` : ""}
                                            </h3>
                                            <span className="text-[10px] text-gray-500 font-bold whitespace-nowrap flex-shrink-0">
                                                {formatDate(edu.graduation_date)}
                                            </span>
                                        </div>
                                        <p className="text-[12px] font-medium text-gray-700 break-words">{edu.institution}</p>
                                        {edu.gpa && (
                                            <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mt-1">
                                                Result: {edu.gpa} CGPA
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    { }
                    {data.skills && data.skills.length > 0 && (
                        <section>
                            <h2 className="text-[15px] font-bold uppercase tracking-widest mb-4 pb-1 border-b-2" style={{ borderColor: accentColor, color: accentColor }}>
                                Expertise
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((skill, index) => (
                                    <span
                                        key={index}
                                        className="px-3 py-1 text-[11px] font-bold text-white rounded-md shadow-sm"
                                        style={{ backgroundColor: accentColor }}
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ModernTemplate;