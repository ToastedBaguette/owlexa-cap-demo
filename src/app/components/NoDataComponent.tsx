import React from "react";
import Image from "next/image";

interface Props {
  error?: boolean;
}
function NoDataComponent({ error }: Props) {
  return (
    <div className="w-full h-full flex justify-center items-center -mt-10 flex-col">
      <Image
        src={require("../../../public/empty-folder.png")}
        alt="No Data Available"
        width={40}
      />
      <span className="text-sm mt-2 text-gray-400">
        {error ? "Oops Something Went Wrong" : "Data Not Available"}
      </span>
    </div>
  );
}

export default NoDataComponent;
