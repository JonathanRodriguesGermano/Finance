import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { cache } from "react";

type SessionClaimsWithMetadata = {
  metadata?: {
    subscriptionPlan?: string;
  };
};

function isPremiumFromSessionClaims(
  sessionClaims: SessionClaimsWithMetadata | null | undefined,
) {
  return sessionClaims?.metadata?.subscriptionPlan === "premium";
}

// garante que o usuário está logado e retorna o ID
export async function requireAuth() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/login");
  }

  return userId;
}

// retorna o usuário e se é premium, so checa se é premium
export const getUserSession = cache(async () => {
  const userId = await requireAuth();
  const { sessionClaims } = await auth();

  const isPremium = isPremiumFromSessionClaims(
    sessionClaims as SessionClaimsWithMetadata | null | undefined,
  );

  return {
    userId,
    isPremium,
  };
});

// garante que o usuário está logado e é premium, tela exclusiva para premium
export async function requirePremiumAuth() {
  const { userId, isPremium } = await getUserSession();

  if (!isPremium) {
    redirect("/subscription");
  }

  return { userId };
}
