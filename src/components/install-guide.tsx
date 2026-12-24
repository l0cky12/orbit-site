"use client";

import { useState } from "react";
import { CodeBlock } from "@/components/code-block";
import { site } from "@/lib/site";

const platforms = [
  { id: "arch", label: "Arch Linux", status: "Works today", available: true, guide: <ArchPackage /> },
  { id: "deb", label: "Debian and Ubuntu", status: "Planned for v1.0", guide: <DebianPackage /> },
  { id: "appimage", label: "AppImage", status: "Planned for v1.0", guide: <AppImage /> },
  { id: "macos-windows", label: "macOS and Windows", status: "Not planned for v1.0", guide: <MacOsAndWindows /> },
  { id: "iphone", label: "iPhone", status: "In development", guide: <Iphone /> },
];

export function InstallGuide() {
  const [selectedId, setSelectedId] = useState(platforms[0].id);

  return (
    <div>
      <div role="group" aria-label="Platform" className="flex flex-wrap gap-2">
        {platforms.map((platform) => (
          <button
            key={platform.id}
            type="button"
            aria-pressed={platform.id === selectedId}
            onClick={() => setSelectedId(platform.id)}
            className="rounded-full border border-line bg-glass px-4 py-2 text-sm text-ink-soft transition hover:text-ink aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink"
          >
            {platform.label}
          </button>
        ))}
      </div>

      {platforms.map((platform) => (
        <section key={platform.id} aria-label={platform.label} hidden={platform.id !== selectedId} className="mt-6">
          <p
            className={`w-fit rounded-full border px-3 py-1 text-xs font-medium ${
              platform.available ? "border-ok/30 bg-ok/10 text-ok" : "border-accent-2/30 bg-accent-2/10 text-accent-2"
            }`}
          >
            {platform.status}
          </p>
          <div className="mt-4 space-y-4">{platform.guide}</div>
        </section>
      ))}
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="glass rounded-3xl p-5 sm:p-6">
      <h3 className="text-lg font-medium text-ink">{title}</h3>
      <div className="mt-3 space-y-3 text-sm leading-7 text-ink-soft">{children}</div>
    </div>
  );
}

function ArchPackage() {
  return (
    <>
      <Card title="1. Get the build tools and the source">
        <CodeBlock>{`sudo pacman -S --needed base-devel git
git clone ${site.repo}.git
cd grok-bot-clone/packaging/arch`}</CodeBlock>
      </Card>
      <Card title="2. Build and install the package">
        <p>
          Run this as your normal user, not as root. The package is named <code>orbit-desktop</code>. It includes the
          app, <code>agentd</code>, <code>agentctl</code>, and a copy of Node 24, and it installs bubblewrap.
        </p>
        <CodeBlock>{`makepkg -si`}</CodeBlock>
        <p>An AUR package is planned for v1.0. The one there now with a similar name is not from this project.</p>
      </Card>
      <Card title="Update or remove it">
        <p>To update, quit Orbit from the tray icon, then build again in the same folder.</p>
        <CodeBlock>{`git pull
makepkg -Csif`}</CodeBlock>
        <p>
          If you run <code>agentd</code> as a service, restart it with <code>systemctl --user restart agentd</code>.
        </p>
        <p>To remove the package, quit Orbit first. Your data stays in your home folder.</p>
        <CodeBlock>{`sudo pacman -R orbit-desktop`}</CodeBlock>
      </Card>
    </>
  );
}

function DebianPackage() {
  return (
    <>
      <Card title="1. Wait for the release">
        <p>
          The package will be for Debian 13, Ubuntu 24.04, and later. It is not on the{" "}
          <a href={site.releases} className="text-link">
            release page
          </a>{" "}
          yet. When it is, download the <code>.deb</code> and <a href="#check-download" className="text-link">check it</a>.
        </p>
      </Card>
      <Card title="2. Install it with apt">
        <p>
          The leading <code>./</code> tells apt that this is a local file.
        </p>
        <CodeBlock>{`sudo apt install ./Orbit_*_amd64.deb`}</CodeBlock>
        <p>
          Ubuntu 24.04 blocks bubblewrap until an administrator allows it. Orbit still opens, but Bots cannot run
          commands. The{" "}
          <a href={`${site.troubleshooting}#bots-cannot-run-commands-on-ubuntu`} className="text-link">
            troubleshooting guide
          </a>{" "}
          has the fix.
        </p>
      </Card>
      <Card title="Remove it">
        <CodeBlock>{`sudo apt remove orbit`}</CodeBlock>
      </Card>
    </>
  );
}

function AppImage() {
  return (
    <>
      <Card title="1. Install what an AppImage cannot include">
        <p>
          Install <code>ca-certificates</code>, <code>fuse3</code>, and <code>bubblewrap</code> with your package
          manager. Orbit does not work without CA certificates. Without bubblewrap, Bots cannot run commands.
        </p>
      </Card>
      <Card title="2. Wait for the release">
        <p>
          The signed AppImage will be for distributions with glibc 2.39 or later. It is not on the{" "}
          <a href={site.releases} className="text-link">
            release page
          </a>{" "}
          yet. When it is, download it and <a href="#check-download" className="text-link">check it</a>.
        </p>
      </Card>
      <Card title="3. Start it">
        <CodeBlock>{`chmod +x Orbit_*_amd64.AppImage
./Orbit_*_amd64.AppImage`}</CodeBlock>
        <p>
          If your system has no FUSE, add <code>--appimage-extract-and-run</code>. The AppImage does not include{" "}
          <code>agentctl</code> or the user service.
        </p>
      </Card>
    </>
  );
}

function MacOsAndWindows() {
  return (
    <Card title="Linux only for now">
      <p>
        Version {site.version} has no package for macOS or Windows. The daemon is untested on macOS, and the packages are
        for 64-bit x86 Linux.
      </p>
    </Card>
  );
}

function Iphone() {
  return (
    <Card title="Not ready to install">
      <p>
        An iPhone app is being written in{" "}
        <a href={site.iphonePullRequest} className="text-link">
          pull request 57
        </a>
        . It is not part of Orbit yet, and nobody has tested it on a real iPhone. The daemon will stay on your computer.
      </p>
    </Card>
  );
}
