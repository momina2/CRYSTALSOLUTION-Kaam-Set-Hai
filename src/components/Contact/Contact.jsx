import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact">
      <span className="small-title">Contact Me</span>
      <h2>
        Let’s Talk for <span>Your</span>
        <br /> Next Projects
      </h2>

      <form className="contact-form">
        <input type="text" placeholder="Your Name *" />
        <input type="email" placeholder="Email *" />
        <input type="text" placeholder="Address" />
        <textarea placeholder="Message"></textarea>

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
};

export default Contact;
