import Button from "../components/button";
import DivSide from "../components/side";

export default function Last() {
  return (
    <section className="max-w-7xl mx-auto p-6">
      <div className="flex flex-col items-center gap-12">
        {/* Center: title/subtitle/description using DivSide */}
        <DivSide
          titre="Latest News and Resources"
          sousTitre=""
          description="See the developments that have occurred to Skillines in the world"
        />

        {/* Main section with large image on left and news items on right */}
        <div className="flex flex-col lg:flex-row gap-8 w-full">
          {/* Left: large main image + bottom section */}
          <div className="flex-1 flex flex-col gap-6">
            <img src="/images/imgi_21_laptop-news.png" 
            alt="Main" 
            className="w-[500px] h-[500px] object-contain rounded-lg" />
            {/* Bottom section moved to left */}
            <div className="flex flex-col items-start gap-4 -mt-10">
              <Button text="Bouton bas" className="px-5 py-3 rounded-full bg-yellow-400 font-semibold" />
              <DivSide
                titre="Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution"
                sousTitre=""
                description="Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively..."
              />
              <a href="#" className="underline text-sm">Read more</a>
            </div>
          </div>

          {/* Right: news items stacked vertically */}
          <div className="flex-1 flex flex-col gap-6">
            {/* First news item */}
            <div className="flex flex-row items-start gap-4">
              <div className="relative w-full h-30 rounded-lg overflow-hidden">
                <img src="/images/imgi_22_children-laptop.png"
                 alt="Child Laptop"
                 className="w-full h-full object-contain" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button text="Press Release" className="px-3 py-2 text-sm rounded-full bg-yellow-400 font-semibold" />
                </div>
              </div>
              <DivSide
                titre="Class Technologies Inc. Closes $30 Million Series A Financing to Meet High Demand"
                sousTitre=""
                description="Class Technologies Inc., the company that created Class,..."
              />
            </div>

            {/* Second news item */}
            <div className="flex flex-row items-start gap-4">
              <div className="relative w-full h-30 rounded-lg  overflow-hidden">
                <img src="/images/imgi_23_girl-laptop.png"
                 alt="Girl Laptop" 
                 className="w-full h-full object-contain" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button text="News" className="px-3 py-2 text-sm rounded-full bg-yellow-400 font-semibold" />
                </div>
              </div>
              <DivSide
                titre="Zoom’s earliest investors are betting millions on a better Zoom for schools"
                sousTitre=""
                description="Zoom was never created to be a consumer product. Nonetheless, the..."
              />
            </div>

            {/* Third news item */}
            <div className="flex flex-row items-start gap-4">
              <div className="relative w-full h-30 rounded-lg overflow-hidden">
                <img src="/images/imgi_24_cat-laptop.png" 
                alt="Cat Laptop" 
                className="w-full h-full object-contain" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button text="News" className="px-3 py-2 text-sm rounded-full bg-yellow-400 font-semibold" />
                </div>
              </div>
              <DivSide
                titre="Former Blackboard CEO Raises $16M to Bring LMS Features to Zoom Classrooms"
                sousTitre=""
                description="This year, investors have reaped big financial returns from betting on Zoom..."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}