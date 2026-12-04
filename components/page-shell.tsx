import { Footer } from "@/components/footer";
import { MotionScope } from "@/components/motion-scope";

/** Wrapper for every page: the motion engine around the content, then the footer. */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main id="continut" className="relative min-h-dvh overflow-x-clip">
        <MotionScope>{children}</MotionScope>
      </main>
      <Footer />
    </>
  );
}
