import { AboutUs } from "@/features/landing/about-us";
import { FollowUs } from "@/features/landing/follow-us";
import { OurCollections } from "@/features/landing/our-collections";
import RepresentProducts from "@/features/landing/represent-product";

export default function LandingPage() {
  return (
    <main className="relative">
      <section>
        <RepresentProducts />
      </section>
      <section>
        <AboutUs />
      </section>
      <section>
        <OurCollections />
      </section>
      <section>
        <FollowUs />
      </section>
    </main>
  );
}
