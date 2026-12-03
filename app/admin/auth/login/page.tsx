import { LoginForm } from "@/components/login-form";
import { Globe2, ShieldCheck } from "lucide-react";
import Image from "next/image";

export default function LoginPage({logo = "/nav-logo.png",
  brandName = "AkiliNova Technologies",}: {logo?: string; brandName?: string}) {
  return (
    <main className="relative grid min-h-svh overflow-hidden  lg:grid-cols-2">
      <section className="relative z-10 flex flex-col px-6 py-8 md:px-10">
  {/* Brand */}
  <div className="flex items-center gap-3">
    <Image
      src={logo}
      alt={brandName}
      height={10}
      width={10}
      className="h-10 w-10 rounded-full object-cover"
    />

    <div className="flex flex-col leading-none">
      <span className="font-black tracking-tight text-xl text-primary">
        Akili<span className="text-orange-500">Nova</span>
      </span>

      <span className="mt-1 text-[10px] uppercase tracking-[0.35em] text-primary/60">
        TECHNOLOGIES
      </span>
    </div>
  </div>

  <div className="flex flex-1 items-center justify-center py-12">
    <div className="w-full max-w-md">
      {/* Welcome Message */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
          Welcome Back
        </h1>

        <p className="mt-3 text-sm leading-6 text-primary/60">
          Sign in to access the AkiliNova administration platform and manage
          your organization&apos;s digital ecosystem.
        </p>
      </div>

      {/* Login Card */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 backdrop-blur-xl sm:px-8">
        <LoginForm />
      </div>
    </div>
  </div>
</section>

      <section className="relative z-10 hidden bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950 items-center justify-center border-l border-white/10 p-10 lg:flex">
        <div className="absolute -right-24 -top-24 size-72 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 size-72 rounded-full bg-blue-500/5 blur-3xl" />

        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />

        <div className="relative w-full max-w-xl rounded-[2rem] border border-gray-800 bg-gradient-to-br from-gray-900/90 to-gray-950 p-6 shadow-2xl">
          <div className="absolute -right-10 -top-10 size-32 rounded-full bg-orange-500/10 blur-2xl" />

          <div className="rounded-[1.5rem] border border-gray-800 bg-gray-950/70 p-8">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2">
              <Globe2 className="size-4 text-orange-400" />
              <span className="text-sm font-semibold text-orange-400">
                Pioneering African Innovation
              </span>
            </div>

            <h1 className="max-w-md text-5xl font-bold leading-tight text-white">
              Secure access to our{" "}
              <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                digital command center.
              </span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-7 text-gray-400">
              Manage content, projects, updates, and platform operations from
              one branded workspace.
            </p>

            <div className="mt-10 grid gap-4">
              {[
                "Protected admin sessions",
                "Firebase Google Auth ready",
                "CMS-ready dashboard access",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <ShieldCheck className="size-5 text-orange-400" />
                  <span className="text-sm font-medium text-gray-200">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
