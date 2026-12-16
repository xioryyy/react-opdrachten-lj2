import { useNavigate } from 'react-router-dom'

function Animal({ animal }) {
  const navigate = useNavigate()

  const openDetailPage = () => {
    navigate(`/animal/${animal.id}`)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openDetailPage()
    }
  }

  return (
    <section
      className="animal-card"
      role="button"
      tabIndex="0"
      onClick={openDetailPage}
      onKeyDown={handleKeyDown}
    >
      <img src={animal.imageUrl} alt={animal.name} />
      <h2>{animal.name}</h2>
    </section>
  )
}

export default Animal
