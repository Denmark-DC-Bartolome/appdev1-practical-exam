import Item from "./Item";
import Divider from "./Divider";

function ItemList() {
  const totalItems = 3;

  return (
    <>
      <section>
        <Item title="Interstellar" genre="Sci-Fi" />
        <Divider />

        <Item title="Inception" genre="Action" />
        <Divider />

        <Item title="The Dark Knight" genre="Superhero" />
      </section>

      <p>Total Movies: {totalItems}</p>
      <p>Total Tickets: {totalItems * 5}</p>
    </>
  );
}

export default ItemList;