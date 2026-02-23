import { FaJava } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-black to-slate-800 text-white px-6">
      <div className="max-w-4xl text-center">

        {/* Open to Opportunities */}
        <p className="text-blue-400 font-semibold tracking-wide mb-4">
          Open to Opportunities
        </p>

        {/* Name with Java Logo */}
        <h1 className="text-5xl md:text-6xl font-bold mb-4 flex items-center justify-center gap-4">
          <span className="text-blue-500">PRABHU D</span>
          <FaJava className="text-red-500 text-5xl animate-pulse" />
        </h1>

        {/* Subtitle */}
        <h2 className="text-2xl md:text-3xl font-medium text-gray-300 mb-6">
          Computer Science Engineering Student
        </h2>

        {/* Description */}
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
          Passionate about building intelligent systems and scalable web applications.
          Turning ideas into reality through clean and efficient code.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://drive.google.com/file/d/1i0citjWIC48_Q8gKkklZjdMmYznKXtBT/view?usp=sharing"
            className="bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-lg font-medium"
          >
            Download Resume
          </a>

          <a
            href="https://www.linkedin.com/in/prabhu-d-b61774322"

            target="_blank"
            rel="noopener noreferrer"
            className="border border-blue-500 hover:bg-blue-500 transition px-6 py-3 rounded-lg font-medium"
          >
            LinkedIn
          </a>

          <a
             href="https://github.com/PRABHU-2005"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-blue-500 hover:bg-blue-500 transition px-6 py-3 rounded-lg font-medium"
          >
            GitHub
          </a>
        </div>

      </div>
    </section>
  );
}