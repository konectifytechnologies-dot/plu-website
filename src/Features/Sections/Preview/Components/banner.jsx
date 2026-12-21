import DynamicBanner from "../Variants/Pagebanner/Bannervariants";

export default function Banner({section}){
    return(
        <>
            <div>
                <DynamicBanner variant={section.variant} section={section} />
            </div>
        </>
    )
}