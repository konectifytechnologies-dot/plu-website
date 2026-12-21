import BuyButtonsManager from "@/Features/Apps/Shop/ContactButtons/BuyButtons"



export default function ShopContactbtns(){
    return(
        <>
            <div>
                <div className="flex items-center justify-between">
                    <h2 className="font-text text-lg font-medium">Contact Buttons</h2>
                </div>
               <BuyButtonsManager />
            </div>
        </>
    )
}