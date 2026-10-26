import "./ProgramsAndCoursesCard.css";

const ProgramsAndCoursesCard = () =>{

    return (
        <div className="main">
            <div className="card">
                <h1 className="card-heading">Web Development</h1>
                <p className="card-pargrap">Learn HTML, CSS, JavaScript and build responsive, modern websites.</p>
            </div>
            <div className="card">
                <h1 className="card-heading">App Development</h1>
                <p className="card-pargrap">Hands-on training in mobile app development for Android & iOS.</p>
            </div>
            <div className="card">
              <h1 className="card-heading">JavaScript Mastery</h1>
                <p className="card-pargrap">Deep dive into ES6+, modern frameworks and industry practices.</p>
            </div>

            <div className="card">
              <h1 className="card-heading">React JS</h1>
                <p className="card-pargrap">Frontend library for building fast, interactive UIs and SPAs.</p>
            </div>
            <div className="card">
               <h1 className="card-heading">Node JS</h1>
                <p className="card-pargrap">Backend with Node, Express, APIs and full-stack integration.</p>
            </div>

             <div className="card">
               <h1 className="card-heading">DSA (Data Structures & Algorithms)</h1>
                <p className="card-pargrap">Crack coding interviews and sharpen problem-solving skills.</p>
            </div>
        </div>
    )
}

export default ProgramsAndCoursesCard