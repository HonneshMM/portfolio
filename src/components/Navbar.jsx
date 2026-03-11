import { useState } from "react"

export default function Navbar() {

  const [dark, setDark] = useState(true)

  return (
    <nav className="flex justify-between p-6 bg-black text-white">

      <h1 className="text-xl font-bold">
        Honnesh
      </h1>

      <button
        onClick={() => setDark(!dark)}
        className="bg-gray-700 px-4 py-2 rounded"
      >
        Toggle Theme
      </button>

    </nav>
  )
}