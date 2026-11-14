import { clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import Stripe from "stripe";

const fulfillCheckoutSession = async (session: Stripe.Checkout.Session) => {
  if (session.payment_status === "unpaid") {
    return;
  }

  const clerkUserId = session.client_reference_id;
  if (!clerkUserId) {
    throw new Error("Checkout session is missing client_reference_id");
  }

  const stripeCustomerId =
    typeof session.customer === "string"
      ? session.customer
      : (session.customer?.id ?? null);
  const stripeSubscriptionId =
    typeof session.subscription === "string"
      ? session.subscription
      : (session.subscription?.id ?? null);

  const client = await clerkClient();
  await client.users.updateUser(clerkUserId, {
    privateMetadata: {
      stripeCustomerId,
      stripeSubscriptionId,
    },
    publicMetadata: {
      subscriptionPlan: "premium",
    },
  });
};

const handleSubscriptionDeleted = async (
  subscription: Stripe.Subscription,
  stripe: Stripe,
) => {
  const retrievedSubscription = await stripe.subscriptions.retrieve(
    subscription.id,
  );

  const clerkUserId = retrievedSubscription.metadata.clerk_user_id;
  if (!clerkUserId) {
    throw new Error("Subscription session is missing client_reference_id");
  }

  const client = await clerkClient();
  await client.users.updateUser(clerkUserId, {
    privateMetadata: {
      stripeCustomerId: null,
      stripeSubscriptionId: null,
    },
    publicMetadata: {
      subscriptionPlan: "free",
    },
  });
};

export const POST = async (request: Request) => {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!secretKey || !webhookSecret) {
    return NextResponse.json(
      { error: "Stripe webhook is not configured" },
      { status: 500 },
    );
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header" },
      { status: 400 },
    );
  }

  const stripe = new Stripe(secretKey);
  const payload = await request.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (error) {
    const message =
      error instanceof Stripe.errors.StripeSignatureVerificationError
        ? "Invalid Stripe signature"
        : "Invalid webhook payload";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded": {
        await fulfillCheckoutSession(
          event.data.object as Stripe.Checkout.Session,
        );
        break;
      }
      case "checkout.session.async_payment_failed": {
        break;
      }
      case "customer.subscription.deleted": {
        await handleSubscriptionDeleted(
          event.data.object as Stripe.Subscription,
          stripe,
        );
        break;
      }
    }
  } catch (error) {
    console.error("Stripe webhook handler failed", error);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 },
    );
  }

  return NextResponse.json({ received: true });
};
