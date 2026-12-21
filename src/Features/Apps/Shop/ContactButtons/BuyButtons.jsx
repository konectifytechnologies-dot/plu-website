import { useState } from 'react';
import {
  X,
  MessageSquare,
  Mail,
  ShoppingCart,
  Plus,
  Trash2,
  Check,
  Pencil,
} from 'lucide-react';
import { nanoid } from 'nanoid';
import iconMap from "@/lib/socialicons";
import IconPicker from '@/components/reusable/icon-picker';
import useQueryParams from '@/hooks/useSearchParams';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useDisclosure } from '@mantine/hooks';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import Submitbtn from '@/components/reusable/submitbtn';
import ColorInput from '@/components/ui/colorinput';
import Notiflix from 'notiflix';
import { Label } from '@/components/ui/label';
import { generateCommunicationLink, formatKenyanPhoneNumber } from '@/lib/utilFns';











// --- Buy Buttons Config ---

const BUTTON_TYPES = [
  { id: nanoid(), value:"", icon:"IconBrandWhatsapp", label: 'whatsapp', background: '#25D366', color: '#FFFFFF' },
  { id: nanoid(), value:"", icon:"IconMail", label: 'email',  background: '#EA4335', color: '#FFFFFF' },
  { id:nanoid(), label: 'telephone', icon: "IconPhone", value:"", background: '#09090B', color: '#FFFFFF' },
];

export default function BuyButtonsManager() {
  //const [buttons, setButtons] = useState([]);
  const {params} = useQueryParams()
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const {data:buttons, isPending, isLoading, isError, error} = useQuery({
        queryKey:['CONTACT_BUTTONS', {id:params?.siteid}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/website/contact-buttons/${params?.siteid}`)
            return data;
        },
    });

  

  const handleDeleteButton = (id) => {
    //setButtons(buttons.filter((btn) => btn.id !== id));
  };

  return (
    <div className="p-6 bg-card rounded-xl border border-border shadow-sm">
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-border">
        <div>
          <h2 className="text-xl font-semibold text-foreground tracking-tight">Product Buy Buttons</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Configure action buttons for your store product pages.
          </p>
        </div>
        <AddBuyButtonDialog />
      </div>

      {/* Button Preview List */}
      {buttons && (
        <>
            {buttons.length === 0 ? (
                <div className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                No buy buttons configured yet. Click above to add one.
                </div>
            ) : (
                <div className="space-y-3">
                {buttons.map((btn) => (
                    <div
                    key={btn.id}
                    className="flex items-center justify-between p-3.5 bg-muted/40 rounded-lg border border-border"
                    >
                    <div className="flex items-center gap-4">
                        <button
                        type="button"
                        style={{
                            backgroundColor: btn.background,
                            color: btn.color,
                        }}
                        className="px-4 py-2 rounded-md text-sm font-medium shadow-sm cursor-default"
                        >
                        {btn.title}
                        </button>
                        <div className="space-y-0.5">
                        <span className="block text-xs font-bold text-muted-foreground uppercase tracking-wider">
                            {btn.label}
                        </span>
                        {btn.value && (
                            <span className="block text-xs text-foreground font-mono">{btn.value}</span>
                        )}
                        </div>
                    </div>
                    <div>
                        <AddBuyButtonDialog button={btn} />
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteButton(btn.id)}
                            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                    </div>
                ))}
                </div>
            )}
        </>
      )}

      
    </div>
  );
}

export function AddBuyButtonDialog({button}) {
  const isEdit = Boolean(button)
  const {params} = useQueryParams()
  const queryClient = useQueryClient()
  const [selectedType, setSelectedType] = useState(isEdit ? button.label : 'whatsapp');
  const [title, setTitle] = useState(isEdit ? button.title : '');
  const [value, setValue] = useState(isEdit ? button.value : '');
  const [message, setMessage] = useState(isEdit ? button.message : '');
  const [background, setBgColor] = useState(isEdit ? button.background : '#25D366');
  const [color, setTextColor] = useState(isEdit ? button.color : '#FFFFFF');
  const [icon, setIcon] = useState(isEdit ? button.icon : '')
  const [id, setId] = useState(isEdit ? button.id : nanoid())
  const [loading, setLoading] = useState(false);
  const [open, handlers] = useDisclosure(false);
 

  const handleTypeSelect = (typeObj) => {
    setId(typeObj.id)
    setSelectedType(typeObj.label);
    setTitle(typeObj.label);
    setBgColor(typeObj.background);
    setTextColor(typeObj.color);
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true)
    const link = generateCommunicationLink({
      title,
      message,
      phoneNumber:value,
      label:selectedType.trim()
    })
    const sendParams = {
        title:title.trim(),
        icon:icon,
        value: formatKenyanPhoneNumber(value.trim()),
        message: message.trim(),
        background,
        color,
        link,
        shop_id:params?.siteid,
        label:selectedType.trim(),
        app_id:params?.app_id || ''
    }
    const url = `/api/v2/website/contact-button/${id}`
    const {data} = await axios.post(url, sendParams);
    console.log(data);
    if(data.code === 3){
        setLoading(false);
        Notiflix.Notify.failure(`${data.error}`, {position: 'center-top', timeout:5000});
    }else{ 
        setLoading(false);
        Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
        queryClient.invalidateQueries(['CONTACT_BUTTONS', {id:params?.siteid}])
        if(!isEdit){
            setSelectedType('whatsapp');
            setTitle('Buy via WhatsApp');
            setValue('');
            setMessage('');
            setBgColor('#25D366');
            setTextColor('#FFFFFF');
        }
        handlers.toggle()
    }
  };

  return (
    <Dialog isOpen={open} onClose={()=>handlers.toggle()}>
        <DialogTrigger asChild>
            <Button  className="gap-2">
                {isEdit ? <Pencil className="h-4 w-4"  /> : <Plus className="h-4 w-4" />} 
                {isEdit ? 'Edit' : 'Add Buy Button'}
            </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[720px] max-h-[95vh] flex flex-col p-0 gap-0 z-50">
        <DialogHeader className="px-6 py-4 border-b flex-row items-center justify-between">
          <DialogTitle className="text-base font-semibold">
            {isEdit ? 'Edit Button' : 'Add A Buy Button'}
          </DialogTitle>
        </DialogHeader>
    <form onSubmit={handleSubmit} className="mt-4 space-y-4 p-6">
        {/* Type Options Grid */}
        <div className="space-y-2">
          <Label>Select Action Type</Label>
          <div className="grid grid-cols-3 gap-2">
            {BUTTON_TYPES.map((typeObj) => {
              const IconComponent = iconMap[typeObj.icon];
              const isSelected = selectedType === typeObj.label;
              return (
                <button
                  key={typeObj.id}
                  type="button"
                  onClick={() => handleTypeSelect(typeObj)}
                  className={`relative flex flex-col items-center gap-2 p-3 rounded-lg border text-xs font-medium transition-all ${
                    isSelected
                      ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary'
                      : 'border-border bg-background text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  }`}
                >
                  {IconComponent && <IconComponent className="h-5 w-5" />}
                  <span>{typeObj.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Title Input */}
        <div className="space-y-1.5">
          <Label htmlFor="title">Button Title</Label>
          <Input
            id="title"
            required
            value={title}
            className='font-figtree text-primary'
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Order on WhatsApp"
          />
        </div>

        {/* Dynamic Value Input */}
        {selectedType !== 'cart' && (
          <div className="space-y-1.5">
            <Label htmlFor="value">
              {selectedType === 'whatsapp' ? 'WhatsApp Number' : 'Email Address'}
            </Label>
            <Input
              id="value"
              type="text"
              required
              value={value}
              onChange={(e) => setValue(e.target.value)}
              
            />
          </div>
        )}

        <div>
            <Label>Select Icon (Optional)</Label>
             <IconPicker setIcon={setIcon} icon={icon} />
        </div>

        {/* Dynamic Message Input */}
        {selectedType !== 'cart' && (
          <div className="space-y-1.5">
            <Label htmlFor="message">Default Message (Optional)</Label>
            <Textarea
              id="message"
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                selectedType === 'whatsapp'
                  ? "Hi! I'm interested in buying this product."
                  : 'Hello, I would like to place an order for this item.'
              }
            />
          </div>
        )}

        {/* Color Customization */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Background Color</Label>
            <ColorInput value={background} onChange={setBgColor} />
          </div>

          <div className="space-y-1.5">
            <Label>Text Color</Label>
            <ColorInput value={color} onChange={setTextColor} />

          </div>
        </div>

        {/* Button Preview */}
        <div className="space-y-1.5 pt-2">
          <Label>Live Button Preview</Label>
          <div className="rounded-lg bg-muted p-4 flex justify-center">
            <button
              type="button"
              style={{
                backgroundColor: background,
                color: color,
              }}
              className="w-full py-2.5 px-4 rounded-md font-medium text-sm transition-opacity hover:opacity-90 shadow-sm"
            >
              {title || 'Button Preview'}
            </button>
          </div>
        </div>
      
        <DialogFooter className="px-6 py-3 border-t bg-card flex items-center justify-between">
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlers.close()}
            >
              Cancel
            </Button>
            <Submitbtn text="Save Button" type="submit" loading={loading} />
          </div>
        </DialogFooter>
        </form>
        </DialogContent>

      
    </Dialog>
  );
}