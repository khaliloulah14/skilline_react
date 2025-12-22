import Button from "./../components/button";
import DivSide from "./../components/side";

export default function Integrations() {
  return (
    <>
      {/* Top Button */}
      <div className="w-full flex justify-center items-center">
        <Button
          className="px-5 py-2 rounded-full bg-transparent border-2 border-orange-300 text-orange-500 mt-16 transition transform hover:scale-110"
          text="See more features"
        />
      </div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row items-center gap-10 mt-20 px-4 md:px-0 container">
        {/* Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="/images/imgi_19_integrations.png"
            alt="integrations"
            className="w-full max-w-[500px] h-auto object-contain"
          />
        </div>

        {/* Text Content */}
        <div className="w-full md:w-1/2 flex flex-col justify-between gap-10">
          <div className="flex items-center gap-4 md:gap-9">
            <span className="border w-[70px] border-gray-300"></span>
            <h3 className="text-gray-300 text-xl md:text-2xl">INTEGRATION</h3>
          </div>

          <DivSide
            titre="200+ educational tools and platforms"
            sousTitre="integrations"
            description="CSchoology has every tool your classroom needs and comes pre-integrated with more than 200+ tools, student information systems (SIS), and education platforms."
          />

          <div>
            <Button
              className="px-5 py-2 rounded-full bg-transparent border-2 border-orange-300 text-orange-500 transition transform hover:scale-110"
              text="See all integrations"
            />
          </div>
        </div>
      </div>
    </>
  );
}
