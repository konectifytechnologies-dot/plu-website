import { IconLayoutDashboard, IconLayoutGrid,IconAlignBoxLeftBottom, IconDiscount , IconHome, IconLayoutGridRemove, IconUsersGroup , IconSortAscendingShapes , IconTags} from '@tabler/icons-react';
const shoplinks = [
    {
        title:'Main Menu',
        links:[
            {
                label:'Home',
                icon: IconHome,
                link: '/shop/dashboard'
            },
            {
                label:'Category',
                icon:IconLayoutDashboard,
                link: '/shop/categories'
            },
            {
                label:'Subcategories',
                icon:IconLayoutGrid,
                link: '/shop/subcategories' 
            },
            {
                label:'Collections',
                icon:IconLayoutGridRemove,
                link: '/shop/collections'
            },
            {
                label:'Products',
                icon:IconTags,
                link: '/shop/products'
            },
            {
                label:'Shop Buttons',
                icon:IconAlignBoxLeftBottom,
                link:'/shop/contactbtns'
            }
        ]
    },
    {
        title:'Promos',
        links: [
            {
                label:'Offers',
                icon:IconDiscount  ,
                link: '/shop/offers'
            },
            {
                label:'Products',
                icon:IconTags,
                link: '/shop/coupons'
            },
        ]
    },
    {
        title:'Orders',
        links: [
            {
                label:'Orders',
                icon:IconSortAscendingShapes ,
                link: '/shop/orders'
            },
            {
                label:'Customers',
                icon:IconUsersGroup ,
                link: '/shop/customers'
            },
        ]
    }
    
];

export default shoplinks