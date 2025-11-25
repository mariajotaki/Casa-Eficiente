import { EnergyProvider } from '@/hooks/use-energy-store';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset } from '@/components/ui/sidebar';
import { BarChart2, LayoutTemplate, Zap } from 'lucide-react';
import Link from 'next/link';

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
                <SidebarMenuButton asChild tooltip="Matriz Energética">
                  <Link href="/dashboard/matrix"><Zap /> <span>Matriz Energética</span></Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <div className="flex-1 bg-background">
            {children}
          </div>
        </SidebarInset>
      </SidebarProvider>
    </EnergyProvider>
  );
}
