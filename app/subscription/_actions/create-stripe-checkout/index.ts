"use server";

import { requireAuth } from "@/app/_lib/auth";
import { redirect } from "next/navigation";
import Stripe from "stripe";

export const createStripeCheckout = async () => {
  const userId = await requireAuth();

  const secretKey = process.env.STRIPE_SECRET_KEY;
  const priceId = process.env.STRIPE_PREMIUM_PLAN_PRICE_ID;

  if (!secretKey || !priceId) {
    throw new Error("Stripe secret key not found");
  }

  const stripe = new Stripe(secretKey);
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    client_reference_id: userId,
    success_url: "http://localhost:3000",
    cancel_url: "http://localhost:3000",
    subscription_data: {
      metadata: {
        clerk_user_id: userId,
      },
    },
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
  });
  if (!session.url) {
    throw new Error("Stripe checkout URL not found");
  }

  redirect(session.url);
};
