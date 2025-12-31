import { TopHeader } from "@/features/landing/top-header";

export default async function Layout(props: { children: React.ReactNode }) {
  return (
    <>
      <header className="sticky min-h-[100px] w-full px-14 pt-9">
        <TopHeader />
      </header>
      {props.children}
      <footer></footer>
    </>
  );
}
