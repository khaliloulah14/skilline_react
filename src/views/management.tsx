import DivSide from "./../components/side";

export default function Management() {
  return (
    <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-16 mt-20 px-4 md:px-0">
      {/* Text Section */}
      <div className="w-full md:w-1/2 max-w-lg">
        <DivSide
          titre="Class Management"
          sousTitre="Tools for Educators"
          description="Class provides tools to help run and manage the class such as Class Roster, Attendance, and more. With the Gradebook, teachers can review and grade tests and quizzes in real-time."
        />
      </div>

      {/* Image Section */}
      <div className="w-full md:w-1/2 flex justify-center max-w-lg">
        <img
          src="/images/imgi_17_gradebook.png"
          className="w-full h-auto object-contain"
          alt="gradebook"
          loading="lazy"
        />
      </div>
    </div>
  );
}
