function Footer() {
  const isOpen = true;

  return (
    <footer>
      <p>{isOpen ? "Movie Collection Available" : "Movie Collection Unavailable"}</p>
      <p>© 2026 APPDEV1 Practical Exam</p>
    </footer>
  );
}

export default Footer;