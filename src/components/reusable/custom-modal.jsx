// components/LargeModal.tsx
import { useEffect } from 'react';
import { IconX } from '@tabler/icons-react';

export default function CustomModal({ isOpen, title=null, text=null, onClose, children }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center overflow-scroll justify-center bg-slate-500/40 bg-opacity-20">
      <div
        className="relative w-full max-w-5xl p-8 bg-white rounded-lg shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div>
            <h6 className='font-bold font-figtree text-lg'>{title}</h6>
            <p className='font-figtree text-sm font-medium'>{text}</p>
          </div>
          <button
            onClick={onClose}
            className="absolute cursor-pointer top-4 bg-primary text-white w-10 h-10 grid place-items-center rounded-full right-4 text-gray-500 hover:text-black text-2xl"
          >
            <IconX stroke={1}/> 
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
