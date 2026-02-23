import { FaJava } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <FaJava className="text-red-600 text-2xl" />
          <div>
            <h1 className="text-xl font-bold text-gray-800 tracking-wide">
              PRABHU D
            </h1>
            <p className="text-xs text-gray-500">
              Java Developer
            </p>
          </div>
        </div>

        {/* Navigation Links */}
       <ul className="hidden md:flex gap-10 text-gray-600 font-medium">
  <li><a href="#about" className="hover:text-black">About</a></li>
  <li><a href="#skills" className="hover:text-black">Skills</a></li>
  <li><a href="#projects" className="hover:text-black">Projects</a></li>
  {/* <li><a href="#certifications" className="hover:text-black">Certificates</a></li> */}
  <li>
  <a href="#certificates" className="hover:text-black">
    Certificates
  </a>
</li>
  <li><a href="#contact" className="hover:text-black">Contact</a></li>
</ul>

        {/* Resume Button */}
        <a
          href="https://drive.google.com/file/d/1i0citjWIC48_Q8gKkklZjdMmYznKXtBT/view?usp=sharing"
          className="hidden md:inline-block bg-black text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition"
        >
          Download Resume
        </a>

      </div>
    </nav>
  );
}