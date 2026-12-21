import DynamicCardList from "../Variants/CardList/CardVariants";
import AddSubsection from "../../Editor/Components/AddSubsection";
import { queryParamsStore } from "@/stores/queryParamsStore";
import RearrangeSubsections from "../../Editor/Components/RearrangeSubsections";
import { useSnapshot } from "valtio";

export default function Cardlist({section}){
    const params = useSnapshot(queryParamsStore);
    const {mediaquery, editor} = params?.state
    const cards = section.section_subsections;
    
   
    
    return(
        <> 
           <section>
                {editor && <div className="flex items-center justify-center py-4 gap-4">
                    {<AddSubsection template={cards[0]} id={section.id} title="Card" orderNumber={cards.length + 1} />}
                    <RearrangeSubsections cards={cards} title="Re-arrange Cards" />
                </div>}
                <div> 
                    {<DynamicCardList section={section} />}
                </div>
                {editor && <div className="flex items-center justify-center py-4">
                    {<AddSubsection template={cards[0]} id={section.id} title="Card" orderNumber={cards.length + 1} />}
                </div>}
           </section>
        </>
    )
}