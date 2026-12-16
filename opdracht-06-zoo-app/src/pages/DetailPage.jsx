import { useNavigate, useParams } from 'react-router-dom'
import animals from '../animals'

function DetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const animal = animals.find((item) => item.id === Number(id))

  if (!animal) {
    return (
      <main className="detail-page">
        <section className="detail-card not-found">
          <h1>Dier niet gevonden</h1>
          <button className="back-button" type="button" onClick={() => navigate('/')}>
            Terug
          </button>
        </section>
      </main>
    )
  }

  return (
    <main className="detail-page">
      <article className="detail-card">
        <img src={animal.imageUrl} alt={animal.name} />
        <h1>{animal.name}</h1>
        <p>Leefomgeving: {animal.habitat}</p>
        <p>Dieet: {animal.diet}</p>
        <p className="detail-description">Beschrijving: {animal.description}</p>
        <button className="back-button" type="button" onClick={() => navigate('/')}>
          Terug
        </button>
      </article>
    </main>
  )
}

export default DetailPage
