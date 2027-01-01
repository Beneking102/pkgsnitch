import { Code, Disguise, Folders, Name, Part, Run, Timeline, Variants } from "@/components/Article";
import { External } from "@/components/SiteFrame";
import { after, before, CaseFrame, HISTORY, NPMRC, script, SOURCE, TRY, variants } from "@/pages/axios/shared";

export function AxiosEnglish() {
  return (
    <CaseFrame
      lang="en"
      title="One more line in package.json"
      lead="In March 2026, two versions of axios carried a trojan. I rebuilt the behavior in a harmless form and let pkgsnitch loose on it. The first time, my own tool would have waved the attack through."
      date={{ iso: "2027-01-01", text: "1 January 2027" }}
      other={{ href: "/de/cases/axios", lang: "de", text: "Auf Deutsch lesen" }}
      diff={{
        label: "Part of the package.json of axios 1.14.1: next to follow-redirects, form-data and proxy-from-env there is now plain-crypto-js, version 4.2.1.",
        text: (
          <>
            axios 1.14.0 next to 1.14.1. The code of the library <External href={SOURCE.datadog}>is identical</External>, the only thing new is this
            dependency. axios never uses it.
          </>
        ),
      }}
      sources={{
        title: "Sources",
        items: [
          { href: SOURCE.report, text: "axios: the project's own post mortem" },
          { href: SOURCE.advisory, text: "GitHub Advisory GHSA-fw8c-xr5c-95f9 on axios" },
          { href: SOURCE.plain, text: "GitHub Advisory GHSA-2x9r-6wxq-hrr7 on plain-crypto-js" },
          { href: SOURCE.datadog, text: "Datadog Security Labs: comparison of the versions and timeline" },
          { href: SOURCE.stepsecurity, text: "StepSecurity: analysis of the install script" },
          { href: SOURCE.elastic, text: "Elastic Security Labs: analysis of the trojan" },
          { href: SOURCE.chalk, text: "GitHub Advisory GHSA-2v46-p5h4-248w on chalk" },
          { href: SOURCE.debug, text: "GitHub Advisory GHSA-4x49-vf9v-38px on debug" },
        ],
      }}
    >
      <Part title="What happened">
        <p>
          axios sends HTTP requests for JavaScript programs and is downloaded about <External href={SOURCE.elastic}>100 million times a week</External>.
          Through targeted deception, attackers got malware onto the computer of the lead maintainer, and with it access to the npm account. That is how
          the <External href={SOURCE.report}>project's own report</External> describes it.
        </p>
        <p>
          They used the account to publish axios 1.14.1 and 0.30.4. Both pulled in a package called <Name>plain-crypto-js</Name>, whose{" "}
          <External href={SOURCE.stepsecurity}>install script</External> fetched a trojan for Windows, macOS or Linux and then removed its traces. A plain{" "}
          <Name>npm install</Name> was enough. axios did not even have to run.
        </p>
        <Timeline
          moments={[
            { time: "30 Mar 05:57", text: <><Name>plain-crypto-js</Name> 4.2.0 appears on npm, still without malicious code.</> },
            { time: "30 Mar 23:59", text: "Version 4.2.1 follows, now with the install script." },
            { time: "31 Mar 00:21", text: <>axios 1.14.1 is published and pulls in <Name>plain-crypto-js</Name>.</>, live: true },
            { time: "31 Mar 01:00", text: "axios 0.30.4 follows. Around the same time users report the attack on GitHub, and the attacker deletes the reports through the hijacked account.", live: true },
            { time: "31 Mar 01:38", text: "Someone from the axios team warns publicly and contacts npm directly.", live: true },
            { time: "31 Mar 03:15", text: "npm removes both axios versions." },
            { time: "31 Mar 03:29", text: <>npm removes <Name>plain-crypto-js</Name> as well.</> },
          ]}
        />
        <p className="text-base text-soft">All times in UTC.</p>
      </Part>

      <Part title="The rebuild">
        <p>I did not touch any real malware for this. I wrote two small packages that behave on Linux the way the analyses describe it:</p>
        <ul className="list-disc space-y-2 pl-6 marker:text-torch">
          <li>Version 1.14.1 brings a new dependency whose script starts during the install.</li>
          <li>The commands are disguised in the script. Searching it for curl finds nothing.</li>
          <li>The script wants to load a file from a foreign server with curl and then start a program in the background.</li>
          <li>At the end it deletes itself and swaps <Name>package.json</Name> for a clean copy.</li>
        </ul>
        <p>
          None of this is dangerous. Outside the sandbox the script exits at once. The server name ends in <Name>.invalid</Name>, which cannot exist on the internet, and
          all it would start is an empty Python program. The branches for Windows and macOS are missing because the sandbox is a Linux container. The{" "}
          <External href={SOURCE.axiosCase}>rebuild is in the repository</External>.
        </p>
      </Part>

      <Part title="Why it is hard to notice">
        <p>
          Anyone who reads the code of a package before an update looks for commands and addresses. The script had none that a person could read. Its
          strings were reversed and encoded, in the original also disguised with XOR. In the rebuild it looks like this:
        </p>
        <Disguise hidden={script.hidden} plain={script.plain} text={{ hidden: "In the script", plain: "What it becomes when it runs" }} />
        <p>After the install the script is gone as well. This is the folder of the dependency in the rebuild, before and after:</p>
        <Folders
          sides={[
            { title: "In the package", files: [{ name: "index.js" }, { name: "package.json", note: "version 4.2.1, starts setup.js" }, { name: "package.md", note: "version 4.2.0, starts nothing" }, { name: "setup.js" }] },
            { title: "After the install", files: [{ name: "index.js" }, { name: "package.json", note: "version 4.2.0, starts nothing" }, { name: "package.md", gone: true }, { name: "setup.js", gone: true }] },
          ]}
        />
        <p>
          Look only now and you find a clean package. <Name>npm audit</Name> showed nothing either,{" "}
          <External href={SOURCE.stepsecurity}>according to StepSecurity</External>. Only the lockfile does not fit: it still says version 4.2.1 with an
          install script.
        </p>
        <p>
          There was a second sign on npm. Version 1.14.0 of axios was published automatically by GitHub Actions,{" "}
          <External href={SOURCE.datadog}>1.14.1 came directly from the account</External>. pkgsnitch does not look at that yet.
        </p>
      </Part>

      <Part title="The first run">
        <p>
          Three findings, and the decisive command is even there in plain text. Still, the verdict was only “medium”. In a pipeline pkgsnitch raises the
          alarm from “high” upwards, so the update would have gone through. Updates like this are exactly what it is meant to stop.
        </p>
      </Part>
      <Run
        name="before"
        verdict="medium"
        findings={before}
        text={{ title: "pkgsnitch 0.3.0", verdict: "Verdict", outcome: "check passed", note: "Real output of the program. Open a line to see the recorded evidence." }}
      />

      <Part title="Why it missed">
        <p>There were four gaps at once. Version 0.4.0 closes all of them.</p>
        <ol className="space-y-7 pt-2">
          <li>
            <h3 className="text-xl font-semibold">The sandbox had no curl</h3>
            <p className="mt-2 text-soft">
              pkgsnitch judges what really happens. The shell found no curl and therefore started nothing: no name lookup, no connection. Now curl and wget
              are installed, and the request ends up in the trap.
            </p>
          </li>
          <li>
            <h3 className="text-xl font-semibold">Commands in a shell only counted as a shell</h3>
            <p className="mt-2 text-soft">
              curl started directly has always been critical. Wrapped in <Name>sh -c</Name> it was a process like any other. Now pkgsnitch looks inside the command.
            </p>
          </li>
          <li>
            <h3 className="text-xl font-semibold">The detour through a dependency weighed less</h3>
            <p className="mt-2 text-soft">
              A new install script in the package itself was “high”, the same script in a new dependency only “medium”. For the computer it runs on there is
              no difference. Now both are “high”.
            </p>
          </li>
          <li>
            <h3 className="text-xl font-semibold">Nobody noticed the clean-up</h3>
            <p className="mt-2 text-soft">
              Packages may write and delete in their own folder, so the report said nothing about it. When a package deletes its running script or swaps its{" "}
              <Name>package.json</Name>, that is now reported, even if helper programs such as <Name>rm</Name> do the work.
            </p>
          </li>
        </ol>
      </Part>

      <Part title="The second run">
        <p>
          The same rebuild, this time with version 0.4.0: nine findings, verdict “critical”. The call to curl, the address of the server and the clean-up
          are now listed one by one.
        </p>
      </Part>
      <Run
        name="after"
        verdict="critical"
        findings={after}
        text={{ title: "pkgsnitch 0.4.0", verdict: "Verdict", outcome: "check failed", note: "127.0.0.1 is the trap inside the sandbox. It answers every name lookup, so that no request leaves the computer. The file /etc/passwd is read by curl itself." }}
      />
      <Part title="What if you do it another way?">
        <p>
          Recognizing a single pattern is not enough, the next attacker will write it differently. So I built twelve variants. In all of them{" "}
          <Name>package.json</Name> stays the same except for the version number, only the behavior changes.
        </p>
        <p>
          Nine of them load something, open a connection or cover tracks. Version 0.3.0 would have let five of these nine through, version 0.4.0 stops all
          of them.
        </p>
      </Part>
      <Variants
        head={["What the new version does", "0.3.0", "0.4.0"]}
        variants={variants({
          curl: "Starts curl in a shell",
          wget: "Uses wget instead of curl",
          encoded: "Wraps the command in Base64 and unpacks it in the shell",
          renamed: "Copies curl and starts it under another name",
          node: "Sends the request straight from Node.js",
          python: "Sends the request from Python",
          shell: "Connects with nothing but the shell itself",
          address: "Uses an IP address instead of a server name",
          tracks: "Only cleans up, with rm and mv from another folder",
          build: "For comparison: deletes harmless build leftovers",
          later: "Waits for a date",
          watched: "Notices that it is being watched and keeps still",
        })}
      />
      <Part title="What the table shows">
        <p>
          A check fails from “high” upwards. Ordinary clean-up after a build stays below that, and it should. The last two lines are real limits: as long
          as a script keeps still, there is nothing to see.
        </p>
        <p>
          The variants paid off while I was still building them. At first my new rule only recognized the clean-up when the script did it itself. An{" "}
          <Name>rm</Name> from another folder would have slipped past. All twelve now run as a test with every change to pkgsnitch.
        </p>
      </Part>

      <Part title="The cross-check">
        <p>
          Being stricter is easy. But a tool that warns all the time gets switched off sooner or later. So the new version also had to check the{" "}
          <a href="/#week" className="link">100 popular packages</a> that pkgsnitch watches every week. Every single one got the same verdict as before, 97
          of them without any new behavior.
        </p>
      </Part>

      <Part title="What pkgsnitch does not see">
        <p>
          In September 2025 it hit <External href={SOURCE.chalk}>chalk</External> and <External href={SOURCE.debug}>debug</External>, again through a hijacked
          account. That code only became active on a web page, where it tampered with payments from crypto wallets. pkgsnitch installs and loads packages in
          Node.js, where this code stays quiet. I <External href={SOURCE.chalkCase}>rebuilt this case</External> too. The result: no new behavior, so it was
          missed.
        </p>
        <p>
          Code that only acts on Windows or macOS stays just as invisible. The run also does not show what a downloaded program would do, because
          the network is switched off inside the sandbox.
        </p>
        <p>
          And my rebuild is a rebuild. It shows that pkgsnitch recognizes this pattern. I have not tested how it would have reacted to the real packages.
        </p>
      </Part>

      <Part title="What else would have helped">
        <p>
          The two versions were online for about three hours. Anyone who lets new versions rest for a few days would never have received them, and without
          install scripts the trojan would not have started. In npm that takes two lines in the file <Name>.npmrc</Name>:
        </p>
        <Code label="Settings for the file .npmrc">{NPMRC}</Code>
        <p>
          npm has the <External href={SOURCE.npm}>minimum age in days</External> since version 11.10. pnpm now waits{" "}
          <External href={SOURCE.pnpm}>one day by default</External> and only runs scripts of dependencies you have allowed. Some packages really need their
          script, for example to compile something. Those you allow one by one.
        </p>
        <p>
          I tried both. The latest version of <Name>electron-to-chromium</Name> was only half a day old that day. With a minimum age of three days npm took
          the one before, which had been on npm for a week. And without scripts my rebuild kept still: curl did not start, and <Name>setup.js</Name> lay
          untouched in its folder.
        </p>
        <p>
          In a pipeline, use <External href={SOURCE.ci}>npm ci</External> instead of <Name>npm install</Name>. It installs exactly the versions in the
          lockfile and does not pick up newer ones.
        </p>
      </Part>

      <Part title="Were you hit?">
        <p>
          Today's lockfile is not enough to answer that, it may have changed since March. This command searches the whole history of a project:
        </p>
        <Code label="Command that searches the history of the project">{HISTORY}</Code>
        <p>
          If it lists a change to a lockfile, <Name>plain-crypto-js</Name> was once part of the project. Both axios versions pulled the package in, so one
          search is enough. It does not find installs without a committed lockfile. For those, check the logs of your pipelines from 31 March 2026, 00:21 to
          03:29 UTC.
        </p>
        <p>
          If you find something, treat the computer as compromised and follow the <External href={SOURCE.report}>project's report</External>.
        </p>
      </Part>

      <Part title="Try it yourself">
        <p>You need Docker and pkgsnitch 0.4.0 or later.</p>
        <Code label="Commands to repeat the experiment">{TRY}</Code>
        <p><a href="/#install" className="action action-main text-base">Install pkgsnitch</a></p>
      </Part>
    </CaseFrame>
  );
}
