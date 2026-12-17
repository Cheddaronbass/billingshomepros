"use client";

import { useState } from "react";

function getBusinessInitials(name = "") {
  const ignored = new Set(["and", "&", "the", "of", "llc", "inc", "co", "company", "ltd"]);
  const words = String(name).trim().split(/\s+/).filter((word) => {
    const clean = word.replace(/[^a-zA-Z0-9]/g, "");
    return clean && !ignored.has(clean.toLowerCase()) && /[a-zA-Z]/.test(clean);
  });
  if (!words.length) return String(name).trim().slice(0, 2).toUpperCase();
  if (words.length === 1) return words[0].replace(/[^a-zA-Z]/g, "").slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

// Show the contractor's supplied logo first. If one is missing, try the
// icon published by its own official website. Never create an invented logo.
function getWebsiteIcon(website) {
  try {
    const raw = typeof website === "string" ? website.trim() : "";
    if (!raw || /^(mailto:|tel:|javascript:|data:)/i.test(raw)) return "";
    // Directory records may store a hostname without a scheme.
    const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    const url = new URL(normalized);
    if (!["https:", "http:"].includes(url.protocol) || !url.hostname.includes(".")) return "";
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(url.hostname)}&sz=128`;
  } catch {
    return "";
  }
}

// Light artwork needs contrast on both directory cards and profiles.
const lightArtwork = new Set([
  "/logos/bhp/9-7fdac3c8.png",
  "/logos/bhp/15-9d435124.png",
  "/logos/bhp/53-7fb70e73.png",
  "/logos/bhp/57-8830142f.png",
  "/logos/bhp/61-778dd97a.png",
  "/logos/bhp/72-caa02ac6.png",
  "/logos/bhp/82-1b006a1d.png",
  "/logos/bhp/93-1c3f40ce.png",
  "/logos/bhp/104-e9a3477c.png",
  "/logos/bhp/113-af445acf.png",
  "/logos/bhp/121-f511c6c2.png",
  "/logos/bhp/130-910ba6f0.png",
  "/logos/bhp/151-c56d5d77.png",
  "/logos/bhp/163-101366f2.png",
  "/logos/bhp/170-fc725fb1.png",
  "https://cleancuthandymanllc.com/wp-content/uploads/2024/11/clean-cut-handyman-llc-logo.webp",
  "https://www.billingswindowanddoor.net/wp-content/themes/bwd/assets/images/bwd_logo_header.svg",
  "https://montanahardwoodfloorcompany.com/wp-content/uploads/2025/07/mt-hardwood-floor-1.png"
]);

export default function ContractorLogo({ name, logoUrl, logoVerified = false, website }) {
  const [imageIndex, setImageIndex] = useState(0);
  // Specific verified brand assets for Billings landscaping directory entries.
  const officialLogo =
    /river ridge landscape/i.test(name)
      ? "https://www.plantingmontana.com/Content/Pictures/UserPicture.ashx?id=1356467486&memberId=48826692&t=639125018161225440"
      : /(?:the )?grounds guys/i.test(name)
        ? "https://storage.googleapis.com/fh5/8b3e7594-a160-423a-81f3-54dbd3d53971.png"
        : "";
  const websiteIcon = getWebsiteIcon(website);
  // Prefer the audited copy. Keep the original source as a backup.
  const storedLogo = logoUrl?.includes("google.com/s2/favicons") ? "" : logoUrl;
  const ordered = storedLogo?.startsWith("/logos/bhp/")
    ? [storedLogo, officialLogo]
    : [officialLogo, storedLogo];
  const imageSources = [...new Set(ordered.filter(Boolean))].map(url => ({ url, type: "logo" }));
  if (websiteIcon) imageSources.push({ url: websiteIcon, type: "website icon" });
  const current = imageSources[imageIndex];
  const backdrop = lightArtwork.has(current?.url) ? { backgroundColor: "#172d42" } : undefined;
  const imageLabel = current?.type === "website icon"
    ? `${name} website icon`
    : logoVerified ? `${name} verified logo` : `${name} logo candidate`;
  return (
    <div className="businessLogo" style={backdrop} aria-label={current ? imageLabel : `${name} initials`}>
      {current ? (
        <img
          key={current.url}
          style={backdrop}
          src={current.url}
          alt={imageLabel}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImageIndex((index) => index + 1)}
          onLoad={(event) => {
            // Google's generic missing-site globe is only 16px; prefer the
            // honest initials placeholder rather than a fake brand mark.
            if (current.type === "website icon" && event.currentTarget.naturalWidth <= 16) {
              setImageIndex((index) => index + 1);
            }
          }}
        />
      ) : (
        <span className="businessLogoFallback" aria-hidden="true">{getBusinessInitials(name)}</span>
      )}
    </div>
  );
}
