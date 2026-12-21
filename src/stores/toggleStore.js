import { proxy } from "valtio";

export const toggleStore = proxy({
    toggleSlider: {on:false, id:null}
})