import DivSide from "./../components/side";


export default function Management() {
  return (
    <div className="flex items-center justify-between container gap-6 mt-20">
         <div  className="w-1/2">
           <DivSide

             titre="Class Management"
              sousTitre=" Tools for Educators  "
             description="Class provides tools to help run and manage
              the class such as Class Roster, Attendance, and more. 
             With the Gradebook, teachers can review and grade tests and quizzes in real-time."
           />
         </div>
         <img
           src="/images/imgi_17_gradebook.png" className="w-500px h-[500px] object-contain"
           alt="fille"
         />
       </div>
  );

}