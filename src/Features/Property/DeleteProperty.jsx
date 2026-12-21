import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import axios from "@/lib/axios";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function DeleteProperty({ propertyId, propertyName = "this property" }) {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  

  const handleDelete = async (event) => {
    event.preventDefault();
    setIsDeleting(true);
    try {
  
      const { data } = await axios.delete(`/api/delete/property/${propertyId}`);
      console.log(data);
      if (data?.code === 3 || data?.success === false) {
        toast.error(data?.message || data?.error || "Could not delete property.");
        return;
      }
      toast.success(data?.message || "Property deleted successfully.");
      setOpen(false);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["USER_PROPERTIES"] }),
        queryClient.invalidateQueries({ queryKey: ["RECENT_PROPERTIES"] }),
      ]);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete property. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button type="button" variant="outline" className="flex-1 border-red-100 text-red-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700">
          <Trash2 size={16} className="mr-2" />
          Delete
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete property?</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete {propertyName} and cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            type="button"
            disabled={isDeleting}
            onClick={handleDelete}
            className="bg-red-600 text-white hover:bg-red-700"
          >
            {isDeleting ? "Deleting…" : "Delete property"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
