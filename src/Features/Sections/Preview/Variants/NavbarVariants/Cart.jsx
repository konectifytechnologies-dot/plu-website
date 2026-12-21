import { ShoppingCart } from 'lucide-react';
export default function Cart({color}){
    return(
        <>
            <button  className="flex items-center md:gap-2">
                <ShoppingCart color={color} size="28" />
                <span style={{color:color}} className="hidden md:block font-text text-base">Cart</span>
            </button>
        </>
    )
}