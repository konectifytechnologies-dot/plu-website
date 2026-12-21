import DeleteElement from "../Forms/DeleteElement"
import SetSocialIcons from "../Forms/SetSocialIcons"
import AddSocialIcon from "../Forms/AddSocialIcon"
import TextEditorPopup from "./TextEditorPopUp"
import ChangeMediaElement from "./ChangeMediaElement"
import AddPictureToList from "../../Components/AddPictureToList"
import LinkSelector from "./LinkSelector"
import YouTubeEmbedDialog from "./YouTubeEmbedDialog"


export default function ElementAction({element}){

    const components = [ 
        { 
            display:true,
            Component:DeleteElement
        },
        {
            display:element.type === 'socialmediaicons' || element.type === 'logoList' || element.type === 'list',
            Component:SetSocialIcons
        },
        {
            display:element.type === 'socialmediaicons' || element.type === 'logoList' || element.type === 'list',
            Component:AddSocialIcon
        }, 
        {
            display:element.type === 'text' || element.type === 'content' || element.type === 'button',
            Component:TextEditorPopup
        },  
        {
            display:element.type === 'media' && element.data.filetype != 'pictureList', 
            Component:ChangeMediaElement  
        },
        {
            display:element.type === 'media' && element.data.filetype === 'pictureList',
            Component: AddPictureToList
        },
        {
            display:element.type === 'button',
            Component:element.data.variant === 'video_btn' ? YouTubeEmbedDialog  : LinkSelector
        }
    ]
    return( 
        <>
            <ul className="h-fit flex items-center rounded-xl bg-gray-50 text-slate-100 backdrop-blur-md gap-1 relative z-50 justify-normal px-2 py-1 border border-input w-fit  mb-2">
                {components.map((comp, index)=> {
                    const Component = comp.Component;
                    return(
                        <li key={index}>
                            {comp.display && <Component element={element} />}
                        </li>
                    )
                })} 
            </ul>
        </>
    )
} 