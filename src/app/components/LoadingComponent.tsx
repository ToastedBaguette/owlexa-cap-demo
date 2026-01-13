import React from "react";
import Image from "next/image";
function LoadingComponent() {
  return (
    <div className="w-full h-full flex justify-center items-center -mt-10 flex-col">
      <Image
        src={require("../../../public/spin-loader.gif")}
        alt="Loading Data"
        width={150}
        priority
      />
    </div>
  );
}

export default LoadingComponent;
