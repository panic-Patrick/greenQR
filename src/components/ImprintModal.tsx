import { LegalDialog } from './LegalDialog';

export const ImprintModal = () => (
  <LegalDialog trigger="Impressum" title="Impressum">
    <section aria-labelledby="imprint-address">
      <h3 id="imprint-address" className="text-xl font-semibold mb-3 text-foreground">Angaben gemäß § 5 TMG</h3>
      <p className="mb-4">
        Bündnis 90/Die Grünen Kirchhundem<br />
        57399 Kirchhundem
      </p>
    </section>

    <section aria-labelledby="imprint-represented">
      <h3 id="imprint-represented" className="text-xl font-semibold mb-3 text-foreground">Vertreten durch</h3>
      <p className="mb-4">Mike Warnecke (Fraktionsvorsitzender)</p>
    </section>

    <section aria-labelledby="imprint-contact">
      <h3 id="imprint-contact" className="text-xl font-semibold mb-3 text-foreground">Kontakt</h3>
      <p className="mb-4">Email: <a href="mailto:info@gruene-kirchhundem.de" className="text-blue-400 hover:text-blue-300 underline">info@gruene-kirchhundem.de</a></p>
    </section>

    <section aria-labelledby="imprint-responsible">
      <h3 id="imprint-responsible" className="text-xl font-semibold mb-3 text-foreground">Redaktionell verantwortlich</h3>
      <p className="mb-4">
        Patrick Kämpf<br />
        Email: <a href="mailto:patrick@kaempf.nrw" className="text-blue-400 hover:text-blue-300 underline">patrick@kaempf.nrw</a><br />
        57399 Kirchhundem
      </p>
    </section>

    <section aria-labelledby="imprint-party">
      <h3 id="imprint-party" className="text-xl font-semibold mb-3 text-foreground">Hinweis zur Partei</h3>
      <p className="mb-4">
        Diese Website wird betrieben von der Fraktion Bündnis 90/Die Grünen im Gemeinderat Kirchhundem. Die Inhalte stellen die Positionen und Aktivitäten der Fraktion in Kirchhundem dar.
      </p>
    </section>

    <section aria-labelledby="imprint-hosting">
      <h3 id="imprint-hosting" className="text-xl font-semibold mb-3 text-foreground">Hosting und technische Dienstleister</h3>
      <p className="mb-4">Diese Website wird gehostet bei:</p>

      <p className="mb-4">
        <strong>Strato AG</strong><br />
        Pascalstraße 10, 10587 Berlin, Deutschland
      </p>

      <p className="mb-4">
        Strato ist ein deutscher Hosting-Anbieter, der unsere Website bereitstellt. Weitere Informationen zu Strato finden Sie unter: <a href="https://www.strato.de" className="text-blue-400 hover:text-blue-300 underline" target="_blank" rel="noopener noreferrer">https://www.strato.de</a>
      </p>

      <p className="mb-4">
        Für das Kontaktformular nutzen wir den Dienst &quot;Formspree&quot; der Formspree Inc. Dabei werden die über das Formular übermittelten Daten sicher verarbeitet und an uns weitergeleitet.
      </p>

      <p className="mb-4">
        Zum Schutz vor Spam verwenden wir hCaptcha, einen Dienst der Intuition Machines, Inc. hCaptcha ist ein datenschutzfreundlicher Captcha-Dienst, der in Deutschland betrieben wird.
      </p>
    </section>

    <section aria-labelledby="imprint-dispute">
      <h3 id="imprint-dispute" className="text-xl font-semibold mb-3 text-foreground">Streitschlichtung</h3>
      <p className="mb-4">
        Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr/" className="text-blue-400 hover:text-blue-300 underline" target="_blank" rel="noopener noreferrer">https://ec.europa.eu/consumers/odr/</a>
      </p>

      <p className="mb-4">Unsere E-Mail-Adresse finden Sie oben im Impressum.</p>

      <p className="mb-4">
        Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
      </p>
    </section>
  </LegalDialog>
);
