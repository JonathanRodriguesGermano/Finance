"use client";

import { useUser } from "@clerk/nextjs";

interface DashboardGreetingProps {
  period: string;
}

const DashboardGreeting = ({ period }: DashboardGreetingProps) => {
  const { user, isLoaded } = useUser();
  const firstName = isLoaded ? user?.firstName?.trim() : undefined;

  return (
    <p className="text-sm text-muted-foreground">
      {firstName ? `${period}, ${firstName}` : period}
    </p>
  );
};

export default DashboardGreeting;
