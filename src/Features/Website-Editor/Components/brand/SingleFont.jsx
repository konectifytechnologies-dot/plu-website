import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import Notiflix from "notiflix";
import { Spinner } from "@/components/ui/spinner";
import Fontdropdown from "@/components/reusable/fontsdropdown";
import { IconChevronCompactDown } from "@tabler/icons-react";
import axios from "@/lib/axios";
import { updateBrandFont } from "@/db/dbPost";


export default function SingleFont({ id, for: isFor, font_name }) {
    const queryClient = useQueryClient()
    const [selectedFont, setSelectedFont] = useState(font_name)
    const [loading, setLoading] = useState(false);
    const text = isFor === 'headers' ? 'This will be the font to be used on the websites header texts, like titles' : 'This is the font to be used on the websites texts and paragraphs'



    const fontMutation = async () => {
        try {
            setLoading(true)
            const params = {
                font_name: selectedFont,
                for: isFor
            }
            const url = `/api/v2/edit/font/${id}`
            const { data } = await axios.patch(url, params)
            console.log(data);
            if (data.code === 3) {
                setLoading(false)
                Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' });
            } else {
                Notiflix.Notify.success(`${data.message}`, { position: 'center-top' });
                setLoading(false)
                const update = await updateBrandFont(data.data.shop_id, data.data.font_name, data.data.for);
                console.log(update)
                queryClient.invalidateQueries(['account']);
            }

        } catch (error) {
            console.log(error.message)
        }
    }
    return (
        <>
            <div className="py-2">
                <div className="py-1">
                    <h6 className="font-text font-figtree font-medium text-lg">Website {isFor} Font</h6>
                    <p className="font-figtree text-sm font-medium">{text}</p>
                </div>
                <Fontdropdown font={selectedFont} setFont={setSelectedFont} handleChange={(value) => setSelectedFont(value)} dummyText={true}>
                    <Button variant="outline" size="lg" className="w-full flex items-center justify-between">
                        <span>{selectedFont}</span>
                        {<IconChevronCompactDown stroke={1.2} />}
                    </Button>
                </Fontdropdown>

                <Button type="button" className="my-3" onClick={fontMutation}>
                    {loading ? <span className="flex items-center gap-2">Loading <Spinner /></span> : <span>Save Font</span>}
                </Button>
            </div>
        </>
    )
}