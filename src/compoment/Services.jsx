import "./Services.css";

const Services = () =>{

    return (
        <div className="main">
            <div className="card ">
                <h1 className="card-heading">Web Development</h1>
                <p className="card-pargrap">We design and develop responsive, modern, and scalable websites for businesses.</p>
            </div>
            <div className="card">
                <h1 className="card-heading">App Development</h1>
                <p className="card-pargrap">Custom mobile applications for Android, iOS, and cross-platform solutions.</p>
            </div>
            <div className="card">
              <h1 className="card-heading">Cloud & DevOps</h1>
                <p className="card-pargrap">Cloud deployment, automation, and CI/CD pipelines with AWS, Docker, and more.</p>
            </div>

            <div className="card">
              <h1 className="card-heading">IT Consulting</h1>
                <p className="card-pargrap">Guiding clients with digital transformation, IT support, and custom solutions.</p>
            </div>
            <div className="card">
               <h1 className="card-heading">Training & Workshops</h1>
                <p className="card-pargrap">Hands-on training in the latest technologies for individuals and organizations.</p>
            </div>
        </div>
    )
}

export default Services