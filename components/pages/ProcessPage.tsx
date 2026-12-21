import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { NavLink } from "@/components/NavLink";

// Simple placeholder page requested by Jonathan ("nice to have"). Replace with the full
// step-by-step process content once it's written.
export function ProcessPage() {
  return (
    <>
      <section className="bg-pine-green text-cream flex min-h-[100svh] items-center">
        <div className="wrapper flex flex-col items-start gap-8 py-40 max-md:py-28">
          <p className="kicker text-golden uppercase">Our Process</p>
          <h1 className="heading-1 max-w-3xl">Details on our process are coming soon.</h1>
          <p className="paragraph text-cream-dark max-w-xl">
            We're putting together a clear look at how we take a J-Trace project from first conversation to final
            walkthrough. In the meantime, reach out and we're happy to walk you through it directly.
          </p>
          <NavLink href="/contact">
            <Button variant="darkFill">
              Get in touch
              <Icon name="arrow_right" className="h-2.25 w-6" />
            </Button>
          </NavLink>
        </div>
      </section>
      <Footer />
    </>
  );
}
