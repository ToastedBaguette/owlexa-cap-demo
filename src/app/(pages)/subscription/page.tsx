import React from "react";

function Page() {
  return (
    <div className="w-full h-full flex justify-center items-center">
      <div className="w-[500px] bg-white shadow rounded-md p-8">
        <h3 className="font-semibold text-2xl">
          Your Subscription Has Expired
        </h3>
        <p>
          We're sorry to inform you that your subscription has expired. Don't
          worry, you can easily renew your subscription to continue enjoying all
          the exclusive benefits.
        </p>
        <p>
          To extend your subscription, please contact our{" "}
          <strong>sales representative</strong>
          who will assist you with the renewal process.
        </p>
      </div>
    </div>
  );
}

export default Page;
