import { create } from "zustand";
import { getSafeJSON } from "@/lib/utils";
import planBadge from "@/app/components/PlanBadge";

interface Plan {
  planType: string;
  usage: number;
}

interface AppStateStore {
  hideMenu: boolean;
  toggleMenu: () => void;
  isOverview: boolean | null;
  setOverview: (value: boolean) => void;
  companyList: string[];
  setCompanyList: (value: any) => void;
  groupId: number | null;
  plan: Plan | null;
  planChild: Plan | null;
  statusPlan: string | null;
  disableParent: boolean;
  setDisableParent: (value: boolean) => void;
  setGroupId: (value: null | number) => void;
  setPlan: (value: Plan | null) => void;
  setPlanChild: (value: Plan | null) => void;
  setStatusPlan: (value: string) => void;
  remainingBalance: number;
  setRemainingBalance: (value: number) => void;
  selectedCompany: string | null;
  setSelectedCompany: (value: string) => void;
  companyOptions: any;
  notifications: any[]
  setCompanyOptions: (value: any) => void;
  sdSubscriptionStatus: boolean;
  subscriptionDetail: any;
  setSubscriptionDetail: (value: any) => void;
  setSDSubscriptionStatus: (value: boolean) => void;
  setNotifications: (value:any) => void;
}

const useAppStateStore = create<AppStateStore>((set) => ({
  hideMenu: false,
  remainingBalance: 0,
  isOverview: null,
  companyList: [],
  groupId: null,
  plan: null,
  planChild: null,
  statusPlan: null,
  selectedCompany: getSafeJSON("selectedCompany", "overview"),
  disableParent: false,
  companyOptions: [],
  notifications: [],
  sdSubscriptionStatus: false,
  subscriptionDetail: null,
  toggleMenu: () => set((state) => ({ hideMenu: !state.hideMenu })),
  setGroupId: (value) => set(() => ({ groupId: value })),
  setOverview: (value) => set(() => ({ isOverview: value })),
  setCompanyList: (value) => set(() => ({ companyList: value })),
  setRemainingBalance: (value) => set(() => ({ remainingBalance: value })),
  setSelectedCompany: (value) => set(() => ({ selectedCompany: value })),
  setDisableParent: (value) => set(() => ({ disableParent: value })),
  setCompanyOptions: (value) => set(() => ({ companyOptions: value })),
  setSDSubscriptionStatus: (value) =>
    set(() => ({ sdSubscriptionStatus: value })),
  setSubscriptionDetail: (value) => set(() => ({ subscriptionDetail: value })),
  setNotifications: (value) => set(() => ({ notifications: value })),
  setPlan: (value) => set(() => ({ plan: value })),
  setPlanChild: (value) => set(() => ({ planChild: value })),
  setStatusPlan: (value) => set(() => ({ statusPlan: value })),
}));

export default useAppStateStore;
