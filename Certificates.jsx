export default function Certificates() {
  return (
    <section id="certificates" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12 text-gray-800">
          Certifications & Badges
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <h3 className="font-semibold mb-2">
              Java Programming Certification
            </h3>
            <p className="text-gray-600 text-sm">
              Advanced Java & OOP Concepts
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <h3 className="font-semibold mb-2">
              Data Structures & Algorithms
            </h3>
            <p className="text-gray-600 text-sm">
              100+ Problems Solved
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <h3 className="font-semibold mb-2">
              Spring Boot Backend Development
            </h3>
            <p className="text-gray-600 text-sm">
              REST API Development & JPA
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}