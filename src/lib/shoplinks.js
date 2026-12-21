import { IconLayoutDashboard,IconTruckDelivery,IconBrandMastercard, IconCashMoveBack, IconCalendarTime, IconLayoutGrid,IconAlignBoxLeftBottom, IconDiscount , IconHome, IconLayoutGridRemove, IconUsersGroup , IconSortAscendingShapes , IconTags} from '@tabler/icons-react';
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
            {
                label:'Delivery',
                icon:IconTruckDelivery,
                link:'/shop/delivery'
            },
            {
                label:'Delivery Schedules',
                icon:IconCalendarTime,
                link:'/shop/delivery-schedule'
            },
            {
                label:'Payments',
                icon:IconCashMoveBack,
                link:'/shop/payments'
            },
            {
                label:'Payment Integrations',
                icon:IconBrandMastercard,
                link:'/shop/payment-integrations'
            }
        ]
    }
    
];

export default shoplinks