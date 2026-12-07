import Link from "next/link";
import {
  ArrowSquareOut as ExternalLink,
  Car,
  Envelope as Mail,
  FacebookLogo as Facebook,
  InstagramLogo as Instagram,
  MapPin,
  Phone,
  YoutubeLogo as Youtube,
} from "@phosphor-icons/react/dist/ssr";
import { NAV_ITEMS, SITE_INFO } from "@/data/charterData";
import { CompassRoseWatermark, NauticalChartOverlay } from "@/components/CoastalDecorations";

export default function SiteFooter() {
  return (
    <footer className="relative bg-bayou-green text-[#F6F1E7] border-t border-[#849481]/25 overflow-hidden">
      <NauticalChartOverlay dark />
      <CompassRoseWatermark
        color="#D6E0D4"
        className="hidden md:block absolute -bottom-28 -right-20 w-[340px] h-[340px] opacity-[0.075]"
      />
      <img
        src="/images/real/uscg-badge.png"
        alt=""
        aria-hidden="true"
        className="hidden lg:block pointer-events-none select-none absolute bottom-8 left-1/2 -translate-x-1/2 w-40 opacity-[0.06] invert"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:py-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-[#F6F1E7]/12">
          <div className="lg:col-span-5">
            <img
              src="/images/real/logo-footer.png"
              alt="New Orleans Style Fishing Charters Logo"
              className="h-20 w-auto object-contain mb-4"
            />
            <p className="text-sm text-[#F6F1E7]/78 max-w-sm leading-relaxed">
              {SITE_INFO.legalName} (Est. {SITE_INFO.establishedYear}) — private inshore fishing
              charters in Lafitte &amp; Barataria, just outside New Orleans. Fully insured, USCG
              &amp; LDWF licensed local captains.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Facebook"
                className="w-10 h-10 rounded-lg bg-[#F6F1E7]/10 hover:bg-[#BF754C] text-[#F6F1E7] flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Instagram"
                className="w-10 h-10 rounded-lg bg-[#F6F1E7]/10 hover:bg-[#BF754C] text-[#F6F1E7] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on X"
                className="w-10 h-10 rounded-lg bg-[#F6F1E7]/10 hover:bg-[#BF754C] text-[#F6F1E7] flex items-center justify-center transition-colors text-sm font-bold"
              >
                𝕏
              </a>
              <a
                href={SITE_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Watch on YouTube"
                className="w-10 h-10 rounded-lg bg-[#F6F1E7]/10 hover:bg-[#BF754C] text-[#F6F1E7] flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#E5A780] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F6F1E7]/80">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#E5A780] hover:translate-x-0.5 inline-block transition-all"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="hover:text-[#E5A780] hover:translate-x-0.5 inline-block transition-all"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#E5A780]">
              Launch &amp; Contact
            </h4>
            <ul className="space-y-3 text-sm text-[#F6F1E7]/82">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#BF754C] shrink-0" />
                <div>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="text-base font-bold text-[#F6F1E7] hover:text-[#E5A780] transition-colors"
                  >
                    {SITE_INFO.phone}
                  </a>
                  <span className="block text-xs text-[#F6F1E7]/60">{SITE_INFO.hours}</span>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#BF754C] shrink-0" />
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="hover:text-[#E5A780] transition-colors break-all"
                >
                  {SITE_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#BF754C] shrink-0 mt-0.5" />
                <a
                  href={SITE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E5A780] transition-colors"
                >
                  Joe&apos;s Landing · {SITE_INFO.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Car className="w-4 h-4 text-[#BF754C] shrink-0" />
                <span>
                  NOLA Ride: {SITE_INFO.transportPartner.contact} ·{" "}
                  <a
                    href={SITE_INFO.transportPartner.phoneHref}
                    className="hover:text-[#E5A780] transition-colors"
                  >
                    {SITE_INFO.transportPartner.phone}
                  </a>
                </span>
              </li>
            </ul>
            <a
              href={SITE_INFO.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-1 px-4 py-3 rounded-lg bg-[#F6F1E7]/10 hover:bg-[#BF754C] border-2 border-[#849481]/40 text-[13px] font-extrabold uppercase tracking-wider text-[#F6F1E7] transition-colors"
            >
              Purchase $20 LA Fishing License
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F6F1E7]/60">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <p>© 2026 {SITE_INFO.name}. All rights reserved.</p>
            <span className="text-[#F6F1E7]/25">|</span>
            <a
              href={SITE_INFO.privacyUrl}
              className="hover:text-[#F6F1E7] underline underline-offset-2 transition-colors"
            >
              Privacy Policy
            </a>
            <span className="text-[#F6F1E7]/25">|</span>
            <a
              href={SITE_INFO.termsUrl}
              className="hover:text-[#F6F1E7] underline underline-offset-2 transition-colors"
            >
              Terms and Conditions
            </a>
          </div>
          <p className="italic font-display text-[#E5A780]">&ldquo;{SITE_INFO.tagline}&rdquo;</p>
        </div>
      </div>
    </footer>
  );
}
