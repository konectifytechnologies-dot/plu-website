import { forwardRef, useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from './button';
import { HexColorPicker } from 'react-colorful';
import { Popover,PopoverContent,PopoverTrigger, } from './popover';
import { Input } from './input';
import { IconPalette, IconPaletteFilled } from '@tabler/icons-react';




const ColorPicker = ({ disabled, show=false, open, setOpen, value, onChange, onBlur, name, className, ...props }) => {
    //const [open, setOpen] = useState(false);
    const [colorValue, setColorValue] = useState('#'+value)

    const parsedValue = useMemo(() => {
      return value || '#FFFFFF';
    }, [value]);

    const handleColor = (col)=> {
        setColorValue(col)
        onChange(col)
    }
   
    return(
        <>
            <Popover >
                <PopoverTrigger asChild disabled={disabled} onBlur={onBlur}>
                    { <Button
                        {...props}
                        className={cn('flex items-center gap-2', className)}
                        name={name}
                        onClick={() => {setOpen()}}
                        variant={show ? 'outline' : 'icon'}
                    >
                        <IconPaletteFilled size={48} className='text-orange-500' />
                        
                    </Button>}
                </PopoverTrigger>
                <PopoverContent className='w-full'>
                    <HexColorPicker color={colorValue ?? '#ffffff'} onChange={handleColor} />
                    <Input
                        maxLength={7}
                        value={colorValue}
                        onChange={(e)=>handleColor(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              handleColor(e.target.value)
                            }
                        }}
                    />
                </PopoverContent>
            </Popover>
        </>
    )
}

ColorPicker.displayName = 'ColorPicker';

export { ColorPicker };
