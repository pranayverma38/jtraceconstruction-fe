import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { NavLink } from "@/components/NavLink";

// Simple placeholder page requested by Jonathan ("nice to have"). Replace with real client
// testimonials once they've been collected and approved.
export function TestimonialsPage() {
  return (
    <>
      <section className="bg-sand text-pine-green flex min-h-[100svh] items-center">
        <div className="wrapper flex flex-col items-start gap-8 py-40 max-md:py-28">
          <p className="kicker text-golden uppercase">Testimonials</p>
          <h1 className="heading-1 max-w-3xl">Client testimonials are coming soon.</h1>
          <p className="paragraph text-pine-green/80 max-w-xl">
            We're collecting feedback from the clients we've had the privilege of building for. Check back soon to
            hear directly from them.
          </p>
          <NavLink href="/contact">
            <Button variant="lightFill">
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
