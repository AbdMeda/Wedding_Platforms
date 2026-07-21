import { PremiumNavbar } from "@/components/layout/PremiumNavbar";
import { Footer } from "@/components/layout/Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PremiumNavbar />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
