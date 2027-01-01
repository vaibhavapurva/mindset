import "./Body.css";
import Footer from "./footer";
import ProgramsAndCoursesCard from "./ProgramsAndCoursesCard";
import Services from "./Services";
import Technologies from "./Technologies";
const Body = () => {
  return (
    <section className="section">
      <h1 className="heading">Empowering the Next Generation of Developers</h1>
      <p className="disp">
        We are MindSet — an IT company and training center building future-ready
        talent in Web Development, App Development, Cloud & more. Learn, build
        and grow with us.
      </p>
      <div className="cta">
        <button className="explore" id="#explore" href="#explore"> Explore Courses</button>
        <button className="Hire" id=""> Hire Us</button>
      </div>
       <h1 className="sec-heading">Our Services</h1>
           <Services />
        <h1 className="sec-heading" id="explore"> Programs & Courses</h1>
        <ProgramsAndCoursesCard />

        <Technologies/>
    </section>
  );
};

export default Body;
