import { ClientShowcase } from "@/components/client-section";
import Link from "next/link";

import { OfficeLink } from "@/components/office-link";
import { PageIntro } from "@/components/sections";
import { analyticsEnabled } from "@/lib/analytics";
import { pageMetadata } from "@/lib/seo";
import { site, telHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: "How L. K. Equipment uses the details you send through the enquiry and quotation forms on this website.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageIntro crumbs={[{ href: "/privacy-policy", label: "Privacy policy" }]} title="Privacy policy" />

      <section className="container-page py-14 md:py-20">
        <div className="prose-lk text-md">
          <p>
            This policy explains what happens to the details you send to {site.name}, <OfficeLink className="link">{site.office.lines.join(", ")}</OfficeLink>, through this website.
          </p>

          <h2>What we collect</h2>
          <p>The enquiry and quotation forms ask for:</p>
          <ul>
            <li>your name, mobile number, city and state;</li>
            <li>if you choose to give them, your company name and email address;</li>
            <li>the product or type of project you are asking about, the quantity, and the details you write in the message fields.</li>
          </ul>
          <p>
            The form also records the page you sent it from. We do not ask for payment details, and we do not collect information about you from other
            sources through this website.
          </p>

          <h2>How we use it</h2>
          <p>
            We use your details to reply to your enquiry, to prepare and send a quotation, and to follow up on that enquiry or order. We do not sell your
            details or use them for unrelated marketing.
          </p>

          <h2>Where it goes</h2>
          <p>
            When you send a form, the website passes your details to our sales team by email or to the system we use to manage enquiries. The website
            itself does not keep a database of enquiries. Your details are kept by our team for as long as they are needed for the enquiry, any order that
            follows it, and our legal and tax records.
          </p>
          <p>
            To prevent spam, the website server keeps a short-lived record of the IP addresses that send forms, in memory only, so it can limit repeated
            submissions. It is not used for anything else and is deleted about ten minutes after the last submission.
          </p>

          <h2>Cookies, videos and maps</h2>
          {analyticsEnabled ? (
            <p>
              This website uses Google Analytics to count visits, the pages viewed, and taps on our phone number, email and WhatsApp links. When a form is
              sent, it records only that an enquiry was made and which product or enquiry type it was about, never your name, number or message. Google
              Analytics sets cookies for this, and Google&apos;s privacy policy applies to what it collects. Google signals and ad personalisation are
              switched off, and the website does not use advertising cookies. You can block or delete these cookies in your browser settings.
            </p>
          ) : (
            <p>This website does not use advertising or analytics cookies.</p>
          )}
          <ul>
            <li>
              Videos are shown as a picture until you press play. The YouTube player then loads from youtube-nocookie.com, and YouTube&apos;s privacy policy
              applies to what it collects.
            </li>
            <li>
              The <Link href="/contact">contact page</Link> shows a Google map, which loads from Google as you reach it on the page. Google&apos;s privacy
              policy applies to that map.
            </li>
            <li>Links to WhatsApp, YouTube and Google Maps open those services, and their own privacy policies apply there.</li>
          </ul>
          <p>Our hosting provider may keep standard server logs, such as IP addresses and the pages requested, to run and protect the website.</p>

          <h2>Your choices</h2>
          <p>
            You can ask us to tell you what details we hold about you, to correct them, or to delete them when we no longer need them for an order or our
            records. Call us on{" "}
            <a href={telHref()} className="link font-bold text-navy tabular">
              {site.phone.display}
            </a>
            {site.email ? (
              <>
                {" "}
                or email <a href={`mailto:${site.email}`}>{site.email}</a>
              </>
            ) : null}
            .
          </p>

          <h2>Changes to this policy</h2>
          <p>If we change this policy, we will update it on this page and change the date at the top.</p>
        </div>
      </section>
      <ClientShowcase />
    </>
  );
}
