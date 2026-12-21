import {  Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger, } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useRef, useState } from 'react';
import { useRouter } from "next/router";
import { useQuery } from "@tanstack/react-query";
import { useDisclosure } from "@mantine/hooks";
import { Skeleton } from "@/components/ui/skeleton";

import ChangeImage from "../Components/ChangeImage";
import { IconPhoto } from "@tabler/icons-react";
import Notiflix from "notiflix";
import Submitbtn from "@/components/reusable/submitbtn";
import { IconX } from "@tabler/icons-react";
import axios from "@/lib/axios";
    
    const placesAutocomplete = async({queryKey}) => {
        try{
            const [_key, {input}] = queryKey;
            const url = `/api/google?input=${input}`;
            const res = await fetch(url);
            const data = res.json();
            return data;
    
        }catch(error){
            console.log(error);
        }
    }


export default function AddLocation({section}){
    const router = useRouter();
    const {siteid} = router.query;
    const inputRef = useRef(null);
    const [placeInfo, setPlaceInfo] = useState(null);
    const [file, setFile] = useState(null);
    const [input, setInput] = useState(null)
    const [loading, setLoading] = useState(false);

    const handleSelect = (img)=> {
        setFile(img.file_path)
    }

    const addlocation = async()=> {
        try{
            setLoading(true)
            const url = `/api/post/map-locations?id=${siteid}`;
            const params = {
                name:placeInfo.name,
                section_id:section.id,
                address:placeInfo.address,
                place_id:placeInfo.place_id,
                image: file ? file : '',
                location:placeInfo.location
            }
            const data = await axios.post(url, params);
            if(data.code === 3){
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
            }else{
                setLoading(false);
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                setFile(null)
                setPlaceInfo(null)
                setInput('')
            }
            

        }catch(error){
            console.log(error.message)
        }
    }
     
    return(
        <>
        <Dialog>
            <DialogTrigger asChild>
                <Button >Add Location</Button>
            </DialogTrigger>
            <DialogContent className="flex flex-col gap-0 p-0 h-[50vh]">
                <DialogHeader className="contents space-y-0 text-left">
                <DialogTitle className="border-b px-6 py-4 text-base">
                    Add a Map Location
                </DialogTitle>
                <div className="overflow-y-auto h-[50vh]">
                    <DialogDescription asChild>
                    <div className="px-6 py-4">
                        <PlacesCommand setPlaceInfo={setPlaceInfo} input={input} setInput={setInput} />
                        <div className="py-4">
                            {file && <img src={file} className="w-48" />}
                            <ChangeImage handleSelect={handleSelect}>
                                <Button><IconPhoto />Upload a Picture (optional)</Button>
                            </ChangeImage>
                        </div>
                        
                        <Submitbtn text="Add Location" type="button" btnfn={addlocation} loading={loading} />
                    </div>
                    </DialogDescription>
                    <DialogFooter className="px-6 pb-6 sm:justify-start">
                    
                    </DialogFooter>
                </div>
                </DialogHeader>
            </DialogContent>
        </Dialog>
        </>
    )
}

export const PlacesCommand = ({input, setInput, setPlaceInfo})=> {
    const [opened, handlers] = useDisclosure(false);
    //const [location, setLocation] = useState(null)
    

    const {data:places, isPending, isLoading, isError, error} = useQuery({
            queryKey:['pages', {input}], 
            queryFn:placesAutocomplete,
    });
    const handleChange = (e) => {
        if(!input || input.length < 1){
            handlers.toggle()
        }
        const value = e.target.value;
        setInput(value);
       // Show dropdown if there's input
        // Trigger your fetch here (if not using debounce)
      };
    
      const handleSelectPlace = (place) => {
        setPlaceInfo(place);
        setInput(`${place.name} - ${place.address}`);
        handlers.toggle(); // Hide dropdown
      };

    return(
        <>
        <div className="relative w-full">
            <div className="relative w-full">
                <input
                    type="text"
                    className="p-2 pr-8 border border-gray-300 rounded-md w-full"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onClick={() => handlers.toggle()}
                    placeholder="Start typing a location"
                />
                {input && (
                    <button
                    type="button"
                    onClick={() => setInput("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                        <IconX stroke={1.2}/>
                    </button>
                )}
            </div>

            {opened &&  (
                <div className="absolute z-10 mt-1 w-full max-h-60 overflow-y-auto border border-gray-300 bg-white rounded-md shadow-md">
                    {isLoading && (
                        <div className="px-4">
                            {Array(15)
                                .fill(0)
                                .map((_, index) => (
                                <Skeleton key={index} className="h-4 w-full my-2" />
                            ))}
                        </div>
                    )}
                    {places && !places.error && (
                        <div>
                            {places.map((place, index) => (
                                <button
                                    key={index}
                                    className="w-full px-4 py-2 text-left hover:bg-gray-100"
                                    onClick={() => handleSelectPlace(place)}
                                >
                                    {place.name} — {place.address}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
        </>
    )
}