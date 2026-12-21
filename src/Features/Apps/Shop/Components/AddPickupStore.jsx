
import { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, MapPin } from 'lucide-react';
import { useDisclosure } from '@mantine/hooks';
import { IconPencil, IconPlus } from '@tabler/icons-react';
import axios from '@/lib/axios';
import Submitbtn from '@/components/reusable/submitbtn';
import useQueryParams from '@/hooks/useSearchParams';
import Notiflix from 'notiflix';
import { useQueryClient } from '@tanstack/react-query';



export default function AddPickupStore({initialData}) {
  const isEditMode = Boolean(initialData)
  const queryClient = useQueryClient()
  const {params} = useQueryParams()
  const [name, setName] = useState(isEditMode ? initialData.store_name : '');
  const [location, setLocation] = useState(isEditMode ? initialData.store_location : '');
  const [description, setDescription] = useState(isEditMode ? initialData.store_description : '');
  const [price, setPrice] = useState(isEditMode ? initialData.store_pickup_price : '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [open, handlers] = useDisclosure(false)
  const id = isEditMode ? initialData.id : params?.siteid;
  const text = isEditMode ? 'Edit Store' : 'Add PickupStore'
  const btntext = isEditMode ? 'Save Changes' : 'Add PickupStore'


  const handleSubmit = async () => {
    setError(null);
    // Basic frontend validation
    if (!name.trim()) {
      setError('Delivery name is required.');
      return;
    }

    const numericPrice = parseFloat(price);
    if (isNaN(numericPrice) || numericPrice < 0) {
      setError('Please provide a valid price.');
      return;
    }
    try {
        setLoading(true)
        const params = {
            name,
            location,
            description,
            price
        }
       
        const url = `/api/v2/shop/pickupstore/${id}` 
        const method = isEditMode ? 'patch' : 'post';
        const {data} = await axios({method, url, data:params});
        if(data.code === 3){
            setLoading(false)
            setError(data.error)
        }else{
            setLoading(false)
            Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
            queryClient.invalidateQueries(['PICKUPSTORES', {id:params?.siteid}])
            isEditMode && handlers.toggle()
        }
     
    } catch (err) {
      setError(err?.message || 'Failed to save delivery location. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
        <DialogTrigger asChild>
            <Button size="lg">
           {isEditMode ? <IconPencil /> : <IconPlus /> }
            {text}
        </Button>
        </DialogTrigger>
      <DialogContent className="sm:max-w-120">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-bold">
            <MapPin className="h-5 w-5 text-primary" />
            {text}
          </DialogTitle>
          <DialogDescription>
            Configure a new delivery zone and price rate for your customers at checkout.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-2">
          {error && (
            <div className="p-3 text-xs bg-destructive/15 text-destructive border border-destructive/20 rounded-md font-medium">
              {error}
            </div>
          )}

          {/* Delivery Name */}
          <div className="space-y-1.5">
            <Label htmlFor="delivery-name" className="text-sm font-semibold">
              Store Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="delivery-name"
              placeholder="e.g. Standard Nairobi Wide Delivery - Same Day"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="delivery-name" className="text-sm font-semibold">
              Store Location <span className="text-destructive">*</span>
            </Label>
            <Input
              id="delivery-name"
              placeholder="e.g. Shop b4 Revlon Plaza, Biashara Street"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          {/* Delivery Price */}
          <div className="space-y-1.5">
            <Label htmlFor="delivery-price" className="text-sm font-semibold">
              Price (KES) (optional)
            </Label>
            <Input
              id="delivery-price"
              type="number"
              step="0.01"
              min="0"
              placeholder="350.00"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          {/* Delivery Description */}
          <div className="space-y-1.5">
            <Label htmlFor="delivery-description" className="text-sm font-semibold">
              Description <span className="text-xs text-muted-foreground font-normal">(Optional)</span>
            </Label>
            <Textarea
              id="delivery-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={loading}
              className="resize-none text-sm"
            />
          </div>

          <DialogFooter className="pt-4 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={() => handlers.toggle()}
              disabled={loading}
            >
              Cancel
            </Button>
            <Submitbtn type="button" text={btntext} btnfn={handleSubmit} loading={loading} />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}