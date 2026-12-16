import animals from '../animals'
import Animal from '../components/Animal'

function HomePage() {
  return (
    <main className="home-page">
      <h1>Zoo App</h1>
      <section className="animal-grid" aria-label="Dierenlijst">
        {animals.map((animal) => (
          <Animal key={animal.id} animal={animal} />
        ))}
      </section>
    </main>
  )
}

export default HomePage
