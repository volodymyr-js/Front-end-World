export default function App() {
  return (
    <form
      // Ignore the onSubmit prop, it's used by GFE to
      // intercept the form submit event to check your solution.
      action="https://questions.greatfrontend.com/api/questions/contact-form"
      method="POST"
    >
      <div>
        <div>
          <label htmlFor="name">Name</label>
        </div>
        <input type="text" id="name" autoComplete="name" name="name" />
        <div>
          <br />
          <label htmlFor="email">Email</label>
        </div>
        <input type="text" id="email" autoComplete="email" name="email" />
        <div>
          <br />
          <label htmlFor="message">Message</label>
        </div>
        <textarea id="message" name="message" />
      </div>
      <button>Send</button>
    </form>
  );
}
