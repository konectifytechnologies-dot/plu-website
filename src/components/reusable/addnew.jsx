import { Button } from "../ui/button"
import { IconPlus } from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks"
import { useEffect } from "react";
import { IconX } from '@tabler/icons-react';



export default function Addnew({children, title, text,}){
    const [opened, handlers] = useDisclosure(false);
    useEffect(() => {
        const handleEsc = (e) => {
          if (e.key === 'Escape') onclose();
        };
        document.addEventListener('keydown', handleEsc);
        return () => document.removeEventListener('keydown', handleEsc);
      }, [handlers]);

    return(
        <>
            <Button type="button" onClick={()=>handlers.toggle()}><IconPlus />{text}</Button>
            {opened && <div className="fixed inset-0 z-50 flex items-center overflow-scroll justify-center bg-slate-600/40 bg-opacity-50">
                  <div
                    className="relative w-full max-w-5xl p-8 bg-white rounded-lg shadow-lg"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={()=>handlers.toggle()}
                      className="absolute top-4 right-4 text-gray-500 hover:text-black text-2xl"
                    >
                      <IconX stroke={1}/> 
                    </button>
                    {children}
                  </div>
            </div>}
           
        </>
    )
}