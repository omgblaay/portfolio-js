import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import HomeHero from "../components/HomeHero.jsx";
import WorkTransition from "../components/WorkTransition.jsx";
import Work from "../components/Work.jsx";
import Tools from "../components/Tools.jsx";
import About from "../components/About.jsx";
import Stack from "../components/Stack.jsx";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HomeHero />
        <WorkTransition />
        <Work />
        <WorkTransition from="#101010" to="#171717" />
        <Tools />
        <WorkTransition from="#171717" to="#e8e8e8" />
        <About />
        <WorkTransition from="#e8e8e8" to="#dedede" />
        <Stack />
      </main>
      <WorkTransition from="#dedede" to="#111213" />
      <Footer />
    </>
  );
}
