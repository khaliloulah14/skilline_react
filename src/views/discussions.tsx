import DivSide from "./../components/side";

export default function Discussions() {
  return (
    <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-16 mt-20 px-4 md:px-0">
      {/* Text Section */}
      <div className="w-full md:w-1/2 max-w-lg">
        <DivSide
          titre="One-on-One"
          sousTitre="Discussions"
          description="Teachers and teacher assistants can talk with students privately without leaving the Zoom environment."
        />
      </div>

      {/* Image Section */}
      <div className="w-full md:w-1/2 flex justify-center max-w-lg">
        <img
          src="/images/imgi_18_discussion.png"
          className="w-full h-auto object-contain"
          alt="discussions"
          loading="lazy"
        />
      </div>
    </div>
  );
}
