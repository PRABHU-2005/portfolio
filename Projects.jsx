export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Projects
        </h2>

        <div className="space-y-10">

          {/* Project 1 */}
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold text-gray-900">
              E-Commerce Backend System
            </h3>

            <p className="text-gray-600 mt-4 leading-relaxed">
              Developed a scalable backend application using Spring Boot
              with RESTful APIs for product management, user authentication,
              and order processing. Integrated MySQL for database management
              and implemented JWT-based security.
            </p>

            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <span className="px-3 py-1 bg-gray-200 rounded-md">Spring Boot</span>
              <span className="px-3 py-1 bg-gray-200 rounded-md">MySQL</span>
              <span className="px-3 py-1 bg-gray-200 rounded-md">JWT</span>
              <span className="px-3 py-1 bg-gray-200 rounded-md">REST API</span>
            </div>

            <div className="mt-6 flex gap-6">
              <a href="#" className="text-blue-600 font-medium hover:underline">
                GitHub
              </a>
              
            </div>
          </div>
          {/* Project 3 */}
<div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
  <h3 className="text-2xl font-semibold text-gray-900">
    Student Management System
  </h3>

  <p className="text-gray-600 mt-4 leading-relaxed">
    Built a console-based application using Java and JDBC to manage
    student records including add, update, delete, and search operations.
    Integrated MySQL database for persistent storage and implemented
    proper exception handling for reliability.
  </p>

  <div className="mt-4 flex flex-wrap gap-3 text-sm">
    <span className="px-3 py-1 bg-gray-200 rounded-md">Java</span>
    <span className="px-3 py-1 bg-gray-200 rounded-md">JDBC</span>
    <span className="px-3 py-1 bg-gray-200 rounded-md">MySQL</span>
    <span className="px-3 py-1 bg-gray-200 rounded-md">OOP</span>
  </div>

  <div className="mt-6 flex gap-6">
    <a href="#" className="text-blue-600 font-medium hover:underline">
      GitHub
    </a>
  </div>
</div>
{/* Project 4 */}
<div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
  <h3 className="text-2xl font-semibold text-gray-900">
    Task Management REST API
  </h3>

  <p className="text-gray-600 mt-4 leading-relaxed">
    Developed a RESTful backend service using Spring Boot for managing
    tasks with CRUD operations. Implemented layered architecture
    (Controller, Service, Repository) and connected with MongoDB.
    Tested endpoints using Postman and ensured proper validation.
  </p>

  <div className="mt-4 flex flex-wrap gap-3 text-sm">
    <span className="px-3 py-1 bg-gray-200 rounded-md">Spring Boot</span>
    <span className="px-3 py-1 bg-gray-200 rounded-md">MongoDB</span>
    <span className="px-3 py-1 bg-gray-200 rounded-md">REST API</span>
    <span className="px-3 py-1 bg-gray-200 rounded-md">Postman</span>
  </div>

  <div className="mt-6 flex gap-6">
    <a href="#" className="text-blue-600 font-medium hover:underline">
      GitHub
    </a>
  </div>
</div>


          {/* Project 2 */}
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold text-gray-900">
              Portfolio Website
            </h3>

            <p className="text-gray-600 mt-4 leading-relaxed">
              Designed and developed a responsive personal portfolio using
              React and Tailwind CSS. Implemented component-based architecture
              and optimized UI for performance and user experience.
            </p>

            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <span className="px-3 py-1 bg-gray-200 rounded-md">React</span>
              <span className="px-3 py-1 bg-gray-200 rounded-md">Tailwind CSS</span>
              <span className="px-3 py-1 bg-gray-200 rounded-md">Vite</span>
            </div>

            <div className="mt-6 flex gap-6">
              <a href="#" className="text-blue-600 font-medium hover:underline">
                GitHub
              </a>
              
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}