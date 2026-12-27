import { SignInButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { LogInIcon } from "lucide-react";
import Image from "next/image";
import { redirect } from "next/navigation";
import { Button } from "../_components/ui/button";

const LoginPage = async () => {
  const { userId } = await auth();
  if (userId) {
    redirect("/");
  }
  return (
    <div className="grid min-h-dvh md:grid-cols-2">
      <section className="page-gutter flex min-h-dvh flex-col justify-center py-10 pt-[max(2.5rem,env(safe-area-inset-top,0px))] pb-[max(2.5rem,env(safe-area-inset-bottom,0px))] md:px-12 lg:px-16">
        <div className="mx-auto flex w-full max-w-md flex-col">
          <Image
            src="/logo.svg"
            width={148}
            height={33}
            alt="Finance AI"
            className="h-7 w-auto self-start md:h-8"
            priority
          />
          <p className="mt-10 text-sm text-muted-foreground">Acesso</p>
          <h1 className="mt-1 text-[1.75rem] leading-tight font-semibold tracking-tight md:text-4xl">
            Bem-vindo
          </h1>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            A Finance AI é uma plataforma de gestão financeira que utiliza IA
            para monitorar suas movimentações, e oferecer insights
            personalizados, facilitando o controle do seu orçamento.
          </p>
          <div className="mt-8">
            <SignInButton>
              <Button className="h-11 w-full rounded-full font-bold active:opacity-90 md:h-10">
                <LogInIcon />
                Fazer login ou criar conta
              </Button>
            </SignInButton>
          </div>
        </div>
      </section>

      <aside
        className="relative hidden min-h-dvh border-l border-white/[0.07] md:block"
        aria-hidden
      >
        <video
          src="/finance.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-background/10" />
      </aside>
    </div>
  );
};

export default LoginPage;
