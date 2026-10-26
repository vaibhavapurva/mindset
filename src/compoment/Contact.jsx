import "./contact.css";

const Contact = () => {
  return (
    <div className="contact">
      <div className="contact-title">
        <h1>Contact MindSet</h1>
        <p>
          Your Partner in Technology & Innovation — Let's collaborate to build
          solutions that empower your business and future.
        </p>
      </div>
      <div className="contact-information">
        <div className="contact-form">
          <h1>Get in Touch</h1>
          <form>
            <div className="field">
              <label for="name">Name</label>
              <input type="text" id="name" required />
            </div>
            <div className="field">
              <label for="email">Email</label>
              <input type="email" id="email" required />
            </div>
            <div className="field">
              <label for="phone">Phone</label>
              <input type="tel" id="phone" />
            </div>
            <div className="field">
              <label for="company">Company</label>
              <input type="text" id="company" />
            </div>
            <div className="field">
              <label for="message">Message</label>
              <textarea id="message" required></textarea>
              <button className="btn" type="submit">
                Submit
              </button>
            </div>
          </form>
        </div>
        <div className="contact-info">
          <h1> Contact Information</h1>
          <div class="info-item">📍 Indore, MP, India</div>
          <div class="info-item">📧 contact@mindset.com</div>
          <div class="info-item">📞 +91-9876543210</div>
          <div class="info-item">💬 WhatsApp: +91-9876543210</div>
          <div class="info-item">
            🌐
            <a>LinkedIn</a>
            <a>GitHub</a>
            <a>Instgram</a>
          </div>
          <div className="highlights">
            <h1>Why Contact Us</h1>
            <ul>
              <li>🚀 Free Consultation</li>
              <li>⚡ Quick Response Time</li>
              <li>🤝 Trusted by Startups & Enterprises</li>
              <li>🎯 Customized Solutions</li>
              <li>💡 Innovative Ideas</li>
              <li>📈 Proven Track Record</li>
              <li>🔒 Secure & Reliable</li>
              <li>🌍 Global Clientele</li>
              {/* <li>🛠️ Modern Tech Stack</li>
              <li>👨‍💻 Expert Developers</li>
              <li>⏱️ On-Time Delivery</li> */}
              <li>💰 Cost-Effective Plans</li>
              <li>📞 24/7 Support</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="map">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.650585607117!2d75.8577!3d22.7196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fcf3b0c1e88f%3A0xf3e1e8d0e0aaf99d!2sIndore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1695654321"></iframe>
      </div>
      <div className="contact-mes">
        <h1>Have a Project in Mind?</h1>
        <p>Let’s Build It Together — Connect with MindSet Today!</p>
        <div className="ctas">
          <button className="explore"> Schedule a Call</button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
