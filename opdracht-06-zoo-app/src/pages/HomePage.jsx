import { useState } from 'react'
import animals from '../animals'
import Animal from '../components/Animal'

function HomePage() {
  const [animal] = useState(animals)

  return (
    <main className="home-page">
      <h1>Zoo App</h1>
      <section className="animal-grid" aria-label="Dierenlijst">
        {animal.map((animal) => (
          <Animal key={animal.id} animal={animal} />
        ))}
      </section>
    </main>
  )
}

export default HomePage
