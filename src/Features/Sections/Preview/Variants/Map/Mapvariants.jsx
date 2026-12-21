import { useQuery, useQueryClient} from "@tanstack/react-query";
import TextElement from "../../Components/text-element";
import EditLocation from "./EditLocation";
import MapView from "./MapView";
import { PlacesCommand } from "@/Features/Sections/Editor/Forms/AddLocation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from "valtio";

const DynamicMaps = ({section})=> {
    const key = 'AIzaSyABVifsIYosaz0D5KTEjiXBqTTrIad3tps'
    const queryClient = useQueryClient()
    const {data:locations, isPending, isLoading, isError, error} = useQuery({
            queryKey:['MAP_LOCATIONS', {id:section.shop_id}], 
            queryFn:async()=> {
                const {data} = await axios.get(`/api/v2/locations/${section.shop_id}`)
            },
            initialData:()=>{
                return queryClient.getQueryData(['MAP_LOCATIONS', {id:section.shop_id}]);
            }
    });
    const variants = {
        MapOne,
    }
    if(section.section_variant === null){
        return <MapOne section={section} locations={locations} />
        
    }
    const RenderComponent = variants[section.section_variant];
        
    return (
        <>
            <Script
                src={`https://maps.googleapis.com/maps/api/js?key=${key}`}
                strategy="beforeInteractive"
            /> 
            <RenderComponent section={section} locations={locations} /> 
        </>
    )
}

const MapOne = ({section, locations})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const mapIcon = section.styles.icon;
    const [town, setTown] = useState('Nairobi');
    const [placeInfo, setPlaceInfo] = useState(null);
    const isDesktop = mediaquery === 'desktop'
   

    const handleClick = (place)=> {
        const param = {
            name:place.name,
            address:place.address,
            place_id:place.place_id,
            location:place.location
        }
        setPlaceInfo(param);
    }
    const {zoom, mapHeight, mobileMapHeight} = section.styles;
    return(
        <>
            
            <div>
                {textelements.map((element)=> (
                   <TextElement key={element.id} element={element} />
                ))} 
                <div>
                    {locations && <div className={cn("grid grid-cols-2 gap-2", isDesktop && 'grid-cols-6')}>
                        {locations.map((item, index)=> (
                            <button key={item.id} onClick={()=>handleClick(item)}>
                                <img src={item.image} className="w-48" />
                                <span className="py-2 font-text text-sm block">{item.name}-{item.address}</span>
                                <EditLocation {...item} />
                            </button>
                        ))}
                    </div>}
                </div>
                <div>
                    <div style={{background:textelements[0].styles.background}}>
                       <div className={cn("flex flex-col  py-2 px-2 gap-2 w-full", isDesktop && 'w-[50%] flex-row items-center')}>
                            <div className="md:flex-2">
                                <h2 
                                    className="text-sm uppercase"
                                    style={{
                                        fontFamily:`${textelements[0].styles.fontFamily}`, 
                                        color:`${textelements[0].styles.color}`,
                                        letterSpacing:`${textelements[0].styles.letterSpacing}px`
                                    }}
                                >
                                    Choose town
                                </h2>
                            </div>
                            <div className="md:flex-1">
                                <PlacesCommand input={town} setInput={setTown} setPlaceInfo={setPlaceInfo}/>
                            </div>
                       </div>
                    </div>
                    {locations && <MapView locations={locations} mapIcon={mapIcon} placeInfo={placeInfo} zoom={zoom}  mapHeight={mapHeight} mobileMapHeight={mobileMapHeight} /> }
                </div>         
            </div>
        </>
    )
}


export default DynamicMaps