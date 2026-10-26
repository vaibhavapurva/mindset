import "./about.css";
import brain from "./brain.png";
const About = () => {
  return (
    <>
      <section className="about-section">
        <div className="title">
          <div className="dis">
            <h1 className="title-heading">
              Your Partner in Progress Through Technology and Innovation
            </h1>
            <p className="title-paragrap">
              MindSet combines deep technical expertise with practical training
              to help individuals and businesses grow. We build scalable
              products, deliver bespoke development services and train the next
              generation of developers — all under one roof.
            </p>

            <div className="ctas">
              <button className="explore"> Get in Touch</button>
              <button className="Hire"> View Services</button>
            </div>
          </div>
          <div className="image">
            <img width="400px"src={brain} alt="brin"></img>
          </div>
        </div>
        <div className="WhoWeAre">
          <h1> Who we are</h1>
          <hr />
          <div className="who-section">
            <div className="fisrt">
              <p>
                MindSet is an Indian IT services and training company focused on
                delivering real-world solutions and practical education. We
                partner with startups, SMEs and enterprises to build web &
                mobile products, automate infrastructure and upskill teams.
              </p>
            </div>
            <div className="second">
              <div className="vision">
                <h1 className="vision-heading"> Vision</h1>
                <p>
                  {" "}
                  To empower individuals and businesses to achieve more through
                  technology — creating measurable impact and sustainable
                  growth.
                </p>
              </div>
              <div className="vision">
                <h1>Mission </h1>
                <p>
                  Deliver high-quality, scalable software and provide hands-on
                  training that prepares learners for real industry challenges.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="whyChooseUs">
          <h1> Why Choose Us</h1>
          <hr />
          <div className="choose">
            <div className="choose-card hovereffct">
              <h1>Agile & Scalable Processes</h1>
              <p>
                We follow agile workflows that adapt to your timelines and scale
                with your product.
              </p>
            </div>
            <div className="choose-card hovereffct">
              <h1>Proven Track Record</h1>
              <p>
                Delivered multiple successful projects across industries with
                measurable results.
              </p>
            </div>
            <div className="choose-card hovereffct">
              <h1>Transparent Communication</h1>
              <p>
                Regular updates, clear roadmaps and collaborative planning at
                every step.
              </p>
            </div>
            <div className="choose-card hovereffct">
              <h1>End-to-End Solutions</h1>
              <p>
                From requirement analysis to deployment and support — we cover
                the full lifecycle.
              </p>
            </div>
            <div className="choose-card hovereffct">
              <h1>Industry-Driven Training</h1>
              <p>
                Our courses are aligned to industry needs with mentors from the
                field.
              </p>
            </div>
            <div className="choose-card hovereffct">
              <h1>Industry-Driven Training</h1>
              <p>
                Our courses are aligned to industry needs with mentors from the
                field.
              </p>
            </div>
          </div>
        </div>
        <div className="data">
          <did className="history hovereffct">
            <h1>120+</h1>
            <p>Projects Delivered</p>
          </did>
          <did className="history hovereffct">
            <h1>2,500+ +</h1>
            <p>Students Trained</p>
          </did>
          <did className="history hovereffct">
            <h1>95+</h1>
            <p>Placement Assistance Rate</p>
          </did>
        </div>
        <div className="panel">
            <h1>Let’s Build the Future Together
            </h1>
            <p>Whether you're a startup, SME, or enterprise, MindSet is ready to be your growth partner.</p>
            <div className="cta">
                <button className="explore"> Contact Sales</button>
                <button className="Hire"> Schedule a Demo</button>
            </div>
        </div>
      </section>
    </>
  );
};

export default About;
