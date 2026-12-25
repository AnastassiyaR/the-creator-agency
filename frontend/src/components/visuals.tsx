"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import {
  FacebookIcon,
  HighlightCircleIcon,
  HighlightUnderlineIcon,
  InstagramIcon,
  LinkedinIcon,
  PinterestIcon,
  RibbonIcon,
  TwitterIcon,
  YoutubeIcon,
} from "@/components/icons";

type SocialIconName =
  "instagram" | "facebook" | "linkedin" | "youtube" | "pinterest" | "twitter";
const socialIcons = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  linkedin: LinkedinIcon,
  youtube: YoutubeIcon,
  pinterest: PinterestIcon,
  twitter: TwitterIcon,
};

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.85, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.3, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function PhotoPlaceholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`photo-placeholder ${className}`}
      role="img"
      aria-label={label}
    >
      <span className="placeholder-mark" aria-hidden="true">
        ✳
      </span>
      <span>{label}</span>
    </div>
  );
}

export function Highlight({
  children,
  variant = "underline",
}: {
  children: ReactNode;
  variant?: "underline" | "circle";
}) {
  return (
    <span className={`highlight highlight-${variant}`}>
      {children}
      <Image
        src={
          variant === "circle" ? HighlightCircleIcon : HighlightUnderlineIcon
        }
        alt=""
        aria-hidden="true"
        unoptimized
      />
    </span>
  );
}

export function Ribbon({ className = "" }: { className?: string }) {
  return (
    <Image
      className={`ribbon ${className}`}
      src={RibbonIcon}
      alt=""
      aria-hidden="true"
      unoptimized
    />
  );
}

export function SocialIcon({
  name,
  label,
  href = "#",
}: {
  name: SocialIconName;
  label: string;
  href?: string;
}) {
  return (
    <Link className="social-link" href={href} aria-label={label}>
      <Image src={socialIcons[name]} alt="" aria-hidden="true" unoptimized />
    </Link>
  );
}
