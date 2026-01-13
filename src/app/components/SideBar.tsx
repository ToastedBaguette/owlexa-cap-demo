"use client";
import React from "react";
import { cn } from "@/lib/utils";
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
import { log } from "node:util";
import { useQuery } from "@tanstack/react-query";
import PlanMenu from "@/app/components/PlanMenu";
import subscriptionService from "@/app/services/subscription";
import { useRouter } from "next/navigation";

function SideBar({ version }: { version: string }) {
  const router = useRouter();
  const stateStore = useStore(useAppStateStore);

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
        const selectedCompanySession = typeof window !== "undefined" ? sessionStorage.getItem('selectedCompany') : ""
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
    enabled: !Boolean(stateStore.companyList.length > 0) || Boolean(typeof window !== "undefined" && sessionStorage.getItem('selectedCompany')),
  });

  const handleOnSelect = async (event: any) => {
    if (event === "overview") {
      stateStore.setOverview(true);
      stateStore.setGroupId(null);
      if (typeof window !== "undefined") {
        sessionStorage.removeItem("selectedCompany");
      }
      stateStore.setPlanChild(null);
      router.replace(`/overview`);
    } else {
      const selectedCompany = stateStore.companyOptions?.find((obj: any) => {
        return obj.label === event;
      });

      await subscriptionService
        .fetchSubscription(selectedCompany?.id)
        .then((res) => {
          stateStore.setPlanChild({
            planType: res?.data.data.plan!,
            usage: res?.data.data.usage.total_amount!,
          });
        });

      stateStore.setGroupId(selectedCompany?.id);
      stateStore.setOverview(false);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("selectedCompany", `${selectedCompany?.id}`);
      }
      router.replace(`/dashboard`);
    }

    stateStore.setSelectedCompany(event);
  };

  return (
    <div
      className={cn(
        "bg-[#325fa6] py-20 transition-all relative",
        stateStore.hideMenu ? "w-[50px]" : "w-[300px] ",
      )}
    >
      {!stateStore.hideMenu && (
        <div className="text-white text-sm px-3 pb-4 flex flex-col justify-between items-center">
          {!stateStore.disableParent && (
            <Select
              value={stateStore.selectedCompany || ""}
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
                {typeof window !== "undefined" ? JSON?.parse?.((localStorage.getItem("companyList") || "[]"))?.map(
                  (company: any) => {
                    return (
                      <SelectItem key={company.value} value={company.value}>
                        {company.label}
                      </SelectItem>
                    );
                  },
                ) : null}
              </SelectContent>
            </Select>
          )}
        </div>
      )}
      {stateStore.statusPlan === "active" &&
        (stateStore.planChild ? <PlanMenu /> : <PlanMenu overview />)}
      {!stateStore.hideMenu && (
        <div className="w-full absolute p-2 bottom-0 text-xs opacity-75 text-white flex justify-between items-center">
          <div>
            {version || "-"}
          </div>
        </div>
      )}
    </div>
  );
}

export default SideBar;
