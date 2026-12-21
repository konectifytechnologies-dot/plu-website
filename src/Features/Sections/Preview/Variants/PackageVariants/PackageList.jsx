import { IconCircleCheck, IconPlus } from '@tabler/icons-react';
import { queryParamsStore } from '@/stores/queryParamsStore';
import { cn } from '@/lib/utils';
import { useUpdateQueryParams } from '@/hooks/useUpdateQueryParams';
import { Textarea } from '@/components/ui/textarea';
import { useSetState } from '@mantine/hooks';
import { Button } from '@/components/ui/button';
import { nanoid } from 'nanoid';
import { useSnapshot } from 'valtio';


export default function PackageList({ list, mainsection = null }) {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery, selectedelement, subsection, sectionid } = params?.state;
    const isMobile = mediaquery === 'mobile';
    const isActive = list.id === selectedelement;
    const { styles, mobileStyles } = list;
    const items = list.data.list;
    const updateQueryParams = useUpdateQueryParams();
    const [selected, setSelected] = useSetState({ id: null, value: '' })
    const text = 'Lorem ipsum dolor,  neque labore. Cumque saepe dicta est?'


    const handleClick = () => {
        updateQueryParams({
            editortab: 'element',
            selectedelement: list.id,
            sectionid: mainsection ? mainsection : list.section_id,
            subsection: mainsection ? list.section_id : null
        });
    }

    const elementStyles = {
        fontFamily: styles.fontFamily,
        paddingBlock: isMobile ? mobileStyles.paddingBlock + 'px' : styles.paddingBlock + 'px',
        fontSize: isMobile ? mobileStyles.fontSize + 'px' : styles.fontSize + 'px',
        color: styles.color,
        display: 'flex',
        flexDirection: 'column',
        gap: isMobile ? mobileStyles.gap + 'px' || '2px' : styles.gap + 'px' || '2px',
        alignItems: 'start'

    }

    const update = async (value) => {
        console.log(value)
        /*const data = await updateElementListItem({
            sectionid,
            subsectionid: mainsection ? list.section_id : null,
            elementid: list.id,
            id: selected.id,
            updates: { id: selected.id, value }
        })
        console.log(data);*/
        if (data.code === 0) {
            setSelected({ id: null, value: '' })
        }
    }



    const addNewItem = async (item) => {
        console.log(item);
        /*const data = await addLogoListItem({
            sectionid,
            subsectionid: mainsection ? list.section_id : null,
            elementid: list.id,
            newLogoItem: item
        })*/
        setSelected({ id: item.id, value: item.value })
        handleClick()
    }

    return (
        <>
            {isActive && <span className="bg-blue-500 px-1 py-1 font-text text-sm">{list.type}</span>}
            <div
                className={cn('p-2 hover:p-4 hover:ring-2 hover:ring-blue-500', isActive && 'ring-2 ring-blue-500')}
                onClick={(e) => {
                    e.stopPropagation();
                    handleClick()
                }}
            >
                <ul className='px-2'>
                    {items.map((item, index) => {
                        const active = item.id === selected.id;
                        return (
                            <li
                                key={index}
                                style={elementStyles}
                                className="flex flex-row items-center gap-2 hover:ring-blue-500 hover:ring-1 hover:p-2"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setSelected({ id: item.id, value: item.value })
                                    //handleClick()
                                }}
                            >
                                {active ?
                                    <>
                                        <Textarea
                                            value={selected.value}
                                            onChange={(e) => update(e.target.value)}
                                            className='w-full'
                                        />
                                    </> :
                                    <p className="flex items-center gap-2">
                                        <span><IconCircleCheck stroke={1.2} /></span>
                                        <span className='col-span-6'>{item.value}</span>

                                    </p>
                                }
                            </li>
                        )
                    })}
                </ul>
            </div>
            <div className='px-4 py-2'>
                <Button type="button" className="w-full" onClick={() => addNewItem({ id: nanoid(), value: text })}>Add New <IconPlus /></Button>
            </div>
        </>
    )
}