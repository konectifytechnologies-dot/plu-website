import DynamicDisplayProducts from "../Variants/DisplayProducts/DynamicDisplayProducts"
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { Button } from "@/components/ui/button"
import { IconPlus } from "@tabler/icons-react"
import RearrangeSubsections from "../../Editor/Components/RearrangeSubsections"
import { useSnapshot } from "valtio"

export default function DisplayProducts({ section }) {
    const params = useSnapshot(queryParamsStore);
    const { siteid, sectionid, page } = params?.state
    const updateQueryParams = useUpdateQueryParams();
    const isActive = section.id === sectionid;
    const cards = section.section_subsections;
    const handleClick = () => {
        updateQueryParams({
            editortab: 'addproduct',
            selectedelement: null,
            sectionid: section.id,
            subsection: null,
            //sidebartab:'uploads' 
        });
    }

    return (
        <>
            <div>

                <div className="flex items-center mx-auto justify-center py-4 gap-2">
                    <Button
                        type="button"
                        size="lg"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleClick()
                        }}
                    >
                        Add Product <IconPlus />
                    </Button>
                    <RearrangeSubsections cards={cards} title="Re-arrange Products" />
                </div>

                <DynamicDisplayProducts section={section} />
            </div>
        </>
    )
}