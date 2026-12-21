import { useSetState } from "@mantine/hooks";

export default function AddFile({file, setFile}){
    const handleChange = (event) => {
        const file = event.target.files[0];
        if(!file){return}
        setFile({file, imageUrl:null, name:file.name});
    };
    

    return(
        <>
            <div>
                {file.name && <small className="text-sm text-slate-600">{file.name}</small>}
                <label for="image" className="block text-sm text-gray-500">Select File</label>
                <input type="file" placeholder={file.name ? file.name : ''} onChange={handleChange} className="block w-full px-3 py-2 mt-2 text-sm text-gray-600 bg-white border border-slate-200 rounded-lg file:bg-gray-200 file:text-gray-700 file:text-sm file:px-4 file:py-1 file:border-none file:rounded-full  placeholder-gray-400/70 focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-40" />
            </div>
        </>
    )
}