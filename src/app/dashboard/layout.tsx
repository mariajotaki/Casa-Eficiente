
'use client';

import { EnergyProvider } from '@/hooks/use-energy-store';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger, SidebarFooter } from '@/components/ui/sidebar';
import { BarChart2, LayoutTemplate, Zap, LogOut } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/firebase';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { getInitials } from '@/lib/utils';

function Header() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.push('/login');
  }

  return (
    <header className="border-b p-2 flex justify-between items-center">
       <SidebarTrigger />
       <div className="flex items-center gap-4">
        {user && (
          <>
            <Avatar>
              <AvatarFallback>{getInitials(user.displayName || user.email || '')}</AvatarFallback>
            </Avatar>
            <Button variant="ghost" size="icon" onClick={handleSignOut} aria-label="Sair">
              <LogOut className="h-5 w-5" />
            </Button>
          </>
        )}
       </div>
    </header>
  )
}


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  if (loading) {
    return (
        <div className="flex h-screen items-center justify-center">
            <p>Carregando...</p>
        </div>
    );
  }

  if (!user) {
    router.push('/login');
    return null;
  }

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
