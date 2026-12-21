import { queryParamsStore } from "@/stores/queryParamsStore";
import AddSubsection from "../../Editor/Components/AddSubsection";
import DynamicIconCardList from "../Variants/IconCards/Iconcardsvariants";
import { useSnapshot } from "valtio";

export default function IconCardList({section}) {
  const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const cards = section.section_subsections;

    return (
      <>
        <section>
                { <div className="flex items-center justify-center py-4">
                    {<AddSubsection template={cards[0]} id={section.id} title="Card" orderNumber={cards.length + 1} />}
                </div>}
                <div>
                    {<DynamicIconCardList section={section} />}
                </div>
                {
                <div className="flex items-center justify-center py-4">
                    {<AddSubsection template={cards[0]} id={section.id} title="Card" orderNumber={cards.length + 1} />}
                </div>}
           </section>
      </>
    );
  }
  