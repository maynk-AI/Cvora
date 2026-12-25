import React from "react";
import ModernTemplate from "../assets/templates/ModernTemplate";
import ClassicTemplate from "../assets/templates/ClassicTemplate";
import MinimalTemplate from "../assets/templates/MinimalTemplate";
import MinimalImageTemplate from "../assets/templates/MinimalImageTemplate";

const ResumePreview = ({ data, template, accentColor, classes = "" }) => {

  const renderTemplate = () => {
    switch (template) {
      case "modern":
        return <ModernTemplate data={data} accentColor={accentColor} />;
      case "classic":
        return <ClassicTemplate data={data} accentColor={accentColor} />;
      case "minimal":
        return <MinimalTemplate data={data} accentColor={accentColor} />;
      case "minimal-image":
        return <MinimalImageTemplate data={data} accentColor={accentColor} />;
      default:
        return <ModernTemplate data={data} accentColor={accentColor} />;
    }
  };

  return (
    <div className={`w-full bg-gray-100 print:bg-white ${classes}`}>

      <div
        id="resume-preview"
        className="w-full max-w-[210mm] min-h-[297mm] bg-white mx-auto border border-gray-200 shadow-lg print:shadow-none print:border-none"
      >
        {renderTemplate()}
      </div>

      <style>{`
        @page {
          size: A4;
          margin: 0;
        }

        @media print {

          html, body {
            margin: 0;
            padding: 0;
            width: 210mm;
            height: 297mm;
            overflow: hidden;
            background: white;
          }

          body * {
            visibility: hidden;
          }

          #resume-preview, #resume-preview * {
            visibility: visible;
          }

          #resume-preview {
            position: fixed;
            top: 0;
            left: 0;
            width: 210mm;
            height: 297mm;
            overflow: hidden;
            margin: 0;
            padding: 0;
            border: none;
            box-shadow: none;
            background: white;
            transform-origin: top left;
          }

          #resume-preview > div {
            padding: 12mm !important;
            height: 100%;
            overflow: hidden;
          }

          section, header, .resume-section {
            break-inside: avoid;
            page-break-inside: avoid;
          }

          * {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `}</style>
    </div>
  );
};

export default ResumePreview;