"use client";
import React, { useEffect, useState } from "react";
import { configs } from "@/app/configs";

import { icons } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { checkMemberGroup, cn } from "@/lib/utils";
import { useStore } from "zustand";
import useAppStateStore from "@/app/store";
import queryService from "@/app/services/query";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";

interface Props {
  name: string;
  color?: string;
  size: number;
}

const Icon = ({ name, color, size }: Props) => {
  const LucideIcon = icons[name];
  return <LucideIcon color={color} size={size} />;
};

function SideBar() {
  if (typeof window !== "undefined") {
    const pathname = usePathname();
    const stateStore = useStore(useAppStateStore);
    const router = useRouter();
    const [isMemberGroup, setIsMemberGroup] = useState(null);

    useQuery({
      queryKey: ["sdSubscription"],
      queryFn: async () => {
        const subscription = await queryService.fetchSDSubscription();
        stateStore.setSDSubscriptionStatus(
          subscription?.data.data.subscription_status === "ACTIVE",
        );
        if (subscription?.data.data.subscription_status === "ACTIVE") {
          stateStore.setSubscriptionDetail({
            client_id: subscription?.data.data.clientId,
            client_secret: subscription?.data.data.clientSecret,
          });
        }

        return [];
      },
    });

    const { data } = useQuery({
      queryKey: ["companyList"],
      queryFn: async () => {
        const companyStructure = await queryService.fetchSiblingCompany();
        if (companyStructure) {
          const companies = [];
          companies.push({
            label: companyStructure?.data?.data.parent.parentGroupName,
            id: companyStructure?.data?.data.parent.parentGroupId,
            value: "overview",
          });

          companyStructure?.data?.data.siblings.map((company: any) => {
            companies.push({
              label: company.memberGroupName,
              id: company.memberGroupId,
              value: company.memberGroupName,
            });
          });

          const list = companies
            .filter((obj) => {
              return obj.value !== "overview";
            })
            .map((item) => {
              return item.label;
            });

          stateStore.setCompanyList(list);
          stateStore.setCompanyOptions(companies);
          const selectedCompanySession =
            sessionStorage.getItem("selectedCompany");
          if (selectedCompanySession) {
            stateStore.setGroupId(Number(selectedCompanySession));
            const selectedCompany = companies.find((obj: any) => {
              return obj.id === Number(selectedCompanySession);
            });
            if (selectedCompany) {
              stateStore.setOverview(false);
              stateStore.setSelectedCompany(selectedCompany?.value);
            }
          }
        } else {
          stateStore.setDisableParent(true);
        }

        return [];
      },
      enabled:
        !Boolean(stateStore.companyList.length > 0) ||
        Boolean(sessionStorage.getItem("selectedCompany")),
    });

    useEffect(() => {
      checkMemberGroup().then((res) => {
        if (res === "false") {
          // parent broker
          stateStore.setOverview(true);
        }
        if (res === "true" && stateStore.companyList.length > 0) {
          // parent as company
          stateStore.setOverview(true);
        }

        setIsMemberGroup(res);
      });
    }, [stateStore.companyList]);

    const handleOnSelect = async (event: any) => {
      if (event === "overview") {
        stateStore.setOverview(true);
        stateStore.setGroupId(null);
        sessionStorage.removeItem("selectedCompany");
      } else {
        const selectedCompany = stateStore.companyOptions?.find((obj: any) => {
          return obj.label === event;
        });

        stateStore.setGroupId(selectedCompany?.id);
        stateStore.setOverview(false);
        sessionStorage.setItem("selectedCompany", `${selectedCompany?.id}`);
      }
      stateStore.setSelectedCompany(event);
      router.replace(`/`);
    };

    return (
      <div
        className={cn(
          "bg-[#325fa6] py-20 transition-all relative",
          stateStore.hideMenu ? "w-[50px]" : "w-[350px] ",
        )}
      >
        {!stateStore.hideMenu && (
          <div className="text-white text-sm px-3 pb-4 flex flex-col justify-between items-center">
            {!stateStore.disableParent && (
              <Select
                value={stateStore.selectedCompany}
                onValueChange={handleOnSelect}
              >
                <SelectTrigger className="border-0 focus:ring-0">
                  <div className="text-left">
                    <h3 className="font-semibold">Company</h3>
                    <div className="overflow-hidden w-[200px]">
                      <h4>
                        <SelectValue />
                      </h4>
                    </div>
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {JSON.parse(localStorage.getItem("companyList"))?.map(
                    (company: any) => {
                      return (
                        <SelectItem key={company.value} value={company.value}>
                          {company.label}
                        </SelectItem>
                      );
                    },
                  )}
                </SelectContent>
              </Select>
            )}
          </div>
        )}
        {isMemberGroup !== null &&
          configs.menus
            .filter((menu) => {
              if (stateStore.plan?.planType !== "owl-platinum") {
                if (stateStore.plan?.planType === "owl-gold") {
                  return (
                    menu.slug !== "utilization" &&
                    menu.slug !== "qna-polis" &&
                    menu.slug !== "suspicious"
                  );
                } else {
                  return (
                    menu.slug !== "explorer" &&
                    menu.slug !== "diagnosis" &&
                    menu.slug !== "provider" &&
                    menu.slug !== "member" &&
                    menu.slug !== "utilization" &&
                    menu.slug !== "qna-polis" &&
                    menu.slug !== "suspicious"
                  );
                }
              }
              if (!stateStore.isOverview || stateStore.groupId !== null) {
                return menu.slug !== "overview";
              } else {
                if (isMemberGroup === "true") {
                  return menu;
                } else {
                  return menu.slug === "overview";
                }
              }
            })
            .map((menu) => {
              return (
                <Link
                  href={menu.slug}
                  key={menu.label}
                  className={cn("", menu.disabled && "pointer-events-none")}
                >
                  <div
                    className={cn(
                      "py-3 px-3 font-medium text-sm text-white cursor-pointer flex justify-start gap-2 items-start opacity-90 hover:bg-[rgb(255,255,255,0.3)]",
                      menu.slug !== "" &&
                        pathname ===
                        `/${menu.label === "dashboard" ? "" : menu.slug}`
                        ? "bg-[rgb(255,255,255,0.2)]"
                        : "",
                      menu.disabled ? "opacity-40" : "",
                    )}
                  >
                    <Icon name={menu.icon} size={20} color="white" />
                    {!stateStore.hideMenu && menu.label}
                  </div>
                </Link>
              );
            })}
        {!stateStore.hideMenu && (
          <div className="w-full absolute p-2 bottom-0 text-xs opacity-75 text-white flex justify-between items-center">
            <div>
              {process.env.NEXT_PUBLIC_VERSION
                ? process.env.NEXT_PUBLIC_VERSION
                : "-"}
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default SideBar;
