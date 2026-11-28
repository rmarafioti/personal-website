// The contact page: a line of intro and the contact form, which sends through the CMS
// (docs/cms/contact.md). Static: the form is a Client Component island.
import ContactForm from "@/app/_components/forms/ContactForm";

export const metadata = {
  title: "Contact",
  description: "Send Rich Marafioti a message.",
};

export default function Contact() {
  return (
    <main>
      <h1>Contact</h1>
      <p>
        Questions about analytics engineering, a post, or working together? Send
        me a message.
      </p>
      <ContactForm />
    </main>
  );
}
