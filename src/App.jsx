import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Metrics from "./components/sections/Metrics";
import Work from "./components/sections/Work";
import Statement from "./components/sections/Statement";
import Experience from "./components/sections/Experience";
import Stack from "./components/sections/Stack";
import Services from "./components/sections/Services";
import Approach from "./components/sections/Approach";
import Education from "./components/sections/Education";
import Contact from "./components/sections/Contact";
import Marquee from "./components/ui/Marquee";
import { PERSONAL_INFO } from "./utils/constants";

const App = () => {
    return (
        <div className="min-h-screen bg-ink">
            <Navbar />

            <main>
                <Hero />
                <Metrics />
                <Work />
                <Statement />
                <Marquee text={PERSONAL_INFO.firstName + " Acquaye"} />
                <Experience />
                <Stack />
                <Services />
                <Approach />
                <Education />
                <Contact />
            </main>

            <Footer />
        </div>
    );
};

export default App;
