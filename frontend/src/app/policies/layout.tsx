import PolicyNav from "@/components/PolicyNav";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PolicyNav />
      {children}
    </>
  );
}
