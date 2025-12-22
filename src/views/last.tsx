import Button from "../components/button";
import DivSide from "../components/side";

export default function Last() {
  return (
    <section className="max-w-7xl mx-auto p-6">
      <div className="flex flex-col items-center gap-12">
        {/* Title/SubTitle/Description */}
        <DivSide
          titre="Latest News and Resources"
          sousTitre=""
          description="See the developments that have occurred to Skillines in the world"
        />

        {/* Main content */}
        <div className="flex flex-col lg:flex-row gap-8 w-full">
          {/* Left: Large main image + bottom section */}
          <div className="flex-1 flex flex-col gap-6 items-center lg:items-start">
            <img
              src="/images/imgi_21_laptop-news.png"
              alt="Main"
              className="w-full max-w-[500px] h-auto object-contain rounded-lg"
            />

            {/* Bottom Section */}
            <div className="flex flex-col items-center lg:items-start gap-4 mt-4">
              <Button
                text="News"
                className="px-5 py-3 rounded-full bg-yellow-200 font-semibold"
              />
              <DivSide
                titre="Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution"
                sousTitre=""
                description="Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively..."
              />
              <a href="#" className="underline text-sm">
                Read more
              </a>
            </div>
          </div>

          {/* Right: News items stacked */}
          <div className="flex-1 flex flex-col gap-6">
            {[ // Array for news items to simplify structure
              {
                img: "/images/imgi_22_children-laptop.png",
                tag: "Press Release",
                title: "Class Technologies Inc. Closes $30 Million Series A Financing to Meet High Demand",
                description: "Class Technologies Inc., the company that created Class,...",
                alt: "Child Laptop"
              },
              {
                img: "/images/imgi_23_girl-laptop.png",
                tag: "News",
                title: "Zoom’s earliest investors are betting millions on a better Zoom for schools",
                description: "Zoom was never created to be a consumer product. Nonetheless, the...",
                alt: "Girl Laptop"
              },
              {
                img: "/images/imgi_24_cat-laptop.png",
                tag: "News",
                title: "Former Blackboard CEO Raises $16M to Bring LMS Features to Zoom Classrooms",
                description: "This year, investors have reaped big financial returns from betting on Zoom...",
                alt: "Cat Laptop"
              },
            ].map((item, index) => (
              <div key={index} className="flex flex-col md:flex-row items-start gap-4">
                <div className="relative w-full md:w-40 h-40 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={item.img}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-end justify-center p-1">
                    <Button
                      text={item.tag}
                      className="px-3 py-2 text-sm rounded-full bg-yellow-200 font-semibold"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <DivSide
                    titre={item.title}
                    sousTitre=""
                    description={item.description}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
