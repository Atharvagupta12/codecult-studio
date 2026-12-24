import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";

/** /services and every /services/<slug> page share the site's nav and footer. */
export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      {children}
      <Footer />
    </>
  );
}
