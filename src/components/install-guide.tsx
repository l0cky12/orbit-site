"use client";

import { useState } from "react";
import { CodeBlock } from "@/components/code-block";

const platforms = [
  { id: "linux-deb", label: "Linux .deb" },
  { id: "linux-appimage", label: "Linux AppImage" },
  { id: "macos", label: "macOS" },
  { id: "windows", label: "Windows" },
  { id: "ios", label: "iPhone .ipa" },
] as const;

type PlatformId = (typeof platforms)[number]["id"];

export function InstallGuide() {
  const [platform, setPlatform] = useState<PlatformId>("linux-deb");

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {platforms.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setPlatform(item.id)}
            className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
              platform === item.id
                ? "border-accent bg-accent text-accent-ink"
                : "border-line bg-glass text-ink-soft hover:text-ink"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-5">
        {platform === "linux-deb" ? <LinuxDeb /> : null}
        {platform === "linux-appimage" ? <LinuxAppImage /> : null}
        {platform === "macos" ? <MacOs /> : null}
        {platform === "windows" ? <Windows /> : null}
        {platform === "ios" ? <Ios /> : null}
      </div>
    </div>
  );
}

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="glass rounded-3xl p-6">
      <p className="text-[11px] uppercase tracking-[0.18em] text-accent">{n}</p>
      <h3 className="mt-2 text-lg font-semibold text-ink">{title}</h3>
      <div className="mt-3 space-y-3 text-sm leading-7 text-ink-soft">{children}</div>
    </section>
  );
}

function LinuxDeb() {
  return (
    <>
      <Step n="01" title="Download the Debian package">
        <p>
          Grab <code>orbit_1.0.0_amd64.deb</code>, <code>SHA256SUMS</code>, and the signature from the v1.0 release.
          Verify the signature, then check the file:
        </p>
        <CodeBlock>{`sha256sum --check --ignore-missing SHA256SUMS`}</CodeBlock>
      </Step>
      <Step n="02" title="Install with apt">
        <p>The leading <code>./</code> tells apt this is a local file, so it can pull dependencies such as bubblewrap.</p>
        <CodeBlock>{`sudo apt install ./orbit_1.0.0_amd64.deb
bwrap --version`}</CodeBlock>
        <p>
          On Ubuntu 24.04, AppArmor may block bubblewrap until an administrator allows it. Orbit still opens; Bots cannot
          run commands until that is fixed.
        </p>
      </Step>
      <Step n="03" title="Open Orbit">
        <p>
          Launch Orbit from the application menu, or run <code>orbit</code>. The desktop shell starts <code>agentd</code>{" "}
          if it is not already running.
        </p>
      </Step>
    </>
  );
}

function LinuxAppImage() {
  return (
    <>
      <Step n="01" title="Download and verify">
        <p>
          Download the signed <code>Orbit-1.0.0-x86_64.AppImage</code>. Check it against the signed <code>SHA256SUMS</code>{" "}
          file before you run it.
        </p>
      </Step>
      <Step n="02" title="Install bubblewrap separately">
        <p>An AppImage cannot install system packages. Without bubblewrap, chat still works, but command tools stay off.</p>
        <CodeBlock>{`sudo apt install bubblewrap   # Debian / Ubuntu
sudo pacman -S bubblewrap     # Arch`}</CodeBlock>
      </Step>
      <Step n="03" title="Make it executable and start it">
        <CodeBlock>{`chmod +x Orbit-1.0.0-x86_64.AppImage
./Orbit-1.0.0-x86_64.AppImage`}</CodeBlock>
        <p>
          If FUSE is missing, start with <code>--appimage-extract-and-run</code>.
        </p>
      </Step>
    </>
  );
}

function MacOs() {
  return (
    <>
      <Step n="01" title="Download the disk image">
        <p>
          Get <code>Orbit-1.0.0.dmg</code> for Apple Silicon or Intel, plus <code>SHA256SUMS</code>. Verify the checksum
          before you open the image.
        </p>
        <CodeBlock>{`shasum -a 256 --check SHA256SUMS`}</CodeBlock>
      </Step>
      <Step n="02" title="Install the app">
        <p>Open the disk image and drag Orbit into Applications. The bundle includes the Tauri shell and the agentd daemon.</p>
      </Step>
      <Step n="03" title="First launch">
        <p>
          If Gatekeeper asks, open System Settings → Privacy & Security and choose Open Anyway. Orbit stores provider keys
          in the macOS Keychain, not in a project folder.
        </p>
      </Step>
    </>
  );
}

function Windows() {
  return (
    <>
      <Step n="01" title="Download the installer">
        <p>
          Get <code>Orbit-1.0.0-setup.exe</code> and verify it against the signed checksum list.
        </p>
        <CodeBlock>{`Get-FileHash .\\Orbit-1.0.0-setup.exe -Algorithm SHA256`}</CodeBlock>
      </Step>
      <Step n="02" title="Run setup">
        <p>
          If SmartScreen appears, confirm the publisher and continue. Setup installs the desktop shell, agentd, and a
          Start menu shortcut. Keys go to Windows Credential Manager.
        </p>
      </Step>
      <Step n="03" title="Start Orbit">
        <p>
          Open Orbit from the Start menu. The shell starts the local daemon on loopback. No Docker Desktop, WSL image, or
          container runtime is required.
        </p>
      </Step>
    </>
  );
}

function Ios() {
  return (
    <>
      <Step n="01" title="Download the unsigned IPA">
        <p>
          The iPhone companion ships as an unsigned <code>Orbit.ipa</code>. It is a companion, not a second daemon: chats,
          approvals, and routines still run on the computer that hosts <code>agentd</code>.
        </p>
      </Step>
      <Step n="02" title="Sideload with your Apple ID">
        <p>
          Use a sideload tool you already trust, such as Sideloadly or AltStore, on a Mac or Windows PC. Connect the
          iPhone, trust the computer, and install <code>Orbit.ipa</code> with your Apple ID. A free Apple ID signature
          typically lasts seven days and then needs a refresh.
        </p>
      </Step>
      <Step n="03" title="Trust the developer and enable Developer Mode">
        <p>
          On the iPhone, open Settings → General → VPN & Device Management and trust the developer profile. If iOS asks
          for Developer Mode, enable it and restart. Then open Orbit and pair with the desktop using the code shown in
          Orbit → Settings → Companion.
        </p>
      </Step>
      <Step n="04" title="Keep the daemon reachable on your network">
        <p>
          Pairing uses a short-lived code. After pairing, the phone talks to your machine over the local network or a
          private tunnel you control. The daemon still binds to loopback on the host; the companion never becomes a public
          server.
        </p>
      </Step>
    </>
  );
}
