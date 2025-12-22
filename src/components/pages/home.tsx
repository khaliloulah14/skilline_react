
import HeroSection from "../../views/hero-section";
import Partenaires from "../../views/partenaires";
import PremierSection from "../../views/premier-section";
import What from "../../views/what";
import Everything from "../../views/everything";
import UserInterface from "../../views/userInterface";
import Tools from "../../views/tools";
import Quizzes from "../../views/quizzes";
import Management from "../../views/management";
import Discussions from "../../views/discussions";
import Integrations from "../../views/integrations";
import Testimonial from "../../views/testimonial";
import Last from "../../views/last";
import Footer from "../../views/footer";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Partenaires />
      <PremierSection />
      <What />
      <Everything />
      <UserInterface />
      <Tools />
      <Quizzes />
      <Management />
      <Discussions />
      <Integrations />
      <Testimonial />
      <Last />
      <Footer />
    </>
  );
}


