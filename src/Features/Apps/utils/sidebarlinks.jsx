
import { IconHome,IconLayoutDashboard, IconAlignBoxLeftBottom, IconAddressBook, IconMap, IconDoor, IconBuilding, IconFiles, IconLibraryPhoto, IconVideo, IconFileTypePdf , IconListDetails, IconNews, IconUsers, IconBookmark, IconCalendarEvent, IconLayoutGrid,IconLayoutGridRemove, IconList, IconHome2} from "@tabler/icons-react"
const sidebarlinks = {
    events: [
        {
            title:'Main Events Menu', 
            links:[
                {
                    label:'Home',
                    icon: IconHome,
                    link: '/events/dashboard'
                },
                {
                    label:'Categories',
                    icon:IconLayoutDashboard,
                    link: '/events/categories'
                },
                {
                    label:'Events',
                    icon:IconCalendarEvent,
                    link: '/events/events'
                },
            ]
        },
        {
            title:'For Tours',
            links:[
                {
                    label:'Destinations',
                    icon:IconMap,
                    link: '/events/destinations'
                },
            ]
        }
    ],
    blog:[
        {
            title:'Main  Menu', 
            links:[
                {
                    label:'Articles',
                    icon: IconNews,
                    link: '/blog/articles'
                },
                {
                    label:'Categories',
                    icon:IconListDetails ,
                    link: '/blog/categories'
                },
                {
                    label:'Authors',
                    icon:IconUsers ,
                    link: '/blog/authors'
                },
                {
                    label:'Tags',
                    icon:IconBookmark  ,
                    link: '/blog/tags'
                },
            ]
        },
    ],
    media: [
        {
            title:'Media Center',
            links: [
                {
                    label:'Resources',
                    icon: IconFileTypePdf ,
                    link: '/media/resources'
                },
                {
                    label:'Gallery',
                    icon:IconLibraryPhoto  ,
                    link: '/media/gallery'
                },
                {
                    label:'Videos',
                    icon:IconVideo  ,
                    link: '/media/videos'
                },
                
            ]
        },
        {
            title: 'Blog',
            links:[
                {
                    label:'Articles',
                    icon: IconNews,
                    link: '/media/articles'
                },
                {
                    label:'Categories',
                    icon:IconListDetails ,
                    link: '/media/categories'
                },
                {
                    label:'Authors',
                    icon:IconUsers ,
                    link: '/media/authors' 
                },
                {
                    label:'Tags',
                    icon:IconBookmark  ,
                    link: '/media/tags'
                },
            ]
        }
    ],
    property : [
       { 
            title: 'Properties',
            links: [
                {
                    label: 'Properties',
                    icon:IconDoor ,
                    link: '/property/listing'
                },
                {
                    label: 'Locations',
                    icon: IconMap,
                    link: '/property/locations'
                },
                {
                    label: 'Categories',
                    icon: IconList,
                    link: '/property/categories'
                },
                {
                    label: 'Contact Buttons',
                    icon: IconAddressBook ,
                    link: '/property/contact-buttons'
                },
                {
                    label: 'Property Types',
                    icon: IconBuilding,
                    link: '/property/types'
                }
            ]

       }
    ],
    tours: [
        {
            title:'Main Menu',
            links: [
                {
                    label:'Home',
                    icon:IconHome2,
                    link: '/tours/dashboard'
                },
                {
                    label:'Destinations',
                    icon: IconMap,
                    link: '/tours/destinations'
                },
                {
                    label: 'Categories',
                    icon: IconList,
                    link: '/tours/categories'
                },
                {
                    label:'Shop Buttons',
                    icon:IconAlignBoxLeftBottom,
                    link:'/tours/contact-buttons'
                }

            ]
        }
    ],
    forms:[
        {
            title:'Main  Menu', 
            links:[
                {
                    label:'Forms',
                    icon: IconFiles,
                    link: '/forms/forms'
                },
                /*{
                    label:'Categories',
                    icon:IconListDetails ,
                    link: '/blog/categories'
                },
                {
                    label:'Authors',
                    icon:IconUsers ,
                    link: '/blog/authors'
                },
                {
                    label:'Tags',
                    icon:IconBookmark  ,
                    link: '/blog/tags'
                },*/
            ]
        },
    ],
}

export default sidebarlinks
   
