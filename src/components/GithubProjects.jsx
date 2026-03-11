import { useEffect, useState } from "react"

export default function GithubProjects() {

  const [repos, setRepos] = useState([])

  useEffect(() => {

    fetch("https://api.github.com/users/HonneshMM/repos")
      .then(res => res.json())
      .then(data => setRepos(data))

  }, [])

  return (
    <div className="grid md:grid-cols-3 gap-6">

      {repos.slice(0,6).map(repo => (

        <div key={repo.id} className="bg-white p-6 shadow rounded-xl">

          <h3 className="font-bold">{repo.name}</h3>

          <p className="text-gray-600">
            {repo.description}
          </p>

        </div>

      ))}

    </div>
  )
}