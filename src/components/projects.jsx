export default function Projects() {

  const projects = [
    {
      title: "AI HR Bot",
      desc: "AI chatbot answering HR queries using FastAPI.",
      img: "/project1.png"
    },
    {
      title: "Role Based Announcement System",
      desc: "Admin can send announcements to employees.",
      img: "/project2.png"
    }
  ]

  return (
    <section id="projects" className="py-20 px-10 bg-gradient-to-b from-gray-900 to-black text-white">

      <h2 className="text-3xl font-bold text-center mb-10">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {projects.map((p, index) => (

          <div
            key={index}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 shadow-lg hover:scale-105 transition"
          >

            <img
              src={p.img}
              className="rounded-lg mb-4"
            />

            <h3 className="text-xl font-semibold">
              {p.title}
            </h3>

            <p className="text-gray-300 mt-3">
              {p.desc}
            </p>

          </div>

        ))}

      </div>

    </section>
  )
}