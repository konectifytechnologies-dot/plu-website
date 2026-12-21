import { useState, useEffect } from "react";
import WebsiteFonts from "./WebsiteFonts";
import WebsiteColors from "./WebsiteColors";
import Websitename from "./Websitename";
import { websiteData } from "@/stores/websiteData";
import { useSnapshot } from "valtio";
import { IconArrowNarrowRight, IconArrowNarrowLeft } from "@tabler/icons-react";
import { Separator } from "@/components/ui/separator";
import Final from "./final";
import useQueryParams from "@/hooks/useSearchParams";
import WebsiteCategory from "./WebsiteCategories";
import AboutWebsite from "./AboutWebsite";




export default function CreateWebsiteMultiStepForm(){
    const snap = useSnapshot(websiteData)
    const data = snap?.data;
    const [loading, setLoading] = useState(false);
    const {params,updateParams, removeParams,} = useQueryParams();


    const steps = [
        {
            id:'website_name',
            title: 'Website Name',
            component: <Websitename />
        },
        {
            id:'website_category',
            title: 'Industry',
            component:<WebsiteCategory />
        },
        {
            id:'about_website',
            title: 'About Business',
            component:<AboutWebsite />
        },
        {
            id:'website_fonts',
            title:'Website Fonts',
            component: <WebsiteFonts />
        },
        {
            id:'website_colors', 
            title: 'Website Colors',
            component: <WebsiteColors />
        },
        {
            id:'Create Website',
            title:'Create Website',
            component: <Final />
        }
    ]
    
     const totalSteps = steps.length;
     const currentStep = steps.findIndex(
        (step) => step.id === params?.step
    );

    const safeCurrentStep =
        currentStep >= 0 ? currentStep : 0;

    const progress =
        ((safeCurrentStep + 1) / totalSteps) * 100;

     useEffect(() => {

        if (!params?.step) {

            updateParams({
                step: steps[0].id,
            });

        }

    }, []);

    const handleNext = () => {

        if (safeCurrentStep >= totalSteps - 1) {
            return;
        }

        const nextStep =
            steps[safeCurrentStep + 1];

        updateParams({
            step: nextStep.id,
        });

    };

    const handlePrevious = () => {

        if (safeCurrentStep <= 0) {
            return;
        }

        const previousStep =
            steps[safeCurrentStep - 1];

        updateParams({
            step: previousStep.id,
        });

    };
     
   
    return( 
        <>
        <div className="w-full max-w-xl bg-white rounded-xl shadow-sm border p-8">
            <div className="mb-8">
                <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                <div
                    className="h-full bg-secondary transition-all duration-300"
                    style={{ width: `${progress}%` }}
                />
                </div>
                <p className="mt-2 text-xs text-gray-500">
                    Step {safeCurrentStep  + 1} of {totalSteps}
                </p>
            </div>
            <div className="min-h-[280px]">
                {steps[safeCurrentStep]?.component}
            </div> 
            <Separator className="my-3" />
            <div className="flex justify-between mt-10">
                <button
                    disabled={safeCurrentStep === 0}
                    onClick={handlePrevious}
                    className="text-sm text-gray-500 border border-input px-6 h-10 rounded-md disabled:opacity-40 flex items-center gap-2"
                >
                    <IconArrowNarrowLeft /> <span>Back</span>
                </button>
                <button
                    onClick={handleNext}
                    disabled={safeCurrentStep === totalSteps - 1}
                    className="px-6 h-10 rounded-md bg-primary font-text text-white disabled:opacity-40 flex items-center gap-2"
                >
                    <span>Next</span> <IconArrowNarrowRight />
                </button>
             </div>
        </div>
        </>
    )
}

