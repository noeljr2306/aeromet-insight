"use client";

import { DataTable } from "@/components/data-table/data-table";

import { columns } from "./columns";

interface Props {
  observations: any[];
}

export default function ObservationTable({ observations }: Props) {
  return (
    <DataTable columns={columns} data={observations} searchColumn="station" />
  );
}
