import React, { ReactNode } from "react";
import Navbar from "@/app/components/Navbar";
import SideBar from "@/app/components/SideBar";
import { TooltipProvider } from "@/components/ui/tooltip";
import MainLayout from "../components/MainLayout";
import { promises as fs } from 'fs';

async function Layout({ children }: { children: ReactNode }) {
  const version = await fs.readFile(process.cwd() + '/VERSION', 'utf8');
  return (
    <>
      <TooltipProvider delayDuration={100}>
        <Navbar />
        <div className="flex w-full h-[100vh] z-0">
          <SideBar version={version} />
          <MainLayout>
            {children}
          </MainLayout>
        </div>
      </TooltipProvider>
    </>
  );
}

export default Layout;
