import Button from "./../components/button";

export default function Footer() {
  return (
    <div>
      <>
        <section className="bg-[#252641] w-full h-[400px] mt-20 flex flex-col items-center">
          
          {/* Logo + Text */}
          <div className="relative w-auto h-20 flex items-center gap-3">
            <img
              src="public/images/imgi_38_default.png"
              alt="logo_skilline"
              className="w-[60px] h-full object-contain"
            />

            <div className="flex items-center gap-2">
              <h1 className="text-xl text-white">Skilline |</h1>
              <h1 className="text-xl text-white">Virtual Class for Zoom</h1>
            </div>
          </div>

          {/* Newsletter */}
          <h3 className="text-white font-bold mt-5">Subscribe to get our Newsletter</h3>

          <div className="gap-5 flex mt-5">
            <input
              className="bg-transparent px-5 py-2 rounded-full text-white border"
              placeholder="Your email"
            />
            <Button
              className="bg-blue-500 px-5 py-2 rounded-full text-white"
              text="Subscribe"
            />
          </div>

          {/* Links */}
          <div className="text-gray-400 mt-20 text-center">
            <p>Careers | Privacy | Terms & conditions</p>
            <p>© 2024 Skilline. All rights reserved.</p>
          </div>

          {/* Credits */}
          <div className="text-white mt-5 font-bold text-center">
            <h2>Code By mhaecal</h2>
            <h2>UI/UX By Irvan Moses</h2>
          </div>
        </section>
      </>
    </div>
  );
}
