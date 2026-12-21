import { memo } from "react";
import { IconMinus, IconPlus } from "@tabler/icons-react";

const NumericField = memo(function NumericField({title, value, onChange, onInc, onDec, step = 1, min=0, max=512, suffix='px'}){
    const els = title.split(',');
    return(
        <>
        <div className="grid grid-cols-2 items-center">
            <label className="font-text flex flex-col text-xs font-medium text-primary">
                {els.map((el, index)=> (
                    <span key={index}>{el}</span>
                ))}
            </label>

            <div className="flex items-center bg-white-light rounded-lg px-3 py-2 w-full shadow-sm">
                <button
                type="button"
                onClick={onDec}
                disabled={false}
                className="grid place-items-center hover:bg-white disabled:opacity-50"
                aria-label={`Decrease ${title}`}
                >
                <IconMinus size={18} className="text-primary" />
                </button>

                <input
                type="number"
                inputMode="numeric"
                step={step}
                min={min}
                max={max}
                value={value}
                onChange={(e) => onChange(Number(e.currentTarget.value))}
                className="w-16 font-text text-medium text-center text-sm mx-auto outline-none border-none bg-transparent"
                aria-label={`${title} value`}
                />

                

                <button
                type="button"
                onClick={onInc}
                disabled={false}
                className="ml-auto grid place-items-center hover:bg-white disabled:opacity-50"
                aria-label={`Increase ${title}`}
                >
                <IconPlus size={18} className="text-primary" />
                </button>
            </div>
        </div>
        </>
    )
})

export default NumericField