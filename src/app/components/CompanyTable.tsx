import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Props {
  data: any;
  column?: string;
}
function CompanyTable({ data, column }: Props) {
  return (
    <Table className="w-full flex flex-col mb-4">
      <TableHeader className="bg-slate-100">
        <TableRow className="font-bold text-slate-800">
          <TableHead className="w-[200px]">Company</TableHead>
          <TableHead>{column}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className="w-full max-h-72 overflow-y-auto">
        {data.map((item: any) => {
          return (
            <TableRow key={item.companyName}>
              <TableCell className="w-[200px]">{item.companyName}</TableCell>
              <TableCell>
                {item.data?.map((diagnostic: any) => {
                  return (
                    <Badge
                      key={diagnostic}
                      className="bg-sky-600 m-0.5 pointer-events-none"
                    >
                      {diagnostic}
                    </Badge>
                  );
                })}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

export default CompanyTable;
