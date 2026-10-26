import { Link } from "react-router-dom";
import "./errorpage.css";

const Errorpage = () => {
  return (
    <>
      <section className="main-error">
        <div className="error">
          <h1>⚠️ Oops! Something Went Wrong</h1>
          <p class="error-code">Error 404 / 500</p>
          <p class="message">
            Don’t worry! Mistakes and problems are part of life 🚀 <br />
            Take a deep breath, learn from it, and try again.
          </p>
          <div class="quotes">
            <p>✨ “Failure is the stepping stone to success.”</p>
            <p>✨ “Every error is an opportunity to improve.”</p>
            <p>✨ “Keep going, success is just around the corner.”</p>
          </div>
          <button className="retry-btn" >
     <Link to={"/"}> 🔄 Try Again</Link>
    </button>
        </div>
      </section>
    </>
  );
};

export default Errorpage;
