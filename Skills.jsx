export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gradient-to-r from-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-6">
        
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          My Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Programming */}
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4 text-blue-600">
              Programming
            </h3>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-yellow-400 text-white rounded-full">Java</span>
              <span className="px-4 py-2 bg-blue-500 text-white rounded-full">C++</span>
              <span className="px-4 py-2 bg-orange-500 text-white rounded-full">JavaScript</span>
            </div>
          </div>

          {/* Web Development */}
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4 text-purple-600">
              Web Development
            </h3>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-cyan-500 text-white rounded-full">React</span>
              <span className="px-4 py-2 bg-green-500 text-white rounded-full">Node.js</span>
              <span className="px-4 py-2 bg-teal-600 text-white rounded-full">Spring Boot</span>
              <span className="px-4 py-2 bg-emerald-600 text-white rounded-full">MongoDB / MySQL</span>
            </div>
          </div>

          {/* Tools & Platforms */}
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4 text-pink-600">
              Tools & Platforms
            </h3>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-gray-800 text-white rounded-full">Git & GitHub</span>
              <span className="px-4 py-2 bg-indigo-600 text-white rounded-full">VS Code</span>
              <span className="px-4 py-2 bg-yellow-600 text-white rounded-full">Anaconda</span>
              <span className="px-4 py-2 bg-red-500 text-white rounded-full">Jupyter</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}