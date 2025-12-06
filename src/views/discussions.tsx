import DivSide from "./../components/side";



export default function Discussions() {
  return (
    <div  className="flex items-center justify-between container gap-6 mt-20">
         <img
        src="images/imgi_18_discussion.png" 
        className="w-500px h-[500px] object-contain"
        alt="discussions"
      />
        <div>
       <DivSide
       titre="One-on-One "
       sousTitre=" Discussions" 
        description="Teachers and teacher assistants can talk with students privately without leaving the Zoom environment."
       />
        </div>
    </div>
  )
}