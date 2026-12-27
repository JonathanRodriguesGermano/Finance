import { ReactNode } from "react";
import BottomNav from "./bottom-nav";
import Navbar from "./navbar";

interface AppShellProps {
  children: ReactNode;
}

const AppShell = ({ children }: AppShellProps) => {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Navbar />
      <main className="pb-bottom-nav flex min-w-0 flex-1 flex-col md:pb-0">
        {children}
      </main>
      <BottomNav />
    </div>
  );
};

export default AppShell;
