import { useRef, useState } from "react";
import Image from "next/image";




export default function SelectImage({file, setFile, label, text, width, height, type}){
    const fileInputRef = useRef(null);
    const filetype = type ? type : 'picture';
    const handleChange = (event) => {
        const img = event.target.files[0];
        if(!img){return}
        setFile({file:img, imageUrl:URL.createObjectURL(img)});
    };

    const handleButtonClick = () => {
        //console.log('clicked');
        fileInputRef.current.click();
    };


    return(
        <>
            <div className="py-2">
                {filetype === 'picture' &&
                    <>
                        {file.imageUrl &&   <Image src={file.imageUrl} alt={label} width={width ? width : 400} height={height ? height : 400} />}
                    </> 
                }
                <div className="py-2">
                    <div>
                        <label for="image" class="block text-sm text-gray-500 dark:text-gray-300">{label}</label>
                        <input type="file" accept="image/*" onChange={handleChange} ref={fileInputRef}  class="block w-full px-3 py-3 mt-2 text-sm text-gray-600 bg-white border border-slate-200 rounded-lg file:bg-slate-200 file:text-blue-900 file:text-sm file:px-4 file:py-1 file:border-none file:rounded-full dark:file:bg-gray-800 dark:file:text-gray-200 dark:text-gray-300 placeholder-gray-400/70 dark:placeholder-gray-500 focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-40 dark:border-gray-600 dark:bg-gray-900 dark:focus:border-blue-300" />
                    </div>
                </div>
            </div>
        </>
    )
}
