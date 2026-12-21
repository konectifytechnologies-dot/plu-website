import { useDisclosure, useSetState, useToggle } from "@mantine/hooks";
import { slugify } from "@/lib/utilFns";
import Submitbtn from "@/components/reusable/submitbtn";
import Notiflix from "notiflix";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { IconPlus, IconClipboardList, IconList, IconClipboardData, IconPencil, IconX, IconPoint } from "@tabler/icons-react";
import { Input } from "@/components/ui/input";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { sectionStore } from "@/stores/sectionStore";
import { insertNewSection } from "@/db/dbPost";
import { Label } from "@/components/ui/label";
import { upsertSection } from "@/stores/sectionStore";
import { useQuery } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import EmptyState from "@/components/placeholders/EmptyList";
import { useSnapshot } from "valtio";
import axios from "@/lib/axios";
import AddNewService from "./AddNewService";
import { Skeleton } from "@/components/ui/skeleton";



export default function AddService({ section }) {
    const params = useSnapshot(queryParamsStore)
    const { siteid, sectionid, page } = params?.state
    const [isEdit, toggle] = useToggle([false, true]);
    const [pagename, setPagename] = useState(null)
    const [selectedServices, setSelected] = useState([])
    const [loading, setLoading] = useState(false)
    const [open, handlers] = useDisclosure(false);
   


    useEffect(() => {
        if (section.ids) {
            setSelected(section.ids)
        }
    }, [section])


    const { data, isPending, isLoading, isError, error } = useQuery({
        queryKey: ['WEBSITE_SERVICE_PAGE', { id: siteid }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/website/service-page/${siteid}`)
            return data;
        },
    });


    useEffect(() => {
        if (data) {
            setPagename(data.name);
        }
    }, [data])


    const addServicesToSections = async () => {
        try {
            setLoading(true)
            const url = `/api/v2/section/services/${siteid}`;
            const params = {
                ids: selectedServices,
                section_id: section.id,
                page_id: page
            }
            const { data } = await axios.patch(url, params);
            console.log(data);
            if (data.code === 3) {
                setLoading(false)
                Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' });
            } else {
                const insert = await insertNewSection(sectionid, data.section)
                Notiflix.Notify.success(`${data.message}`, { position: 'center-top' });
                setLoading(false)
                handlers.toggle()
            }

        } catch (error) {
            console.log(error.message);
        }
    }

    return (
        <>

            <Sheet open={open} onOpenChange={()=>handlers.toggle()}>
                <SheetTrigger asChild>
                    <Button type="button" size="lg">Add Service<IconPlus />
                    </Button>
                </SheetTrigger>
                <SheetContent className="flex flex-col h-full">
                    <SheetHeader className="sticky top-o bg-white z-10 border-b pb-2">
                        <SheetTitle>Select Service</SheetTitle>
                        <SheetDescription>
                            Select a Service to add to this section
                            <Separator className="my-2" />
                            {data && (
                                <div>
                                    <label className="font-figtree text-xl text-primary font-bold">Services Page</label>
                                    <p className="font-figtree text-base py-2">This is the page under which your services or what you do,  areas of practice, programs etc will be displayed under e.g <br /> {data.slug}/service-one</p>
                                    <div className={cn("flex items-center justify-between border border-input rounded-md bg-white-light my-2 p-2", isEdit && 'flex-col items-start w-full')}>
                                        {data && pagename && (
                                            <>
                                                {isEdit ?
                                                    <div>
                                                        <p classname="text-muted-foreground font-figtree text-sm">https://{data.url}/{slugify(pagename)}</p>
                                                        <Input type="text" className="bg-white border border-primary w-64" autoFocus value={pagename} onChange={(e) => setPagename(e.target.value)} />
                                                    </div>
                                                    :
                                                    <div>
                                                        <h2 className="font-text font-base text-primary">{pagename}</h2>
                                                        <p classname="text-muted-foreground font-figtree text-sm">https://{data.url}/{slugify(pagename)}</p>
                                                    </div>

                                                }
                                            </>
                                        )}
                                        <div>
                                            {isEdit ?
                                                <div className="my-2 flex items-center gap-2">
                                                    <Button type="button">Save Changes</Button>
                                                    <Button type="button" className="font-figtree" onClick={toggle} variant="destructive"><IconX />Cancel</Button>
                                                </div>
                                                :
                                                <Button type="button" className="font-figtree" variant="outline" onClick={toggle}><IconPencil />Rename</Button>
                                            }
                                        </div>
                                    </div>
                                </div>
                            )}
                        </SheetDescription>
                    </SheetHeader>
                    <div className="p-2 flex-1 overflow-y-auto">
                        <ServicesList pageid={data?.id} serviceurl={`${data?.url}/${data?.slug}`} ids={selectedServices} setSelected={setSelected} />
                    </div>
                    <SheetFooter className="sticky bottom-0 bg-white z-10 border-t pt-2">
                        {selectedServices.length >= 1 && <Submitbtn text="Add Selected Services" size="lg" fullwidth={true} type="button" btnfn={addServicesToSections} loading={loading} />}

                    </SheetFooter>
                </SheetContent>
            </Sheet>
        </>
    )
}

const ServicesList = ({ pageid, serviceurl, ids, setSelected }) => {
    const params = useSnapshot(queryParamsStore)
    const { siteid, page, sectionid } = params?.state
    const { data: services, isPending, isLoading, isError, error } = useQuery({
        queryKey: ['WEBSITE_SERVICES', { id: siteid }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/website/services/${siteid}`)
            return data;
        },
    });
    const isEmpty = services?.length < 1;
    const icons = [IconList, IconClipboardData, IconClipboardList]
    const [loading, setLoading] = useState(false)



    const addserviceID = (id) => {
        setSelected((prev) => {
            // prevent duplicates
            if (prev.includes(id)) return prev;
            return [...prev, id];
        });
    };

    const addId = (id, checked) => {
        if (checked) {
            setSelected(prev => [...prev, id])
        } else {
            setSelected((prev) => prev.filter((item) => item !== id))
        }
        //setIds(prev => [...prev, id]);
    };

    const addall = () => {
        if (services) {
            const ids = services.map((service) => { return service.id })
            setSelected(ids);
        }
    }



    return (
        <>
            <div>
                {isLoading && (
                    <div className="grid grid-cols-1 gap-2">
                        {Array(8)
                            .fill(0)
                            .map((_, index) => (
                                <Skeleton key={index} className="h-14 w-full rounded-md" />
                        ))}
                    </div>
                )}
                {services && (
                    <>
                        {isEmpty ?
                            <>
                                <div className="flex items-center flex-col justify-center py-4">
                                    <EmptyState title="No Services" description="You have not added any services, add your first service" icons={icons} />
                                    <br />
                                    {<AddNewService pageid={pageid} />}
                                </div>
                            </>
                            :
                            <>
                                <div className="py-2 flex items-center gap-2">
                                    {<AddNewService pageid={pageid} />}
                                    <Button type="button" variant="outline" onClick={addall}><IconPoint />Select All</Button>
                                </div>
                                <div className="flex flex-col gap-2">
                                    {services.map((prop) => {
                                        const isChecked = ids.includes(prop.id)
                                        return (
                                            <label
                                                key={prop.id}
                                                className={cn("relative flex w-full items-start gap-2 rounded-md border border-input py-2 px-4 shadow-xs outline-none", isChecked && 'bg-green-200 shadow-md border-primary')}>
                                                <Checkbox
                                                    className="order-1 after:absolute after:inset-0"
                                                    id={prop.id}
                                                    checked={isChecked}
                                                    onCheckedChange={(checked) =>
                                                        addId(prop.id, checked)
                                                    }
                                                />
                                                <div className="flex grow items-center gap-3">

                                                    <div className="grid gap-2">
                                                        <Label htmlFor={prop.id}>{prop.title}</Label>
                                                        <p className="font-text text-xs">https://{serviceurl}/{prop.page}</p>

                                                    </div>
                                                </div>
                                            </label>
                                        )
                                    })}
                                </div>
                            </>
                        }
                        <br />

                    </>
                )}


            </div>
        </>
    )
}

