import DivSide from "./../components/side";



export default function Quizzes() {
  return (
    <div  className="flex items-center justify-between container gap-6 mt-20">
         <img
        src="images/imgi_16_true-false.png" 
        className="w-500px h-[500px] object-contain"
        alt="true-false"
      />
        <div>
       <DivSide
       titre="Assessments, "
       sousTitre="  Quizzes, Tests"
        description="Easily launch live assignments, quizzes,
         and tests. Teachers can monitor student progress
         and performance in real-time."
       />
        </div>
    </div>
  )
}