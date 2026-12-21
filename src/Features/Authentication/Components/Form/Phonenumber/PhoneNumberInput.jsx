
export default function PhoneNumberInput({code, handleChange}){
    return(
        <>
            <div className="relative flex items-center">
                <span className="absolute px-2">
                    {code}
                </span>
                <input type="email" id="number" onChange={handleChange}  class="block w-full pl-14 outline-none h-10  text-gray-700 placeholder-gray-400/70  border border-slate-200 rounded-lg" />
            </div>
        </>
    )
}