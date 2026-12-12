import { LegalDialog } from './LegalDialog';

export const ImprintModal = () => (
  <LegalDialog triggerKey="footer.imprint" title="Impressum">
    <section aria-labelledby="imprint-address">
      <h3 id="imprint-address" className="text-sm mb-2">Angaben gemäß § 5 TMG</h3>
      <p className="mb-4">
        Patrick Kämpf<br />
        57399 Kirchhundem
      </p>
    </section>

    <section aria-labelledby="imprint-contact">
      <h3 id="imprint-contact" className="text-sm mb-2">Kontakt</h3>
      <p className="mb-4">Email: <a href="mailto:patrick@kaempf.nrw" className="underline underline-offset-3 hover:text-foreground">patrick@kaempf.nrw</a></p>
    </section>

    <section aria-labelledby="imprint-hosting">
      <h3 id="imprint-hosting" className="text-sm mb-2">Hosting und technische Dienstleister</h3>
      <p className="mb-4">Diese Website wird gehostet bei:</p>

      <p className="mb-4">
        <strong>Strato AG</strong><br />
        Pascalstraße 10, 10587 Berlin, Deutschland
      </p>

      <p className="mb-4">
        Strato ist ein deutscher Hosting-Anbieter, der unsere Website bereitstellt. Weitere Informationen zu Strato finden Sie unter: <a href="https://www.strato.de" className="underline underline-offset-3 hover:text-foreground" target="_blank" rel="noopener noreferrer">https://www.strato.de</a>
      </p>

      <p className="mb-4">
        Für das Kontaktformular nutzen wir den Dienst &quot;Formspree&quot; der Formspree Inc. Dabei werden die über das Formular übermittelten Daten sicher verarbeitet und an uns weitergeleitet.
      </p>

      <p className="mb-4">
        Zum Schutz vor Spam verwenden wir hCaptcha, einen Dienst der Intuition Machines, Inc. hCaptcha ist ein datenschutzfreundlicher Captcha-Dienst, der in Deutschland betrieben wird.
      </p>
    </section>

    <section aria-labelledby="imprint-dispute">
      <h3 id="imprint-dispute" className="text-sm mb-2">Streitschlichtung</h3>
      <p className="mb-4">
        Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr/" className="underline underline-offset-3 hover:text-foreground" target="_blank" rel="noopener noreferrer">https://ec.europa.eu/consumers/odr/</a>
      </p>

      <p className="mb-4">Unsere E-Mail-Adresse finden Sie oben im Impressum.</p>

      <p className="mb-4">
        Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
      </p>
    </section>
  </LegalDialog>
);
