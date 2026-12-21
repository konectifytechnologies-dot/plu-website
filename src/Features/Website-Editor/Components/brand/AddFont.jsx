import { useContext, useState } from "react"
import { useDisclosure, useSetState } from "@mantine/hooks"
import {
    Dialog, DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { IconPlus } from '@tabler/icons-react';
import { Label } from "@/components/ui/label";
import Submitbtn from "@/components/reusable/submitbtn";
import Notiflix from "notiflix";
import { useQueryClient } from "@tanstack/react-query";
import { queryParamsStore } from "@/stores/queryParamsStore";
import Fontdropdown from "@/components/reusable/fontsdropdown";
import { IconChevronCompactDown } from "@tabler/icons-react";
import { useSnapshot } from "valtio";
import axios from "@/lib/axios";


export default function AddFont() {
    const params = useSnapshot(queryParamsStore)
    const { siteid } = params?.state;
    const queryClient = useQueryClient()
    const [titleFont, setTitleFont] = useSetState({ font_name: '', for: 'headers' })
    const [textFont, setTextFont] = useSetState({ font_name: '', for: 'text' })
    const [loading, setLoading] = useState(false);
    const [font, setFont] = useState('')
    const [open, handlers] = useDisclosure(false)


    const handleTitleFont = (value) => {
        setTitleFont({ font_name: value })
    }

    const handleTextFont = (value) => {
        setTextFont({ font_name: value })
    }
    const addFont = async () => {
        try {
            setLoading(true)
            const url = `/api/v2/add/fonts/${siteid}`
            const params = { fonts: [titleFont, textFont] }
            const { data } = await axios.post(url, params)
            if (data.code === 3) {
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
            } else {
                setLoading(false)
                Notiflix.Notify.success(`${data.message}`, { position: 'center-top' })
                queryClient.invalidateQueries(['website-fonts', { id: siteid }])
                handlers.toggle();
            }

        } catch (error) {
            console.log(error.message)
        }
    }
    return (
        <>
            <Dialog open={open} onOpenChange={() => handlers.toggle()}>
                <DialogTrigger asChild>
                    <Button><IconPlus stroke={1.2} />Add Fonts</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Add Fonts</DialogTitle>
                        <DialogDescription>
                            Add Website brand fonts for titles and texts/paragraphs
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <Label>Title Font</Label>

                        <div>
                            <Label>Select Title Font (To be used on all website titles/headings)</Label>
                            <Fontdropdown font={titleFont.font_name} handleChange={handleTitleFont} dummyText={true}>
                                <Button variant="outline" size="lg" className="w-full flex items-center justify-between">
                                    <span>{titleFont.font_name}</span>
                                    {<IconChevronCompactDown stroke={1.2} />}
                                </Button>
                            </Fontdropdown>
                        </div>
                        <div>
                            <Label>Select Title Font (To be used on all website texts and paragraphs)</Label>
                            <Fontdropdown font={titleFont.font_name} handleChange={handleTextFont} dummyText={true}>
                                <Button variant="outline" size="lg" className="w-full flex items-center justify-between">
                                    <span>{textFont.font_name}</span>
                                    {<IconChevronCompactDown stroke={1.2} />}
                                </Button>
                            </Fontdropdown>
                        </div>
                    </div>
                    <DialogFooter>
                        <Submitbtn text="Add Fonts" type="button" btnfn={addFont} loading={loading} />
                    </DialogFooter>
                </DialogContent>
            </Dialog>

        </>
    )
}

/*export function FontDropdown({defaultfont, handleSelect}){
    const [selectedFont, setSelectedFont ] = useState(defaultfont)
    const options = fonts.map((font)=> {
        return {label:font.font_name, value:font.font_name}
    })
    return(
        <>
            {fonts && <Select
                options={options}
                isSearchable 
                onChange={(selected) => {
                    if (selected) {
                        handleSelect(selected.value);
                        setSelectedFont(selected.value)
                    }
                }}
                value={options.find((f) => f.value === selectedFont)}
                styles={{
                    singleValue: (base) => ({
                        ...base,
                        fontFamily: `"${selectedFont}", sans-serif`,
                    }),
                    option: (base, state) => ({
                        ...base,
                        fontFamily: `"${state.value}", sans-serif`,
                        fontSize: "16px",
                    }),
                    menu: (base) => ({
                        ...base,
                        maxHeight: "300px",
                        overflowY: "auto",
                    }),
                }}
                
            />}
        </>
    )
}*/