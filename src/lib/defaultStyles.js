const styles = {
    VideoList: {
        styles: {
            "bg_color":"#ffffff", 
            "display":'flex', 
            "flexDirection":"column", 
            "paddingBlock":'0', 
            'alignItems':'stretch', 
            "justifyContent":'stretch',  
            'type':'solid', 
            'opacity':1, 
            'imgurl':null
        },
        mobileStyles: {
            "bg_color":"#ffffff", 
            "display":'flex', 
            "flexDirection":"column", 
            "paddingBlock":'0', 
            'alignItems':'stretch', 
            "justifyContent":'stretch',  
            'type':'solid', 
            'opacity':1, 
            'imgurl':null
        }
    },
    ProductCard: {
        styles: {
            align:'left',
            bg_color: 'transparent',
            borderRadius: '0',
            imgurl: '',
            opacity: 1,
            paddingBlock: '1',
            paddingInline: '1',
            type:'solid'
        },
        
    }
}

export const elementStyles = {
    media: {
        styles: {
            height:'45',
            width:'100',
            borderRadius:'0',
            position:'center',
            paddingInline:'0',
            paddingBlock: '0',
            background: 'transparent'
        },
        mobileStyles: {
            height:'45',
            width:'100',
            borderRadius:'0',
            position:'center',
            paddingInline:'0',
            paddingBlock: '0',
            background: 'transparent'
        }
    }
}

export default styles
