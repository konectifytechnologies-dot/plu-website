import FileDropZone from "@/components/reusable/filedropzone";
import { Button } from "@/components/ui/button";
import { useDisclosure } from "@mantine/hooks";
import { Label } from "@/components/ui/label";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import CustomModal from "@/components/reusable/custom-modal";
import { updateElements } from "@/db/dbPost";

export default function UpdateProfile({ id, section_id, data, styles, type, mainsection }) {
    const [opened, handlers] = useDisclosure(false)
    const updateQueryParams = useUpdateQueryParams();
    const initialData = [
        {
            name: "profile.pdf",
            size: 1528737,
            type: "application/pdf",
            url: data.link === '#' ? null : data.link,
            id
        },
    ]

    const initialFiles = data.link === '#' ? [] : initialData;

    const onUpdate = async (file) => {
        const update = { link: file.file_path }
        await updateElements(id, 'data', update)
    }

    const handleClick = () => {
        updateQueryParams({
            editortab: 'element',
            selectedelement: id,
            sectionid: mainsection ? mainsection : element.section_id,
            subsection: mainsection ? element.section_id : null
        });

        //setElement(element)*/ 
    }
    return (
        <>
            <Button
                type="button"
                onClick={(e) => {
                    e.stopPropagation();
                    handlers.toggle()
                }}
            >
                Change Profile
            </Button>
            <CustomModal isOpen={opened} onClose={() => handlers.toggle()} >
                <div className="grid gap-4 py-4">
                    <div>
                        <Label>Change Profile</Label>
                        {<FileDropZone onUpdate={onUpdate} initialFiles={initialFiles} />}
                    </div>
                </div>
            </CustomModal>
        </>
    )
}