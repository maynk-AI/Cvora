import React, { useState, useRef, useEffect } from "react";

import { Palette, Check } from "lucide-react";

const ColorPicker = ({ selectedColor, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const ref = useRef();

  const colors = [
    { name: "Classic Blue", value: "#2563EB" },

    { name: "Navy", value: "#1E3A8A" },

    { name: "Slate Gray", value: "#475569" },

    { name: "Emerald", value: "#059669" },

    { name: "Teal", value: "#0F766E" },

    { name: "Indigo", value: "#4338CA" },

    { name: "Charcoal", value: "#374151" },

    { name: "Graphite", value: "#1F2937" },

    { name: "Burgundy", value: "#9F1239" },

    { name: "Amber", value: "#B45309" },

    { name: "Black", value: "#000000" },
  ];



  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClick);

    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative inline-block">
      { }

      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 text-sm text-purple-600 bg-linear-to-br from-purple-50 to-purple-100 ring-1 ring-purple-300 hover:ring-purple-400 px-3 py-2 rounded-lg transition-all">
        <Palette size={16} />

        <span>Accent Color</span>
      </button>

      { }

      {isOpen && (
        <div
          className="absolute top-full left-0 mt-3 z-50

w-64 p-3 rounded-xl

bg-white/95 backdrop-blur-md

border border-gray-200 shadow-lg

grid grid-cols-4 gap-3"
        >
          {colors.map((color) => {
            const isSelected = selectedColor === color.value;

            return (
              <div
                key={color.value}
                className="flex flex-col items-center cursor-pointer group"
                onClick={() => {
                  onChange(color.value);

                  setIsOpen(false);
                }}
              >
                { }

                <div
                  className={`relative w-12 h-12 rounded-full transition-all

border ${
                    isSelected
                      ? "border-black scale-105"
                      : "border-transparent group-hover:border-black/30"
                  }`}
                  style={{ backgroundColor: color.value }}
                >
                  { }

                  {isSelected && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Check
                        className={`size-5 ${
                          color.value === "#000000"
                            ? "text-white"
                            : "text-white drop-shadow"
                        }`}
                      />
                    </div>
                  )}
                </div>

                { }

                <p className="text-[10px] text-center mt-1 text-gray-600 leading-tight">
                  {color.name}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ColorPicker;
