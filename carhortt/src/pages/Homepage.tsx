import Articles from "../components/Articles";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Presentation from "../components/Presentation";
import Video from "../components/Video";
import Winter from "../components/Winter";

const HomePage = () => (
  <>
    <Navbar />
    <Header />
    <Presentation />
    <Articles />
    <Winter />
    <Video />
    <Contact />
    <Footer />
  </>
);

export default HomePage;