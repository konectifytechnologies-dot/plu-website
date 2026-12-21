import { proxy } from "valtio";

export const itemsStore = proxy({
    items:[]
});

export const addItem = (item)=> {
    itemsStore.items.push(item);
}

export const removeItem = (id)=> {
    const index = itemsStore.items.findIndex((item)=> item.id === id);
    if(index >= 0){
        itemsStore.items.splice(index, 1)
    }
}

export const toggleChecked = (id)=> {
    const item = itemsStore.items.find((item)=> item.id === id);
    if(item){
        item.isChecked = !item.isChecked
    }
}