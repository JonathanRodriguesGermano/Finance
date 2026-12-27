"use client";

import { Button } from "@/app/_components/ui/button";
import { loadStripe } from "@stripe/stripe-js";
import { useEffect, useRef, useState } from "react";
import { createStripeCheckout } from "../_actions/create-stripe-checkout";
import { useUser } from "@clerk/nextjs";
import Link from "next/link";

const AcquirePlanButton = () => {
  const { user } = useUser();
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const checkoutRef = useRef<{ destroy: () => void } | null>(null);

  useEffect(() => {
    return () => {
      checkoutRef.current?.destroy();
    };
  }, []);

  const handleAcquirePlanClick = async () => {
    const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
    if (!publishableKey) {
      throw new Error("Stripe publishable key not found");
    }
    setIsLoading(true);
    const { clientSecret } = await createStripeCheckout();
    const stripe = await loadStripe(publishableKey);
    if (!stripe || !containerRef.current) {
      throw new Error("Stripe not found");
    }
    checkoutRef.current?.destroy();
    const checkout = await stripe.createEmbeddedCheckoutPage({ clientSecret });
    checkoutRef.current = checkout;
    checkout.mount(containerRef.current);
    setIsLoading(false);
  };

  const hasPremiumPlan = user?.publicMetadata.subscriptionPlan == "premium";
  if (hasPremiumPlan) {
    return (
      <Button
        className="h-11 w-full rounded-full font-bold md:h-9"
        variant="outline"
        nativeButton={false}
        render={
          <Link
            href={`${process.env.NEXT_PUBLIC_STRIPE_CUSTOMER_PORTAL_URL as string}?prefilled_email=${user.emailAddresses[0].emailAddress}`}
          />
        }
      >
        Gerenciar plano
      </Button>
    );
  }
  return (
    <div className="space-y-4">
      <Button
        className="h-11 w-full rounded-full font-bold md:h-9"
        onClick={handleAcquirePlanClick}
        disabled={isLoading}
      >
        {isLoading ? "Carregando..." : "Adquirir plano"}
      </Button>
      <div ref={containerRef} />
    </div>
  );
};

export default AcquirePlanButton;
