
const DynamicGallery = ({variant, pictures})=> {
    const variantComponents = {
            GalleryOne,
            GalleryTwo
    };
        if(variant === null){
            return <GalleryOne pictures={pictures} />
        }
        const RenderComponent = variantComponents[variant];
    
        return <RenderComponent pictures={pictures} />
}

const GalleryOne = ({pictures})=> {
    return(
        <>
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {pictures.map((pic=> (
                    <li key={pic.id} className="py-2">
                        <img src={pic.picture} width={400} height={400} className="w-full object-cover h-auto max-h-[20vh] min-h-[20vh]" />
                    </li>
                )))}

            </ul>
        </>
    )
}

const GalleryTwo = ({pictures})=> {
    return(
        <>
            <ul>
                
            </ul>
        </>
    )
}

export default DynamicGallery