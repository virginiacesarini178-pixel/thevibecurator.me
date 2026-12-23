import { Link } from "react-router-dom";

function Policy({ title, children }) {
  return (
    <main className="bg-ink px-6 pt-36 pb-24 text-cream">
      <article className="mx-auto max-w-2xl">
        <h1 className="mb-10 font-serif text-5xl sm:text-6xl">{title}</h1>
        <div className="space-y-5 font-sans leading-relaxed text-cream/80 [&_h2]:pt-4 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:text-goldlight [&_a]:underline [&_a]:underline-offset-4">
          {children}
        </div>
      </article>
    </main>
  );
}

export function PrivacyPolicy() {
  return (
    <Policy title="Privacy Policy">
      <h2>Who controls your data</h2>
      <p>Virginia Cesarini is the data controller. I am based in Italy and operate under the name The Vibe Curator, an independent entrepreneurial project in development. For privacy questions or to exercise your rights, email <a href="mailto:hello@thevibecurator.me">hello@thevibecurator.me</a>.</p>

      <h2>Enquiries and professional relationships</h2>
      <p>If you contact me, I use your name, email address, any company name you provide and the details of your enquiry to understand your needs, reply and follow up. Netlify Forms receives the website submission. IONOS provides the email service for enquiry notifications, messages and replies.</p>
      <p>When you ask me to take steps towards a contract with you, I process the information needed to take those steps under Article 6(1)(b) of the GDPR. I rely on my legitimate interest in responding to general enquiries and corresponding with representatives of organisations under Article 6(1)(f). If an engagement proceeds, I use relevant information to perform the contract where you are a party, to manage the professional relationship where my legitimate interests apply, and to meet applicable legal obligations under Article 6(1)(c).</p>
      <p>Providing information is voluntary. The form needs your name, email address and enquiry details so that I can understand and reply to your message. Your company name is optional. Please include only information relevant to your enquiry.</p>
      <p>I retain enquiries that do not lead to an ongoing professional relationship for six months, then delete them from Netlify Forms and the email inbox unless a justified legal requirement calls for longer retention. If an enquiry leads to an ongoing engagement, I retain relevant correspondence for as long as needed to manage the relationship and meet applicable legal obligations.</p>

      <h2>Hosting and external resources</h2>
      <p>Netlify hosts the website. It processes technical request data such as IP addresses and browser information to deliver and secure the site. My legitimate interests under Article 6(1)(f) are to keep the website available and secure.</p>
      <p>Your browser connects to Google Fonts for typography and to Unsplash and Wikimedia Commons for some editorial images. These providers receive connection information such as your IP address so they can deliver the requested resource. My legitimate interest under Article 6(1)(f) is to present the website and its editorial material as designed. If you follow an external link, such as LinkedIn, the destination handles your visit under its own privacy terms.</p>

      <p>I do not use visitor analytics, run a newsletter, use your data for direct marketing or advertising profiling, or make decisions with legal or similarly significant effects based solely on automated processing. See the <Link to="/cookie-policy">Cookie Policy</Link> for details about browser storage and external requests.</p>

      <h2>Recipients and international transfers</h2>
      <p>The relevant providers publish their processing terms for <a href="https://www.netlify.com/pdf/netlify-dpa.pdf">Netlify hosting and Forms</a> and <a href="https://www.ionos.it/terms-gtc/contratto-di-trattamento-dei-dati-personali/">IONOS email</a>. Google Fonts, Unsplash and Wikimedia receive requests for the resources they serve. Where personal data is transferred outside the European Economic Area and the GDPR requires a transfer safeguard, the applicable mechanism depends on the recipient and destination. This may be a European Commission adequacy decision, including the EU–US Data Privacy Framework for eligible certified recipients, or the European Commission’s Standard Contractual Clauses where applicable. Email me for details of the safeguards relevant to your data or to request a copy.</p>

      <h2>Your rights</h2>
      <p>You can ask to access your personal data, correct inaccurate information, erase data or restrict processing where the GDPR provides for it. You can object to processing based on legitimate interests. Where processing is automated and based on consent or a contract, you can also request a portable copy of the data you provided. To exercise these rights, email <a href="mailto:hello@thevibecurator.me">hello@thevibecurator.me</a>.</p>
      <p>You have the right to complain to Italy’s <a href="https://www.garanteprivacy.it/">Garante per la protezione dei dati personali</a> or to another competent supervisory authority, including where you habitually live or work or where the alleged infringement took place.</p>
    </Policy>
  );
}

export function CookiePolicy() {
  return (
    <Policy title="Cookie Policy">
      <h2>Cookies and browser storage</h2>
      <p>This site does not use cookies or browser storage to track visits or remember cookie preferences. The contact form sends the details you enter to Netlify Forms when you submit it.</p>
      <h2>External resources and links</h2>
      <p>Your browser connects to Google Fonts, Unsplash and Wikimedia Commons to load fonts and some editorial images. These requests share connection information such as your IP address with the resource provider. The fonts and images are requested without sending or accepting the providers’ cookies. If you follow an external link, the destination may use cookies or other storage under its own policy.</p>
      <p>For more about how this site handles personal data, see the <Link to="/privacy-policy">Privacy Policy</Link>.</p>
    </Policy>
  );
}
