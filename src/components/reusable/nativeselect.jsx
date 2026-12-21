export default function NativeSelect({items=[], selected, setSelected, placeholder, onValueChange }){
    const handleValueChange = (e)=> {
        const value = e.target.value;
        const label = e.target.options[e.target.selectedIndex].getAttribute('data-label');
        setSelected(label)
        onValueChange(value)
    }

    return(
        <>
            <select 
                value={selected}
                onChange={handleValueChange}
                className="w-full block border border-input rounded-md bg-white shadow-sm py-2 px-4 font-text text-primary"
            >
                <option value="">{selected || placeholder}</option>
                {items.map((item, index)=> {
                    return(
                        <option key={index} value={item.value} data-label={item.label}>{item.label}</option>
                    )
                })}
            </select>
        </>
    )
}