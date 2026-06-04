

function Offers() {

  return (
    <section className="offers-section">

      <h1>What we <span className="highlight-green">can</span> <span className="highlight-yellow">offer</span> you!</h1>

      <div className="offers-content">
        <div className="offer-item">
        <p>Office of multiple <br />
              interest content
        </p>
        <h2>Colaborative & partnership</h2>
        <span> → </span>
        </div>
        
        <div className="offer-item">
        <p>The hanger US Air force  <br />
              digital experimental
        </p>
        <h2>We talk about our weight</h2>
        <span> → </span>
        </div>

        <div className="offer-item" style={{borderBottom: "1px solid #ccc"}}>
        <p>Delta faucet content, <br />
            social, digital
        </p>
        <h2>Piloting digital confidence</h2>
        <span> → </span>
        </div>
      </div>
    </section>
  );
}

export default Offers;