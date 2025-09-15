import { Make } from "./Make/Make";
import { Finance } from "./Finance/Finance";
import { Contain } from "./Compboxes/Contain";
import { Footer } from "./Compfoot/Footer";
import { Navigation } from "./navigation/Navigation";
import { Revolution } from "./revolution/Revolution";
import { Service } from "./service/Service";
import { Slayder } from "./slaydr/slayder";

export const Layout = () => {
  return (
    <>
      <header>
        <Navigation />
      </header>
      <main>
        <Revolution />
        <Make />
        <Service />
        <Finance />
        <Slayder />
        <Contain />
      </main>
      <Footer />
    </>
  );
};
