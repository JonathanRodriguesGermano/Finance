import { auth, clerkClient } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

// garante que o usuário está logado e retorna o ID
export async function requireAuth() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/login");
  }

  return userId;
}

// garante que o usuário está logado e é premium, tela exclusiva para premium
export async function requirePremiumAuth() {
  const userId = await requireAuth();

  const client = await clerkClient();
  const user = await client.users.getUser(userId);

  const isPremium = user.publicMetadata.subscriptionPlan === "premium";

  if (!isPremium) {
    redirect("/subscription");
  }
  return { userId, user };
}

// retorna o usuário e se é premium, so checa se é premium
export async function getUserSession() {
  const userId = await requireAuth();

  const client = await clerkClient();
  const user = await client.users.getUser(userId);

  const isPremium = user.publicMetadata.subscriptionPlan === "premium";

  return {
    userId,
    user,
    isPremium,
  };
}
