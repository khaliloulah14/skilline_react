import Button from "../components/button";
import DivSide from "../components/side";

  
export default function What() {
  return (
<div className="container text-center px-4 md:px-24">

    <DivSide
      titre="What is "  sousTitre="Skilline?"
      description="Skilline is a platform that allows educators to create online classes whereby they can store
       the course materials online; manage assignments, quizzes and exams; monitor due dates; grade
        results and provide students with feedback all in one place."
    />

<div className="flex flex-col gap-8 md:flex-row md:gap-10 my-24 animate-fade-up">

  <div className="w-full md:flex-1 bg-[url(/images/imgi_11_Rectangle%2019.png)]
    bg-center bg-no-repeat bg-cover rounded-3xl h-[280px] md:h-[300px]
    flex items-center justify-center flex-col gap-3">
    
    <h3 className="text-3xl font-bold text-white text-center">
      FOR INSTRUCTORS
    </h3>
    <Button
      className="bg-transparent border-2 text-white"
      text="start a class today"
    />
  </div>

  <div className="w-full md:flex-1 bg-[url(/images/imgi_12_Rectangle%2021.png)]
    bg-center bg-no-repeat bg-cover rounded-3xl h-[280px] md:h-[300px]
    flex items-center justify-center flex-col gap-3">
    
    <h3 className="text-3xl font-bold text-white text-center">
      FOR STUDENTS
    </h3>
    <Button
      className="bg-blue-500 text-white"
      text="Enter access code"
    />
  </div>

</div>
</div>
);
}






