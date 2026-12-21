import { useQuery } from "@tanstack/react-query"
import {Collapse, CloseButton, Input } from "@mantine/core"
import { useState, useEffect } from "react"
import { useDisclosure, useInputState } from "@mantine/hooks"
import links from "@/utils/globalinks"
import Listloader from "@/components/Loaders/Listloader"

async function fetchcountries(){
    try{
        const url = `/api/get/countries`;
        const res = await fetch(url);
        const countries = await res.json();
        return countries;

    }catch(error){
        return {error:error.message, code:3}
    }
}


export default function PhoneNumberDropdown({formik, code, setCode}){
    const [opened, {toggle}] = useDisclosure(false)
    const [country, setCountry] = useState('Kenya')
    const [query, setQuery] = useInputState('')

    const {data, isPending, isLoading, isError, error} = useQuery({queryKey:['countries'], queryFn:fetchcountries});
    const [countries, setCountries] = useState(false)
    

    useEffect(()=>{
        if(data){
            setCountries(data);
        }
    },[data])


    const handleClick = (option) => {
        setCountry(option.name)
        setCode(option.country_code)
        toggle()
    }

    const searchCountries = (text) => {
        try{

            const lowercaseText = text.toLowerCase();
            setQuery(lowercaseText)
            const results = data.filter(country=> country.name.toLowerCase().includes(lowercaseText));
            setCountries(results);

        }catch(error){
            console.log(error)
        }
    }

    const clearSearch = () => {
        try{
            setQuery('');
            setCountries(data);

        }catch(error){
            console.log(error);
        }
    }

    return(
        <>
            
                    <div className="grid grid-cols-3">
                        <div>
                            <button
                                className="bg-transparent border border-slate-200 text-sm relative  block  w-full text-neutral-600 rounded-md h-10 font-medium shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset]"
                                type="button"
                                onClick={toggle} 
                            >
                                {country ? country : "Select Country"}
                            </button>
                            <Collapse in={opened} >
                                <div className="relative w-48 mt-1 overflow-scroll h-48 border border-slate-200 rounded-md">
                                    <div className="sticky top-0 bg-white p-2">
                                        <Input
                                            placeholder="Search Country"
                                            value={query}
                                            onChange={(event)=>searchCountries(event.currentTarget.value)}
                                            rightSectionPointerEvents="all"
                                            rightSection={
                                                <CloseButton
                                                    aria-label="Clear input"
                                                    onClick={clearSearch}
                                                    style={{ display: country ? undefined : 'none' }}
                                                />
                                            }
                                        />
                                    </div>
                                    {isLoading && <Listloader />}
                                    {countries && <ul className="px-2">
                                        {countries.map((country)=>(
                                            <li key={country.id} className="font-medium font-text text-sm py-1" onClick={()=>handleClick(country)}>
                                                {country.name}
                                            </li>
                                        ))}
                                    </ul>}
                                </div>
                            </Collapse>
                        </div>
                        <div className="col-span-2">
                            <div className="relative flex items-center">
                                <span className="absolute px-2">{code}</span>
                                <input type="text" id="number" value={formik.values.number} {...formik.getFieldProps('number')}  class="block w-full pl-14 outline-none h-10  text-gray-700 placeholder-gray-400/70  border border-slate-200 rounded-lg" />
                            </div>
                        </div>
                    </div>          
               
        </>
    )
}