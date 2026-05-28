import Header from "../components/Header";
import Hero from "../components/Hero";
import SportsWidget from "../components/SportsWidget";
import SourcingWidget from "../components/SourcingWidget";
import SocialWidget from "../components/SocialWidget";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Header />
      <Hero />
      <SportsWidget />
      <SourcingWidget />
      <SocialWidget />
      <Footer />
    </>
  );
}

export default Home;