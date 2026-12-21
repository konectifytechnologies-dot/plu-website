import { useDisclosure } from "@mantine/hooks"
import { useSearchParams } from "react-router";


export default function PageAction({page}){
    const [params] = useSearchParams();
    const siteid = params.get('siteid')
    const name = params.get('name');
    const [isOpen, handlers] = useDisclosure(false);
    const url = '/api/delete/page';
    const pageurl = `/site/site-page?siteid=${siteid}&page=${page.id}&name=${name}&pagename=${page.title}`


    /*const data = [

            {
                label:"Customize Page", 
                icon: Settings2,
                type: 'link',
                visible:true
            },
            {
                label:'Rename Page',
                type:'component',
                component:Editpage, 
                visible:true
            },
            {
                label:'Add dropdown',
                type:'component',
                component: AddPageDropdown,
                visible:!page.has_dropdown && page.type === 'main_page'
            },
            {
                label: 'Remove Dropdown',
                type:'component',
                component: RemoveDropdown,
                visible:page.has_dropdown && page.type === 'main_page'
            },
            {
                label:'Hide Page',
                type:'component',
                component: HidePage, 
                visible:true
            },
            /*{
                label:'Remove dropdown',
                type:'component',
                component: RemoveDropdown,
                visible:page.has_dropdown && page.type === 'main_page'
            }*

        
    ]*/
 
    return(
        <>
            
        </>
    )
}