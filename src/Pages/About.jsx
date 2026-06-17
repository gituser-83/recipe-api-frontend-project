function About() {
  return (
    <main className="about">
      <div className="about-container">
        <h1>About DishDash</h1>

        <div className="about-content">
          <section className="about-section">
            <h2>Welcome to DishDash</h2>
            <p>
              DishDash is your personal recipe discovery platform that helps you
              explore delicious meals from around the world. Whether you're
              looking for a quick weeknight dinner or planning a special meal,
              DishDash has you covered.
            </p>
          </section>

          <section className="about-section">
            <h2>Features</h2>
            <ul className="features-list">
              <li>
                🔍 Search recipes by name to find exactly what you're craving
              </li>
              <li>🎲 Discover random recipes for culinary inspiration</li>
              <li>❤️ Save your favorite recipes for easy access</li>
              <li>🎥 Watch video tutorials for each recipe</li>
              <li>🌍 Explore cuisines from different parts of the world</li>
              <li>📱 Responsive design for all devices</li>
            </ul>
          </section>

          <section className="about-section">
            <h2>Technologies Used</h2>
            <div className="tech-grid">
              <div className="tech-item">
                <h3>React</h3>
                <p>Functional components and hooks for a modern UI</p>
              </div>
              <div className="tech-item">
                <h3>React Router</h3>
                <p>Seamless navigation between pages</p>
              </div>
              <div className="tech-item">
                <h3>TheMealDB API</h3>
                <p>Comprehensive recipe database and content</p>
              </div>
              <div className="tech-item">
                <h3>LocalStorage</h3>
                <p>Persistent favorites saved in your browser</p>
              </div>
              <div className="tech-item">
                <h3>CSS Grid & Flexbox</h3>
                <p>Responsive layout design</p>
              </div>
              <div className="tech-item">
                <h3>YouTube API</h3>
                <p>Embedded recipe video tutorials</p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Data Source</h2>
            <p>
              DishDash uses the free{" "}
              <a
                href="https://www.themealdb.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                TheMealDB API
              </a>{" "}
              which provides a comprehensive database of recipes from different
              cuisines around the world.
            </p>
          </section>

          <section className="about-section">
            <h2>Get Started</h2>
            <p>
              Head over to the <a href="/">Home page</a> to start exploring
              recipes. Use the search bar to find your favorite meals, or click
              the "Get Random Recipe" button for a surprise discovery!
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

export default About;
