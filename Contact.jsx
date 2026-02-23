export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">

        <h2 className="text-3xl font-bold mb-6 text-gray-800">
          Get In Touch
        </h2>

        <p className="text-gray-600 mb-10">
          I am open to internship opportunities, collaborations, and exciting
          backend development projects. Feel free to connect with me.
        </p>

        <div className="space-y-4 text-lg">

          <p>
            📧 Email: 
            <a 
              href="mailto:prabhudhanassekaran1@gmail.com" 
              className="text-blue-600 font-medium"
            >
              prabhudhanassekaran1@gmail.com
            </a>
          </p>

          <p>
            💼 LinkedIn: 
            <a 
              href="https://www.linkedin.com/in/prabhu-d-b61774322"     
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-medium"
            >
              View Profile
            </a>
          </p>

          <p>
            💻 GitHub: 
            <a 
               href="https://github.com/PRABHU-2005"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-medium"
            >
              View Repositories
            </a>
          </p>

        </div>

      </div>
    </section>
  );
}