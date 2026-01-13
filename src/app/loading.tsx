import React from "react";
import Image from "next/image";
import LoadingComponent from "../../public/spin-loader.gif";

function Loading() {
  return (
    <div className="flex w-full h-[100vh] justify-center items-center">
      <Image width={200} src={LoadingComponent} alt="" priority />
    </div>
  );
}

export default Loading;
