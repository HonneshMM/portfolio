export default function Projects() {

  const projects = [
    {
      title: "AI HR Bot",
      desc: "AI chatbot answering HR queries using FastAPI."
    },
    {
      title: "Role-Based Announcement System",
      desc: "Admin can send announcements to employees."
    },
    {
      title: "OvaCare",
      desc: "Machine learning PCOS prediction system."
    }
  ]

  return (
    <section id="projects" className="py-20 px-10">

      <h2 className="text-3xl font-bold text-center mb-10">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {projects.map((p, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow"
          >
            <h3 className="text-xl font-semibold">
              {p.title}
            </h3>

            <p className="text-gray-600 mt-3">
              {p.desc}
            </p>
          </div>
        ))}

      </div>
    </section>
  )
}