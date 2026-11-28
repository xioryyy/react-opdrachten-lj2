function Book(props) {
  return (
    <div className="book">
      <img src={props.image} alt={props.title} />
      <h2>{props.title}</h2>
      <p>{props.author}</p>
    </div>
  );
}

export default Book;