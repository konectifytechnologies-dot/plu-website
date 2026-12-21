import { IconFolderFilled, IconFidgetSpinner, IconApps, IconBlocks, IconPalette , IconLayoutGrid , IconLayoutDistributeHorizontalFilled  , IconTypography , IconLinkMinus , IconSettings2 } from '@tabler/icons-react';
const staticLinks = {
    btnlinks: [
        {
            name:'Layouts',
            icon: IconLayoutGrid,
            label:'layouts'
        },
        {
            name: "Pages",
            icon: IconLinkMinus,
            label: 'pages'
        },
        {
            name: "Sections",
            icon: IconBlocks,
            label: 'sections'
        },
        {
            name:'Text',
            icon: IconTypography,
            label:'text'
        },
        {
            name:'Elements',
            icon: IconLayoutDistributeHorizontalFilled ,
            label:'elements'
        },
        
        {
            name: "Brand",
            icon: IconPalette,
            label: 'brand'
        },
        {
            name:'Uploads',
            icon: IconFolderFilled ,
            label:'uploads'
        },
        {
            name:'Widgets',
            icon:IconFidgetSpinner,
            label:'widgets'
        },
        
       
        {
            name:'Apps',
            icon: IconApps,
            label:'apps'
        }
        
    ],
   
}

export default staticLinks