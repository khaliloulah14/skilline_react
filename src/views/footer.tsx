import Button from "./../components/button";

export default function Footer() {
  return (
    <footer className="bg-[#252641] w-full flex flex-col items-center py-12 px-4">
      {/* Logo + Text */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <img
          src="/images/imgi_38_default.png"
          alt="logo_skilline"
          className="w-[60px] h-auto object-contain"
        />

        <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
          <h1 className="text-xl text-white">Skilline |</h1>
          <h1 className="text-xl text-white">Virtual Class for Zoom</h1>
        </div>
      </div>

      {/* Newsletter */}
      <h3 className="text-white font-bold mt-5 text-center">Subscribe to get our Newsletter</h3>

      <div className="flex flex-col sm:flex-row items-center gap-3 mt-5 w-full sm:w-auto">
        <input
          className="bg-transparent px-5 py-2 rounded-full text-white border w-full sm:w-auto"
          placeholder="Your email"
        />
        <Button
          className="bg-blue-500 px-5 py-2 rounded-full text-white w-full sm:w-auto"
          text="Subscribe"
        />
      </div>

      {/* Links */}
      <div className="text-gray-400 mt-10 text-center text-sm">
        <p>Careers | Privacy | Terms & conditions</p>
        <p>© 2024 Skilline. All rights reserved.</p>
      </div>

      {/* Credits */}
      <div className="text-white mt-5 font-bold text-center text-sm">
        <h2>Code By mhaecal</h2>
        <h2>UI/UX By Irvan Moses</h2>
      </div>
    </footer>
  );
}
