import type { ReactNode } from 'react';
import { AppSidebar } from '@/components/app-sidebar';
import { Header } from '@/components/header';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-background/95">
            {children}
        </main>
      </div>
    </div>
  );
}
