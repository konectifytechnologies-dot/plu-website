import { useState } from "react";
import { DoorOpen } from "lucide-react";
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
import Notiflix from "notiflix";
import { useQueryClient } from "@tanstack/react-query";

export default function RemoveTenant({ id, tenantName, query }) {
  const [isRemoving, setIsRemoving] = useState(false);
  const queryClient = useQueryClient()

  const handleRemove = async () => {
    setIsRemoving(true);
    try {
      const { data } = await axios.delete(`/api/vacate/tenant/${id}`);
      if (data?.code === 3) {
        Notiflix.Notify.failure(data?.error || "Could not remove tenant from the unit.", {position:'center-top'});
        return;
      }
      Notiflix.Notify.success(data?.message || "Tenant removed from the unit.", {position:'center-top'});
      queryClient.invalidateQueries(query);
      setIsRemoving()
    } catch (error) {
      Notiflix.Notify.failure(error.response?.data?.message || "Failed to remove tenant from the unit.", {position:'center-top'});
    } finally {
      setIsRemoving(false);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button type="button" variant="outline" size="sm" className="h-9 border-amber-200 px-3 text-amber-700 hover:bg-amber-50">
          <DoorOpen size={15} /> Remove from unit
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Remove tenant from unit?</AlertDialogTitle>
          <AlertDialogDescription>
            {tenantName} will no longer be assigned to this unit. This does not delete the tenant.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isRemoving}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            type="button"
            disabled={isRemoving}
            onClick={(event) => {
              event.preventDefault();
              void handleRemove();
            }}
            className="bg-red-600 text-white hover:bg-red-700"
          >
            {isRemoving ? "Removing..." : "Remove tenant"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
