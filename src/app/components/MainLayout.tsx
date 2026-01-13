"use client"
import { ScrollArea } from '@/components/ui/scroll-area'
import React, { ReactNode } from 'react'
import { useStore } from 'zustand';
import useAppStateStore from '../store';

export default function MainLayout({ children }: { children: ReactNode }) {
  const stateStore = useStore(useAppStateStore);

  return (
    <ScrollArea className="h-[100vh]" >
      <div className="py-24 px-5 h-[100vh] w-full transition-all" style={{ width: `calc(100vw - ${stateStore.hideMenu ? "50px" : "300px"})` }}>{children}</div>
    </ScrollArea>
  )
}
