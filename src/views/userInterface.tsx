import TitleSection from "../components/title";
import { HiSquares2X2 } from "react-icons/hi2";
import { ImFilesEmpty } from "react-icons/im";
import { MdGroups } from "react-icons/md";

export default function UserInterface() {
  return (
    <div className="container flex flex-col md:flex-row items-center gap-12 my-20">

      {/* Texte */}
      <div className="w-full md:w-1/2 space-y-10 order-1 md:order-2">

        <TitleSection
          titre="A user interface designed"
          sousTitre="for the classroom"
          description=""
        />

        {/* Items */}
        <div className="space-y-8">
          <div className="flex gap-4 items-start">
            <div className="p-4 bg-white rounded-full shadow-md">
              <HiSquares2X2 className="text-purple-600 text-2xl" />
            </div>
            <p className="text-gray-600">
              Teachers don’t get lost in the grid view and have a dedicated Podium space.
            </p>
          </div>

          <div className="flex gap-4 items-start">
            <div className="p-4 bg-white rounded-full shadow-md">
              <ImFilesEmpty className="text-purple-600 text-2xl" />
            </div>
            <p className="text-gray-600">
              TA’s and presenters can be moved to the front of the class.
            </p>
          </div>

          <div className="flex gap-4 items-start">
            <div className="p-4 bg-white rounded-full shadow-md">
              <MdGroups className="text-purple-600 text-2xl" />
            </div>
            <p className="text-gray-600">
              Teachers can easily see all students and class data at one time.
            </p>
          </div>
        </div>
      </div>

      {/* Image */}
      <div className="w-full md:w-1/2 order-2 md:order-1">
        <img
          src="/images/imgi_14_vcall.png"
          alt="User Interface"
          className="w-full h-[260px] md:h-[400px] object-contain"
        />
      </div>

    </div>
  );
}
