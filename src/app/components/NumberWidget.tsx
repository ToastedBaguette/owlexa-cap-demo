import React from "react";
import { UsersRound } from "lucide-react";

interface Props {
  data: any;
  label: string;
}
function NumberWidget({ data, label }: Props) {
  return (
    <div className="flex justify-center items-center flex-col">
      <UsersRound className="mb-2" color="#8D93AB" size={45} />
      <h2 className="text-6xl font-bold text-[#325fa6]">
        {`${Number(data?.data?.data.totalMember).toLocaleString(undefined, {
          minimumFractionDigits: 0,
        })}`}
      </h2>
      <h3 className="font-semibold uppercase mt-2">{label}</h3>
    </div>
  );
}

export default NumberWidget;
