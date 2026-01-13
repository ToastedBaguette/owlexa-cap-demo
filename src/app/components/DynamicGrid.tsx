import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import SelectComponent from "@/app/components/Select";
import { configs } from "@/app/configs";
import { PlusCircle, X } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { fetchLabelValue } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import event = google.maps.event;
import { toLower } from "lodash";

interface Props {
  data: any;
  metric: string | undefined;
  onSelectMetric?: (value: string) => void;
  handleSubmitDimension: (value: any) => void;
  params: any;
}
function DynamicGrid({
  data,
  metric,
  onSelectMetric,
  handleSubmitDimension,
  params,
}: Props) {
  const [showType, setShowType] = useState(params.type);
  const [showJoinDate, setShowJoinDate] = useState(params.joinDate);
  const [showDivision, setShowDivision] = useState(params.division);
  const [open, setOpen] = useState(false);
  const [keyword, setKeyword] = useState("");

  const handleCheckType = (value: boolean) => {
    setShowType(!showType);
  };

  const handleCheckJoin = (value: boolean) => {
    setShowJoinDate(!showJoinDate);
  };

  const handleCheckDivision = (value: boolean) => {
    setShowDivision(!showDivision);
  };

  const onHandleSelectDimension = () => {
    setOpen(false);
    handleSubmitDimension({
      type: showType,
      joinDate: showJoinDate,
      division: showDivision,
    });
  };

  const onHandleSearchChange = (event: any) => {
    setKeyword(event.target.value);
  };

  return (
    <div className="flex-col w-full">
      <div className="flex justify-between mt-5">
        <div className="flex gap-2 items-center justify-center">
          <div>
            <Input
              onChange={onHandleSearchChange}
              value={keyword}
              className="py-1 text-sm"
              placeholder="Search Provider Here"
            />
          </div>
          <div className="font-semibold text-sm ml-3 gap-1">
            <Popover open={open} onOpenChange={() => setOpen(!open)}>
              <PopoverTrigger className="flex gap-1">
                <PlusCircle size={18} />
                <div className="w-full h-full items-center">Add Dimension</div>
              </PopoverTrigger>
              <PopoverContent>
                <div className="mb-2">
                  <div className="flex items-center space-x-2 p-2">
                    <Checkbox
                      id="division"
                      checked={showDivision}
                      onCheckedChange={handleCheckDivision}
                    />
                    <label
                      htmlFor="division"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Division
                    </label>
                  </div>
                  <div className="flex items-center space-x-2 p-2">
                    <Checkbox
                      id="join"
                      checked={showJoinDate}
                      onCheckedChange={handleCheckJoin}
                    />
                    <label
                      htmlFor="join"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Join Date
                    </label>
                  </div>
                  <div className="flex items-center space-x-2 p-2">
                    <Checkbox
                      id="type"
                      checked={showType}
                      onCheckedChange={handleCheckType}
                    />
                    <label
                      htmlFor="type"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Member Type
                    </label>
                  </div>
                </div>
                <Button
                  onClick={onHandleSelectDimension}
                  className="w-full bg-sky-800"
                >
                  Add Dimension
                </Button>
              </PopoverContent>
            </Popover>
          </div>
          {params.joinDate && (
            <Badge className="bg-sky-600 hover:bg-sky-600 flex justify-between items-center gap-x-2">
              Join Date
              <X
                size={15}
                onClick={() => {
                  setShowJoinDate(false);
                  handleSubmitDimension({
                    type: showType,
                    joinDate: false,
                    division: showDivision,
                  });
                }}
                className="cursor-pointer"
              />
            </Badge>
          )}
          {params.type && (
            <Badge className="bg-sky-600 hover:bg-sky-600 flex justify-between items-center gap-x-2">
              Member Type
              <X
                onClick={() => {
                  setShowType(false);
                  handleSubmitDimension({
                    type: false,
                    joinDate: showJoinDate,
                    division: showDivision,
                  });
                }}
                size={15}
                className="cursor-pointer"
              />
            </Badge>
          )}
          {params.division && (
            <Badge className="bg-sky-600 hover:bg-sky-600 flex justify-between items-center gap-x-2">
              Division
              <X
                onClick={() => {
                  setShowDivision(false);
                  handleSubmitDimension({
                    type: showType,
                    joinDate: showJoinDate,
                    division: false,
                  });
                }}
                size={15}
                className="cursor-pointer"
              />
            </Badge>
          )}
        </div>

        <div className="flex gap-2 justify-center items-center">
          <span className="font-semibold text-sm">Metric</span>
          <SelectComponent
            options={configs.options.metricOption}
            placeholder="Select"
            borderLess
            value={metric!}
            onSelect={onSelectMetric!}
          />
        </div>
      </div>
      <ScrollArea className="w-full h-80 mt-3 p-1">
        <Table>
          <TableHeader className="bg-blue-700 pointer-events-none">
            <TableRow>
              <TableHead className="w-[150px] text-white">Month ID</TableHead>
              <TableHead className="text-white">Provider</TableHead>
              {params.type && (
                <TableHead className="text-white">Member Type</TableHead>
              )}
              {params.joinDate && (
                <TableHead className="text-white">Join Date</TableHead>
              )}
              {params.division && (
                <TableHead className="text-white">Division</TableHead>
              )}
              <TableHead className="text-right text-white">
                {fetchLabelValue("metricOption", metric!)}
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {data
              .filter((row: any) => {
                return keyword !== ""
                  ? toLower(row.providerName).includes(toLower(keyword))
                  : row;
              })
              .map((row: any, index: number) => {
                return (
                  <TableRow key={index}>
                    <TableCell className="font-medium">
                      {row.monthYear}
                    </TableCell>
                    <TableCell>{row.providerName}</TableCell>
                    {params.type && <TableCell>{row.memberType}</TableCell>}
                    {params.joinDate && <TableCell>{row.joinDate}</TableCell>}
                    {params.division && <TableCell>{row.division}</TableCell>}
                    <TableCell className="text-right">
                      {`${Number(row[metric!]).toLocaleString("id-ID", {
                        minimumFractionDigits: 0,
                      })}`}
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </ScrollArea>
    </div>
  );
}

export default DynamicGrid;
