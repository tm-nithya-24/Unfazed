const steps = [

  {
    number: "01",
    title: "Make yourself at home",
    description:
      "Add your profile, tell your story and choose a practice link that's yours."
  },

  {
    number: "02",
    title: "Set your own rhythm",
    description:
      "Choose your session types, availability and fees. Leave room to breathe."
  },

  {
    number: "03",
    title: "Share your link. Start caring.",
    description:
      "Invite clients to book, complete intake and pay — all from one place."
  }

];

function HowItWorks() {

  return (

    <section className="how-section container" id="how">

      <span className="section-label">A SIMPLE START</span>

      <h2>Less setup. More possibility.</h2>

      <div className="steps-grid">

        {steps.map((step) => (

          <div className="step-card" key={step.number}>

            <span>{step.number}</span>

            <h3>{step.title}</h3>

            <p>{step.description}</p>

          </div>

        ))}

      </div>

    </section>

  );

}

export default HowItWorks;