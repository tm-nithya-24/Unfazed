import {
  CalendarDays,
  FileText,
  BarChart3,
  MessageCircle
} from "lucide-react";

const features = [

  {
    icon: CalendarDays,
    title: "Scheduling that respects your time",
    description:
      "Set your hours, add breathing room between sessions, and let clients book in their own timezone.",
    color: "green"
  },

  {
    icon: FileText,
    title: "Notes with the right boundaries",
    description:
      "Keep clinical reflections private. Share only the resources and notes you choose with your clients.",
    color: "grey"
  },

  {
    icon: BarChart3,
    title: "A clear picture of your practice",
    description:
      "Collect payments, manage session packages and understand your revenue without a spreadsheet.",
    color: "peach"
  },

  {
    icon: MessageCircle,
    title: "Care that continues between sessions",
    description:
      "Bring intake, consent, session history and client conversations into one organised space.",
    color: "sage"
  }

];

function Features() {

  return (

    <section className="features-section container" id="features">

      <div className="features-heading">

        <div>
          <span className="section-label">
            YOUR PRACTICE, IN HARMONY
          </span>

          <h2>
            Everything you need.<br/>
            Nothing in your way.
          </h2>
        </div>

        <p>
          From the first hello to the next breakthrough,
          keep every part of your practice connected.
        </p>

      </div>

      <div className="features-grid">

        {features.map((feature, index) => {

          const Icon = feature.icon;

          return (

            <article
              className={`feature-card ${feature.color}`}
              key={index}
            >

              <div className="feature-icon">
                <Icon size={25}/>
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <span className="feature-number">
                0{index + 1}
              </span>

            </article>

          );

        })}

      </div>

    </section>

  );

}

export default Features;