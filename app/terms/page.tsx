"use client";

import { Reveal } from "@/components/ui/Reveal";
import { company } from "@/lib/content";

export default function Terms() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(184,115,51,0.10),transparent_60%)]" />

      <div className="relative mx-auto max-w-4xl px-6 py-20 md:px-10 md:py-32">
        <Reveal>
          <span className="font-mono text-[10px] tracking-[0.4em] text-glow">TERMS OF SERVICE</span>
        </Reveal>

        <Reveal i={1}>
          <h1 className="mt-8 font-display text-5xl font-medium leading-tight tracking-tight text-mist md:text-6xl">
            Terms of Service
          </h1>
        </Reveal>

        <Reveal i={2}>
          <p className="mt-6 text-sm text-fog">
            Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </Reveal>

        <div className="mt-12 space-y-8 font-sans leading-relaxed text-fog">
          <Reveal i={3}>
            <section>
              <h2 className="text-xl font-semibold text-mist">1. Agreement to Terms</h2>
              <p className="mt-4">
                By accessing and using this website operated by {company.name} ({company.legal}), you accept and agree
                to be bound by and comply with these Terms of Service. If you do not agree to abide by the above, please
                do not use this service.
              </p>
            </section>
          </Reveal>

          <Reveal i={4}>
            <section>
              <h2 className="text-xl font-semibold text-mist">2. Use License</h2>
              <p className="mt-4">
                Permission is granted to temporarily download one copy of the materials (information or software) on{" "}
                {company.name}'s website for personal, non-commercial transitory viewing only. This is the grant of a
                license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="mt-4 list-inside list-disc space-y-2">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to decompile or reverse engineer any software contained on the website</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
                <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
                <li>Violate any applicable laws or regulations</li>
              </ul>
            </section>
          </Reveal>

          <Reveal i={5}>
            <section>
              <h2 className="text-xl font-semibold text-mist">3. Disclaimer of Warranties</h2>
              <p className="mt-4">
                The materials on {company.name}'s website are provided on an "as is" basis. {company.name} makes no
                warranties, expressed or implied, and hereby disclaims and negates all other warranties including,
                without limitation, implied warranties or conditions of merchantability, fitness for a particular
                purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </section>
          </Reveal>

          <Reveal i={6}>
            <section>
              <h2 className="text-xl font-semibold text-mist">4. Limitations of Liability</h2>
              <p className="mt-4">
                In no event shall {company.name} or its suppliers be liable for any damages (including, without
                limitation, damages for loss of data or profit, or due to business interruption) arising out of the use
                or inability to use the materials on the website, even if {company.name} or an authorized representative
                has been notified orally or in writing of the possibility of such damage.
              </p>
            </section>
          </Reveal>

          <Reveal i={7}>
            <section>
              <h2 className="text-xl font-semibold text-mist">5. Accuracy of Materials</h2>
              <p className="mt-4">
                The materials appearing on {company.name}'s website could include technical, typographical, or
                photographic errors. {company.name} does not warrant that any of the materials on its website are
                accurate, complete, or current. {company.name} may make changes to the materials contained on its
                website at any time without notice. However, {company.name} does not make any commitment to update the
                materials.
              </p>
            </section>
          </Reveal>

          <Reveal i={8}>
            <section>
              <h2 className="text-xl font-semibold text-mist">6. Links</h2>
              <p className="mt-4">
                {company.name} has not reviewed all of the sites linked to its website and is not responsible for the
                contents of any such linked site. The inclusion of any link does not imply endorsement by{" "}
                {company.name} of the site. Use of any such linked website is at the user's own risk.
              </p>
            </section>
          </Reveal>

          <Reveal i={9}>
            <section>
              <h2 className="text-xl font-semibold text-mist">7. Modifications</h2>
              <p className="mt-4">
                {company.name} may revise these Terms of Service for its website at any time without notice. By using
                this website, you are agreeing to be bound by the then current version of these Terms of Service.
              </p>
            </section>
          </Reveal>

          <Reveal i={10}>
            <section>
              <h2 className="text-xl font-semibold text-mist">8. Governing Law</h2>
              <p className="mt-4">
                These Terms and Conditions are governed by and construed in accordance with the laws of Turkey, and you
                irrevocably submit to the exclusive jurisdiction of the courts in Turkey.
              </p>
            </section>
          </Reveal>

          <Reveal i={11}>
            <section>
              <h2 className="text-xl font-semibold text-mist">9. User Conduct</h2>
              <p className="mt-4">You agree not to use the website:</p>
              <ul className="mt-4 list-inside list-disc space-y-2">
                <li>In any way that violates any applicable law or regulation</li>
                <li>To transmit any abusive, offensive, or obscene material</li>
                <li>To disrupt the normal flow of dialogue within our website</li>
                <li>To attempt unauthorized access to our systems</li>
                <li>To collect or track personal information of others</li>
                <li>To spam, phish, or otherwise engage in malicious activities</li>
              </ul>
            </section>
          </Reveal>

          <Reveal i={12}>
            <section>
              <h2 className="text-xl font-semibold text-mist">10. Intellectual Property Rights</h2>
              <p className="mt-4">
                All materials on this website, including text, graphics, logos, images, audio clips, and software, are
                the property of {company.name} or its content suppliers and are protected by Turkish and international
                copyright laws. The compilation of all content on this website is the exclusive property of{" "}
                {company.name} and protected by Turkish and international copyright laws.
              </p>
            </section>
          </Reveal>

          <Reveal i={13}>
            <section>
              <h2 className="text-xl font-semibold text-mist">11. Contact Information</h2>
              <p className="mt-4">
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <div className="mt-4 font-mono text-sm">
                <p className="font-semibold text-mist">{company.name}</p>
                <p>{company.legal}</p>
                <p>{company.address}</p>
                <p>{company.city}, Turkey</p>
                <p className="mt-2">
                  Email:{" "}
                  <a href={`mailto:${company.email}`} className="text-glow hover:text-white">
                    {company.email}
                  </a>
                </p>
                <p>
                  Phone:{" "}
                  <a href={`tel:${company.phoneHref}`} className="text-glow hover:text-white">
                    {company.phone}
                  </a>
                </p>
              </div>
            </section>
          </Reveal>
        </div>

        <div className="mt-16 border-t border-line pt-12">
          <Reveal>
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 font-sans text-sm text-glow transition-colors hover:text-white"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M19 12H5M12 19l-7-7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to Contact
            </a>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
