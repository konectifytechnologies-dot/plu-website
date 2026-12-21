import { Text } from "@mantine/core"
export default function AccountTitle({title,text}){
    return(
        
            <div className="border-b border-slate-200 py-2">
                <label className="text-xs font-semibold uppercase text-gray-900">{title}</label>
                <Text c="dimmed" size="sm">{text}</Text>
            </div>
     
    )
}