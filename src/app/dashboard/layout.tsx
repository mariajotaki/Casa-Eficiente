
'use client';

import { EnergyProvider } from '@/hooks/use-energy-store';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { BarChart2, LayoutTemplate, Zap } from 'lucide-react';
import Link from 'next/link';

function Header() {
  return (
    <header className="border-b p-2 flex justify-between items-center">
       <SidebarTrigger />
    </header>
  )
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <EnergyProvider>
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2 p-2">
              <Zap className="h-8 w-8 text-accent" />
              <h1 className="text-2xl font-bold font-headline">CasaEficiente</h1>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Planta da Casa">
                  <Link href="/dashboard"><LayoutTemplate /> <span>Planta da Casa</span></Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Relatórios">
                  <Link href="/dashboard/reports"><BarChart2 /> <span>Relatórios</span></Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Matrizes">
                  <Link href="/dashboard/matrix"><Zap /> <span>Matrizes</span></Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <div className="flex flex-col h-screen">
            <Header />
            <div className="flex-1 overflow-y-auto bg-background">
              {children}
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </EnergyProvider>
  );
}
