import { useState } from 'react';
import { Layers, Plus, X } from 'lucide-react';
import { useDisclosure } from '@mantine/hooks';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"







// --- Create Collection Dialog Component ---

export default function CreateCollectionDialog({ isOpen, onClose, onCreate }) {
  const [collectionName, setCollectionName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = collectionName.trim();
    if (!trimmedName) return;

    if (onCreate) {
      onCreate(trimmedName);
    }

    // Reset & Close
    setCollectionName('');
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose}>
      <DialogTrigger asChild>
        <Button>
            <Plus /> Add Collection
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
            <DialogTitle>
                <div className="flex items-center gap-2">
                    <Layers className="h-5 w-5 text-primary" />
                    <h2 className="text-lg font-semibold text-foreground">Create Collection</h2>
                </div>
            </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="collection-name">Collection Name</Label>
          <Input
            id="collection-name"
            type="text"
            required
            placeholder="e.g. Summer Outfits, Best Sellers, Featured"
            value={collectionName}
            onChange={(e) => setCollectionName(e.target.value)}
            autoFocus
          />
        </div>
      </form>
        <DialogFooter>
          <DialogClose >
            <Button type="button" variant="outline">
                Cancel
            </Button>
          </DialogClose>
            <Button type="submit" disabled={!collectionName.trim()}>
                Create
            </Button>
        </DialogFooter>
      </DialogContent>
      

      {/* Form Body */}
      
    </Dialog>
  );
}