import Item from "./Item";
import Divider from "./Divider";

function ItemList() {
  return (
    <>
      <section>
        <Item title="Interstellar" genre="Sci-Fi" />
        <Divider />

        <Item title="Inception" genre="Action" />
        <Divider />

        <Item title="The Dark Knight" genre="Superhero" />
      </section>

      <p>Total Movies: 3</p>
    </>
  );
}

export default ItemList;