import Button from "./../components/button";
import DivSide from "./../components/side";
import { FaArrowRightLong } from "react-icons/fa6";

export default function Testimonial() {
  return (
    <>
      {/* Bouton en haut */}
      <div className="w-full flex justify-center items-center">
        <Button
          className="px-5 py-2 rounded-full bg-transparent border-2 border-orange-300 text-orange-500 mt-16 transition transform hover:scale-110"
          text="See more features"
        />
      </div>

      {/* Contenu principal */}
      <div className="flex flex-wrap items-center justify-between gap-10 mt-20 container">

        {/* Texte gauche */}
        <div className="flex flex-col justify-between gap-10 max-w-xl flex-1">
          <div className="flex items-center gap-9">
            <span className="border w-[60px] border-gray-300"></span>
            <h3 className="text-gray-300 text-xl">TESTIMONIAL</h3>
          </div>

          <DivSide
            titre="What They Say?"
            sousTitre=""
            description="Skilline has got more than 100k positive ratings from our users around the world. Some of the students and teachers were greatly helped by Skilline. Are you too? Please give your assessment."
          />

          <Button
            className="px-4 py-2 w-[250px] rounded-full bg-transparent transition transform hover:scale-110 border-2 border-orange-300 text-orange-500 flex items-center justify-center gap-3"
            text={
            <span className="flex items-center gap-3">
              Write your assessment
              <FaArrowRightLong className="text-orange-500 text-lg  bg-transparent" />
            </span>
           }
            />
        </div>

        {/* Image droite */}
        <div className="flex justify-center flex-1">
          <img
            src="/images/imgi_20_testimonials.png"
            alt="Testimonial illustration"
            className="max-w-full h-auto object-contain"
          />
        </div>

      </div>
    </>
  );
}
