import Button from "../components/button";

export default function HeroSection() {
  return (
    <div className="bg-[#fff2e1] relative overflow-hidden">
      <section className="flex items-center justify-between lg:flex-row flex-col max-w-6xl mx-auto py-19 px-6 relative">
        
        {/* Texte */}
        <div className="lg:w-1/2 w-full flex flex-col gap-6">
          <h1 className="md:text-5xl text-5xl font-bold leading-tight text-[#2f327d]">
            <span className="text-[#f48c06]">Studying</span> Online is now <br /> much easier
          </h1>

          <p className="text-black text-2xl">
            Skilline is an interesting platform that will teach <br />
            you in a more interactive way.
          </p>

          <div className="flex items-center gap-6">
            <a href="/join">
              <Button 
                className="bg-[#f48c06] text-white px-8 py-3 rounded-full font-bold"
                text="Join for free"
              />
            </a>

            <Button
              className="bg-transparent text-black underline"
              text="Watch how it works"
            />
          </div>
        </div>

        {/* Image principale */}
        <div className="lg:w-1/2 w-full flex justify-center lg:-mt-30">
          <img
            src="/images/imgi_1_girl.png"
            alt="hero"
            className="w-full max-w-md h-auto object-contain"
          />
        </div>

        {/* Icônes à gauche/haut */}
        <div className="absolute left-145 top-40 flex flex-col gap-6">
          <img
            src="public/images/imgi_2_calendar.png"
            alt="calendar"
            className="w-45 h-20 object-contain animate-bounce"
          />
        </div>

        {/* Icônes à droite/haut */}
        <div className="absolute right-25 top-30 flex flex-col gap-6">
          <img
            src="public/images/imgi_28_default.png"
            alt="congrat"
            className="w-20 h-20 object-contain animate-bounce"
          />
        </div>

        {/* Icones à gauche/bas */}
        <div className="absolute left-130 top-100 flex flex-col gap-6">
          <img 
            src="public/images/imgi_3_ux-class.png" 
            alt="ux-class"
            className="w-80 h-20 object-contain animate-bounce"
          />
        </div>

        {/* Icones à droite/bas */}
        <div className="absolute right-15 top-80 flex flex-col gap-6">
          <img
            src="public/images/imgi_4_congrat.png" 
            alt="congrat" 
            className="w-50 h-20 object-contain animate-bounce"
          />
        </div>

      </section>
    </div>
  );
}
