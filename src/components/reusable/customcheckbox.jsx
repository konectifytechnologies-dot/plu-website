import { useState } from "react";

export default function CustomCheckBox({color,borderColor,onChange}) {
  const [checked, setChecked] = useState(false);

  const handleToggle = () => {
    setChecked(prev => {
      const newState = !prev;
      onChange?.(newState);
      return newState;
    });
  };

  return (
    
      <div
        className="w-5 h-5 rounded border flex items-center justify-center transition-all duration-200"
        style={{
          borderColor: borderColor || color,
          backgroundColor: checked ? color : 'transparent',
        }}
      >
        {checked && (
          <svg
            className="w-3 h-3 text-white"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          >
            <path d="M5 10l4 4L15 7" />
          </svg>
        )}
      </div>
   
  );
}