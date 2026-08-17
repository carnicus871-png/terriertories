import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="page">
      <section className="hero">
        <h1>Terriertories</h1>

        <p>
          Claim the neighbourhood for your dog, build your score, and steal
          territory from your rivals.
        </p>

        <Link to="/map">
          <button className="primary-button">Start Playing</button>
        </Link>
      </section>
    </main>
  );
}

export default Home;
