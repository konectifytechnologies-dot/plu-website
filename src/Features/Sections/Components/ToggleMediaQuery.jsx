import { Monitor, Tablet, Smartphone } from 'lucide-react';
import { useUpdateQueryParams } from '@/hooks/useUpdateQueryParams';
import { queryParamsStore } from '@/stores/queryParamsStore';
import { useSnapshot } from 'valtio';
import { Button } from '@/components/ui/button';

export default function ToggleMediaQuery() {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const updateQueryParams = useUpdateQueryParams();

    const items = [
        { value: "desktop", label: "Desktop", image: Monitor },
        { value: "mobile", label: "Mobile", image: Smartphone },
    ]

    return (
        <>
        <div className="flex items-center gap-2 bg-muted/50 p-1 rounded-md">
            {items.map((item)=> {
                const isSelected = item.value === mediaquery;
                return(
                    <Button
                        variant={isSelected ? 'default' : 'outline'}
                        size="icon"
                        className="h-12 w-12 rounded cursor-pointer"
                        onClick={() => updateQueryParams({mediaquery:item.value})}
                        title="Desktop View"
                       
                    >
                        <item.image className="h-10 w-10" />
                    </Button>
                )
            })}
        </div>
           {/*<fieldset className="space-y-4">
                {<RadioGroup className="grid grid-cols-2 gap-3" value={mediaquery || 'desktop'} onValueChange={(value) => updateQueryParams({ mediaquery: value })}>
                    {items.map((item) => {
                        const media = mediaquery ?? 'desktop';
                        const isActive = item.value === media;
                        return (
                            <label key={`${item.value}`} className={cn('grid place-items-center w-12 h-12 cursor-pointer items-center flex-col text-muted-foreground px-2 rounded-sm', isActive && 'border border-input bg-green-200 text-primary shadow-md')}>
                                <RadioGroupItem
                                    id={`${item.value}`}
                                    value={item.value}
                                    className="hidden"
                                //className="peer sr-only after:absolute after:inset-0"
                                />
                                <item.image stroke={1.2} size={28} />
                            </label>
                        )
                    })}
                </ RadioGroup>}
            </fieldset>*/}
        </>
    )
}