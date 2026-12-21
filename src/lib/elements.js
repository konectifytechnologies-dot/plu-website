import { nanoid } from "nanoid";
import {  IconLayoutBottombarExpand, IconChartInfographic, IconLibraryPhoto, IconBrandFlickr, IconListNumbers, IconBadgeTm, IconBadge, IconHexagons,  IconPhoto } from "@tabler/icons-react";
const elements = [
        {
                id:nanoid(),
                label:'Button',
                type:'button',
                content:null,
                styles:{background:'#000000', color:'#ffffff', fontFamily: 'Arial', fontSize:'16', paddingBlock:'2', textAlign:'left'},
                data:{link:"#", redirect_to:'page', text:'Click Me', variant:'button'},
                mobileStyles:{background:'#000000', color:'#ffffff', fontFamily: 'Arial', fontSize:'16', paddingBlock:'2', textAlign:'left'},
                icon:IconLayoutBottombarExpand,
    
        },
        {
                id:nanoid(),
                label:'Picture',
                type:'media',
                content:null,
                styles:{height:'35', width:'100', position:'top', background:'transparent', rounded:false, paddingBlock:'2',  align:'left'},
                data:{alt:null, filetype:'picture', url:'https://assets.disqav.com/disqav/placeholder.jpg', mobileUrl:'https://assets.disqav.com/disqav/placeholder.jpg'},
                mobileStyles:{height:'40', width:'100', position:'top', background:'transparent', paddingBlock:'2', rounded:'0',  align:'left'},
                icon:IconPhoto , 
    
        },
        {
                id:nanoid(),
                label:'ImageList',
                type:'media',
                content:null,
                styles:{height:'35', width:'100', display:'grid', gridTemplateColumns:'2', gap:'2',  position:'center', background:'transparent', rounded:'0', paddingBlock:'0',  align:'left'},
                data:{
                        alt:null, 
                        filetype:'pictureList',
                        list: [
                                {id:nanoid(), picture:'https://assets.disqav.com/disqav/placeholder.jpg'}, 
                                {id:nanoid(), picture:'https://assets.disqav.com/disqav/placeholder.jpg'},
                                {id:nanoid(), picture:'https://assets.disqav.com/disqav/placeholder.jpg'},
                                {id:nanoid(), picture:'https://assets.disqav.com/disqav/placeholder.jpg'}  
                        ],
                        url:null
                },
                mobileStyles:{height:'40', width:'100', display:'grid', gridTemplateColumns:'2', gap:'2', position:'center', background:'transparent', paddingBlock:'0', rounded:'0',  align:'left'},
                icon:IconLibraryPhoto, 
    
        },
        {
                id:nanoid(),
                label:'Icon',
                type:'media', 
                content:null,
                styles:{height:'100', width:'100', size:'70', background:'transparent', rounded:'0', paddingBlock:'2',  align:'left'},
                data:{alt:null, filetype:'icon', url:'https://assets.disqav.com/disqav/placeholder.jpg', mobileUrl:'https://assets.disqav.com/disqav/placeholder.jpg'},
                mobileStyles:{height:'100', width:'100', size:'70', background:'transparent', rounded:'0', paddingBlock:'2',  align:'left'},
                icon:IconHexagons  , 
    
        },
        {
                id:nanoid(),
                label:'LogoList',
                type:'logoList',
                content:null,
                styles:{background:'#000000', color:'#ffffff', fontFamily:'Arial', fontSize:'16', paddingBlock:'2', textAlign:'left'},
                data:{
                    text:null, 
                    list: [
                        {id:nanoid(), logo:'https://assets.disqav.com/disqav/dummy-logo.svg', link:'#'}, 
                        {id:nanoid(), logo:'https://assets.disqav.com/disqav/dummy-logo.svg', link:'#'},
                        {id:nanoid(), logo:'https://assets.disqav.com/disqav/dummy-logo.svg', link:'#'} 
                    ],
                    style:'ul'
                },
                mobileStyles:{background:'#000000', color:'#ffffff', fontFamily:'Arial', fontSize:'16', paddingBlock:'2', textAlign:'left'},
                icon:IconBrandFlickr 
        },
        {
            label:"List",
            type:'list',
            content:null,
            styles:{background:'transparent', display:'flex', flexDirection:'column', alignItems:'left', gap:'2', color:'#000000', fontFamily:'Arial', fontSize:'16', paddingBlock:'2', textAlign:'left'},
            mobileStyles:{background:'transparent', display:'flex', flexDirection:'column', alignItems:'left', gap:'2', color:'#000000', fontFamily:'Arial', fontSize:'16', paddingBlock:'2', textAlign:'left'},
            data:{
                text:null,
                list: [
                    {id:nanoid(),  title:"", variant:"icon", value:'List item one'}, 
                    {id:nanoid(), title:"", variant:"icon", value:'List Item Two'}, 
                    {id:nanoid(), title:"", variant:"icon", value:'List Item Three'}],
                style:'ul'
            },
            icon:IconListNumbers 
        },
        {
                label: 'Stats List',
                type:'stats_list',
                content:null,
                styles:{background:'transparent', display:'flex', flexDirection:'row', alignItems:'left', gap:'2', color:'#000000', fontFamily:'Arial', fontSize:'16', paddingBlock:'2', textAlign:'left'},
                mobileStyles:{background:'transparent', display:'flex', flexDirection:'row', alignItems:'left', gap:'2', color:'#000000', fontFamily:'Arial', fontSize:'16', paddingBlock:'2', textAlign:'left'},
                data:{
                        text:null,
                        list: [
                        {id:nanoid(),  title:"", variant:"icon", value:'List item one'}, 
                        {id:nanoid(), title:"", variant:"icon", value:'List Item Two'}, 
                        {id:nanoid(), title:"", variant:"icon", value:'List Item Three'}],
                        style:'ul'
                },
                icon:IconChartInfographic  

        },
        {
                id:nanoid(),
                label:'Logo',
                type:'media', 
                content:null,
                styles:{height:'100', width:'100', size:'70', background:'transparent', rounded:'0', paddingBlock:'2',  align:'left'},
                data:{alt:null, filetype:'logo', url:'https://assets.disqav.com/disqav/placeholder.jpg'},
                mobileStyles:{height:'20', size:"100", width:'100', size:'70', background:'transparent', rounded:'0', paddingBlock:'2',  align:'left'},
                icon:IconBadgeTm, 
    
        },
        {
                id:nanoid(),
                label:'Badge',
                type:'media', 
                content:null,
                styles:{height:'100', width:'100', size:'70', background:'transparent', rounded:'0', paddingBlock:'2',  align:'left'},
                data:{alt:null, filetype:'badge', url:'https://assets.disqav.com/disqav/placeholder.jpg'},
                mobileStyles:{height:'20', size:"100", width:'100', size:'70', background:'transparent', rounded:'0', paddingBlock:'2',  align:'left'},
                icon:IconBadge, 
    
        },
]

export default elements