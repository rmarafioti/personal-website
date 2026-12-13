// The site footer, on every page: the newsletter signup form and the copyright line, credited to
// 3D Web Dev with a link to its site.
import NewsletterForm from "@/app/_components/forms/NewsletterForm";

const STUDIO_NAME = "3D Web Dev";
const STUDIO_URL = "https://3dwebdev.com/";

export default function Footer() {
  return (
    <footer>
      <NewsletterForm />
      <p>
        &copy; {new Date().getFullYear()} <a href={STUDIO_URL}>{STUDIO_NAME}</a>
        . All rights reserved.
      </p>
    </footer>
  );
}
