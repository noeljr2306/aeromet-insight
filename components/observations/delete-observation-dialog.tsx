"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onOpenChange: (value: boolean) => void;
  observationId: string;
}

export default function DeleteObservationDialog({
  open,
  onOpenChange,
  observationId,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  async function deleteObservation() {
    try {
      setLoading(true);

      const response = await fetch(`/api/observations/${observationId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error();
      }

      onOpenChange(false);
      toast.success("Observation deleted successfully");
      router.refresh();
    } catch {
      toast.error("Unable to delete observation.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Observation?</AlertDialogTitle>

          <AlertDialogDescription>
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>

          <AlertDialogAction disabled={loading} onClick={deleteObservation}>
            {loading ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
