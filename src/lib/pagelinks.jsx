import { IconPhoto,IconVideo} from '@tabler/icons-react';
import icons from './icons';
import { nanoid } from 'nanoid';

export const links = [
        {
            'name':'Home',
            'link': '/dashboard',
            'icon': icons.home
        },
        {
            'name':'Pages',
            'link': '/pages?type=main_page',
            'icon': icons.link
        },
        {
            'name':'Services',
            'link': '/services',
            'icon': icons.list
        },
        {
            'name':'Account',
            'link': '/account',
            'icon': icons.user
        }
]

export const mediaLinks = [
    {
        "name": "Gallery",
        "link": '/gallery',
        'icon': <IconPhoto   stroke={1.2} size={18} />
    },
    {
        "name": "Videos",
        "link": '/videos',
        'icon': <IconVideo   stroke={1.2} size={18} />
    },

]

export const pageTypes = [
    {
        label:'Main Page',
        description: "Use this option to create a main page that appears on the navbar",
        value: 'main_page'
    },
    {
        label: 'Secondary Page',
        description: "Use this option to create a sub-page that appears in a dropdown under a main page",
        value: 'sub_page'
    },
]

export const propertyOptions = [
        {
    
                id:nanoid(),
                icon: 'IconBed',
                title: 'BedRooms',
                value: '',
                placeholder: "e.g 2"
        },
            {
    
                id:nanoid(),
                icon: 'IconMaximize',
                title: 'Size',
                value: '',
                placeholder: 'e.g 115 sqft ' 
            },
            {
    
                id:nanoid(),
                icon: 'IconBath',
                title: 'Bathrooms',
                value: '',
                placeholder: 'e.g 1'
            },
            {
    
                id:nanoid(),
                icon: 'IconCarGarage',
                title: 'Garages',
                value: '',
                placeholder: 'e.g 1'
            }
]