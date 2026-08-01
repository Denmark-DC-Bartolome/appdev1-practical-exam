function Item({ title, genre }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{genre}</p>
    </article>
  );
}

export default Item;