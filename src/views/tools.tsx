import DivSide from "./../components/side";

export default function Tools() {
  return (
    <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-16 mt-20 px-4 md:px-0">
      {/* Text Section */}
      <div className="w-full md:w-1/2 max-w-lg">
        <DivSide
          titre="Tools"
          sousTitre="For Teachers And Learners"
          description="Class has a dynamic set of teaching tools built to be deployed and used during class. Teachers can hand out assignments in real-time for students to complete and submit."
        />
      </div>

      {/* Image Section */}
      <div className="w-full md:w-1/2 flex justify-center max-w-lg">
        <img
          src="/images/imgi_15_girl-with-books.png"
          className="w-full h-auto object-contain"
          alt="girl with books"
          loading="lazy"
        />
      </div>
    </div>
  );
}
