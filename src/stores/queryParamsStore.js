import { proxy, subscribe } from "valtio";

export const queryParamsStore = proxy({
    state: {
        siteid:null,
        sectionid:null,
        page:null,
        name:null,
        pagename:null,
        sidebartab:null,
        editortab:null,
        sectiontype:null,
        selectedelement:null,
        mediaquery:'desktop',
        subsection:null,
        sectiontab:'list',
        filetype:'image',
        count:1,
        search_query:'',
        isFeatured:false,
        isOpen:null,
        editor:false,
        listItem:null,
        period:null
    }
})