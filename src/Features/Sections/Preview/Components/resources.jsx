import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useCounter } from "@mantine/hooks";
import TextElement from "./text-element";
import DynamicResources from "../Variants/Resources/Resourcesvariants";
import EmptyState from "@/components/placeholders/EmptyList";
import { IconReceipt, IconScript, IconClipboardPlus } from "@tabler/icons-react";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from "valtio";
import axios from "@/lib/axios";
import Addresource from "../Variants/Resources/AddResource";

export default function Resource({ section }) {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery, siteid } = params?.state;
    const isMobile = mediaquery === 'mobile'
    const [category, setCategory] = useState(null)
    const [count, handlers] = useCounter(1);
    const { styles, mobileStyles } = section;
    const maxWidth = isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const paddingBlock = isMobile ? (mobileStyles.paddingBlock ?? '0') + 'rem' : (styles.paddingBlock + '0') + 'rem'
    const paddingInline = isMobile ? (mobileStyles.paddingInline ?? '0') + 'rem' : (styles.paddingInline ?? '0') + 'rem'
    const { data: resources, isPending, isLoading, isError, error } = useQuery({
        queryKey: ['WEBSITE_RESOURCES', { id: siteid, category, count }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/resources/${siteid}?category=${category}&count=${count}`)
            return data;
        },
    });
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const isEmpty = resources?.data.length < 1;
    const icons = [IconReceipt, IconScript, IconClipboardPlus]
    return (
        <>
            <div className="flex items-center justify-center gap-2 py-2">
                <Addresource />
            </div>
            <section style={{ background: styles.bg_color, paddingBlock, paddingInline }} >
                <div style={{ marginInline: 'auto', maxWidth }}>
                    <div>
                        {textelements.map((element) => (
                            <TextElement key={element.id} element={element} />
                        ))}
                    </div>
                    {isEmpty && (
                        <div className="flex flex-col items-center gap-2 mx-auto justify-center">
                            <EmptyState icons={icons} title="No Resources Uploaded" description="There are no resources uploaded, upload the first resource" />
                            <Addresource />
                        </div>
                    )}
                    {/*resources && <DynamicResources section={section} items={resources.data} />*/}
                </div>
            </section>
            <div className="flex items-center justify-center gap-2 py-2">
                <Addresource />
            </div>
        </>
    )
}