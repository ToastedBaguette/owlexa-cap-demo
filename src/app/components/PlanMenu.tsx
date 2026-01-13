import React, { useEffect, useState } from "react";
import { configs } from "@/app/configs";
import { checkMemberGroup, checkParent, cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "zustand";
import useAppStateStore from "@/app/store";
import { icons } from "lucide-react";

interface Props {
  name: string;
  color?: string;
  size: number;
}

interface Menu {
  label: string;
  slug: string;
  disabled: boolean;
  icon: keyof typeof icons;
}

interface PropsCom {
  overview?: boolean;
}

const Icon = ({ name, color, size }: Props) => {
  const LucideIcon = icons[name as keyof typeof icons];
  return <LucideIcon color={color} size={size} />;
};

function PlanMenu({ overview }: PropsCom) {
  if (typeof window !== "undefined") {
    const pathname = usePathname();
    const stateStore = useStore(useAppStateStore);
    const [visibleMenu, setVisibleMenu] = React.useState<Menu[]>();
    const [isMemberGroup, setIsMemberGroup] = useState(null);

    const plan = !overview ? stateStore.planChild : stateStore.plan;

    const renderAvailableMenu = async () => {
      let menuStructure: any = [];

      const isParent = (await checkParent()) === "true"
      const haveMember = (await checkMemberGroup()) === "true"

      if (isParent) {
        if (haveMember) {

          if (plan?.planType !== "owl-platinum") {
            if (plan?.planType === "owl-gold") {
              menuStructure = configs.menus.map((menu) => {
                if (
                  menu.slug !== "utilization" &&
                  menu.slug !== "qna-polis" &&
                  menu.slug !== "suspicious"
                ) {
                  return menu;
                } else {
                  return {
                    ...menu,
                    disabled: true,
                  };
                }
              });
            } else {
              menuStructure = configs.menus.map((menu) => {
                if (
                  menu.slug !== "explorer" &&
                  menu.slug !== "diagnosis" &&
                  menu.slug !== "provider" &&
                  menu.slug !== "member" &&
                  menu.slug !== "utilization" &&
                  menu.slug !== "qna-polis" &&
                  menu.slug !== "suspicious"
                ) {
                  return menu;
                } else {
                  return {
                    ...menu,
                    disabled: true,
                  };
                }
              });
            }

            if (!overview) {
              menuStructure.splice(0, 1);
            }
          } else {
            if (overview) {
              return configs.menus
            } else {
              menuStructure = configs.menus.filter((menu) => {
                return (
                  menu.slug !== "overview" &&
                  menu.slug !== "utilization" &&
                  menu.slug !== "qna-polis" &&
                  menu.slug !== "suspicious"
                )
              });
            }
          }
        } else {
          // Parent (Hidden)
          if (overview) {
            menuStructure = configs.menus.filter((menu) => {
              return menu.slug === "overview";
            });
          } else {
            if (
              plan?.planType === "owl-platinum" ||
              plan?.planType === "owl-gold"
            ) {
              menuStructure = configs.menus.filter((menu) => {
                return (
                  menu.slug !== "overview" &&
                  menu.slug !== "utilization" &&
                  menu.slug !== "qna-polis" &&
                  menu.slug !== "suspicious"
                );
              });
            } else {
              menuStructure = configs.menus.filter((menu) => {
                return (
                  menu.slug !== "overview" &&
                  menu.slug !== "explorer" &&
                  menu.slug !== "diagnosis" &&
                  menu.slug !== "provider" &&
                  menu.slug !== "member" &&
                  menu.slug !== "utilization" &&
                  menu.slug !== "qna-polis" &&
                  menu.slug !== "suspicious"
                );
              });
            }
          }
        }
      } else {
        // Company (disabled)
        if (plan?.planType !== "owl-platinum") {
          if (plan?.planType === "owl-gold") {
            menuStructure = configs.menus.map((menu) => {
              if (
                menu.slug !== "utilization" &&
                menu.slug !== "qna-polis" &&
                menu.slug !== "suspicious"
              ) {
                return menu;
              } else {
                return {
                  ...menu,
                  disabled: true,
                };
              }
            });
          } else {
            menuStructure = configs.menus.map((menu) => {
              if (
                menu.slug !== "explorer" &&
                menu.slug !== "diagnosis" &&
                menu.slug !== "provider" &&
                menu.slug !== "member" &&
                menu.slug !== "utilization" &&
                menu.slug !== "qna-polis" &&
                menu.slug !== "suspicious"
              ) {
                return menu;
              } else {
                return {
                  ...menu,
                  disabled: true,
                };
              }
            });
          }
        } else {
          const fullMenu = [...configs.menus].filter((menu) => {
            return menu.slug !== "overview";
          });
          return fullMenu;
        }

        menuStructure.splice(0, 1);
      }

      return menuStructure;
    };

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

    useEffect(() => {
      renderAvailableMenu().then((res) => {
        setVisibleMenu(res);
      });
    }, [overview, plan, stateStore.selectedCompany]);

    return visibleMenu?.map((menu: any) => {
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
                pathname === `/${menu.label === "dashboard" ? "" : menu.slug}`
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
    });
  }
}

export default PlanMenu;
