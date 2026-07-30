"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import ObservationActions from "@/components/observations/observation-actions";

export interface ObservationColumn {
  id: string;
  station: string;
  temperature: number;
  humidity: number;
  pressure: number;
  windSpeed: number;
  visibility: number;
  observationTime: Date;
}

export const columns: ColumnDef<ObservationColumn>[] = [
  {
    accessorKey: "station",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Station" />
    ),
  },

  {
    accessorKey: "temperature",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Temperature" />
    ),
  },

  {
    accessorKey: "humidity",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Humidity" />
    ),
  },

  {
    accessorKey: "pressure",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Pressure" />
    ),
  },

  {
    accessorKey: "windSpeed",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Wind Speed" />
    ),
  },

  {
    accessorKey: "visibility",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Visibility" />
    ),
  },

  {
    accessorKey: "observationTime",

    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Observation Time" />
    ),
  },

  {
    id: "actions",

    header: "Actions",

    enableSorting: false,

    cell: ({ row }) => <ObservationActions observationId={row.original.id} />,
  },
];
