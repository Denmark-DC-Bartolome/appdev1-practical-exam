import { APP_NAME, AUTHOR } from "../../constants";

function Header() {
  return (
    <header>
      <h1>{APP_NAME}</h1>
      <p>Created by {AUTHOR}</p>
    </header>
  );
}

export default Header;