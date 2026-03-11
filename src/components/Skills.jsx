export default function Skills() {

  const skills = [
    "Python",
    "FastAPI",
    "React",
    "Machine Learning",
    "SQL",
    "Git",
  ]

  return (
    <section id="skills" className="py-20 bg-gray-100">

      <h2 className="text-3xl font-bold text-center mb-10">
        Skills
      </h2>

      <div className="flex flex-wrap justify-center gap-6">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-white px-6 py-4 rounded-xl shadow"
          >
            {skill}
          </div>
        ))}

      </div>
    </section>
  )
}