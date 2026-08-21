import React from 'react';

interface ProgressBarProps {
  currentSection: number;
  totalSections: number;
  onSelectSection?: (index: number) => void;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  currentSection,
  totalSections,
  onSelectSection,
}) => {
  const progressPercentage = Math.min(
    100,
    Math.max(0, ((currentSection - 1) / (totalSections - 1)) * 100)
  );

  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-3">
      {/* Top Gold Progress Track */}
      <div className="w-[2px] h-32 bg-white/10 rounded-full relative overflow-hidden">
        <div
          className="absolute top-0 left-0 w-full bg-gradient-to-b from-[#f3e5ab] via-[#d4af37] to-[#c88a8a] transition-all duration-700 ease-out shadow-[0_0_10px_#d4af37]"
          style={{ height: `${progressPercentage}%` }}
        />
      </div>

      {/* Section Dots */}
      <div className="flex flex-col items-center gap-2">
        {Array.from({ length: totalSections }).map((_, index) => {
          const sectionNum = index + 1;
          const isActive = currentSection === sectionNum;
          const isPassed = currentSection > sectionNum;

          return (
            <button
              key={index}
              onClick={() => onSelectSection && onSelectSection(sectionNum)}
              title={`Jump to section ${sectionNum}`}
              className={`group relative flex items-center justify-center transition-all duration-300 ${
                isActive ? 'scale-125' : 'scale-100 hover:scale-110'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'bg-[#d4af37] shadow-[0_0_12px_#d4af37] ring-4 ring-[#d4af37]/20'
                    : isPassed
                    ? 'bg-[#eae3d9]/60'
                    : 'bg-white/20'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};
