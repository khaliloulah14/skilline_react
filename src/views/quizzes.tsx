import DivSide from "./../components/side";

export default function Quizzes() {
  return (
    <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-16 mt-20 px-4 md:px-0">
      {/* Text Section */}
      <div className="w-full md:w-1/2 max-w-lg">
        <DivSide
          titre="Assessments,"
          sousTitre="Quizzes, Tests"
          description="Easily launch live assignments, quizzes, and tests. Teachers can monitor student progress and performance in real-time."
        />
      </div>

      {/* Image Section */}
      <div className="w-full md:w-1/2 flex justify-center max-w-lg">
        <img
          src="/images/imgi_16_true-false.png"
          className="w-full h-auto object-contain"
          alt="true-false"
          loading="lazy"
        />
      </div>
    </div>
  );
}
