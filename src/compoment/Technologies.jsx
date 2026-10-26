import "./technologies.css";

const Technologies = () => {
  return (
    <div className="main-technologies">
      <section className="tech-hero">
        <h1>Technologies We Work With</h1>
        <p>
          At <strong>MindSet</strong>, we use the latest and most powerful
          technologies to deliver scalable, secure, and innovative solutions for
          businesses of all sizes.
        </p>
      </section>

      <section className="tech-section">
        <div className="tech-card">
          <h2>Frontend</h2>
          <p>Crafting responsive and engaging user interfaces</p>
          <ul>
            <li>HTML5, CSS3</li>
            <li>JavaScript (ES6+)</li>
            <li>React.js</li>
            <li>Angular</li>
            <li>Vue.js</li>
          </ul>
        </div>
        <div class="tech-card">
          <h2>Backend</h2>
          <p>Building reliable and high-performing server-side systems.</p>
          <ul>
            <li>Node.js</li>
            <li>Express.js</li>
            <li>Java (Spring Boot)</li>
            <li>Python (Django, Flask)</li>
            <li>.NET Core</li>
          </ul>
        </div>

        <div class="tech-card">
          <h2>Mobile Development</h2>
          <p>Creating fast, secure, and user-friendly apps.</p>
          <ul>
            <li>React Native</li>
            <li>Flutter</li>
            <li>Swift (iOS)</li>
            <li>Kotlin (Android)</li>
          </ul>
        </div>

        <div class="tech-card">
          <h2>Cloud & DevOps</h2>
          <p>Empowering businesses with cloud scalability and automation.</p>
          <ul>
            <li>AWS</li>
            <li>Microsoft Azure</li>
            <li>Google Cloud</li>
            <li>Docker</li>
            <li>Kubernetes</li>
            <li>CI/CD Pipelines</li>
          </ul>
        </div>

        <div class="tech-card">
          <h2>Databases</h2>
          <p>Structured & unstructured database management systems.</p>
          <ul>
            <li>MySQL</li>
            <li>PostgreSQL</li>
            <li>MongoDB</li>
            <li>Redis</li>
            <li>Firebase</li>
          </ul>
        </div>

        <div class="tech-card">
          <h2>AI & Machine Learning</h2>
          <p>Integrating intelligence into modern applications.</p>
          <ul>
            <li>Python ML Libraries</li>
            <li>TensorFlow</li>
            <li>PyTorch</li>
            <li>Natural Language Processing (NLP)</li>
          </ul>
        </div>

        <div class="tech-card">
          <h2>UI/UX & Design</h2>
          <p>Delivering human-centric design for better experiences.</p>
          <ul>
            <li>Figma</li>
            <li>Adobe XD</li>
            <li>Photoshop</li>
            <li>Illustrator</li>
          </ul>
        </div>

        <div class="tech-card">
          <h2>Testing & QA</h2>
          <p>Ensuring bug-free and quality applications.</p>
          <ul>
            <li>Selenium</li>
            <li>Cypress</li>
            <li>Postman</li>
            <li>JUnit</li>
          </ul>
        </div>

        <div class="tech-card">
          <h2>Project Management</h2>
          <p>Managing projects with transparency and agility.</p>
          <ul>
            <li>Jira</li>
            <li>Trello</li>
            <li>Slack</li>
            <li>GitHub / GitLab</li>
          </ul>
        </div>

        <div class="tech-card">
          <h2>Cybersecurity</h2>
          <p>Protecting applications and data from threats.</p>
          <ul>
            <li>OWASP</li>
            <li>Metasploit</li>
            <li>Burp Suite</li>
            <li>SSL / Firewalls</li>
          </ul>
        </div>
        <div class="tech-card">
          <h2>Big Data & Analytics</h2>
          <p>Unlocking the power of data for decision-making.</p>
          <ul>
            <li>Hadoop</li>
            <li>Apache Spark</li>
            <li>Tableau</li>
            <li>Power BI</li>
          </ul>
        </div>
        <div class="tech-card">
  <h2>AWS (Amazon Web Services)</h2>
  <p>Cloud infrastructure, serverless, and managed services to build scalable, reliable, and cost-efficient applications.</p>
  <ul>
    <li>EC2 (Virtual Servers)</li>
    <li>S3 (Object Storage)</li>
    <li>Lambda (Serverless Functions)</li>
    <li>RDS / Aurora (Managed Relational DB)</li>
    <li>DynamoDB (NoSQL)</li>
  </ul>
</div>

      </section>
    </div>
  );
};

export default Technologies;
