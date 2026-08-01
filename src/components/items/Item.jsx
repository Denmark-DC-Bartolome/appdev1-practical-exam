function Item({ title, genre }) {
  const description = `${title} - ${genre}`;

  return (
    <article>
      <h3>{title}</h3>
      <p>{genre}</p>
      <p>{description}</p>
    </article>
  );
}

export default Item;