export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-100 text-center px-6">
      <h2 className="text-3xl font-bold mb-6">About Me</h2>
      <p className="max-w-3xl mx-auto text-gray-700">
        I am a 3rd Year Computer Science Engineering student with a strong focus on Java development and backend systems. I enjoy designing scalable applications, building RESTful APIs using Spring Boot, and solving complex problems using Data Structures and Algorithms.

With hands-on experience in full-stack development and database management, I continuously enhance my skills by working on real-world projects and competitive coding challenges.
      </p>

      <div className="flex justify-center gap-10 mt-8">
        <div>
          <h3 className="text-2xl font-bold text-primary">5+</h3>
          <p>Projects</p>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-primary">10+</h3>
          <p>Certifications</p>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-primary">100+</h3>
          <p>DSA Problems</p>
        </div>
      </div>
    </section>
  );
}