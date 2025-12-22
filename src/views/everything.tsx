import TitleSection from "../components/title";
import Button from "../components/button";

export default function Everything() {
  return (
    <div className="container flex flex-col md:flex-row items-center gap-10 md:gap-6">

      {/* Texte */}
      <div className="w-full md:w-1/2 text-left">
        <TitleSection
          titre="Everything you can do in a physical classroom"
          sousTitre=" you can do with Skilline"
          description="Skilline’s school management software helps traditional and online schools manage scheduling, attendance, payments and virtual classrooms all in one secure cloud-based system."
        />

        <Button
          text="Learn More"
          className="bg-transparent border-b-2 py-2 rounded-none mt-4"
        />
      </div>

      {/* Image */}
      <img
        src="/images/imgi_13_teacher-explaining.png"
        className="w-full md:w-1/2 h-[260px] md:h-[400px] object-contain"
        alt="teacher-explaining"
      />
      
    </div>
  );
}
