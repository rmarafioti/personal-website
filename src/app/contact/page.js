// The contact page: a line of intro and the contact form, which sends through the CMS
// (docs/cms/contact.md). Static: the form is a Client Component island.
import ContactForm from "@/app/_components/forms/ContactForm";
import { pageMetadata } from "@/app/_lib/siteMetadata";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Send Rich Marafioti a message.",
  path: "/contact",
});

export default function Contact() {
  return (
    <main>
      <h1>Contact</h1>
      <p>
        Have a question, a thought on a post, or just want to talk data? Drop me
        a line.
      </p>
      <ContactForm />
    </main>
  );
}
