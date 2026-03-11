import Particles from "react-tsparticles"
import { loadFull } from "tsparticles"

export default function ParticlesBackground() {

  const particlesInit = async (main) => {
    await loadFull(main)
  }

  return (
    <Particles
      init={particlesInit}
      options={{
        particles: {
          number: { value: 60 },
          size: { value: 3 },
          move: { speed: 1 },
          links: {
            enable: true,
            distance: 150
          }
        }
      }}
    />
  )
}