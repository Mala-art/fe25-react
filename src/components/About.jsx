function About({ name }) {
  return (
    <section>
      <h2>About</h2>
      <p>Det här är About-sidan (utan routing).</p>
      {name}
    </section>
  );
}

export default About;
