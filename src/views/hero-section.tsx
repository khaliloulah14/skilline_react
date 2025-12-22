import Button from "../components/button";

export default function HeroSection() {
  return (
    /* CHANGEMENT ICI : overflow-hidden empêche les badges de créer du vide 
       et on remplace min-h-screen par une gestion plus souple */
    <div className="bg-[#fff2e1] relative overflow-hidden w-full flex flex-col items-center">
      
      <section className="flex flex-col lg:flex-row items-center justify-between max-w-7xl mx-auto pt-16 pb-24 px-6 relative w-full min-h-[600px] lg:h-[90vh] max-h-[1000px]">
        
        {/* --- TEXTE (Partie Gauche) --- */}
        <div className="lg:w-1/2 w-full flex flex-col gap-8 z-10 text-center lg:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-[#2f327d]">
            <span className="text-[#f48c06]">Studying</span> Online is now <br className="hidden lg:block" /> much easier
          </h1>

          <p className="text-[#302727] text-xl md:text-2xl max-w-lg mx-auto lg:mx-0">
            Skilline is an interesting platform that will teach you in a more interactive way.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6 mt-4 justify-center lg:justify-start">
            <a href="/join">
              <Button 
                className="bg-[#f48c06] hover:bg-[#d47a05] text-white px-10 py-4 rounded-full font-bold text-lg transition-all"
                text="Join for free"
              />
            </a>

            <button className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-[#23BDEE] border-b-[8px] border-b-transparent ml-1"></div>
              </div>
              <span className="text-[#252641] font-medium">Watch how it works</span>
            </button>
          </div>
        </div>

        {/* --- IMAGE ET BADGES (Partie Droite) --- */}
        <div className="lg:w-1/2 w-full mt-16 lg:mt-0 relative flex justify-center items-center">
          <div className="relative z-0">
             <img
                src="/images/imgi_1_girl.png"
                alt="hero student"
                className="w-full max-w-md h-auto object-contain"
              />

              {/* Badges avec positions relatives à l'image pour éviter le décalage au dézoom */}
              <div className="absolute -left-10 top-[15%] animate-bounce">
                <img src="/images/imgi_2_calendar.png" alt="250k students" className="w-32 md:w-52 drop-shadow-xl" />
              </div>

              <div className="absolute -left-12 bottom-[15%] animate-bounce">
                <img src="/images/imgi_3_ux-class.png" alt="UX Class" className="w-40 md:w-64 drop-shadow-xl" />
              </div>

              <div className="absolute -right-4 top-[25%] animate-bounce">
                <img src="/images/imgi_28_default.png" alt="stats" className="w-10 md:w-16 drop-shadow-lg" />
              </div>

              <div className="absolute -right-10 bottom-[20%] animate-bounce">
                <img src="/images/imgi_4_congrat.png" alt="congratulations" className="w-36 md:w-56 drop-shadow-xl" />
              </div>
          </div>
        </div>
      </section>

      {/* AJOUT : Une courbe ou une fin de section nette si besoin */}
    </div>
  );
}