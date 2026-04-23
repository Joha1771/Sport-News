import HeroSection from "./components/HeroSection";
import WeatherSection from "./components/WeatherSection";
import FideRatings from "./components/FideRatings";
import NewsSection from "./components/NewsSection";

export default function Home() {
  return (
    <main className="site-main">
      <HeroSection />
      <WeatherSection />
      <FideRatings />
      <NewsSection />
    </main>
  );
}
