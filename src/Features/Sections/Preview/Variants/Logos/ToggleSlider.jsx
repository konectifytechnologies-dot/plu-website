import { Switch } from "@/components/ui/switch"
import { useSnapshot } from "valtio"
import { toggleStore } from "@/stores/toggleStore"
import { useState } from "react"
import { useEffect } from "react"

export default function ToggleSlider({ sectionid }) {
    const snap = useSnapshot(toggleStore);
    const toggleState = snap.toggleSlider
    const isActive = sectionid === toggleState.id;

    const [checked, setChecked] = useState(toggleState.on && isActive);

    useEffect(() => {
        setChecked(toggleState.on && isActive);
    }, [toggleState, isActive]);

    const handleToggle = (value) => {
        setChecked(value);
        toggleStore.toggleSlider = {
            on: value,
            id: sectionid,
        };
    };

    return (
        <>
            <label className="inline-flex items-center gap-2 border border-input rounded-md p-2">
                <Switch
                    id={sectionid}
                    checked={checked}
                    onCheckedChange={handleToggle}
                    aria-label="Toggle switch"
                />
                <span className="text-base font-text cursor-pointer font-medium">
                    {checked ? "Slider On" : "Slider Off"}
                </span>
            </label>
        </>
    )
}