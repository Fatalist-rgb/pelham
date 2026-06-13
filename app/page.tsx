import Hero from "@/components/Hero";
import Feature from "@/components/Feature";
import Locations from "@/components/Locations";
import Products from "@/components/Products";
import Events from "@/components/Events";
import { FEATURES } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />
      <Feature data={FEATURES[0]} index={0} />
      <Feature data={FEATURES[1]} index={1} />
      <Feature data={FEATURES[2]} index={2} />
      <Feature data={FEATURES[3]} index={3} />
      <Locations />
      <Products />
      <Events />
    </>
  );
}
