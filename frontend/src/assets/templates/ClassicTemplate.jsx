import { Mail, Phone, MapPin, Link as LinkIcon, Globe } from "lucide-react";

const ClassicTemplate = ({ data, accentColor }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    return new Date(year, month - 1).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white text-gray-800 leading-normal font-sans overflow-hidden">

      { }
      <header className="px-8 py-6" style={{ backgroundColor: accentColor }}>
        <h1 className="text-[28px] font-black text-white uppercase tracking-wide mb-1 ">
          {data.personal_info?.full_name || "Your Name"}
        </h1>
        {data.personal_info?.profession && (
          <p className="text-[13px] text-white/80 mb-3 tracking-widest uppercase">
            {data.personal_info.profession}
          </p>
        )}
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11.5px] text-white/85">
          {data.personal_info?.email && (
            <div className="flex items-center gap-1.5 min-w-0">
              <Mail size={12} className="shrink-0" />
              <span className="truncate">{data.personal_info.email}</span>
            </div>
          )}
          {data.personal_info?.phone && (
            <div className="flex items-center gap-1.5">
              <Phone size={12} className="shrink-0" />
              <span>{data.personal_info.phone}</span>
            </div>
          )}
          {data.personal_info?.location && (
            <div className="flex items-center gap-1.5">
              <MapPin size={12} className="shrink-0" />
              <span>{data.personal_info.location}</span>
            </div>
          )}
          {data.personal_info?.linkedin && (
            <div className="flex items-center gap-1.5 min-w-0">
              <LinkIcon size={12} className="shrink-0" />
              <span className="truncate">{data.personal_info.linkedin}</span>
            </div>
          )}
          {data.personal_info?.website && (
            <div className="flex items-center gap-1.5 min-w-0">
              <Globe size={12} className="shrink-0" />
              <span className="truncate">{data.personal_info.website}</span>
            </div>
          )}
        </div>
      </header>

      { }
      <div className="px-8 py-6 space-y-5">

        { }
        {data.professional_summary && (
          <section>
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-[10.5px] font-black uppercase tracking-[0.2em] whitespace-nowrap" style={{ color: accentColor }}>
                Summary
              </h2>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <p className="text-[12.5px] text-gray-600 leading-relaxed wrap-break-word overflow-wrap-anywhere">
              {data.professional_summary}
            </p>
          </section>
        )}

        { }
        {data.skills?.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-[10.5px] font-black uppercase tracking-[0.2em] whitespace-nowrap" style={{ color: accentColor }}>
                Skills
              </h2>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, i) => (
                <span
                  key={i}
                  className="text-[11px] font-semibold px-3 py-1 rounded-full border"
                  style={{
                    color: accentColor,
                    borderColor: accentColor + "50",
                    backgroundColor: accentColor + "08",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        { }
        {data.project?.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-[10.5px] font-black uppercase tracking-[0.2em] whitespace-nowrap" style={{ color: accentColor }}>
                Projects
              </h2>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <div className="space-y-3">
              {data.project.map((proj, i) => (
                <div key={i} className="flex gap-3">
                  <div className="pt-1.5">
                    <div className="w-1.5 h-1.5 rounded-sm shrink-0" style={{ backgroundColor: accentColor + "70" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[13px] font-bold text-gray-900">{proj.name}</h3>
                    {proj.type && (
                      <p className="text-[11px] font-semibold mb-0.5" style={{ color: accentColor }}>
                        {proj.type}
                      </p>
                    )}
                    {proj.description && (
                      <p className="text-[11.5px] text-gray-600 leading-snug wrap-break-word">{proj.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        { }
        {data.education?.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-[10.5px] font-black uppercase tracking-[0.2em] whitespace-nowrap" style={{ color: accentColor }}>
                Education
              </h2>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <div className="space-y-3">
              {data.education.map((edu, i) => (
                <div key={i} className="flex justify-between items-start gap-4">
                  <div className="min-w-0">
                    <h3 className="text-[13px] font-bold text-gray-900 wrap-break-wordword">
                      {edu.degree}{edu.field ? ` in ${edu.field}` : ""}
                    </h3>
                    <p className="text-[12px] text-gray-500 font-medium mt-0.5">{edu.institution}</p>
                    {edu.gpa && (
                      <p className="text-[10.5px] font-bold uppercase tracking-wide mt-0.5" style={{ color: accentColor }}>
                        GPA: {edu.gpa}
                      </p>
                    )}
                  </div>
                  <span className="text-[10.5px] text-gray-400 font-semibold uppercase tracking-wide whitespace-nowrap shrink-0 mt-0.5">
                    {formatDate(edu.graduation_date)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        { }
        {data.experience?.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-[10.5px] font-black uppercase tracking-[0.2em] whitespace-nowrap" style={{ color: accentColor }}>
                Experience
              </h2>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <div className="space-y-4">
              {data.experience.map((exp, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center pt-1.5">
                    <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: accentColor }} />
                    {i !== data.experience.length - 1 && (
                      <div className="w-px flex-1 mt-1 bg-gray-200" />
                    )}
                  </div>
                  <div className="flex-1 pb-2 min-w-0">
                    <div className="flex justify-between items-baseline gap-2">
                      <h3 className="text-[13.5px] font-bold text-gray-900 truncate">{exp.position}</h3>
                      <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide whitespace-nowrap shrink-0">
                        {formatDate(exp.start_date)} — {exp.is_current ? "Present" : formatDate(exp.end_date)}
                      </span>
                    </div>
                    <p className="text-[12px] font-semibold mb-1" style={{ color: accentColor }}>
                      {exp.company}
                    </p>
                    {exp.description && (
                      <p className="text-[11.5px] text-gray-600 leading-relaxed wrap-break-word whitespace-pre-line">
                        {exp.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
};

export default ClassicTemplate;