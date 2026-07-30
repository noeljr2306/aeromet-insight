"use client";

import { useState } from "react";

import { MoreHorizontal, Eye, Pencil, Trash2 } from "lucide-react";
import EditObservationDialog from "./edit-observation-dialog";
import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import DeleteObservationDialog from "./delete-observation-dialog";
import ObservationDetailsDialog from "./observation-details-dialog";

interface Props {
  observationId: string;
}

export default function ObservationActions({ observationId }: Props) {
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="h-5 w-5" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setViewOpen(true)}>
            <Eye className="mr-2 h-4 w-4" />
            View
          </DropdownMenuItem>

          <DropdownMenuItem onClick={() => setEditOpen(true)}>
            <Pencil className="mr-2 h-4 w-4" />
            Edit
          </DropdownMenuItem>

          <DropdownMenuItem
            className="text-red-600"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
        <EditObservationDialog
          open={editOpen}
          onOpenChange={setEditOpen}
          observationId={observationId}
        />
      </DropdownMenu>

      <ObservationDetailsDialog
        open={viewOpen}
        onOpenChange={setViewOpen}
        observationId={observationId}
      />

      <DeleteObservationDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        observationId={observationId}
      />
    </>
  );
}
