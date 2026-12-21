

export default function LargeEmptyBanner({title, text}){
    return(
        <>
            <div className="mx-auto text-center">
                <div className="mx-auto flex justify-center items-center"><img src="/empty.png" alt="empty" width={300} height={300} /></div>

                <h6 className="text-lg font-semibold uppercase text-gray-900">{title}</h6>
                <p className="text-base font-medium">{text}</p>
            </div>
        </>
    )
}