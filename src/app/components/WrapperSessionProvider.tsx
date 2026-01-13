"use client";
import React, { ReactNode, useEffect } from "react";
import { getSession, SessionProvider } from "next-auth/react";
import { useStore } from "zustand";
import useAppStateStore from "@/app/store";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import subscriptionService from "@/app/services/subscription";
import dayjs from "dayjs";
import queryService from "@/app/services/query";
import notificationService from "@/app/services/notification";

function WrapperSessionProvider({ children }: { children: ReactNode }) {
  const stateStore = useStore(useAppStateStore);
  const router = useRouter();

  useEffect(() => {
    getSession().then((res) => {
      sessionStorage.setItem("user", JSON.stringify(res?.user));
    });
  }, []);

  const { data: subscription, isFetched: subscriptionReady } = useQuery({
    queryKey: ["subscription"],
    queryFn: async () => {
      const response = await subscriptionService.fetchSubscription();
      const endDate = dayjs(response?.data.data.end_date);
      const todayDate = dayjs();
      const isExpired = endDate.diff(todayDate, "days");
      if (isExpired < 0) {
        stateStore.setStatusPlan("expired");
      } else {
        stateStore.setStatusPlan("active");
      }
      stateStore.setPlan({
        planType: response?.data.data.plan!,
        usage: response?.data.data.usage.total_amount!,
      });
      return response
    },
  });

  const { data: sdSubscription, isFetched: subscriptionStatusReady } = useQuery(
    {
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
    },
  );

  const { data } = useQuery({
    queryKey: ["companyList"],
    queryFn: async () => {
      if (stateStore.statusPlan === "active") {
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
          localStorage.setItem("companyList", JSON.stringify(companies));
          stateStore.setOverview(true);

          if (sessionStorage.getItem("selectedCompany")) {
            router.replace(`/dashboard`);
            return;
          }
          if (stateStore.selectedCompany === "overview") {
            router.replace(`/overview`);
          } else {
            router.replace(`/dashboard`);
          }
        } else {
          stateStore.setDisableParent(true);
          stateStore.setOverview(false);
          router.replace(`/dashboard`);
        }
      } else {
        router.replace(`/subscription`);
      }

      return [];
    },
    enabled: subscriptionReady,
    refetchOnWindowFocus: false
  });

  const { data: notifications } = useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      const notifications = await notificationService.fetchNotification();
      stateStore.setNotifications(notifications?.data.data);
      return notifications
    },
  });

  return <SessionProvider>{children}</SessionProvider>;
}

export default WrapperSessionProvider;
