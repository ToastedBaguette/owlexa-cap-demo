import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { CalendarFold } from "lucide-react";

interface Props {
  options: any[];
  placeholder?: string;
  value: string;
  granularity?: boolean;
  borderLess?: boolean;
  onSelect: (value: string) => void;
}
function SelectComponent({
  options,
  placeholder,
  value,
  granularity = false,
  borderLess = false,
  onSelect,
}: Props) {
  return (
    <Select value={value} onValueChange={onSelect}>
      <SelectTrigger
        className={cn(
          "w-[150px] bg-white",
          !granularity && !borderLess ? "border border-gray-300" : "border-0",
        )}
      >
        <div className="flex gap-2 items-center">
          {granularity && <CalendarFold size={19} />}

          <SelectValue
            className="bg-sky-600 font-semibold"
            placeholder={placeholder}
          />
        </div>
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => {
          return (
            <SelectItem
              key={option.value}
              value={option.value}
              disabled={!!option.disabled}
            >
              {option.label}
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}

export default SelectComponent;
