import Pizza from "./image/pizza.webp";

const Home = () => {
  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px" }}>
        <img
          src={Pizza}
          alt="Pizza"
          style={{ width: "500px", height: "auto", borderRadius: "10px" }}
        />
      </div>
    </>
  );
};

export default Home;

