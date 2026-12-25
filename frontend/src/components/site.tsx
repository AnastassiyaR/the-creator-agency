"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import useTranslation from "next-translate/useTranslation";
import { CloseIcon, MenuIcon, SparkIcon } from "@/components/icons";
import { EmailJoin } from "@/components/email-join";
import { SocialIcon } from "@/components/visuals";

const navigation = [
  { labelKey: "common:nav.partners", href: "/partners" },
  { labelKey: "common:nav.howWeWork", href: "/how-we-work" },
  { labelKey: "common:nav.reviews", href: "/reviews" },
  { labelKey: "common:nav.charity", href: "/charity" },
];

export function Header() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  function toggleMenu() {
    setOpen((current) => !current);
  }

  const navigationLinks = navigation.map((item) => (
    <Link href={item.href} key={item.href} onClick={closeMenu}>
      {t(item.labelKey)}
    </Link>
  ));

  return (
    <header className="site-header">
      <div className="header-inner flex items-center justify-between">
        <Link className="brand" href="/" onClick={closeMenu}>
          <span className="brand-gem" aria-hidden="true">
            <Image src={SparkIcon} alt="" />
          </span>
          <span>{t("common:brand.name")}</span>
        </Link>
        <button
          className="mobile-menu-button"
          type="button"
          aria-label={
            open ? t("common:nav.closeMenu") : t("common:nav.openMenu")
          }
          aria-expanded={open}
          onClick={toggleMenu}
        >
          <Image src={open ? CloseIcon : MenuIcon} alt="" />
        </button>
        <nav
          className={`main-nav${open ? " main-nav-open" : ""}`}
          aria-label={t("common:nav.mainLabel")}
        >
          {navigationLinks}
          <Link
            className="button button-pink nav-join"
            href="/#contact"
            onClick={closeMenu}
          >
            {t("common:nav.join")}
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  const { t } = useTranslation();
  const navigationLinks = navigation.map((item) => (
    <Link href={item.href} key={item.href}>
      {t(item.labelKey)}
    </Link>
  ));

  return (
    <footer>
      <div className="footer-cta" id="contact">
        <h2>{t("common:footer.title")}</h2>
        <p>{t("common:footer.description")}</p>
        <EmailJoin compact />
      </div>
      <div className="footer-bottom">
        <span>© {t("common:brand.name")}</span>
        <nav aria-label={t("common:nav.footerLabel")}>
          {navigationLinks}
          <Link href="/admin">{t("common:nav.admin")}</Link>
        </nav>
        <div className="social-links">
          <SocialIcon
            name="instagram"
            label={t("common:ui.social.instagram")}
          />
          <SocialIcon name="facebook" label={t("common:ui.social.facebook")} />
          <SocialIcon name="linkedin" label={t("common:ui.social.linkedin")} />
        </div>
      </div>
    </footer>
  );
}
