import { Background } from "@/components/background";
import { AppHeader } from "@/features/app-shell/app-header";
import { AppFooter } from "@/features/dashboard/app-footer";

export default async function Layout(props: { children: React.ReactNode }) {
  return (
    <>
      <AppHeader />
      <Background className="absolute top-[84px] h-[400px] w-full rounded-b-[48px]" />

      <main className="z-0 m-auto flex w-full max-w-[1760px] grow flex-col px-5 pb-16 xl:px-20">
        {props.children}
      </main>

      <AppFooter />
    </>
  );
}
