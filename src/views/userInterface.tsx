import TitleSection from "../components/title";
import { HiSquares2X2 } from "react-icons/hi2";
import { ImFilesEmpty } from "react-icons/im";
import { MdGroups } from "react-icons/md";

const title = [
  {
    titre: "A user interface designed",
    sousTitre: "for the classroom",
    icon: null,
    description: "",
  },

  {
    titre: "",
    sousTitre: "",
    description:
      "Teachers don’t get lost in the grid view and have a dedicated Podium space.",
    icon: <HiSquares2X2 className="text-purple-600 text-2xl" />,
  },

  {
    titre: "",
    sousTitre: "",
    description:
      "TA’s and presenters can be moved to the front of the class.",
    icon: <ImFilesEmpty className="text-purple-600 text-2xl" />,
  },

  {
    titre: "",
    sousTitre: "",
    description:
      "Teachers can easily see all students and class data at one time.",
    icon: <MdGroups className="text-purple-600 text-2xl" />,
  },
];

export default function UserInterface() {
  return (
    <div className="container flex items-center justify-between gap-10 my-20">

      {/* Image à gauche */}
      <div className="w-1/2">
        <img
          src="/images/imgi_14_vcall.png"
          alt="User Interface"
          className="w-full h-[400px] object-contain"
        />
      </div>

      {/* Texte à droite */}
      <div className="w-1/2 space-y-8">

        {title.map((item, index) => (
          <div 
            key={index} 
            className={`flex gap-3 ${item.icon ? "items-start" : "items-center"}`}
          >

            {/* Icône (affichée seulement si présente) */}
            {item.icon && (
              <div className="p-4 bg-white rounded-full shadow-md flex items-center justify-center">
                {item.icon}
              </div>
            )}

            {/* TitreSection */}
            <TitleSection
              titre={item.titre}
              sousTitre={item.sousTitre}
              description={item.description}
            />
          </div>
        ))}

      </div>
    </div>
  );
}
