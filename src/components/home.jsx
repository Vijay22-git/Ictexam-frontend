function Home() {
  const styles = {
    container: {
      textAlign: "center",
      padding: "50px",
      backgroundColor: "#0000FF",
      height: "100vh",
    },
    title: {
      fontSize: "36px",
      color: "#333",
      marginBottom: "20px",
    },
    paragraph: {
      fontSize: "18px",
      color: "#555",
    },
  };

  return (
    <div style={styles.container}>
      {/* <Navbar /> */}
      <h1 style={styles.title}>Welcome to Library</h1>
    </div>
  );
}

export default Home;
