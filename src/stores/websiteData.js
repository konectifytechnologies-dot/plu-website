import { proxy } from "valtio";

export const websiteData = proxy({
    data:{
        step:1,
        category:'',
        categoryid:'M3xGCD2rkftnGC9EXDrow',
        websitename:'',
        version: ''
    },
    pages:[
        {id:'HRnLBiClNEeLovfjmTpLGA', name:'Home', editable:false, type:'text'},
        {id:'XJf-HeECKEqPXXKYXynGBw', name:'About us', editable:true, type:'text'},
        {id:'LBJMQ2xUHkuOEXl0sL-vXw', name:'Our Services', editable:true, type:'text'},
        {id:'Wky1YvsgaESsVatQvg_nVQ', name:'Contact Us', editable:true, type:'text'}
    ],
    fonts:[
        {id:'nykKrtAhMk2LnFmlKCZtcA', font_name:'', for:'headers'},
        {id:'sBp-nVnqwEK-4sg8xAp7EA', font_name:'', for:'text'}
    ],
    brandColors:[
        {id:'-AFUPRQTqkeZ7BzzkFC_bA', color_variant:'primary', hex_value:''},
        {id:'gXtzEfwbeUymT1zIT46cLw', color_variant:'secondary', hex_value:''},
        {id:'ViyxC5H6AU6OcGEEltp_6w', color_variant:'accent', hex_value:''}
    ]
})

export const toggleStep = (id) => {
    websiteData.data.step = id
}

export const updateData = (param, value)=> {
    websiteData.data[param] = value
}

export const removeItem = (id, param)=> {
    const index = websiteData[param].findIndex((item) => item.id === id);
    if(index >= 0){
        websiteData[param].splice(index, 1)
    }
}

export const addItem = (param, obj) => {
    websiteData[param].push(obj)
}

export const editPage = (id, value)=> {
    const page = websiteData.pages.find(page => page.id === id)
    if(page){
        page.name = value
    }
}

export const editColor = (id, value) => {
    const color = websiteData.brandColors.find(color => color.id === id)
    if(color){
        color.hex_value = value
    }
}

export const editFont = (id, value) => {
    const font = websiteData.fonts.find(font => font.id === id)
    if(font){
        font.font_name = value
    }
}