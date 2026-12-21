

export default function ColorPalleteCard({colors}){
    return(
        <>
           
            <div className='h-[100px] w-full rounded-xl overflow-hidden shadow-lg bg-card font-sans flex flex-col'>
                <div className="flex h-[86%] w-full">
                    {colors.map((color, i) => (
                        <div
                            key={`${color}-${i}`}
                            className="group h-full flex-1 flex items-center justify-center text-white font-semibold tracking-wider transition-all duration-200 ease-in-out hover:flex-[2]"
                            style={{ backgroundColor: `${color}` }}
                        >
                            <span className="px-1 text-white text-sm">
                                {color.toUpperCase()}
                            </span>
                        </div>
                    ))}
                    
                </div>
            </div>
          
        </>
    )
}