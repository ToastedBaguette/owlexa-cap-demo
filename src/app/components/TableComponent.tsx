import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { getMaxTableRow } from "@/lib/utils";
import { topGroupDiagnosis } from "@/mocks/overview";

interface Props {
  data: any[];
  dynamic?: boolean;
}
function TableComponent({ data, dynamic }: Props) {
  return (
    <ScrollArea className="w-full h-72 ">
      {dynamic ? (
        <Table>
          <TableHeader>
            <TableRow>
              {data.map((item) => {
                return (
                  <TableHead key={item.companyName}>
                    {item.companyName}
                  </TableHead>
                );
              })}
            </TableRow>
          </TableHeader>
          <TableBody>
            {[...Array(getMaxTableRow("data", data))].map((row, index) => {
              return (
                <TableRow key={index}>
                  {data.map((group, indexRow) => {
                    return (
                      <TableCell key={indexRow}>{group.data[index]}</TableCell>
                    );
                  })}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">No</TableHead>
              <TableHead>Provider</TableHead>
              <TableHead className="w-[100px]">Visit</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((provider, index) => {
              return (
                <TableRow key={provider.name}>
                  <TableCell className="font-medium">{index + 1}</TableCell>
                  <TableCell>{provider.name}</TableCell>
                  <TableCell>{provider.visits}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}
    </ScrollArea>
  );
}

export default TableComponent;
