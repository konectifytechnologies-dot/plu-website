import iconMap from "@/lib/socialicons"
export default function RenderIcon({icon}){
    const IconComponent = iconMap[icon]
    return <IconComponent stroke={1.2} size={32} />
}