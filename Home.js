import "./home.css";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">

      {/* NAVBAR (SATU SAJA) */}
    <div className="navbar-wrapper">
  <div className="navbar">
    <span onClick={() => navigate("/")}>Home</span>
    <span onClick={() => navigate("/tarot")}>The Tarot</span>
    <span onClick={() => navigate("/reading")}>Reading</span>
  </div>
</div>

      {/* BOX */}
      <div className="box">

        <h4 className="small-title">LET'S LEARN</h4>

        <h1 className="title">TAROT READING</h1>

        <p className="subtitle">START A NEW MYSTIC SKILLS</p>

        <button onClick={() => navigate("/reading")}>
          READ MORE
        </button>

      </div>
    </div>
  );
}

export default Home;