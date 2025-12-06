import DivSide from "./../components/side";

export default function Tools() {
  return (
    <div className="flex items-center justify-between container gap-6 mt-20">
      <div  className="w-1/2">
        <DivSide
          titre="Tools"
          sousTitre="  For Teachers And Learners"
          description="Class has a dynamic set of teaching tools
         built to be deployed and used during class. Teachers can
          handout assignments in real-time for students to complete and submit."
        />
      </div>
      <img
        src="/images/imgi_15_girl-with-books.png" 
        className="w-500px h-[500px] object-contain"
        alt="girl with books"
      />
    </div>
  );
}