import { useEffect, useState } from "react";
import Button from "./../components/button";
import DivSide from "./../components/side";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import api from "../api/api";

interface PostType {
  id: number;
  body: string;
  email: string;
}

export default function Testimonial() {
  const [comments, setComments] = useState<PostType[]>([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get<PostType[]>("/comments")
      .then((res) => {
        setComments(res.data.slice(0, 6));
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const prev = () => {
    setCurrent((prev) =>
      prev === 0 ? comments.length - 1 : prev - 1
    );
  };

  const next = () => {
    setCurrent((prev) =>
      prev === comments.length - 1 ? 0 : prev + 1
    );
  };

  const comment = comments[current];

  return (
    <>
      {/* Bouton en haut */}
      <div className="w-full flex justify-center items-center">
        <Button
          className="px-5 py-2 rounded-full bg-transparent border-2 border-orange-300 text-orange-500 mt-16 transition transform hover:scale-110"
          text="See more features"
        />
      </div>

      {/* Contenu principal */}
      <div className="flex flex-wrap items-start justify-between gap-12 mt-20 container">

        {/* ⬅️ Texte à gauche */}
        <div className="flex flex-col gap-10 max-w-xl flex-1">
          <div className="flex items-center gap-9">
            <span className="border w-[60px] border-gray-300"></span>
            <h3 className="text-gray-300 text-xl">TESTIMONIAL</h3>
          </div>

          <DivSide
            titre="What They Say?"
            sousTitre=""
            description="Skilline has got more than 100k positive ratings from our users around the world. Some of the students and teachers were greatly helped by Skilline. Are you too? Please give your assessment."
          />
        </div>

        {/* ➡️ Témoignage avec image + navigation */}
        <div className="flex-1 max-w-lg">
          {loading ? (
            <p className="text-gray-400">Loading testimonials...</p>
          ) : (
            <div className="bg-white shadow-xl rounded-xl p-10 relative border-l-15 border-red-400">
              
              {/* Image */}
              <div className="flex items-center gap-4 mb-6">
                <div>
                  {/* mail */}
                  <h4 className="font-semibold text-lg">
                    {comment.email.split("@")[0]}
                  </h4>
                  {/* Texte */}
              <p className="text-gray-600 italic mb-8">
                “{comment.body}”
              </p>
                  
                </div>
              </div>

              <small className="text-gray-400 mb-6 block">
                    {comment.email}
              </small>
              

              {/* Boutons */}
              <div className="flex justify-between items-center">
                <button
                  onClick={prev}
                  className="p-4 rounded-full border border-orange-300 text-blue-500 hover:bg-orange-50 transition"
                >
                  <FaArrowLeftLong />
                </button>

                <button
                  onClick={next}
                  className="p-4 rounded-full border border-orange-300 text-blue-500 hover:bg-orange-50 transition"
                >
                  <FaArrowRightLong />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
