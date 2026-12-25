import React from "react";

const MinimalTemplate = ({ data, accentColor }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short"
        });
    };

    return (
        <div className="w-full max-w-4xl mx-auto p-10 bg-white text-gray-800 leading-snug print:w-[210mm] print:p-[15mm] print:mx-0 overflow-hidden font-sans">

            { }
            <header className="mb-8">
                <h1 className="text-3xl font-light mb-1 tracking-tight text-gray-900 break-words">
                    {data.personal_info?.full_name || "Your Name"}
                </h1>
                {data.personal_info?.profession && (
                    <p className="text-[13px] font-medium mb-3 break-words" style={{ color: accentColor }}>
                        {data.personal_info.profession}
                    </p>
                )}
                <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[12.5px] text-gray-500 font-medium">
                    {data.personal_info?.email && <span className="break-all">{data.personal_info.email}</span>}
                    {data.personal_info?.phone && <span>{data.personal_info.phone}</span>}
                    {data.personal_info?.location && <span>{data.personal_info.location}</span>}
                    {data.personal_info?.linkedin && <span className="break-all">{data.personal_info.linkedin}</span>}
                    {data.personal_info?.website && <span className="break-all">{data.personal_info.website}</span>}
                </div>
                <div className="h-0.5 w-12 mt-4" style={{ backgroundColor: accentColor }}></div>
            </header>

            { }
            {data.professional_summary && (
                <section className="mb-6 resume-section">
                    <p className="text-[13px] text-gray-700 leading-relaxed text-justify break-words">
                        {data.professional_summary}
                    </p>
                </section>
            )}

            { }
            {data.experience && data.experience.length > 0 && (
                <section className="mb-6 resume-section">
                    <h2 className="text-[11px] uppercase tracking-[0.2em] mb-4 font-bold" style={{ color: accentColor }}>
                        Experience
                    </h2>
                    <div className="space-y-5">
                        {data.experience.map((exp, index) => (
                            <div key={index}>
                                <div className="flex justify-between items-baseline gap-2">
                                    <h3 className="text-[14px] font-semibold text-gray-900 min-w-0 break-words">{exp.position}</h3>
                                    <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider whitespace-nowrap flex-shrink-0">
                                        {formatDate(exp.start_date)} — {exp.is_current ? "Present" : formatDate(exp.end_date)}
                                    </span>
                                </div>
                                <p className="text-[13px] font-medium mb-2 break-words" style={{ color: accentColor }}>
                                    {exp.company}
                                </p>
                                {exp.description && (
                                    <ul className="space-y-1">
                                        {exp.description.split("\n").filter(Boolean).map((line, i) => (
                                            <li key={i} className="text-[12.5px] text-gray-700 leading-normal break-words">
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
                    <h2 className="text-[11px] uppercase tracking-[0.2em] mb-4 font-bold" style={{ color: accentColor }}>
                        Projects
                    </h2>
                    <div className="space-y-4">
                        {data.project.map((proj, index) => (
                            <div key={index}>
                                <h3 className="text-[13px] font-semibold text-gray-900 break-words">{proj.name}</h3>
                                {proj.type && (
                                    <p className="text-[11px] font-medium mb-1" style={{ color: accentColor }}>
                                        {proj.type}
                                    </p>
                                )}
                                {proj.description && (
                                    <ul className="space-y-1">
                                        {proj.description.split("\n").filter(Boolean).map((line, i) => (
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 resume-section border-t border-gray-100 pt-6">

                { }
                {data.education && data.education.length > 0 && (
                    <section>
                        <h2 className="text-[11px] uppercase tracking-[0.2em] mb-4 font-bold" style={{ color: accentColor }}>
                            Education
                        </h2>
                        <div className="space-y-5">
                            {data.education.map((edu, index) => (
                                <div key={index}>
                                    <div className="flex justify-between items-baseline gap-2">
                                        <h3 className="text-[13px] font-semibold text-gray-900 min-w-0 break-words">
                                            {edu.degree}{edu.field ? ` in ${edu.field}` : ""}
                                        </h3>
                                        <span className="text-[10px] text-gray-500 font-bold uppercase whitespace-nowrap flex-shrink-0">
                                            {formatDate(edu.graduation_date)}
                                        </span>
                                    </div>
                                    <p className="text-[12px] text-gray-700 font-medium mt-0.5 break-words">
                                        {edu.institution}
                                    </p>
                                    {edu.gpa && (
                                        <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider font-semibold">
                                            Academic Standing: {edu.gpa} CGPA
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
                        <h2 className="text-[11px] uppercase tracking-[0.2em] mb-4 font-bold" style={{ color: accentColor }}>
                            Skills
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {data.skills.map((skill, index) => (
                                <span
                                    key={index}
                                    className="px-2.5 py-1 text-[11px] font-medium border rounded-sm"
                                    style={{
                                        borderColor: `${accentColor}33`,
                                        color: '#374151',
                                        backgroundColor: `${accentColor}08`
                                    }}
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default MinimalTemplate;