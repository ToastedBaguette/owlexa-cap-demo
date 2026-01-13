"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  Activity,
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { useStore } from "zustand";
import useAppStateStore from "@/app/store";
import { checkMemberGroup, cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { handleLogout } from "@/app/actions";
import { useRouter } from "next/navigation";
import { split } from "lodash";
import PlanBadge from "@/app/components/PlanBadge";
import { useQuery } from "@tanstack/react-query";
import subscription from "../services/subscription";
import dayjs from "dayjs";
import notification from "../services/notification";

function Navbar() {
  const router = useRouter();
  const stateStore = useStore(useAppStateStore);
  const [open, setOpen] = useState(stateStore?.notifications?.length > 0);
  const [isParent, setIsParent] = useState(false);

  const userName = typeof window !== 'undefined' && sessionStorage.getItem("user") !== "undefined"
    ? JSON?.parse?.(sessionStorage.getItem("user") || "{}")?.name
    : ""

  const { data: expiredDate } = useQuery({
    queryKey: ["account-expired-date"],
    queryFn: async () => {
      const req = await subscription.fetchSubscription()
      return req?.data.data.end_date
    }
  })

  const { data: latestUpdate } = useQuery({
    queryKey: ["account-latest-update"],
    queryFn: async () => {
      const req = await notification.latestUpdate()
      return req?.data[0]
    }
  })

  const toggleMenu = () => {
    stateStore.toggleMenu();
  };

  const handleSignOut = async () => {
    sessionStorage.removeItem('selectedCompany')
    await handleLogout().then(() => {
      router.push(
        `https://auth.mta.tech/realms/owlexa-cap/protocol/openid-connect/logout`,
      );
    });
  };

  const handleProfile = async () => {
    window.open("https://auth.mta.tech/realms/owlexa-cap/portal", "_blank")
  };

  const handleNotifToggle = () => {
    setOpen(!open);
  };

  const checkParentStatus = async () => {
    return await checkMemberGroup();
  };

  useEffect(() => {
    checkParentStatus().then((res) => {
      if (res === "true") {
        setIsParent(true);
      }
    });
  }, []);


  return (
    <div className="bg-[rgba(226,232,240,0.9)] w-full h-16 z-40 flex items-center fixed border-b border-b-gray-300">
      <div
        className={cn(
          "flex items-center relative transition-all",
          !stateStore.hideMenu ? "w-[320px] pl-4" : "w-[50px] justify-center",
        )}
      >
        <Link href="/">
          {!stateStore.hideMenu ? (
            <Image
              src={require("../../../public/logo-owlexa.png")}
              alt="Owlexa Logo"
              width={150}
            />
          ) : (
            <Image
              src={require("../../../public/owlexa-icon.png")}
              alt="Owlexa Logo"
              width={40}
            />
          )}
        </Link>
        <div
          className={cn(
            "absolute bg-white p-0.5 rounded-full border-2 border-sky-800 cursor-pointer hover:bg-sky-800 hover:text-white transition-all",
            stateStore.hideMenu ? "-right-6" : "right-4 ",
          )}
          onClick={toggleMenu}
        >
          {!stateStore.hideMenu ? (
            <ChevronLeft size={15} />
          ) : (
            <ChevronRight size={15} />
          )}
        </div>
      </div>
      <div
        className={cn(
          "flex-1 flex justify-between py-3",
          stateStore.hideMenu ? "pl-8" : "pl-5",
        )}
      >
        <div className="text-sm text-white font-semibold bg-[#325fa6] py-2 px-5 rounded-full flex gap-2 items-center ">
          <Activity />
          Healthcare Analytics Platform
        </div>
        <div className="px-4 flex gap-4 items-center mr-4">
          <p>{`Latest Updated : ${dayjs(latestUpdate?.lastDataUpdate).format("DD MMM YYYY")}`}</p>
          <Popover open={open} onOpenChange={handleNotifToggle}>
            <PopoverTrigger className="cursor-pointer">
              <div className="relative">
                {stateStore.notifications?.length > 0 && (
                  <div className="w-3 h-3 bg-red-500 rounded-full absolute"></div>
                )}

                <Bell />
              </div>
            </PopoverTrigger>
            <PopoverContent>
              <div className="text-sm">
                <h3 className="font-semibold mb-2">
                  Remaining Deposit Balance Low
                </h3>
                {stateStore.notifications?.map((notification) => {
                  return (
                    <div className="border-b border-b-gray-200 py-1">
                      <h4 className="text-xs font-semibold">
                        {notification.company}
                      </h4>
                      <h5 className="text-xs font-semibold text-red-500">
                        IDR {notification.depositOnUse.toLocaleString()}
                      </h5>
                    </div>
                  );
                })}
              </div>
            </PopoverContent>
          </Popover>

          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>
          <Menubar>
            <MenubarMenu>
              <MenubarTrigger className="flex gap-x-2 items-center">
                <span className="text-sm font-semibold">
                  {userName}
                </span>
                <ChevronDown size={15} />
              </MenubarTrigger>
              <MenubarContent align="end">
                {isParent && (
                  <>
                    <div className="p-2 pb-4 text-left bg-gray-100 border-b border-b-gray-300">
                      <PlanBadge
                        plan={split(stateStore.plan?.planType, "-")[1]}
                      />

                      <div className="text-xs mt-2">
                        Expired :{" "}
                        <b>
                          {dayjs(expiredDate).format("DD MMM YYYY")}
                        </b>
                      </div>
                    </div>
                    <MenubarSeparator />
                  </>
                )}
                <MenubarItem onClick={handleProfile}>Profile</MenubarItem>
                <MenubarSeparator />
                <MenubarItem onClick={handleSignOut}>Sign Out</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
