import { User, Users, ChartCandlestick, Coins, LayoutGrid, AppWindowMac,AppWindow } from 'lucide-react';
const links = {
    menuLinks: [
        {
            name: "My Sites",
            icon: AppWindow ,
            link: '/account/sites'
        },
    ],
    settingsLinks: [
        {
            name: "Account",
            icon: User,
            link: '/account/account'
        },
        {
            name: "Admins",
            icon: Users,
            link: '/account/admins'
        },
        {
            name: "Packages",
            icon: ChartCandlestick,
            link: '/account/packages'
        },
        {
            name: "Billing",
            icon: Coins ,
            link: '/account/billing'
        },

    ],
    extraLinks: [
        {
            name: "Templates",
            icon: AppWindowMac,
            link: '/templates'
        },
    ]
}

export default links