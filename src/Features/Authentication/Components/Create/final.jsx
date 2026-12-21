
import { IconPlus } from '@tabler/icons-react';
import Notiflix from "notiflix";
import { slugify } from '@/lib/utilFns';
import { useWebsiteData } from "../../hooks/usePersistentWebsiteData";
import { readSessionStorageValue } from "@mantine/hooks";
import { useState } from "react";
import { Link } from 'react-router';
import { useSearchParams } from 'react-router';
import axios from '@/lib/axios';
import useQueryParams from '@/hooks/useSearchParams';



export default function Final(){
    const [url, setUrl] = useState(null);
    const [status, setStatus] = useState('idle')
    const variants = {
        idle:SetupWebsite,
        loading:LoadingState,
        error:ErrorComponent,
        success: SuccessState
    }

    if(!status){
        return <SetupWebsite setStatus={setStatus} url={url} setUrl={setUrl} />
    }
    const RenderComponent = variants[status];
    return <RenderComponent setStatus={setStatus} url={url} setUrl={setUrl}/>
  
}

const SetupWebsite = ({setStatus, setUrl, url})=> {
    const {params} = useQueryParams()
    const {store, removeValue} = useWebsiteData()
    const {data, pages, fonts, brandColors} = store;

    const createWebsite = async()=> {  
                try{
                    setStatus('loading')
                    const sendUrl = '/api/v2/create/website';
                    const sendParams = {
                        name:data.websitename,
                        category:data.categoryid,
                        domain_name:slugify(data.websitename) + '.disqav.com',
                        has_domain:false,
                        fonts:fonts,
                        brandcolors:brandColors,
                        logo: data.logo ? data.logo : 'https://assets.disqav.com/disqav/dummy-logo.svg',
                        template: params?.template ? params?.template : 'yTFqy46AQpDopT3w1d9Ai',
                        logoData:data.logoData ?? null,
                        version:params?.package,
                        description:data.about,
                        period:parseInt(params?.period)
                    }  
                    const {data:result} = await axios.post(sendUrl, sendParams);
                    console.log(result);
                    if(result.code === 3){
                        setStatus('error')
                        Notiflix.Notify.failure(`${result.error}`, {position:'center-top'})
                    }else{
                        const page = result.data.pages[0];
                        const url = `/editor?siteid=${result.data.id}&page=${page.id}&name=${result.data.name}&pagename=${page.slug}&editor=true`
                        setUrl(url)
                        setStatus('success')
                        //Notiflix.Notify.success(`${result.message} Redirecting you to payment`, {position:'center-top'})
                        removeValue() 
                    }
    
                }catch(error){
                    console.log(error.message)
                }
        
        }
    return(
        <>
            {<div className="flex flex-col items-center justify-center">
                <img src="/create-website.svg" width={250} height={250} />
                <div className="py-4 text-center">
                    <h2 className="font-figtree text-primary text-4xl font-medium">Final Step</h2>
                    <p className="mx-auto text-muted-foreground py-2 max-w-2xl font-sans text-base md:text-xl">Create your website</p>
                </div>
                <button
                    onClick={createWebsite}
                    className="px-6 h-16 rounded-md w-full bg-primary font-figtree text-lg text-white disabled:opacity-40 flex items-center justify-center gap-2"
                >
                    <IconPlus /><span>Create Website</span> 
                </button> 
            </div>}
        </>
    )
}

const LoadingState =()=> {
    return(
        <>
        <div className="text-center flex items-center flex-col justify-center space-y-6">
            <div className="py-4">
                <span id="loader"></span>
            </div>
            <h2 className="text-xl font-text font-semibold ">
                Creating your website…
            </h2>

            <p className="text-gray-500 font-text max-w-sm text-center">
                We are setting up your website pages, styles, and sections.
                This usually takes a few seconds.
            </p>
        </div>
        </>
    )
}



const SuccessState = ({url})=> {

  return (
    <>
    <div className="text-center space-y-6 overflow-hidden">
      {/* Confetti overlay */}

      <div className="relative z-10">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <span className="text-4xl">🎉</span>
        </div>

        <h2 className="text-2xl font-bold">Your website is live!</h2>

        <p className="text-gray-600 max-w-sm mx-auto">
          Your site has been successfully created.
        </p>
          <br />
        
      </div>
    </div>
    <div className="flex items-center flex-col justify-center">
        <Link
            to={url}
            className=" rounded-lg bg-primary px-24 py-4 text-white"
        >
            View website
        </Link>
    </div>
    </>
  );
}

const ErrorComponent = ()=> {
    return(
        <>
        </>
    )
}
