
import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import Features from "../../components/Features";
import Footer from "../../components/Footer";
import UploadForm from "../../components/UploadForm";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <UploadForm/>
      <Features />
      <Footer />
    </>
  );
}

export default Home;
