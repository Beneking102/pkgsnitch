import { Code, Disguise, Folders, Name, Part, Run, Timeline, Variants } from "@/components/Article";
import { External } from "@/components/SiteFrame";
import { after, before, CaseFrame, HISTORY, NPMRC, script, SOURCE, TRY, variants } from "@/pages/axios/shared";

export function AxiosGerman() {
  return (
    <CaseFrame
      lang="de"
      title="Eine Zeile mehr in der package.json"
      lead="Im März 2026 steckte in zwei Versionen von axios ein Trojaner. Ich habe das Verhalten harmlos nachgebaut und pkgsnitch darauf angesetzt. Beim ersten Mal hätte mein eigenes Werkzeug den Angriff durchgelassen."
      date={{ iso: "2027-01-01", text: "1. Januar 2027" }}
      other={{ href: "/cases/axios", lang: "en", text: "Read in English" }}
      diff={{
        label: "Auszug aus der package.json von axios 1.14.1: Zu follow-redirects, form-data und proxy-from-env kommt plain-crypto-js in Version 4.2.1 hinzu.",
        text: (
          <>
            axios 1.14.0 und 1.14.1 im Vergleich. Der Code der Bibliothek ist <External href={SOURCE.datadog}>derselbe geblieben</External>, neu ist
            nur diese Abhängigkeit. axios benutzt sie nirgends.
          </>
        ),
      }}
      sources={{
        title: "Quellen",
        items: [
          { href: SOURCE.report, text: "axios: Bericht des Projekts zum Angriff (englisch)" },
          { href: SOURCE.advisory, text: "GitHub Advisory GHSA-fw8c-xr5c-95f9 zu axios" },
          { href: SOURCE.plain, text: "GitHub Advisory GHSA-2x9r-6wxq-hrr7 zu plain-crypto-js" },
          { href: SOURCE.datadog, text: "Datadog Security Labs: Vergleich der Versionen und Ablauf" },
          { href: SOURCE.stepsecurity, text: "StepSecurity: Analyse des Installationsskripts" },
          { href: SOURCE.elastic, text: "Elastic Security Labs: Analyse des Trojaners" },
          { href: SOURCE.chalk, text: "GitHub Advisory GHSA-2v46-p5h4-248w zu chalk" },
          { href: SOURCE.debug, text: "GitHub Advisory GHSA-4x49-vf9v-38px zu debug" },
        ],
      }}
    >
      <Part title="Was passiert ist">
        <p>
          axios nimmt JavaScript-Programmen das Senden von HTTP-Anfragen ab und wird rund{" "}
          <External href={SOURCE.elastic}>100 Millionen Mal pro Woche</External> heruntergeladen. Mit einer gezielten Täuschung brachten Angreifer
          Schadsoftware auf den Rechner des Hauptentwicklers und kamen so an dessen npm-Zugang. So steht es im{" "}
          <External href={SOURCE.report}>Bericht des Projekts</External>.
        </p>
        <p>
          Damit veröffentlichten sie axios 1.14.1 und 0.30.4. Beide brachten das Paket <Name>plain-crypto-js</Name> mit, und dessen{" "}
          <External href={SOURCE.stepsecurity}>Installationsskript</External> lud passend für Windows, macOS oder Linux einen Trojaner nach. Danach
          beseitigte es seine Spuren. Ein einfaches <Name>npm install</Name> reichte, axios musste dafür nicht einmal starten.
        </p>
        <Timeline
          moments={[
            { time: "30.03. 05:57", text: <><Name>plain-crypto-js</Name> 4.2.0 erscheint auf npm, noch ohne Schadcode.</> },
            { time: "30.03. 23:59", text: "Version 4.2.1 folgt, jetzt mit dem Installationsskript." },
            { time: "31.03. 00:21", text: <>axios 1.14.1 erscheint und bringt <Name>plain-crypto-js</Name> mit.</>, live: true },
            { time: "31.03. 01:00", text: "axios 0.30.4 folgt. Etwa zur gleichen Zeit melden Nutzer den Angriff auf GitHub, und der Angreifer löscht die Meldungen über das gekaperte Konto.", live: true },
            { time: "31.03. 01:38", text: "Jemand aus dem axios-Team warnt öffentlich und wendet sich direkt an npm.", live: true },
            { time: "31.03. 03:15", text: "npm entfernt die beiden axios-Versionen." },
            { time: "31.03. 03:29", text: <>npm entfernt auch <Name>plain-crypto-js</Name>.</> },
          ]}
        />
        <p className="text-base text-soft">Alle Zeiten in UTC.</p>
      </Part>

      <Part title="Der Nachbau">
        <p>
          Mit echter Schadsoftware habe ich nicht gearbeitet. Ich habe zwei kleine Pakete geschrieben, die sich unter Linux so verhalten wie in den
          Analysen beschrieben:
        </p>
        <ul className="list-disc space-y-2 pl-6 marker:text-torch">
          <li>Version 1.14.1 bringt eine neue Abhängigkeit mit, deren Skript bei der Installation startet.</li>
          <li>Die Befehle stehen verschleiert im Skript. Wer darin nach curl sucht, findet nichts.</li>
          <li>Das Skript will mit curl eine Datei von einem fremden Server laden und danach im Hintergrund ein Programm starten.</li>
          <li>Zum Schluss löscht es sich selbst und tauscht die <Name>package.json</Name> gegen eine saubere aus.</li>
        </ul>
        <p>
          Gefährlich ist daran nichts. Außerhalb der Sandbox beendet sich das Skript sofort. Der Servername endet auf <Name>.invalid</Name>, den kann es im Internet
          nicht geben, und gestartet würde nur ein leeres Python-Programm. Die Zweige für Windows und macOS fehlen, weil die Sandbox ein Linux-Container
          ist. Der <External href={SOURCE.axiosCase}>Nachbau liegt im Repository</External>.
        </p>
      </Part>

      <Part title="Warum es kaum auffällt">
        <p>
          Wer den Code eines Pakets vor dem Update durchsieht, sucht nach Befehlen und Adressen. Im Skript stand davon nichts Lesbares. Die Texte waren
          umgedreht und kodiert, im Original zusätzlich mit XOR verschleiert. So sieht das im Nachbau aus:
        </p>
        <Disguise hidden={script.hidden} plain={script.plain} text={{ hidden: "Steht im Skript", plain: "Wird beim Start daraus" }} />
        <p>Nach der Installation ist auch das Skript weg. Das ist der Ordner der Abhängigkeit im Nachbau, vorher und nachher:</p>
        <Folders
          sides={[
            { title: "Im Paket", files: [{ name: "index.js" }, { name: "package.json", note: "Version 4.2.1, startet setup.js" }, { name: "package.md", note: "Version 4.2.0, startet nichts" }, { name: "setup.js" }] },
            { title: "Nach der Installation", files: [{ name: "index.js" }, { name: "package.json", note: "Version 4.2.0, startet nichts" }, { name: "package.md", gone: true }, { name: "setup.js", gone: true }] },
          ]}
        />
        <p>
          Wer erst jetzt nachsieht, findet ein sauberes Paket. Auch <Name>npm audit</Name> zeigte{" "}
          <External href={SOURCE.stepsecurity}>laut StepSecurity</External> nichts an. Nur die Lockfile passt nicht dazu: Dort steht weiterhin Version
          4.2.1 mit Installationsskript.
        </p>
        <p>
          Ein zweites Zeichen stand auf npm. Version 1.14.0 von axios kam automatisch aus GitHub Actions,{" "}
          <External href={SOURCE.datadog}>1.14.1 dagegen direkt aus dem Konto</External>. pkgsnitch achtet darauf bisher nicht.
        </p>
      </Part>

      <Part title="Der erste Lauf">
        <p>
          Drei Funde, und der entscheidende Befehl steht sogar im Klartext dabei. Trotzdem lautete das Urteil nur „medium“. In einer Pipeline schlägt
          pkgsnitch erst ab „high“ Alarm, das Update wäre also durchgegangen. Genau solche Updates soll es aber aufhalten.
        </p>
      </Part>
      <Run
        name="before"
        verdict="medium"
        findings={before}
        text={{ title: "pkgsnitch 0.3.0", verdict: "Urteil", outcome: "Prüfung bestanden", note: "Echte Ausgabe des Programms, deshalb auf Englisch. Ein Klick auf eine Zeile zeigt den aufgezeichneten Beleg." }}
      />

      <Part title="Woran es lag">
        <p>Es waren vier Lücken auf einmal. Alle vier sind in Version 0.4.0 geschlossen.</p>
        <ol className="space-y-7 pt-2">
          <li>
            <h3 className="text-xl font-semibold">In der Sandbox fehlte curl</h3>
            <p className="mt-2 text-soft">
              pkgsnitch wertet aus, was wirklich passiert. Die Shell fand kein curl und startete deshalb nichts: keine Namensauflösung, keine Verbindung.
              Jetzt sind curl und wget installiert, und die Anfrage landet in der Falle.
            </p>
          </li>
          <li>
            <h3 className="text-xl font-semibold">Befehle in einer Shell zählten nur als Shell</h3>
            <p className="mt-2 text-soft">
              Ein direkt gestartetes curl galt schon immer als kritisch. Verpackt in <Name>sh -c</Name> war es ein Prozess wie jeder andere. Jetzt schaut pkgsnitch in
              den Befehl hinein.
            </p>
          </li>
          <li>
            <h3 className="text-xl font-semibold">Der Umweg über eine Abhängigkeit wog weniger</h3>
            <p className="mt-2 text-soft">
              Ein neues Installationsskript im Paket selbst war „high“, dasselbe Skript in einer neuen Abhängigkeit nur „medium“. Auf dem Rechner, auf dem
              es läuft, macht das keinen Unterschied. Jetzt ist beides „high“.
            </p>
          </li>
          <li>
            <h3 className="text-xl font-semibold">Das Aufräumen fiel nicht auf</h3>
            <p className="mt-2 text-soft">
              In ihrem eigenen Ordner dürfen Pakete schreiben und löschen, deshalb stand davon nichts im Bericht. Löscht ein Paket sein laufendes Skript
              oder tauscht es seine <Name>package.json</Name> aus, wird das jetzt gemeldet, auch wenn Hilfsprogramme wie <Name>rm</Name> das erledigen.
            </p>
          </li>
        </ol>
      </Part>

      <Part title="Der zweite Lauf">
        <p>
          Derselbe Nachbau, diesmal mit Version 0.4.0: neun Funde, Urteil „critical“. Der Aufruf von curl, die Adresse des Servers und das Aufräumen stehen
          jetzt einzeln da.
        </p>
      </Part>
      <Run
        name="after"
        verdict="critical"
        findings={after}
        text={{ title: "pkgsnitch 0.4.0", verdict: "Urteil", outcome: "Prüfung fehlgeschlagen", note: "127.0.0.1 ist die Falle in der Sandbox. Sie beantwortet jede Namensauflösung, damit keine Anfrage den Rechner verlässt. Die Datei /etc/passwd liest curl selbst." }}
      />
      <Part title="Und wenn man es anders macht?">
        <p>
          Ein einzelnes Muster zu erkennen reicht nicht, der nächste Angreifer schreibt es anders. Deshalb habe ich zwölf Varianten gebaut. Bei allen
          bleibt die <Name>package.json</Name> bis auf die Versionsnummer gleich, nur das Verhalten ändert sich.
        </p>
        <p>
          Neun davon laden etwas nach, bauen eine Verbindung auf oder verwischen Spuren. Version 0.3.0 hätte fünf dieser neun durchgelassen, Version
          0.4.0 stoppt alle.
        </p>
      </Part>
      <Variants
        head={["Was die neue Version tut", "0.3.0", "0.4.0"]}
        variants={variants({
          curl: "Startet curl in einer Shell",
          wget: "Nimmt wget statt curl",
          encoded: "Verpackt den Befehl als Base64 und entpackt ihn erst in der Shell",
          renamed: "Kopiert curl und startet es unter anderem Namen",
          node: "Schickt die Anfrage direkt aus Node.js",
          python: "Schickt die Anfrage aus Python",
          shell: "Verbindet sich nur mit Bordmitteln der Shell",
          address: "Nutzt eine IP-Adresse statt eines Servernamens",
          tracks: "Räumt nur auf, mit rm und mv aus einem anderen Ordner",
          build: "Zum Vergleich: löscht harmlose Reste vom Bauen",
          later: "Wartet auf ein Datum",
          watched: "Merkt, dass es beobachtet wird, und hält still",
        })}
      />
      <Part title="Was die Tabelle zeigt">
        <p>
          Ab „high“ schlägt die Prüfung fehl. Das gewöhnliche Aufräumen nach dem Bauen bleibt darunter, und das soll auch so sein. Die letzten beiden
          Zeilen sind echte Grenzen: Solange ein Skript stillhält, gibt es nichts zu sehen.
        </p>
        <p>
          Die Varianten haben sich schon beim Bauen gelohnt. Meine neue Regel erkannte das Aufräumen zuerst nur, wenn das Skript es selbst erledigt. Ein{" "}
          <Name>rm</Name> aus einem anderen Ordner wäre ihr entgangen. Alle zwölf laufen jetzt bei jeder Änderung an pkgsnitch als Test mit.
        </p>
      </Part>

      <Part title="Die Gegenprobe">
        <p>
          Strenger werten ist leicht. Ein Werkzeug, das ständig warnt, schaltet aber irgendwann jeder ab. Deshalb hat die neue Fassung auch die{" "}
          <a href="/#week" className="link">100 verbreiteten Pakete</a> geprüft, die pkgsnitch jede Woche beobachtet. Jedes einzelne bekam dasselbe Urteil
          wie vorher, 97 davon ganz ohne neues Verhalten.
        </p>
      </Part>

      <Part title="Was pkgsnitch nicht sieht">
        <p>
          Im September 2025 traf es <External href={SOURCE.chalk}>chalk</External> und <External href={SOURCE.debug}>debug</External>, auch damals über ein
          gekapertes Konto. Der Schadcode wurde erst auf einer Webseite aktiv und manipulierte dort Zahlungen mit Krypto-Wallets. pkgsnitch installiert und
          lädt Pakete in Node.js, wo dieser Code still bleibt. Auch diesen Fall habe ich{" "}
          <External href={SOURCE.chalkCase}>nachgebaut</External>. Das Ergebnis: kein neues Verhalten, also übersehen.
        </p>
        <p>
          Genauso unsichtbar bleibt Code, der nur unter Windows oder macOS etwas tut. Was ein nachgeladenes Programm anrichten würde, zeigt
          der Lauf ebenfalls nicht, denn das Netz ist in der Sandbox abgeschaltet.
        </p>
        <p>
          Und mein Nachbau ist ein Nachbau. Er zeigt, dass pkgsnitch dieses Muster erkennt. Wie es auf die echten Pakete reagiert hätte, habe ich nicht
          getestet.
        </p>
      </Part>

      <Part title="Was sonst geholfen hätte">
        <p>
          Die beiden Versionen waren rund drei Stunden online. Wer neue Versionen ein paar Tage liegen lässt, hätte sie nie bekommen, und ohne
          Installationsskripte wäre der Trojaner nicht gestartet. In npm sind das zwei Zeilen in der Datei <Name>.npmrc</Name>:
        </p>
        <Code label="Einstellungen für die Datei .npmrc">{NPMRC}</Code>
        <p>
          Das <External href={SOURCE.npm}>Mindestalter in Tagen</External> gibt es seit npm 11.10. pnpm wartet inzwischen{" "}
          <External href={SOURCE.pnpm}>von sich aus einen Tag</External> und führt Skripte von Abhängigkeiten nur nach Freigabe aus. Manche Pakete
          brauchen ihr Skript wirklich, etwa um etwas zu kompilieren. Die gibst du dann einzeln frei.
        </p>
        <p>
          Beides habe ich ausprobiert. Die neueste Version von <Name>electron-to-chromium</Name> war an dem Tag erst einen halben Tag alt. Mit drei Tagen
          Mindestalter nahm npm die davor, die schon eine Woche auf npm stand. Und ohne Skripte blieb mein Nachbau still: curl startete nicht, und{" "}
          <Name>setup.js</Name> lag unberührt im Ordner.
        </p>
        <p>
          In einer Pipeline gehört außerdem <External href={SOURCE.ci}>npm ci</External> statt <Name>npm install</Name>. Es installiert genau die Versionen
          aus der Lockfile und holt keine neueren dazu.
        </p>
      </Part>

      <Part title="Hat es dich getroffen?">
        <p>
          Die Lockfile von heute reicht für die Antwort nicht, sie kann sich seit März geändert haben. Dieser Befehl durchsucht die ganze Geschichte eines
          Projekts:
        </p>
        <Code label="Befehl, der die Geschichte des Projekts durchsucht">{HISTORY}</Code>
        <p>
          Zeigt er eine Lockfile-Änderung, war <Name>plain-crypto-js</Name> einmal Teil des Projekts. Beide axios-Versionen brachten das Paket mit, deshalb
          genügt die eine Suche. Installationen ohne eingecheckte Lockfile findest du so nicht. Dafür bleiben die Protokolle deiner Pipelines vom 31. März
          2026, 00:21 bis 03:29 Uhr UTC.
        </p>
        <p>
          Bei einem Treffer behandle den Rechner als kompromittiert und folge dem <External href={SOURCE.report}>Bericht des Projekts</External>.
        </p>
      </Part>

      <Part title="Selbst nachstellen">
        <p>Dafür brauchst du Docker und pkgsnitch ab Version 0.4.0.</p>
        <Code label="Befehle zum Nachstellen">{TRY}</Code>
        <p><a href="/#install" className="action action-main text-base">pkgsnitch installieren</a></p>
      </Part>
    </CaseFrame>
  );
}
