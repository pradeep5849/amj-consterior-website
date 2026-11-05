import { useEffect, useMemo, useRef, useState } from "react";
import { BrowserRouter, StaticRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import { SiteMetadata } from "./SiteMetadata";
import { PrivacyPage } from "./PrivacyPage";
import { basePages, type PublicPage } from "./seo";
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  Clock3,
  House,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

const GOOGLE_SHEET_WEBHOOK_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";
const LEAD_EMAIL_ENDPOINT = "PASTE_YOUR_FORM_ENDPOINT_HERE";
const SALES_EMAIL = "amjconsterior@gmail.com";
const WEB3FORMS_ACCESS_KEY = "a6868009-6d40-4893-be9b-a59b32478d98";
const WHATSAPP_NUMBER = "919611278818";
const WHATSAPP_DEFAULT_MESSAGE = "Hello AMJ Consterior, I want to know more about your interior services.";

function WhatsAppAction({ message = WHATSAPP_DEFAULT_MESSAGE, className = "", children = "WhatsApp Us" }: { message?: string; className?: string; children?: React.ReactNode }) {
  return (
    <a
      href={getWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open WhatsApp chat with AMJ Consterior"
      className={`inline-flex items-center justify-center cursor-pointer ${className}`.trim()}
    >
      {children}
    </a>
  );
}

const IMAGE_BASE = "/photos";

const previewImageMap: Record<string, string> = {
  // Hero
  "hero/hero-home-living-room-1.jpg": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
  "hero/hero-home-living-room-2.jpg": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
  "hero/hero-home-kitchen-1.jpg": "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
  "hero/hero-home-bedroom-1.jpg": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",

  // Brand / showroom
  "brand/experience-centre-showroom-1.jpg": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",

  // Calculators
  "calculators/home-interior-main.jpg": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",
  "calculators/kitchen-main.jpg": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=80",
  "calculators/wardrobe-main.jpg": "https://images.unsplash.com/photo-1616594039964-4f0f8f0c0ad9?auto=format&fit=crop&w=1600&q=80",
  "calculators/package-essential.jpg": "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=80",
  "calculators/package-premium.jpg": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
  "calculators/package-luxe.jpg": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
  "calculators/kitchen-layout-lshape.jpg": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=80",
  "calculators/kitchen-layout-straight.jpg": "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=1600&q=80",
  "calculators/kitchen-layout-ushape.jpg": "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=80",
  "calculators/kitchen-layout-parallel.jpg": "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
  "calculators/kitchen-layout-island.jpg": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=80",
  "calculators/wardrobe-sliding.jpg": "https://images.unsplash.com/photo-1616594039964-4f0f8f0c0ad9?auto=format&fit=crop&w=1600&q=80",
  "calculators/wardrobe-swing.jpg": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1600&q=80",

  // Design ideas featured
  "design-ideas/modular-kitchen-featured.jpg": "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/living-room-featured.jpg": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/wardrobe-featured.jpg": "https://images.unsplash.com/photo-1616594039964-4f0f8f0c0ad9?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/tv-unit-featured-1.jpg": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",

  // Design ideas galleries
  "design-ideas/modular-kitchen-1.jpg": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/modular-kitchen-2.jpg": "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/modular-kitchen-3.jpg": "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/modular-kitchen-4.jpg": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/wardrobe-1.jpg": "https://images.unsplash.com/photo-1616594039964-4f0f8f0c0ad9?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/wardrobe-2.jpg": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/wardrobe-3.jpg": "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/wardrobe-4.jpg": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/bathroom-1.jpg": "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/bathroom-2.jpg": "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/bathroom-3.jpg": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/bathroom-4.jpg": "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/bedroom-1.jpg": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/bedroom-2.jpg": "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/bedroom-3.jpg": "https://images.unsplash.com/photo-1505693536678-6dfd2ff86aa8?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/bedroom-4.jpg": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/living-room-1.jpg": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/living-room-2.jpg": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/living-room-3.jpg": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/living-room-4.jpg": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/pooja-room-1.jpg": "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/pooja-room-2.jpg": "https://images.unsplash.com/photo-1604147495798-57beb5d6af73?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/pooja-room-3.jpg": "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/pooja-room-4.jpg": "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=80",

  "design-ideas/tv-unit-design-1.jpg": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/tv-unit-design-2.jpg": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/tv-unit-design-3.jpg": "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/false-ceiling-1.jpg": "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/false-ceiling-2.jpg": "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/false-ceiling-3.jpg": "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/false-ceiling-4.jpg": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/kids-bedroom-1.jpg": "https://images.unsplash.com/photo-1549187774-b4e9b0445b41?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/kids-bedroom-2.jpg": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/kids-bedroom-3.jpg": "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/kids-bedroom-4.jpg": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1450&q=80",

  "design-ideas/balcony-1.jpg": "https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/balcony-2.jpg": "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/balcony-3.jpg": "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/balcony-4.jpg": "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/dining-room-1.jpg": "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/dining-room-2.jpg": "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/dining-room-3.jpg": "https://images.unsplash.com/photo-1617098474202-0d0d7f60f4bb?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/dining-room-4.jpg": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/foyer-1.jpg": "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/foyer-2.jpg": "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/foyer-3.jpg": "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/foyer-4.jpg": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/home-office-1.jpg": "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/home-office-2.jpg": "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/home-office-3.jpg": "https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/home-office-4.jpg": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/guest-bedroom-1.jpg": "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/guest-bedroom-2.jpg": "https://images.unsplash.com/photo-1616594039964-4f0f8f0c0ad9?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/guest-bedroom-3.jpg": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/guest-bedroom-4.jpg": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1450&q=80",

  "design-ideas/window-1.jpg": "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/window-2.jpg": "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/window-3.jpg": "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/window-4.jpg": "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/flooring-1.jpg": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/flooring-2.jpg": "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/flooring-3.jpg": "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/flooring-4.jpg": "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/wall-decor-1.jpg": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/wall-decor-2.jpg": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/wall-decor-3.jpg": "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/wall-decor-4.jpg": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/wall-paint-1.jpg": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/wall-paint-2.jpg": "https://images.unsplash.com/photo-1616594039964-4f0f8f0c0ad9?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/wall-paint-3.jpg": "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/wall-paint-4.jpg": "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/wallpaper-1.jpg": "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/wallpaper-2.jpg": "https://images.unsplash.com/photo-1616594039964-4f0f8f0c0ad9?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/wallpaper-3.jpg": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/wallpaper-4.jpg": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/tile-1.jpg": "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/tile-2.jpg": "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/tile-3.jpg": "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/tile-4.jpg": "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/study-room-1.jpg": "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/study-room-2.jpg": "https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/study-room-3.jpg": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/study-room-4.jpg": "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/kitchen-sink-1.jpg": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/kitchen-sink-2.jpg": "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/kitchen-sink-3.jpg": "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/kitchen-sink-4.jpg": "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/space-saving-1.jpg": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/space-saving-2.jpg": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/space-saving-3.jpg": "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/space-saving-4.jpg": "https://images.unsplash.com/photo-1616594039964-4f0f8f0c0ad9?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/door-1.jpg": "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/door-2.jpg": "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/door-3.jpg": "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/door-4.jpg": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/staircase-1.jpg": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/staircase-2.jpg": "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/staircase-3.jpg": "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/staircase-4.jpg": "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/crockery-unit-1.jpg": "https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/crockery-unit-2.jpg": "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/crockery-unit-3.jpg": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/crockery-unit-4.jpg": "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/home-bar-1.jpg": "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/home-bar-2.jpg": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/home-bar-3.jpg": "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/home-bar-4.jpg": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",

  "design-ideas/default-1.jpg": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/default-2.jpg": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/default-3.jpg": "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
  "design-ideas/default-4.jpg": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",

  // Knowledge center
  "knowledge-center/ceiling-design.jpg": "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
  "knowledge-center/furniture-ideas.jpg": "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
  "knowledge-center/home-decor.jpg": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
  "knowledge-center/lighting-ideas.jpg": "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=80",
  "knowledge-center/wall-design.jpg": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
  "knowledge-center/expert-advice.jpg": "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
  "knowledge-center/interior-advice.jpg": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",
  "knowledge-center/vastu-tips.jpg": "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=80",
  "knowledge-center/home-organisation.jpg": "https://images.unsplash.com/photo-1616594039964-4f0f8f0c0ad9?auto=format&fit=crop&w=1600&q=80",
  "knowledge-center/materials-guide.jpg": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80",
  "knowledge-center/renovation-ideas.jpg": "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=80",
  "knowledge-center/commercial-interiors.jpg": "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
  "knowledge-center/room-ideas.jpg": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
  "knowledge-center/decor-inspiration.jpg": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
  "knowledge-center/ceiling-design-featured.jpg": "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
  "knowledge-center/renovation-featured.jpg": "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=80",
  "knowledge-center/materials-featured.jpg": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80",
  "knowledge-center/default-hero.jpg": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",
};

const img = (path: string) => `${IMAGE_BASE}/${path}`;

function getImageFallback(src: string) {
  if (!src.startsWith(`${IMAGE_BASE}/`)) return "";
  const key = src.replace(`${IMAGE_BASE}/`, "");
  return previewImageMap[key] || "";
}

const imageLibrary = {
  brand: {
    hero1: img("hero/hero-home-living-room-1.jpg"),
    hero2: img("hero/hero-home-living-room-2.jpg"),
    hero3: img("hero/hero-home-kitchen-1.jpg"),
    hero4: img("hero/hero-home-bedroom-1.jpg"),
    experienceCentre: img("brand/experience-centre-showroom-1.jpg"),
  },
  calculators: {
    kitchen: img("calculators/kitchen-main.jpg"),
    wardrobe: img("calculators/wardrobe-main.jpg"),
    homeInterior: img("calculators/home-interior-main.jpg"),
    packageEssential: img("calculators/package-essential.jpg"),
    packagePremium: img("calculators/package-premium.jpg"),
    packageLuxe: img("calculators/package-luxe.jpg"),
    kitchenLayoutLshape: img("calculators/kitchen-layout-lshape.jpg"),
    kitchenLayoutStraight: img("calculators/kitchen-layout-straight.jpg"),
    kitchenLayoutUshape: img("calculators/kitchen-layout-ushape.jpg"),
    kitchenLayoutParallel: img("calculators/kitchen-layout-parallel.jpg"),
    kitchenLayoutIsland: img("calculators/kitchen-layout-island.jpg"),
    wardrobeSliding: img("calculators/wardrobe-sliding.jpg"),
    wardrobeSwing: img("calculators/wardrobe-swing.jpg"),
  },
};

function SmartImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [activeSrc, setActiveSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setActiveSrc(src);
    setFailed(false);
  }, [src]);

  if (!activeSrc || failed) {
    return (
      <div className={`${className || ""} flex items-center justify-center bg-gradient-to-br from-stone-200 via-stone-100 to-white text-center text-sm font-semibold text-neutral-500`}>
        <div className="px-4">
          <div className="mx-auto mb-2 h-10 w-10 rounded-full bg-neutral-900/8" />
          <div>{alt}</div>
          <div className="mt-1 text-xs font-medium text-neutral-400">Image placeholder</div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      className={className}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => {
        const fallback = getImageFallback(activeSrc);
        if (fallback && fallback !== activeSrc) {
          setActiveSrc(fallback);
          return;
        }
        setFailed(true);
      }}
    />
  );
}

function cleanPhone(value: string) {
  const onlyDigits = value.split("").filter((ch) => ch >= "0" && ch <= "9").join("");
  return onlyDigits.slice(0, 10);
}

function hasValidPhone(value: string) {
  if (value.length !== 10) return false;
  const firstDigit = value[0];
  return firstDigit === "6" || firstDigit === "7" || firstDigit === "8" || firstDigit === "9";
}

async function submitLeadToDestinations(payload: Record<string, unknown>) {
  const results: string[] = [];

  if (GOOGLE_SHEET_WEBHOOK_URL && !GOOGLE_SHEET_WEBHOOK_URL.includes("PASTE_YOUR")) {
    const sheetResponse = await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    if (!sheetResponse.ok) {
      throw new Error("Failed to save lead to Google Sheets");
    }

    results.push("sheet");
  }

  const emailPayload = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: `New AMJ Lead • ${String(payload.source || "Website")}`,
    from_name: "AMJ Consterior Website",
    to: SALES_EMAIL,
    ...payload,
  };

  const emailResponse = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(emailPayload),
  });

  const emailResult = await emailResponse.json();

  if (!emailResponse.ok || emailResult?.success === false) {
    throw new Error(emailResult?.message || "Failed to send lead email");
  }

  results.push("email");
  return { ok: true, mode: results.join("+") };
}

function getWhatsAppLink(message: string = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;
}

const designIdeas = [
  "Modular Kitchen Designs",
  "Wardrobe Designs",
  "Bathroom Designs",
  "Master Bedroom Designs",
  "Living Room Designs",
  "Pooja Room Designs",
  "TV Unit Designs",
  "False Ceiling Designs",
  "Kids Bedroom Designs",
  "Balcony Designs",
  "Dining Room Designs",
  "Foyer Designs",
  "Home Office Designs",
  "Guest Bedroom Designs",
  "Window Designs",
  "Flooring Designs",
  "Wall Decor Designs",
  "Wall Paint Designs",
  "Home Wallpaper Designs",
  "Tile Designs",
  "Study Room Designs",
  "Kitchen Sinks",
  "Space Saving Designs",
  "Door Designs",
  "Staircase Designs",
  "Crockery Unit Designs",
  "Home Bar Designs",
];

const knowledgeCenter = [
  "Ceiling Design",
  "Furniture Ideas",
  "Home Decor",
  "Lighting Ideas",
  "Wall Design Ideas",
  "Expert Advice",
  "Interior Advice",
  "Vastu Tips",
  "Home Organisation",
  "Materials Guide",
  "Home Renovation Ideas",
  "Commercial Interiors",
  "Room Ideas",
  "Decor & Inspiration",
];

const projectsMenu = ["Construction", "Interior Work"];
const offeringsMenu = [
  "Modular Kitchen Packages",
  "Wardrobe Packages",
  "Full Home Interiors",
  "Renovation Services",
  "Custom Furniture",
];
const priceCalculatorsMenu = [
  "Home Interior Price Calculator",
  "Kitchen Price Calculator",
  "Wardrobe Price Calculator",
];
const moreMenu = ["Refer a Friend", "Careers", "About Us", "Contact Us", "Own a Franchise"];

const pageGroups = [
  {
    group: "Design Ideas",
    color: "from-amber-900 via-stone-800 to-neutral-900",
    intro: "Explore beautiful room-by-room inspirations, layouts, finishes, and smart storage ideas for modern homes.",
    items: designIdeas,
  },
  {
    group: "Knowledge Center",
    color: "from-slate-900 via-neutral-800 to-zinc-900",
    intro: "Read practical guidance, expert advice, trend ideas, and interior planning tips for better decision-making.",
    items: knowledgeCenter,
  },
  {
    group: "Projects",
    color: "from-neutral-900 via-neutral-800 to-neutral-900",
    intro: "Explore our completed construction and interior work projects.",
    items: projectsMenu,
  },
  {
    group: "Offerings",
    color: "from-rose-900 via-neutral-900 to-stone-800",
    intro: "Discover our interior packages, renovation solutions, and customised offerings designed for different budgets and spaces.",
    items: offeringsMenu,
  },
  {
    group: "Price Calculators",
    color: "from-indigo-900 via-neutral-900 to-slate-800",
    intro: "Estimate your project budget quickly with our home interior, kitchen, and wardrobe pricing calculators.",
    items: priceCalculatorsMenu,
  },
  {
    group: "More",
    color: "from-emerald-900 via-teal-800 to-neutral-900",
    intro: "Learn more about our company, partnerships, careers, referrals, and how to connect with our team.",
    items: moreMenu,
  },
];

function toSlug(text: string) {
  return (
    "/" +
    text
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
  );
}

const designIdeaImageMap: Record<string, string[]> = {
  "Modular Kitchen Designs": [img("design-ideas/modular-kitchen-1.jpg"), img("design-ideas/modular-kitchen-2.jpg"), img("design-ideas/modular-kitchen-3.jpg"), img("design-ideas/modular-kitchen-4.jpg")],
  "Wardrobe Designs": [img("design-ideas/wardrobe-1.jpg"), img("design-ideas/wardrobe-2.jpg"), img("design-ideas/wardrobe-3.jpg"), img("design-ideas/wardrobe-4.jpg")],
  "Bathroom Designs": [img("design-ideas/bathroom-1.jpg"), img("design-ideas/bathroom-2.jpg"), img("design-ideas/bathroom-3.jpg"), img("design-ideas/bathroom-4.jpg")],
  "Master Bedroom Designs": [img("design-ideas/bedroom-1.jpg"), img("design-ideas/bedroom-2.jpg"), img("design-ideas/bedroom-3.jpg"), img("design-ideas/bedroom-4.jpg")],
  "Living Room Designs": [img("design-ideas/living-room-1.jpg"), img("design-ideas/living-room-2.jpg"), img("design-ideas/living-room-3.jpg"), img("design-ideas/living-room-4.jpg")],
  "TV Unit Designs": [img("design-ideas/tv-unit-design-1.jpg"), img("design-ideas/tv-unit-design-2.jpg"), img("design-ideas/tv-unit-design-3.jpg")],
  "False Ceiling Designs": [img("design-ideas/false-ceiling-1.jpg"), img("design-ideas/false-ceiling-2.jpg"), img("design-ideas/false-ceiling-3.jpg"), img("design-ideas/false-ceiling-4.jpg")],
  "Home Office Designs": [img("design-ideas/home-office-1.jpg"), img("design-ideas/home-office-2.jpg"), img("design-ideas/home-office-3.jpg"), img("design-ideas/home-office-4.jpg")],
  "Door Designs": [img("design-ideas/door-1.jpg"), img("design-ideas/door-2.jpg"), img("design-ideas/door-3.jpg"), img("design-ideas/door-4.jpg")],
  "Staircase Designs": [img("design-ideas/staircase-1.jpg"), img("design-ideas/staircase-2.jpg"), img("design-ideas/staircase-3.jpg"), img("design-ideas/staircase-4.jpg")],
  "Crockery Unit Designs": [img("design-ideas/crockery-unit-1.jpg"), img("design-ideas/crockery-unit-2.jpg"), img("design-ideas/crockery-unit-3.jpg"), img("design-ideas/crockery-unit-4.jpg")],
  "Window Designs": [img("design-ideas/window-1.jpg"), img("design-ideas/window-2.jpg"), img("design-ideas/window-3.jpg"), img("design-ideas/window-4.jpg")],
};

const knowledgeHeroImageMap: Record<string, string> = {
  "Ceiling Design": img("knowledge-center/ceiling-design.jpg"),
  "Furniture Ideas": img("knowledge-center/furniture-ideas.jpg"),
  "Home Decor": img("knowledge-center/home-decor.jpg"),
  "Lighting Ideas": img("knowledge-center/lighting-ideas.jpg"),
  "Wall Design Ideas": img("knowledge-center/wall-design.jpg"),
  "Expert Advice": img("knowledge-center/expert-advice.jpg"),
  "Interior Advice": img("knowledge-center/interior-advice.jpg"),
  "Vastu Tips": img("knowledge-center/vastu-tips.jpg"),
  "Home Organisation": img("knowledge-center/home-organisation.jpg"),
  "Materials Guide": img("knowledge-center/materials-guide.jpg"),
  "Home Renovation Ideas": img("knowledge-center/renovation-ideas.jpg"),
  "Commercial Interiors": img("knowledge-center/commercial-interiors.jpg"),
  "Room Ideas": img("knowledge-center/room-ideas.jpg"),
  "Decor & Inspiration": img("knowledge-center/decor-inspiration.jpg"),
};

const designSeoContent: Record<string, { category: string; summary: string; sections: Array<{ heading: string; body: string[] }>; faq: Array<{ q: string; a: string }> }> = {
  "Modular Kitchen Designs": {
    category: "Kitchen Interiors",
    summary: "Explore modular kitchen designs in Hassan and Alur with practical layout ideas, storage planning, finish inspiration and modern Indian kitchen solutions for compact and large homes.",
    sections: [
      { heading: "How to choose the right modular kitchen layout", body: ["The right kitchen layout depends on room size, cooking habits, storage needs and movement flow. L-shape, straight, parallel and island kitchens all serve different kinds of homes.", "A good modular kitchen design should balance workflow, appliance placement, countertop space and easy maintenance for daily family use."] },
      { heading: "Materials and finishes that matter", body: ["Kitchen shutters, carcass material, hardware quality, countertop finish and backsplash design all affect durability and visual appeal.", "When planning a modular kitchen in Hassan or Alur, choose finishes that handle heat, moisture and regular cleaning well."] },
      { heading: "Why homeowners compare modular kitchen costs first", body: ["Most homeowners want a beautiful kitchen that also fits their budget. That is why layout, material choice and accessory level should be discussed together before finalising the estimate.", "A modular kitchen calculator gives a useful starting point, but the final design should be adapted to your actual room and requirements."] },
    ],
    faq: [
      { q: "Which modular kitchen layout is best for small homes?", a: "L-shape and straight kitchens usually work well in compact homes because they keep movement simple and use corner space efficiently." },
      { q: "Do modular kitchens increase home value?", a: "Yes, a well-planned modular kitchen improves usability, storage and the overall appeal of the home." },
    ],
  },
  "Wardrobe Designs": {
    category: "Bedroom Storage",
    summary: "Find wardrobe design ideas for bedrooms in Hassan and Alur including sliding wardrobes, swing wardrobes, loft storage and modern wardrobe finishes for practical daily use.",
    sections: [
      { heading: "Sliding or swing wardrobe: what works better", body: ["Sliding wardrobes are often preferred where space is tight because they do not need door swing clearance. Swing wardrobes give full visibility and are often easier for daily access.", "The best option depends on bedroom size, bed placement and storage priorities."] },
      { heading: "Wardrobe design should match room planning", body: ["Wardrobes look more premium when their finish, panel design and proportions align with the overall bedroom style.", "Loft units, mirrors, dressing areas and internal organisers can make the wardrobe far more useful without making the room look crowded."] },
      { heading: "Budget, finish and storage should be planned together", body: ["Wardrobe pricing depends on width, height, internal organisation, shutter type and material choice.", "A smart wardrobe design is not only about appearance — it should also improve everyday organisation and movement inside the bedroom."] },
    ],
    faq: [
      { q: "Which wardrobe is better for compact rooms?", a: "Sliding wardrobes are often better for compact rooms because they save front clearance space." },
      { q: "Can wardrobes be customised floor to ceiling?", a: "Yes, full-height wardrobes are popular because they maximise vertical storage and reduce wasted space." },
    ],
  },
  "TV Unit Designs": {
    category: "Living Room TV Units",
    summary: "Browse TV unit designs in Hassan and Alur with marble panels, wooden slats, floating consoles, storage walls and premium entertainment unit ideas for modern living rooms.",
    sections: [
      { heading: "A TV unit should combine style and storage", body: ["Modern TV unit design is not only about the TV wall. It should support cable management, display styling, hidden storage and clean proportions in the living room.", "Floating consoles, wall panels and side storage units create a more refined and premium appearance."] },
      { heading: "Choose panel finishes based on your room style", body: ["Marble-look finishes, wood slats, painted panels and textured surfaces each create a different visual effect.", "The best TV unit design should match the seating layout, lighting plan and overall colour palette of the room."] },
      { heading: "Lighting makes a big difference", body: ["Warm LED backlighting, shelf lighting and accent lights can turn a simple TV panel into a standout feature wall.", "Done correctly, the TV unit becomes a major visual identity element for the hall."] },
    ],
    faq: [
      { q: "Which TV unit style looks most premium?", a: "Marble-effect wall panels, wood slats, floating consoles and concealed lighting often create a premium look." },
      { q: "Can TV units include storage?", a: "Yes, most modern TV units combine display styling with drawers, cabinets or side shelves for daily-use storage." },
    ],
  },
  "False Ceiling Designs": {
    category: "Ceiling Interiors",
    summary: "Discover false ceiling designs in Hassan and Alur for living rooms, bedrooms and premium interiors with cove lights, geometric patterns and elegant ceiling detailing.",
    sections: [
      { heading: "False ceiling design should start with room height", body: ["Ceiling concepts should match room proportions. Simple designs usually suit lower heights, while larger rooms can carry layered and more decorative ceiling patterns.", "A false ceiling should improve the room visually without making it feel heavy or lower than it is."] },
      { heading: "Lighting and ceiling must be planned together", body: ["Good ceiling design works best when lighting positions are considered early. Cove lights, spotlights and ambient strips can define the feel of the room.", "Bedrooms, living rooms and pooja areas all need different lighting moods."] },
      { heading: "Design should be both attractive and maintainable", body: ["Modern false ceiling work should allow easy service access where needed and use practical materials for long-term maintenance.", "The best designs balance visual luxury with practicality."] },
    ],
    faq: [
      { q: "Is false ceiling suitable for small rooms?", a: "Yes, simple false ceiling designs with neat lighting can make small rooms look more refined without overloading them." },
      { q: "Which rooms benefit most from false ceiling work?", a: "Living rooms, bedrooms and dining areas benefit the most because lighting and ceiling design strongly shape their mood." },
    ],
  },
  "Bathroom Designs": {
    category: "Bathroom Interiors",
    summary: "See bathroom design ideas for Hassan and Alur homes including vanity units, glass shower areas, tile combinations, storage-friendly layouts and premium modern bathroom finishes.",
    sections: [
      { heading: "Bathroom design should focus on usability first", body: ["A good bathroom should feel easy to move in, simple to clean and comfortable for daily use. Vanity placement, shower zoning and storage all matter.", "Even compact bathrooms can look elegant with the right tile scale, mirror size and finish selection."] },
      { heading: "Vanity design improves both look and function", body: ["A well-designed vanity creates storage, improves organisation and gives the bathroom a more complete premium appearance.", "Countertop type, basin style, mirror design and lighting all contribute to the final result."] },
      { heading: "Materials must suit wet areas", body: ["Bathroom finishes should be chosen for moisture resistance, cleaning ease and long-term durability.", "Tile finish, slope planning, glass partition quality and anti-slip flooring should all be considered together."] },
    ],
    faq: [
      { q: "Can small bathrooms look luxurious?", a: "Yes, compact bathrooms can look premium with the right tiles, mirrors, lighting and vanity design." },
      { q: "What is the most important bathroom design feature?", a: "Practical layout and moisture-friendly material selection are the most important foundations of a good bathroom." },
    ],
  },
};

const offeringContent: Record<string, { badge: string; headline: string; summary: string; bullets: string[]; inclusions: string[]; cta: string }> = {
  "Modular Kitchen Packages": {
    badge: "Kitchen Packages",
    headline: "Modular kitchen solutions planned around space, finish and budget",
    summary: "Choose kitchen packages that combine layout planning, material direction, storage logic and premium finishing for compact homes and larger family kitchens.",
    bullets: ["Layout-led planning for L-shape, straight, parallel and island kitchens", "Material and finish guidance based on usage and maintenance", "Budget-friendly to premium package options", "Suitable for Hassan, Alur and nearby project execution"],
    inclusions: ["Cabinets and shutters", "Countertop guidance", "Hardware planning", "Finish and colour support"],
    cta: "Get kitchen package quote",
  },
  "Wardrobe Packages": {
    badge: "Bedroom Storage",
    headline: "Wardrobe packages for sliding, swing and customised storage planning",
    summary: "Explore wardrobe package options built around room size, storage needs, shutter style and finish language so the final result feels practical and premium.",
    bullets: ["Sliding and swing wardrobe options", "Loft and internal storage planning", "Finish combinations for modern bedrooms", "Custom sizing based on actual room conditions"],
    inclusions: ["Wardrobe carcass and shutters", "Internal shelves and hanging zones", "Loft integration", "Finish and design consultation"],
    cta: "Get wardrobe package quote",
  },
  "Full Home Interiors": {
    badge: "Turnkey Interiors",
    headline: "Complete interior packages for living, kitchen, bedroom, wardrobes and more",
    summary: "Full home interior offerings help homeowners plan the entire space together so finishes, storage, room balance and budget all stay aligned from start to finish.",
    bullets: ["Room-by-room interior planning", "Budget-friendly, premium and luxury levels", "Unified design direction across the house", "End-to-end support from estimate to execution"],
    inclusions: ["Living room concepts", "Kitchen and wardrobe planning", "Bedroom and TV unit styling", "Ceiling, vanity and finish coordination"],
    cta: "Get full home estimate",
  },
  "Renovation Services": {
    badge: "Renovation Works",
    headline: "Smart renovation solutions to upgrade existing homes and spaces",
    summary: "Renovation services are ideal when you want to refresh layout, finishes, storage, ceilings, walls or selected rooms without rebuilding the entire property from scratch.",
    bullets: ["Old home refresh and redesign support", "Selected room or full-house renovation", "Practical upgrade planning for usability and style", "Transparent scope discussion before execution"],
    inclusions: ["Design upgrade consultation", "Renovation planning", "Material and finish direction", "Execution coordination"],
    cta: "Discuss renovation project",
  },
  "Custom Furniture": {
    badge: "Custom Furniture",
    headline: "Made-to-fit furniture offerings for homes, offices and special spaces",
    summary: "Custom furniture offerings help you create pieces that fit your space exactly, whether you need study units, TV consoles, crockery units, office furniture or special storage solutions.",
    bullets: ["Made-to-measure furniture planning", "Residential and commercial options", "Style matched to your interior direction", "Better use of awkward or underused spaces"],
    inclusions: ["Design concept discussion", "Material and finish planning", "Functional detailing", "Size customisation"],
    cta: "Request custom furniture quote",
  },
};

const allPages = pageGroups.flatMap((group) =>
  group.items.map((item) => ({
    title: item,
    slug: toSlug(item),
    group: group.group,
    intro: group.intro,
    color: group.color,
  })),
);

// Shared with the static build so crawler files track the actual routes.
// eslint-disable-next-line react-refresh/only-export-components
export function getPublicPages(): PublicPage[] {
  return [...basePages, ...allPages.map(page => ({ slug: page.slug, title: page.title, description: `${page.title}: ${page.intro}` }))];
}

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname, location.search, location.hash]);

  return null;
}

function MegaMenu({ title, items, openMenu, setOpenMenu }: { title: string; items: string[]; openMenu: string | null; setOpenMenu: (value: string | null) => void }) {
  const align = title === "More" ? "right" : "left";
  const isSingleColumnMenu = ["More", "Projects", "Offerings", "Price Calculators"].includes(title);
  const panelPosition = align === "left" ? "left-0" : "right-0";
  const titleLink = title === "Knowledge Center" ? "/knowledge-center" : title === "Offerings" ? toSlug("Full Home Interiors") : title === "Design Ideas" ? "/design-ideas" : null;
  const menuRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const isOpen = openMenu === title;

  useEffect(() => {
    setOpenMenu(null);
  }, [location.pathname, location.search, location.hash, setOpenMenu]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (menuRef.current && target && !menuRef.current.contains(target)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [isOpen, setOpenMenu]);

  return (
    <div ref={menuRef} className="relative" onMouseEnter={() => setOpenMenu(title)}>
      <button
        type="button"
        onClick={() => setOpenMenu(isOpen ? null : title)}
        className="flex items-center gap-1 py-2 text-sm font-medium"
      >
        {titleLink ? (
          <Link to={titleLink} onClick={() => setOpenMenu(null)} className="hover:text-neutral-600">{title}</Link>
        ) : (
          <span>{title}</span>
        )}
        <ChevronDown className={`h-4 w-4 transition ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <div
        className={`absolute top-full z-50 mt-2 ${panelPosition} ${
          isSingleColumnMenu ? "w-[260px]" : title === "Knowledge Center" ? "w-[420px]" : "w-[500px]"
        } transition-all duration-200 ${isOpen ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"}`}
      >
        <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-xl">
          <div className={isSingleColumnMenu ? "grid grid-cols-1 gap-y-2" : "grid grid-cols-2 gap-x-6 gap-y-2"}>
            {items.map((item) => (
              <Link
                key={item}
                to={toSlug(item)}
                onClick={() => setOpenMenu(null)}
                className="text-sm text-neutral-700 hover:text-neutral-900"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [openSection, setOpenSection] = useState<string | null>(null);
  const menuPanelRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (menuPanelRef.current && target && !menuPanelRef.current.contains(target)) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      onClose();
    }
  }, [location.pathname, location.search, location.hash]);

  const sections = [
    { title: "Design Ideas", items: designIdeas },
    { title: "Knowledge Center", items: knowledgeCenter },
    { title: "Projects", items: projectsMenu },
    { title: "Offerings", items: offeringsMenu },
    { title: "Price Calculators", items: priceCalculatorsMenu },
    { title: "More", items: moreMenu },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-black/35 backdrop-blur-[2px] md:hidden">
      <div ref={menuPanelRef} className="absolute inset-x-0 top-0 border-t border-neutral-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.16)]">
        <div className="max-h-[80vh] overflow-y-auto px-4 py-4">
          <div className="space-y-2">
            {sections.map((section) => {
              const isOpenSection = openSection === section.title;
              return (
                <div key={section.title} className="rounded-2xl border border-neutral-200 bg-stone-50">
                  <button
                    type="button"
                    onClick={() => setOpenSection(isOpenSection ? null : section.title)}
                    className="flex w-full items-center justify-between px-4 py-4 text-left text-sm font-semibold text-neutral-900"
                  >
                    <span>{section.title}</span>
                    <ChevronDown className={`h-4 w-4 transition ${isOpenSection ? "rotate-180" : ""}`} />
                  </button>
                  {isOpenSection && (
                    <div className="grid gap-2 border-t border-neutral-200 bg-white px-4 py-3">
                      {section.items.map((item) => (
                        <Link
                          key={item}
                          to={toSlug(item)}
                          onClick={onClose}
                          className="rounded-xl px-2 py-2 text-sm text-neutral-700 hover:bg-stone-100 hover:text-neutral-900"
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <Link to="/get-quote" onClick={onClose} className="mt-4 block rounded-2xl bg-neutral-900 px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800">
            Get Quote
          </Link>
        </div>
      </div>
    </div>
  );
}

function Header() {
  const [titleReady, setTitleReady] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => setTitleReady(true), 120);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDesktopMenu(null);
  }, [location.pathname, location.search, location.hash]);

  return (
    <>
      <style>{`
        @keyframes amjMetalShimmer {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        @keyframes amjTextSweep {
          0%, 18% { background-position: 130% 50%; opacity: 0; }
          28% { opacity: 0.9; }
          48% { background-position: -20% 50%; opacity: 0.78; }
          60%, 100% { background-position: -30% 50%; opacity: 0; }
        }
      `}</style>
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 px-3 py-3 text-white sm:px-4 sm:py-5">
  <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
    <Link to="/" className="flex shrink-0 items-center" aria-label="AMJ Consterior Home">
      <svg viewBox="0 0 430 180" className="h-10 w-auto sm:h-20 md:h-28" role="img" aria-label="AMJ Consterior logo">
        <rect width="430" height="180" fill="transparent" />
        <g transform="translate(118,10)">
          <rect x="0" y="0" width="108" height="108" fill="#162A5C" />
          <rect x="26" y="26" width="56" height="56" fill="#E9E9E9" />
          <rect x="80" y="0" width="28" height="28" fill="#F2C316" />
        </g>
        <g transform="translate(0,138)">
          {"AMJCONSTERIOR".split("").map((letter, index) => {
            const isBrand = index < 3;
            const x = index < 3 ? index * 31 : 96 + (index - 3) * 31;
            return (
              <g key={`${letter}-${index}`}>
                <rect x={x} y="0" width="27" height="27" fill={isBrand ? "#F2C316" : "#162A5C"} />
                <text x={x + 13.5} y="19" textAnchor="middle" fontSize="16" fontWeight="700" fill={isBrand ? "#162A5C" : "#FFFFFF"}>{letter}</text>
              </g>
            );
          })}
        </g>
      </svg>
    </Link>

    <div className="min-w-0 flex-1 text-center px-1">
      <div className="bg-[linear-gradient(180deg,#fff7cc_0%,#f7d978_22%,#d7a93b_42%,#fff1ad_55%,#b98718_72%,#fff6cf_100%)] bg-clip-text text-[clamp(13px,4.4vw,52px)] font-black uppercase text-transparent tracking-[0.02em] drop-shadow-[0_6px_20px_rgba(255,214,102,0.25)] sm:tracking-[0.12em] whitespace-nowrap leading-tight">
        AMJ CONSTERIOR
      </div>
      <p className="mt-1 hidden text-[10px] tracking-[0.18em] text-white/80 sm:block sm:text-sm">
        INTERIOR CONSTRUCTION & RENOVATION
      </p>
    </div>

    <div className="w-8 shrink-0 sm:w-[120px]" />
  </div>
</div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-white/85 shadow-[0_10px_40px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-2.5 sm:px-6 sm:py-4">
          <div className="hidden w-[140px] md:block" />
          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="rounded-xl border border-neutral-200 p-2 text-neutral-900"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <nav className="mx-auto hidden items-center justify-center gap-6 whitespace-nowrap text-sm font-medium md:flex xl:gap-8 md:-ml-20">
            <MegaMenu title="Design Ideas" items={designIdeas} openMenu={openDesktopMenu} setOpenMenu={setOpenDesktopMenu} />
            <MegaMenu title="Knowledge Center" items={knowledgeCenter} openMenu={openDesktopMenu} setOpenMenu={setOpenDesktopMenu} />
            <MegaMenu title="Projects" items={projectsMenu} openMenu={openDesktopMenu} setOpenMenu={setOpenDesktopMenu} />
            <MegaMenu title="More" items={moreMenu} openMenu={openDesktopMenu} setOpenMenu={setOpenDesktopMenu} />
            <MegaMenu title="Offerings" items={offeringsMenu} openMenu={openDesktopMenu} setOpenMenu={setOpenDesktopMenu} />
            <MegaMenu title="Price Calculators" items={priceCalculatorsMenu} openMenu={openDesktopMenu} setOpenMenu={setOpenDesktopMenu} />
          </nav>

          <div className="flex w-auto justify-end md:w-[140px]">
            <Link to="/get-quote" className="rounded-xl bg-neutral-900 px-3 py-2 text-xs font-semibold text-white shadow-sm sm:rounded-2xl sm:px-5 sm:text-sm">
              Get Quote
            </Link>
          </div>
        </div>

        <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      </header>
    </>
  );
}

function HomePage() {
  const heroSlides = [imageLibrary.brand.hero1, imageLibrary.brand.hero2, imageLibrary.brand.hero3, imageLibrary.brand.hero4];

  const popularDesignCards = [
    { title: "Modular Interiors", description: "Functional kitchen, wardrobe and storage", image: heroSlides[0], link: toSlug("Modular Kitchen Designs") },
    { title: "Full Home Interiors", description: "Turnkey interior solutions for your home", image: heroSlides[3], link: toSlug("Living Room Designs") },
    { title: "Luxury Interiors", description: "Tailored interiors that redefine elegance", image: heroSlides[2], link: toSlug("Master Bedroom Designs") },
    { title: "TV Unit Designs", description: "Premium TV walls, marble panels and elegant storage ideas", image: img("design-ideas/tv-unit-featured-1.jpg"), link: toSlug("TV Unit Designs") },
    { title: "Renovations", description: "Expert solutions to upgrade your home", image: heroSlides[1], link: toSlug("Home Renovation Ideas") },
    { title: "Wardrobe Designs", description: "Smart storage solutions for every bedroom", image: heroSlides[1], link: toSlug("Wardrobe Designs") },
    { title: "Bathroom Designs", description: "Clean, modern and space-smart bathrooms", image: heroSlides[2], link: toSlug("Bathroom Designs") },
    { title: "False Ceiling", description: "Stylish ceiling ideas with lighting details", image: heroSlides[3], link: toSlug("False Ceiling Designs") },
    { title: "Space Saving", description: "Compact ideas that maximise every inch", image: heroSlides[0], link: toSlug("Space Saving Designs") },
  ];

  const whyChooseCards = [
    { title: "Years Warranty", desc: "Long-lasting materials and assured durability for peace of mind.", target: 15, suffix: "Y", icon: ShieldCheck, tint: "from-rose-500 to-pink-500" },
    { title: "Move-In Guarantee", desc: "Fast execution with strict timelines so you move in on time.", target: 45, suffix: "D", icon: Clock3, tint: "from-amber-500 to-orange-500" },
    { title: "Quality Checks", desc: "Every project goes through rigorous multi-level inspections.", target: 100, suffix: "+", icon: BadgeCheck, tint: "from-emerald-500 to-teal-500" },
    { title: "Happy Homes", desc: "Trusted by families for interiors, renovation, and execution.", target: 200, suffix: "+", icon: House, tint: "from-sky-500 to-indigo-500" },
    { title: "Expert Designers", desc: "Experienced professionals guiding you from concept to completion.", target: 25, suffix: "+", icon: Sparkles, tint: "from-fuchsia-500 to-rose-500" },
  ];

  const [activeSlide, setActiveSlide] = useState(0);
  const [popularDesignIndex, setPopularDesignIndex] = useState(0);
  const [whyStatsProgress, setWhyStatsProgress] = useState(0);
  const [whyChooseIndex, setWhyChooseIndex] = useState(0);
  const [mobilePriceIndex, setMobilePriceIndex] = useState(0);
  const popularSliderRef = useRef<HTMLDivElement | null>(null);
  const mobilePriceSliderRef = useRef<HTMLDivElement | null>(null);
  const [homeLeadForm, setHomeLeadForm] = useState({ name: "", phone: "", city: "", requirement: "" });
  const [homeLeadStatus, setHomeLeadStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [homeLeadError, setHomeLeadError] = useState("");

  useEffect(() => {
    const interval = setInterval(() => setActiveSlide((prev) => (prev + 1) % heroSlides.length), 3500);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  useEffect(() => {
    const interval = setInterval(() => setPopularDesignIndex((prev) => (prev + 1) % popularDesignCards.length), 2800);
    return () => clearInterval(interval);
  }, [popularDesignCards.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      setWhyStatsProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 4;
      });
    }, 40);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setWhyChooseIndex((prev) => (prev + 1) % whyChooseCards.length), 2600);
    return () => clearInterval(interval);
  }, [whyChooseCards.length]);

  useEffect(() => {
    const interval = setInterval(() => setMobilePriceIndex((prev) => (prev + 1) % 3), 2800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!popularSliderRef.current || window.innerWidth >= 768) return;
    popularSliderRef.current.scrollTo({ left: popularDesignIndex * 302, behavior: "smooth" });
  }, [popularDesignIndex]);

  useEffect(() => {
    if (!mobilePriceSliderRef.current || window.innerWidth >= 768) return;
    mobilePriceSliderRef.current.scrollTo({ left: mobilePriceIndex * 316, behavior: "smooth" });
  }, [mobilePriceIndex]);

  const updateHomeLeadForm = (key: string, value: string) => {
    setHomeLeadForm((prev) => ({ ...prev, [key]: key === "phone" ? cleanPhone(value) : value }));
  };

  const submitHomeLead = async () => {
    if (!homeLeadForm.name || !homeLeadForm.phone || !homeLeadForm.city) {
      setHomeLeadError("Please fill Name, Phone and City.");
      setHomeLeadStatus("error");
      return;
    }

    if (!hasValidPhone(homeLeadForm.phone)) {
      setHomeLeadError("Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.");
      setHomeLeadStatus("error");
      return;
    }

    setHomeLeadStatus("saving");
    setHomeLeadError("");

    try {
      await submitLeadToDestinations({
        source: "Homepage Contact Form",
        stage: "homepage_lead",
        name: homeLeadForm.name,
        phone: homeLeadForm.phone,
        city: homeLeadForm.city,
        requirement: homeLeadForm.requirement,
        submittedAt: new Date().toISOString(),
      });

      setHomeLeadStatus("done");
      setHomeLeadForm({ name: "", phone: "", city: "", requirement: "" });
    } catch {
      setHomeLeadStatus("error");
      setHomeLeadError("Could not save lead. Please try again.");
    }
  };

  return (
    <>
      <section className="relative overflow-hidden py-14 text-white sm:py-20 md:py-24">
        <div className="absolute inset-0">
          {heroSlides.map((image, index) => (
            <div key={image} className={`absolute inset-0 transition-opacity duration-1000 ${index === activeSlide ? "opacity-100" : "opacity-0"}`}>
              <SmartImage src={image} alt={`Interior slide ${index + 1}`} className="h-full w-full object-cover" />
            </div>
          ))}
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_30%),linear-gradient(90deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.45)_42%,rgba(0,0,0,0.52)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),transparent_25%,rgba(0,0,0,0.12)_100%)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-3 text-center sm:px-6">
          <div className="mx-auto max-w-4xl rounded-[28px] border border-white/12 bg-white/6 px-4 py-7 shadow-[0_30px_80px_rgba(0,0,0,0.28)] backdrop-blur-md sm:rounded-[36px] sm:px-10 sm:py-10">
          <div className="mb-6 inline-block rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm backdrop-blur">Interior Designers in Hassan • Alur • Karnataka</div>
          <h1 className="text-2xl font-bold leading-tight sm:text-4xl md:text-6xl">Premium Interior Designers in Hassan for Home Renovation, Modular Kitchens and Full Home Interiors</h1>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-6 text-white/80 sm:mt-6 sm:text-base">AMJ Consterior Solutions delivers modular kitchens, wardrobes, TV units, false ceilings, renovation work, roofing solutions and complete home interiors in Alur, Hassan, Belur, Sakleshpur and nearby Karnataka locations.</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link to="/get-quote" className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-neutral-900 shadow-lg transition hover:-translate-y-0.5 sm:px-6 sm:text-base">
              Book Free Consultation
            </Link>
            <Link to="/design-ideas" className="rounded-2xl border border-white px-5 py-3 text-sm transition hover:bg-white/10 sm:px-6 sm:text-base">
              Explore Design Ideas
            </Link>
          </div>
          <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-sm text-white/85 backdrop-blur-sm">
            Serving homeowners across <span className="font-semibold text-white">Alur, Hassan, Belur, Sakleshpur, Chikmagalur and Bengaluru</span> with elegant design, quality materials and professional execution.
          </div>
          <div className="mt-10 flex justify-center gap-2">
            {heroSlides.map((_, index) => (
              <span key={index} className={`h-2.5 rounded-full transition-all duration-300 ${index === activeSlide ? "w-8 bg-white" : "w-2.5 bg-white/50"}`} />
            ))}
          </div>
                </div>
      </div>
    </section>

      <section className="bg-[linear-gradient(180deg,#f8f5f6_0%,#f3eeef_100%)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Explore interior design ideas for kitchens, wardrobes, TV units, bedrooms and more</h2>
              <p className="mt-2 text-neutral-600">Browse our most viewed home interior categories and discover inspiration for modular kitchen design, false ceiling work, bathroom planning and luxury living room styling.</p>
            </div>
          </div>
          <div ref={popularSliderRef} className="overflow-x-auto pb-3 md:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div
              className="flex snap-x snap-mandatory gap-4 transition-transform duration-700 ease-out md:gap-6"
              style={{
                transform: typeof window !== "undefined" && window.innerWidth < 768
                  ? "none"
                  : `translateX(-${popularDesignIndex * 338}px)`,
              }}
            >
              {[...popularDesignCards, ...popularDesignCards].map((item, idx) => (
                <Link key={`${item.title}-${idx}`} to={item.link} className="group min-w-[286px] max-w-[286px] shrink-0 snap-center overflow-hidden sm:min-w-[340px] sm:max-w-[340px] md:min-w-[380px] md:max-w-[380px] rounded-[30px] border border-white/60 bg-white/80 shadow-[0_18px_48px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm transition duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_rgba(15,23,42,0.16)]">
                  <div className="h-44 overflow-hidden sm:h-56">
                    <SmartImage src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex min-h-[180px] flex-col items-center px-6 py-6 text-center">
                    <h3 className="text-[20px] font-bold leading-tight text-neutral-900">{item.title}</h3>
                    <p className="mt-3 text-[15px] leading-7 text-neutral-600">{item.description}</p>
                    <div className="mt-auto pt-5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-neutral-900 shadow-sm ring-1 ring-neutral-200 transition group-hover:bg-neutral-900 group-hover:text-white">
                        <ArrowRight className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[radial-gradient(circle_at_top,rgba(244,63,94,0.08),transparent_20%),linear-gradient(180deg,#fffdfd_0%,#f8f3f4_100%)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold leading-tight text-neutral-900 sm:text-5xl">
              Get the estimate for your <span className="text-rose-500">Kitchen</span>
              <span className="mx-1 text-neutral-900">,</span>
              <span className="text-rose-500">Wardrobe</span>
              <span className="mx-1 text-neutral-900">,</span> Full Home
            </h2>
            <p className="mt-4 text-lg text-neutral-700">Use our interior price calculators to estimate modular kitchen cost, wardrobe pricing and full home interior budget for your project in Hassan and nearby areas.</p>
          </div>

          <div className="mt-10 hidden gap-0 md:flex md:items-start md:justify-center md:px-6 md:pb-6">
  {[
    { title: "Full Home Interior", description: "Know the estimate price for your full home interiors", image: heroSlides[3], link: `${toSlug("Home Interior Price Calculator")}?step=bhk`, accent: "from-rose-500 to-pink-500" },
    { title: "Kitchen", description: "Get an approximate costing for your kitchen interior.", image: heroSlides[0], link: `${toSlug("Kitchen Price Calculator")}?step=calculator`, accent: "from-orange-500 to-rose-500" },
    { title: "Wardrobe", description: "Our estimate for your dream wardrobe", image: heroSlides[1], link: `${toSlug("Wardrobe Price Calculator")}?step=calculator`, accent: "from-fuchsia-500 to-rose-500" },
  ].map((item, idx) => (
    <div
      key={item.title}
      className={`group relative w-[360px] shrink-0 ${idx !== 0 ? "-ml-16" : ""} ${idx === 1 ? "z-20" : "z-10"} transition-all duration-300 hover:z-30 hover:scale-[1.03]`}
    >
      <div className="overflow-hidden rounded-[32px] border border-white/70 bg-white/85 shadow-[0_24px_60px_rgba(15,23,42,0.12)] ring-1 ring-black/5 backdrop-blur-sm">
        <div className="relative h-56 overflow-hidden">
          <SmartImage src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-black/0 to-transparent" />
          <div className={`absolute left-5 top-5 rounded-full bg-gradient-to-r ${item.accent} px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-lg`}>Estimate</div>
          <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 shadow-md ring-1 ring-black/5 backdrop-blur">
            <span className="text-sm font-bold text-rose-500">₹</span>
          </div>
        </div>
        <div className="flex min-h-[240px] flex-col p-6">
          <h3 className="text-[28px] font-bold leading-[1.06] text-neutral-900">{item.title}</h3>
          <p className="mt-4 text-[15px] leading-7 text-neutral-600">{item.description}</p>
          <div className="mt-auto pt-6">
            <Link to={item.link} className={`inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r ${item.accent} px-6 py-4 text-base font-bold uppercase tracking-[0.05em] text-white shadow-[0_12px_28px_rgba(244,63,94,0.28)] transition duration-300 hover:-translate-y-0.5`}>
              Calculate
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  ))}
</div>

<div ref={mobilePriceSliderRef} className="mt-10 overflow-x-auto px-1 pb-2 md:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
  <div
    className="flex snap-x snap-mandatory gap-4 transition-transform duration-700 ease-out"
    style={{ transform: "none" }}
  >
    {[
      { title: "Full Home Interior", description: "Know the estimate price for your full home interiors", image: heroSlides[3], link: `${toSlug("Home Interior Price Calculator")}?step=bhk`, accent: "from-rose-500 to-pink-500" },
      { title: "Kitchen", description: "Get an approximate costing for your kitchen interior.", image: heroSlides[0], link: `${toSlug("Kitchen Price Calculator")}?step=calculator`, accent: "from-orange-500 to-rose-500" },
      { title: "Wardrobe", description: "Our estimate for your dream wardrobe", image: heroSlides[1], link: `${toSlug("Wardrobe Price Calculator")}?step=calculator`, accent: "from-fuchsia-500 to-rose-500" },
    ].map((item) => (
      <div key={item.title} className="group min-w-[300px] max-w-[300px] shrink-0 snap-center overflow-hidden rounded-[28px] border border-white/70 bg-white/85 shadow-[0_18px_48px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm transition duration-500 hover:-translate-y-1">
        <div className="relative h-48 overflow-hidden">
          <SmartImage src={item.image} alt={item.title} className="h-full w-full object-cover" />
          <div className={`absolute left-4 top-4 rounded-full bg-gradient-to-r ${item.accent} px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-lg`}>Estimate</div>
        </div>
        <div className="flex min-h-[210px] flex-col px-5 pb-5 pt-4">
          <h3 className="text-[24px] font-bold leading-[1.06] text-neutral-900">{item.title}</h3>
          <p className="mt-3 text-[14px] leading-6 text-neutral-600">{item.description}</p>
          <div className="mt-auto pt-5">
            <Link to={item.link} className={`inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r ${item.accent} px-5 py-3.5 text-sm font-bold uppercase tracking-[0.05em] text-white shadow-[0_10px_24px_rgba(244,63,94,0.24)]`}>
              Calculate
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    ))}
  </div>
  <div className="mt-4 flex justify-center gap-2">
    {[0, 1, 2].map((dot) => (
      <button
        key={dot}
        type="button"
        onClick={() => setMobilePriceIndex(dot)}
        aria-label={`Show price calculator ${dot + 1}`}
        className={`h-2 rounded-full transition-all ${mobilePriceIndex === dot ? "w-7 bg-rose-500" : "w-2 bg-rose-200"}`}
      />
    ))}
  </div>
</div>
</div>
</section>

      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(244,63,94,0.12),transparent_24%),linear-gradient(180deg,#fffefe_0%,#f7f2f3_100%)] py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-80px] top-10 h-56 w-56 rounded-full bg-rose-200/30 blur-3xl" />
          <div className="absolute right-[-60px] top-24 h-64 w-64 rounded-full bg-fuchsia-200/25 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-amber-100/30 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-3 text-rose-500">
              <Sparkles className="h-6 w-6" />
              <span className="text-2xl sm:text-3xl font-extrabold tracking-wide">Why Choose Us</span>
            </div>
            <h2 className="mt-5 text-2xl font-bold leading-tight text-neutral-900 sm:text-4xl">
              Built for <span className="bg-gradient-to-r from-rose-500 to-fuchsia-500 bg-clip-text text-transparent">luxury</span>, speed, and trust
            </h2>
            <p className="mt-4 text-neutral-600 sm:text-lg">We are trusted interior designers in Hassan for premium home interiors, home renovation, modular kitchen execution, wardrobe work, false ceiling design and space planning with reliable timelines.</p>
          </div>

          <div className="mt-10 overflow-x-auto pb-3 sm:mt-16 md:overflow-hidden">
            <div className="flex gap-4 transition-transform duration-700 ease-out md:gap-8" style={{ transform: `translateX(calc(50vw - 123px - ${whyChooseIndex * 262}px))` }}>
              {[...whyChooseCards, ...whyChooseCards].map((item, index) => {
                const Icon = item.icon;
                const value = Math.round((item.target * whyStatsProgress) / 100);
                return (
                  <div key={`${item.title}-${index}`} className="group relative min-w-[246px] overflow-hidden sm:min-w-[268px] rounded-[34px] border border-white/80 bg-white/75 p-6 text-center shadow-[0_20px_56px_rgba(15,23,42,0.09)] ring-1 ring-black/5 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_70px_rgba(15,23,42,0.14)]">
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-rose-300/80 to-transparent opacity-0 transition group-hover:opacity-100" />
                    <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${item.tint} text-white shadow-[0_12px_28px_rgba(0,0,0,0.14)] transition duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <div className="mt-5 text-4xl font-extrabold tracking-tight text-neutral-900">{value}{item.suffix}</div>
                    <div className="mt-2 text-lg font-bold text-neutral-900">{item.title}</div>
                    <p className="mt-3 text-sm leading-6 text-neutral-600">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#f7f2f3_0%,#f1ebec_100%)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_14px_40px_rgba(15,23,42,0.08)] ring-1 ring-black/5">
            <div className="grid md:grid-cols-[1.05fr_1.45fr] md:items-stretch">
              <div className="relative overflow-hidden bg-[#4d2d4c] px-8 py-10 text-white sm:px-10 sm:py-12 md:rounded-r-[140px]">
                <div className="relative z-10 max-w-md">
                  <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
                    Come, see endless designs at our <span className="text-rose-400">Experience Centre</span>
                  </h2>
                  <p className="mt-5 text-base text-white/80 sm:text-lg">
                    Walk into our centre and explore materials, finishes, and layouts before starting your dream project.
                  </p>
                  <Link
                    to="/get-quote"
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-rose-500 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-rose-600"
                  >
                    Find one near you
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="pointer-events-none absolute inset-y-0 right-[-70px] hidden w-40 rounded-l-full bg-[#4d2d4c] md:block" />
              </div>

              <div className="relative min-h-[260px] overflow-hidden bg-stone-200">
                <SmartImage
                  src={imageLibrary.brand.experienceCentre}
                  alt="Experience centre interior"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#fffdfd_0%,#f7f1f2_100%)] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr]">
          <div className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-500">About AMJ Consterior Solutions</div>
            <h2 className="mt-3 text-3xl font-bold text-neutral-900">Trusted interior designers in Alur and Hassan district</h2>
            <div className="mt-5 space-y-4 text-neutral-600 leading-7">
              <p>AMJ Consterior Solutions offers premium home interiors, renovation work, modular kitchens, wardrobes, TV unit design, bathroom vanity concepts, false ceiling work and complete project execution for residential and commercial spaces.</p>
              <p>Based in Alur, we serve clients across Hassan district and nearby Karnataka regions with elegant design, quality materials, transparent communication and practical space planning tailored to real family needs.</p>
            </div>
          </div>
          <div className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Our Services</div>
            <h2 className="mt-3 text-3xl font-bold text-neutral-900">Complete interior and renovation services</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Modular Kitchen Design","Wardrobe Design","TV Unit & Wall Panels","False Ceiling Work","Bedroom Interiors","Bathroom Vanity Units","Home Renovation","Roofing & Structural Work"].map((service) => (
                <div key={service} className="rounded-2xl bg-stone-50 px-4 py-3 text-neutral-700 ring-1 ring-neutral-200">{service}</div>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6">
          <div className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-600">Areas We Serve</div>
            <h2 className="mt-3 text-3xl font-bold text-neutral-900">Interior services near you</h2>
            <p className="mt-4 max-w-4xl text-neutral-600 leading-7">We provide interior design and renovation services in Alur, Hassan, Belur, Sakleshpur, Arkalgud, Channarayapatna, Holenarasipura, Chikmagalur and Bengaluru depending on project scope and execution requirements.</p>
            <div className="mt-5 flex flex-wrap gap-3 text-sm font-medium text-neutral-700">
              {["Alur","Hassan","Belur","Sakleshpur","Arkalgud","Channarayapatna","Holenarasipura","Chikmagalur","Bengaluru"].map((place) => (
                <span key={place} className="rounded-full bg-stone-50 px-4 py-2 ring-1 ring-neutral-200">{place}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[radial-gradient(circle_at_top,rgba(244,63,94,0.12),transparent_18%),linear-gradient(180deg,#0f1115_0%,#090a0d_100%)] px-4 py-14 text-white sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-start">
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">Let’s build your space</div>
              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Start Your Project Today</h2>
              <p className="mt-4 max-w-xl text-white/75">Tell us your design goals and our team will help you with the right interiors, pricing direction, and execution plan.</p>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/92 p-5 text-neutral-900 shadow-[0_28px_70px_rgba(0,0,0,0.28)] ring-1 ring-neutral-200 backdrop-blur-xl sm:p-8 md:rounded-[40px] md:p-12">
              <div className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">Get estimate</div>
              <h3 className="mt-2 text-2xl font-bold">Talk to our design experts</h3>
              <div className="mt-5 grid gap-4">
                <input value={homeLeadForm.name} onChange={(e) => updateHomeLeadForm("name", e.target.value)} className="rounded-2xl border border-neutral-300 px-4 py-3 outline-none" placeholder="Full Name *" />
                <input value={homeLeadForm.phone} onChange={(e) => updateHomeLeadForm("phone", e.target.value)} inputMode="numeric" maxLength={10} className="rounded-2xl border border-neutral-300 px-4 py-3 outline-none" placeholder="Phone Number *" />
                <input value={homeLeadForm.city} onChange={(e) => updateHomeLeadForm("city", e.target.value)} className="rounded-2xl border border-neutral-300 px-4 py-3 outline-none" placeholder="City *" />
                <textarea value={homeLeadForm.requirement} onChange={(e) => updateHomeLeadForm("requirement", e.target.value)} className="min-h-[110px] rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none sm:text-base" placeholder="Tell us what you need" />
                <button type="button" onClick={submitHomeLead} disabled={homeLeadStatus === "saving"} className="rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60 sm:text-base">{homeLeadStatus === "saving" ? "Saving..." : "Get Free Quote"}</button>
                {homeLeadStatus === "done" && <div className="text-sm font-medium text-emerald-600">Lead saved successfully.</div>}
                {homeLeadError && <div className="text-sm font-medium text-rose-600">{homeLeadError}</div>}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden bg-[linear-gradient(180deg,#050608_0%,#0a0c10_100%)] text-white">
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.24)] backdrop-blur-sm sm:rounded-[34px] sm:p-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            <div>
              <div className="text-lg font-bold text-white">Quick Links</div>
              <ul className="mt-5 space-y-3 text-sm text-white/65">
                <li>
                  <Link to="/" className="group inline-flex items-center gap-2 transition hover:text-white">
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/get-quote" className="group inline-flex items-center gap-2 transition hover:text-white">
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    Get Quote
                  </Link>
                </li>
                <li>
                  <Link to={toSlug("Home Interior Price Calculator")} className="group inline-flex items-center gap-2 transition hover:text-white">
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    Home Calculator
                  </Link>
                </li>
                <li>
                  <Link to={toSlug("Kitchen Price Calculator")} className="group inline-flex items-center gap-2 transition hover:text-white">
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    Kitchen Calculator
                  </Link>
                </li>
                <li>
                  <Link to={toSlug("Wardrobe Price Calculator")} className="group inline-flex items-center gap-2 transition hover:text-white">
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    Wardrobe Calculator
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-lg font-bold text-white">Services</div>
              <ul className="mt-5 flex flex-col items-start gap-3 text-sm text-white/65">
                <li className="group flex w-full items-center gap-2 transition hover:text-white">
                  <BadgeCheck className="h-4 w-4 shrink-0 transition group-hover:scale-110" />
                  <span>Full Home Interiors</span>
                </li>
                <li className="group flex w-full items-center gap-2 transition hover:text-white">
                  <BadgeCheck className="h-4 w-4 shrink-0 transition group-hover:scale-110" />
                  <span>Modular Kitchen</span>
                </li>
                <li className="group flex w-full items-center gap-2 transition hover:text-white">
                  <BadgeCheck className="h-4 w-4 shrink-0 transition group-hover:scale-110" />
                  <span>Wardrobe Design</span>
                </li>
                <li className="group flex w-full items-center gap-2 transition hover:text-white">
                  <BadgeCheck className="h-4 w-4 shrink-0 transition group-hover:scale-110" />
                  <span>Renovation Work</span>
                </li>
                <li className="group flex w-full items-center gap-2 transition hover:text-white">
                  <BadgeCheck className="h-4 w-4 shrink-0 transition group-hover:scale-110" />
                  <span>Custom Furniture</span>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-lg font-bold text-white">Contact</div>
              <div className="mt-5 space-y-4 text-sm text-white/65">
                <div className="group flex items-start gap-3 transition hover:text-white">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 transition group-hover:scale-110" />
                  <div>
                    1st & 2nd Floor,<br/>
                    Annajigowda Complex,<br/>
                    B. M Road, Alur,<br/>
                    Hassan – 573213
                  </div>
                </div>
                <div className="space-y-2">
                  <a href="tel:+919886626385" className="group flex items-center gap-3 transition hover:text-white">
                    <Phone className="h-4 w-4 shrink-0 transition group-hover:scale-110" />
                    <span>+91 98866 26385</span>
                  </a>
                  <a href="tel:+919632078818" className="group flex items-center gap-3 transition hover:text-white">
                    <Phone className="h-4 w-4 shrink-0 transition group-hover:scale-110" />
                    <span>+91 96320 78818</span>
                  </a>
                  <a href="tel:+919611278818" className="group flex items-center gap-3 transition hover:text-white">
                    <Phone className="h-4 w-4 shrink-0 transition group-hover:scale-110" />
                    <span>+91 96112 78818</span>
                  </a>
                </div>
                <div>
                  <a href={`mailto:${SALES_EMAIL}`} className="group inline-flex items-center gap-3 transition hover:text-white">
                    <Mail className="h-4 w-4 shrink-0 transition group-hover:scale-110" />
                    <span>{SALES_EMAIL}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          </div>

          <div className="mt-12 border-t border-white/10 pt-6 text-sm text-white/45 text-center">
            © {new Date().getFullYear()} AMJ Consterior. All rights reserved. Interior designers in Hassan • Home renovation in Alur • Modular kitchen and wardrobe experts in Karnataka.
            <Link className="ml-3 underline" to="/privacy-policy">Privacy notice</Link>
          </div>
        </div>
      </footer>
    </>
  );
}

function QuoteLeadPage() {
  const [quoteStage, setQuoteStage] = useState<"form" | "result">("form");
  const [isSubmittingQuote, setIsSubmittingQuote] = useState(false);
  const [quoteError, setQuoteError] = useState("");
  const [submittedQuote, setSubmittedQuote] = useState<Record<string, unknown> | null>(null);
  const [quoteForm, setQuoteForm] = useState({ name: "", email: "", phone: "", city: "", requirement: "", whatsappUpdates: true });

  const updateQuoteForm = (key: string, value: string | boolean) => setQuoteForm((prev) => ({ ...prev, [key]: key === "phone" && typeof value === "string" ? cleanPhone(value) : value }));

  const submitGeneralQuote = async () => {
    if (!quoteForm.name || !quoteForm.phone || !quoteForm.city) {
      setQuoteError("Please fill all required fields (Name, Phone, City)");
      return;
    }

    if (!hasValidPhone(quoteForm.phone)) {
      setQuoteError("Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9");
      return;
    }
    setIsSubmittingQuote(true);
    setQuoteError("");
    try {
      const payload = {
        source: "Header Get Quote",
        stage: "lead_form",
        ...quoteForm,
        whatsappUpdates: quoteForm.whatsappUpdates ? "Yes" : "No",
        submittedAt: new Date().toISOString(),
      };
      await submitLeadToDestinations(payload);
      setSubmittedQuote(payload);
      setQuoteForm({ name: "", email: "", phone: "", city: "", requirement: "", whatsappUpdates: true });
      setQuoteStage("result");
    } catch {
      setQuoteError("Could not save details. Please try again.");
    } finally {
      setIsSubmittingQuote(false);
    }
  };

  return (
    <div className="min-h-[80vh] bg-stone-100 py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-[28px] bg-white shadow-xl ring-1 ring-neutral-200 md:rounded-[36px]">
          <div className="border-b border-neutral-200 px-8 py-6 md:px-12">
            <div className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">Free Quote Request</div>
            <h1 className="mt-3 text-3xl font-bold text-neutral-900 md:text-5xl">{quoteStage === "form" ? "Tell us about your project" : "Your consultation request is ready"}</h1>
            <p className="mt-3 max-w-2xl text-neutral-600">Tell us what you need. Our team will contact you to discuss your project and arrange a consultation.</p>
          </div>

          {quoteStage === "form" ? (
            <>
              <div className="px-8 py-10 md:px-12">
                <div className="mx-auto max-w-xl space-y-5">
                  <input value={quoteForm.name} onChange={(e) => updateQuoteForm("name", e.target.value)} className="w-full rounded-2xl border border-neutral-300 px-5 py-4 outline-none" aria-label="Name" placeholder="Name *" />
                  <input value={quoteForm.email} onChange={(e) => updateQuoteForm("email", e.target.value)} className="w-full rounded-2xl border border-neutral-300 px-5 py-4 outline-none" aria-label="Email ID" placeholder="Email ID" />
                  <div className="flex items-center gap-3 rounded-2xl border border-neutral-300 px-5 py-4">
                    <span className="text-xl">🇮🇳</span>
                    <input value={quoteForm.phone} onChange={(e) => updateQuoteForm("phone", e.target.value)} inputMode="numeric" maxLength={10} className="w-full outline-none" aria-label="WhatsApp number" placeholder="WhatsApp number *" />
                  </div>
                  <input list="lead-city-options" value={quoteForm.city} onChange={(e) => updateQuoteForm("city", e.target.value)} className="w-full rounded-2xl border border-neutral-300 px-5 py-4 outline-none" aria-label="Enter your city" placeholder="Enter your city *" />
                  <datalist id="lead-city-options">
                    <option value="Bengaluru" />
                    <option value="Hyderabad" />
                    <option value="Chennai" />
                    <option value="Mumbai" />
                    <option value="Pune" />
                    <option value="Mysuru" />
                  </datalist>
                  <textarea value={quoteForm.requirement} onChange={(e) => updateQuoteForm("requirement", e.target.value)} className="min-h-[120px] w-full rounded-2xl border border-neutral-300 px-5 py-4 outline-none" aria-label="Tell us what you need: interiors, construction, renovation, kitchen, wardrobe, etc." placeholder="Tell us what you need: interiors, construction, renovation, kitchen, wardrobe, etc." />
                  <label className="flex items-center gap-3 text-sm text-neutral-700">
                    <input type="checkbox" checked={quoteForm.whatsappUpdates} onChange={(e) => updateQuoteForm("whatsappUpdates", e.target.checked)} className="h-4 w-4 accent-rose-500" />
                    <span>Send me updates on WhatsApp</span>
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end border-t border-neutral-200 px-8 py-6 md:px-12">
                <button type="button" onClick={submitGeneralQuote} disabled={isSubmittingQuote} className="rounded-full bg-rose-500 px-10 py-4 font-bold text-white hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-60">
                  {isSubmittingQuote ? "SUBMITTING..." : "SUBMIT REQUEST"}
                </button>
              </div>
              {quoteError && <div className="px-8 pb-8 text-sm font-medium text-rose-600 md:px-12">{quoteError}</div>}
            </>
          ) : (
            <>
              <div className="px-8 py-10 md:px-12">
                <div className="mx-auto max-w-2xl space-y-6">
                  <div className="rounded-[32px] bg-gradient-to-r from-rose-500 to-pink-500 p-8 text-white shadow-lg">
                    <div className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">Request Confirmed</div>
                    <div className="mt-4 text-4xl font-extrabold md:text-5xl">We’ll contact you soon</div>
                    <p className="mt-4 max-w-xl text-white/90">Your details are captured. Our team will connect with you for a detailed consultation and customised quote.</p>
                  </div>
                  <div className="rounded-3xl bg-stone-50 p-6 ring-1 ring-neutral-200">
                    <h3 className="text-2xl font-bold text-neutral-900">Submitted Details</h3>
                    <div className="mt-4 space-y-2 text-neutral-700">
                      <div><span className="font-semibold">Name:</span> {String(submittedQuote?.name || "Not specified")}</div>
                      <div><span className="font-semibold">Email:</span> {String(submittedQuote?.email || "Not specified")}</div>
                      <div><span className="font-semibold">Phone:</span> {String(submittedQuote?.phone || "Not specified")}</div>
                      <div><span className="font-semibold">City:</span> {String(submittedQuote?.city || "Not specified")}</div>
                      <div><span className="font-semibold">Requirement:</span> {String(submittedQuote?.requirement || "Not specified")}</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-neutral-200 px-8 py-6 md:px-12">
                <button type="button" onClick={() => setQuoteStage("form")} className="font-semibold text-rose-500">BACK</button>
                <button type="button" onClick={() => { setSubmittedQuote(null); setQuoteStage("form"); }} className="rounded-full bg-neutral-900 px-10 py-4 font-bold text-white">EDIT DETAILS</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

type SubPageProps = { title: string; group: string; intro: string; color: string };

function SubPage({ title, group, intro, color }: SubPageProps) {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const calculatorStep = searchParams.get("step") || "landing";
  const isCalculatorPage = group === "Price Calculators";
  const isHomeInteriorCalculator = title === "Home Interior Price Calculator";
  const isKitchenCalculator = title === "Kitchen Price Calculator";
  const isWardrobeCalculator = title === "Wardrobe Price Calculator";

  const [selectedBhk, setSelectedBhk] = useState("2 BHK");
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedPackage, setSelectedPackage] = useState("Premium (₹₹₹)");
  const [quoteStage, setQuoteStage] = useState<"form" | "result">("form");
  const [isSubmittingQuote, setIsSubmittingQuote] = useState(false);
  const [quoteError, setQuoteError] = useState("");
  const [submittedQuote, setSubmittedQuote] = useState<Record<string, unknown> | null>(null);
  const [roomCounts, setRoomCounts] = useState({ "Living Room": 1, Kitchen: 1, Bedroom: 1, Bathroom: 1, Dining: 1, Wardrobe: 1 });
  const [quoteForm, setQuoteForm] = useState({ name: "", email: "", phone: "", city: "", whatsappUpdates: true });
  const [calculatorValues, setCalculatorValues] = useState({
    kitchenShape: "L-shaped",
    kitchenA: 8,
    kitchenB: 8,
    kitchenC: 8,
    kitchenSize: 80,
    wardrobeType: "Sliding",
    wardrobeWidth: 6,
    wardrobeHeight: 7,
  });
  const [franchiseForm, setFranchiseForm] = useState({ name: "", phone: "", city: "", investment: "", experience: "", message: "" });
  const [franchiseStatus, setFranchiseStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [franchiseError, setFranchiseError] = useState("");
  const [contactForm, setContactForm] = useState({ name: "", phone: "", city: "", service: "", requirement: "" });
  const [contactStatus, setContactStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [contactError, setContactError] = useState("");

  useEffect(() => {
    if (isCalculatorPage) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setQuoteError("");
    }
  }, [calculatorStep, isCalculatorPage]);

  const updateCalculatorValue = (key: string, value: string | number) => setCalculatorValues((prev) => ({ ...prev, [key]: value }));
  const updateFranchiseForm = (key: string, value: string) => setFranchiseForm((prev) => ({ ...prev, [key]: key === "phone" ? cleanPhone(value) : value }));
  const updateContactForm = (key: string, value: string) => setContactForm((prev) => ({ ...prev, [key]: key === "phone" ? cleanPhone(value) : value }));
  const updateQuoteForm = (key: string, value: string | boolean) => setQuoteForm((prev) => ({ ...prev, [key]: key === "phone" && typeof value === "string" ? cleanPhone(value) : value }));
  const updateRoomCount = (room: keyof typeof roomCounts, delta: number) => setRoomCounts((prev) => ({ ...prev, [room]: Math.max(0, prev[room] + delta) }));

  const totalSelectedRooms = useMemo(() => Object.values(roomCounts).reduce((sum, value) => sum + value, 0), [roomCounts]);

  // Room-wise pricing by package (Dynamic)
  const roomRateMap: Record<string, Record<string, number>> = {
    "Living Room": {
      "Essentials (₹₹)": 80000,
      "Premium (₹₹₹)": 100000,
      "Luxe (₹₹₹₹)": 140000,
    },
    Kitchen: {
      "Essentials (₹₹)": 120000,
      "Premium (₹₹₹)": 150000,
      "Luxe (₹₹₹₹)": 200000,
    },
    Bedroom: {
      "Essentials (₹₹)": 70000,
      "Premium (₹₹₹)": 100000,
      "Luxe (₹₹₹₹)": 140000,
    },
    Bathroom: {
      "Essentials (₹₹)": 30000,
      "Premium (₹₹₹)": 40000,
      "Luxe (₹₹₹₹)": 60000,
    },
    Dining: {
      "Essentials (₹₹)": 50000,
      "Premium (₹₹₹)": 60000,
      "Luxe (₹₹₹₹)": 90000,
    },
    Wardrobe: {
      "Essentials (₹₹)": 60000,
      "Premium (₹₹₹)": 80000,
      "Luxe (₹₹₹₹)": 110000,
    },
  };

  const estimatedBaseBudget = useMemo(() => {
    let total = 0;

    Object.keys(roomCounts).forEach((room) => {
      const count = roomCounts[room as keyof typeof roomCounts];
      const rate = roomRateMap[room]?.[selectedPackage] || 0;
      total += count * rate;
    });

    return total;
  }, [roomCounts, selectedPackage]);

  const packageMultiplierMap: Record<string, number> = { "Essentials (₹₹)": 1, "Premium (₹₹₹)": 1.28, "Luxe (₹₹₹₹)": 1.65 };
  const estimatedFinalBudget = Math.round(estimatedBaseBudget * (packageMultiplierMap[selectedPackage] || 1));
  const estimatedBudgetMin = Math.round(estimatedFinalBudget * 0.92);
  const estimatedBudgetMax = Math.round(estimatedFinalBudget * 1.12);

  const kitchenMeasuredArea = (() => {
    if (calculatorValues.kitchenShape === "Straight") return Math.max(calculatorValues.kitchenA * 4, calculatorValues.kitchenSize);
    if (calculatorValues.kitchenShape === "U-shaped") return Math.max(calculatorValues.kitchenA * 4 + calculatorValues.kitchenB * 4 + calculatorValues.kitchenC * 4, calculatorValues.kitchenSize);
    return Math.max(calculatorValues.kitchenA * calculatorValues.kitchenB, calculatorValues.kitchenSize);
  })();
  // Updated Kitchen Pricing (User Defined)
  const kitchenRateMap: Record<string, number> = {
    "Essentials (₹₹)": 1300,
    "Premium (₹₹₹)": 1400,
    "Luxe (₹₹₹₹)": 2000,
  };

  const kitchenEstimatedFinalBudget = Math.round(
    kitchenMeasuredArea * (kitchenRateMap[selectedPackage] || 1400)
  );

  // Reduced variation for more accurate pricing
  const kitchenEstimatedBudgetMin = Math.round(kitchenEstimatedFinalBudget * 0.97);
  const kitchenEstimatedBudgetMax = Math.round(kitchenEstimatedFinalBudget * 1.03);

  // Updated Wardrobe Pricing (User Defined)
  const wardrobeMeasuredArea = Math.max(calculatorValues.wardrobeWidth * calculatorValues.wardrobeHeight, 20);

  const wardrobeRateMap: Record<string, number> = {
    Sliding: 1200,
    Swing: 1300,
  };

  const wardrobeEstimatedFinalBudget = Math.round(
    wardrobeMeasuredArea * (wardrobeRateMap[calculatorValues.wardrobeType] || 1200)
  );

  const wardrobeEstimatedBudgetMin = Math.round(wardrobeEstimatedFinalBudget * 0.92);
  const wardrobeEstimatedBudgetMax = Math.round(wardrobeEstimatedFinalBudget * 1.12);

  const submitCalculatorQuote = async () => {
    if (!quoteForm.name || !quoteForm.phone || !quoteForm.city) {
      setQuoteError("Please fill all required fields (Name, Phone, City)");
      return;
    }

    if (!hasValidPhone(quoteForm.phone)) {
      setQuoteError("Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9");
      return;
    }

    setIsSubmittingQuote(true);
    setQuoteError("");
    try {
      const payload = {
        source: title,
        stage: "final_quote",
        ...quoteForm,
        whatsappUpdates: quoteForm.whatsappUpdates ? "Yes" : "No",
        bhk: isHomeInteriorCalculator ? selectedBhk : "",
        size: isHomeInteriorCalculator ? selectedSize || "Not selected" : "",
        package: selectedPackage,
        roomsSelected: isHomeInteriorCalculator ? totalSelectedRooms : "",
        kitchenShape: isKitchenCalculator ? calculatorValues.kitchenShape : "",
        kitchenA: isKitchenCalculator ? calculatorValues.kitchenA : "",
        kitchenB: isKitchenCalculator ? calculatorValues.kitchenB : "",
        kitchenC: isKitchenCalculator ? calculatorValues.kitchenC : "",
        kitchenArea: isKitchenCalculator ? kitchenMeasuredArea : "",
        wardrobeType: isWardrobeCalculator ? calculatorValues.wardrobeType : "",
        wardrobeWidth: isWardrobeCalculator ? calculatorValues.wardrobeWidth : "",
        wardrobeHeight: isWardrobeCalculator ? calculatorValues.wardrobeHeight : "",
        budgetMin: isKitchenCalculator ? kitchenEstimatedBudgetMin : isWardrobeCalculator ? wardrobeEstimatedBudgetMin : estimatedBudgetMin,
        budgetMax: isKitchenCalculator ? kitchenEstimatedBudgetMax : isWardrobeCalculator ? wardrobeEstimatedBudgetMax : estimatedBudgetMax,
        submittedAt: new Date().toISOString(),
      };
      await submitLeadToDestinations(payload);
      setSubmittedQuote(payload);
      setQuoteForm({ name: "", email: "", phone: "", city: "", whatsappUpdates: true });
      setQuoteStage("result");
    } catch {
      setQuoteError("Could not save details. Please try again.");
    } finally {
      setIsSubmittingQuote(false);
    }
  };

  const submitFranchiseLead = async () => {
    if (!franchiseForm.name || !franchiseForm.phone || !franchiseForm.city) {
      setFranchiseError("Please fill Name, Phone and City.");
      setFranchiseStatus("error");
      return;
    }

    if (!hasValidPhone(franchiseForm.phone)) {
      setFranchiseError("Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.");
      setFranchiseStatus("error");
      return;
    }

    setFranchiseStatus("saving");
    setFranchiseError("");

    try {
      await submitLeadToDestinations({
        source: "Own a Franchise",
        stage: "franchise_lead",
        name: franchiseForm.name,
        phone: franchiseForm.phone,
        city: franchiseForm.city,
        investment: franchiseForm.investment,
        experience: franchiseForm.experience,
        message: franchiseForm.message,
        submittedAt: new Date().toISOString(),
      });
      setFranchiseStatus("done");
      setFranchiseForm({ name: "", phone: "", city: "", investment: "", experience: "", message: "" });
    } catch {
      setFranchiseStatus("error");
      setFranchiseError("Could not submit franchise enquiry. Please try again.");
    }
  };

  const submitContactLead = async () => {
    if (!contactForm.name || !contactForm.phone || !contactForm.city) {
      setContactError("Please fill Name, Phone and City.");
      setContactStatus("error");
      return;
    }

    if (!hasValidPhone(contactForm.phone)) {
      setContactError("Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.");
      setContactStatus("error");
      return;
    }

    setContactStatus("saving");
    setContactError("");

    try {
      await submitLeadToDestinations({
        source: "Contact Us",
        stage: "contact_lead",
        name: contactForm.name,
        phone: contactForm.phone,
        city: contactForm.city,
        service: contactForm.service,
        requirement: contactForm.requirement,
        submittedAt: new Date().toISOString(),
      });
      setContactStatus("done");
      setContactForm({ name: "", phone: "", city: "", service: "", requirement: "" });
    } catch {
      setContactStatus("error");
      setContactError("Could not send enquiry. Please try again.");
    }
  };

  const quoteFormBlock = (
    <>
      <div className="px-5 py-8 sm:px-8 md:px-12">
        <div className="mx-auto max-w-xl space-y-5">
          <input value={quoteForm.name} onChange={(e) => updateQuoteForm("name", e.target.value)} className="w-full rounded-2xl border border-neutral-300 px-5 py-4 outline-none" aria-label="Name" placeholder="Name *" />
          <input value={quoteForm.email} onChange={(e) => updateQuoteForm("email", e.target.value)} className="w-full rounded-2xl border border-neutral-300 px-5 py-4 outline-none" aria-label="Email ID" placeholder="Email ID" />
          <div className="flex items-center gap-3 rounded-2xl border border-neutral-300 px-5 py-4">
            <span className="text-xl">🇮🇳</span>
            <input value={quoteForm.phone} onChange={(e) => updateQuoteForm("phone", e.target.value)} inputMode="numeric" maxLength={10} className="w-full outline-none" aria-label="WhatsApp number" placeholder="WhatsApp number *" />
          </div>
          <label className="flex items-center gap-3 text-sm text-neutral-700">
            <input type="checkbox" checked={quoteForm.whatsappUpdates} onChange={(e) => updateQuoteForm("whatsappUpdates", e.target.checked)} className="h-4 w-4 accent-rose-500" />
            <span>Send me updates on WhatsApp</span>
          </label>
          <div className="space-y-3">
            <input list="city-options" value={quoteForm.city} onChange={(e) => updateQuoteForm("city", e.target.value)} className="w-full rounded-2xl border border-neutral-300 px-5 py-4 outline-none" aria-label="Enter your city" placeholder="Enter your city *" />
            <datalist id="city-options">
              <option value="Bengaluru" />
              <option value="Hyderabad" />
              <option value="Chennai" />
              <option value="Mumbai" />
              <option value="Pune" />
              <option value="Mysuru" />
            </datalist>
          </div>
        </div>
      </div>
    </>
  );

  const packages = [
    { name: "Essentials (₹₹)", desc: "A range of essential interior solutions perfect for everyday needs.", points: ["Affordable pricing", "Convenient designs", "Basic accessories"], image: imageLibrary.calculators.packageEssential },
    { name: "Premium (₹₹₹)", desc: "Superior solutions that elevate your home aesthetics.", points: ["Mid-range pricing", "Premium designs", "Wide range of accessories"], image: imageLibrary.calculators.packagePremium },
    { name: "Luxe (₹₹₹₹)", desc: "High-end solutions for the ultimate luxury experience.", points: ["Elite pricing", "Lavish designs", "Extensive accessories"], image: imageLibrary.calculators.packageLuxe },
  ];

  if (isHomeInteriorCalculator && calculatorStep === "landing") {
    return (
      <LandingHero titleTop="Estimate Your" titleMain="Home Interior" titleBottom="Cost in Seconds" image={imageLibrary.calculators.homeInterior} nextLink={`${toSlug(title)}?step=bhk`} features={["Custom Budget Estimate", "Premium Finish Options", "Free Expert Consultation"]} />
    );
  }

  if (isKitchenCalculator && calculatorStep === "landing") {
    return (
      <LandingHero titleTop="Estimate Your" titleMain="Kitchen Interior" titleBottom="Cost in Seconds" image={imageLibrary.calculators.kitchen} nextLink={`${toSlug(title)}?step=calculator`} features={["Kitchen Budget Estimate", "Material & Finish Options", "Free Expert Consultation"]} />
    );
  }

  if (isWardrobeCalculator && calculatorStep === "landing") {
    return (
      <LandingHero titleTop="Estimate Your" titleMain="Wardrobe Interior" titleBottom="Cost in Seconds" image={imageLibrary.calculators.wardrobe} nextLink={`${toSlug(title)}?step=calculator`} features={["Wardrobe Budget Estimate", "Finish & Storage Options", "Free Expert Consultation"]} />
    );
  }

  if (isHomeInteriorCalculator && calculatorStep === "bhk") {
    const bhkOptions = ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "5 BHK+"];
    return (
      <CalculatorShell step="1/4" label="Home Interior Price Calculator" titleText="Select your BHK type">
        <p className="mt-3 text-sm text-neutral-600 md:text-base">Choose the home size that matches your project to get a more relevant estimate.</p>
        <button className="mt-3 text-xs font-semibold text-cyan-700 underline underline-offset-4">To know more, click here</button>
        <div className="mt-6 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-5">
          {bhkOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => { setSelectedBhk(option); setSelectedSize(null); }}
              className={`rounded-lg border px-2.5 py-2.5 text-center text-sm font-semibold transition sm:px-3 sm:py-3 sm:text-base ${selectedBhk === option ? "border-cyan-600 bg-cyan-50 text-cyan-700 ring-2 ring-cyan-200" : "border-neutral-200 bg-white text-neutral-800 hover:border-cyan-400"}`}
            >
              {option}
            </button>
          ))}
        </div>
        {(selectedBhk === "2 BHK" || selectedBhk === "3 BHK" || selectedBhk === "4 BHK") && (
          <div className="mt-6">
            <h3 className="text-base font-semibold text-neutral-900 sm:text-lg">Select size</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {(selectedBhk === "2 BHK" ? [["Small", "Below 800 sq ft"], ["Large", "Above 800 sq ft"]] : selectedBhk === "3 BHK" ? [["Small", "Below 1200 sq ft"], ["Large", "Above 1200 sq ft"]] : [["Small", "Below 1800 sq ft"], ["Large", "Above 1800 sq ft"]]).map(([name, desc]) => (
                <button key={name} type="button" onClick={() => setSelectedSize(name)} className={`rounded-md border p-3 text-left sm:p-4 ${selectedSize === name ? "border-cyan-600 bg-cyan-50 ring-2 ring-cyan-200" : "border-neutral-200 bg-white hover:border-cyan-400"}`}>
                  <div className="font-semibold text-xs sm:text-sm">{name}</div>
                  <div className="text-[11px] text-neutral-600 sm:text-xs">{desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="mt-5 rounded-lg bg-stone-50 p-3 ring-1 ring-neutral-200 sm:p-4">
          <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-500">Selected Home Type</div>
          <div className="mt-1 text-lg font-semibold text-neutral-900 sm:text-xl">{selectedBhk}{selectedSize ? ` • ${selectedSize}` : ""}</div>
          <p className="mt-1 text-[11px] text-neutral-600 sm:text-xs">This selection can be used in the next calculator step to estimate room-wise interior cost.</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={toSlug(title)} className="rounded-2xl border border-neutral-300 px-6 py-3 font-semibold text-neutral-800">Back</Link>
          <Link to={`${toSlug(title)}?step=rooms`} className="rounded-2xl bg-neutral-900 px-6 py-3 font-semibold text-white">Continue</Link>
        </div>
      </CalculatorShell>
    );
  }

  if (isHomeInteriorCalculator && calculatorStep === "rooms") {
    const rooms = Object.keys(roomCounts) as Array<keyof typeof roomCounts>;
    return (
      <CalculatorShell step="2/4" label="Step 2 of 4" titleText="Select the rooms you'd like us to design">
        <button className="mt-3 text-xs font-semibold text-cyan-700 underline underline-offset-4">To know more, click here</button>
        <div className="mt-6 space-y-3">
          {rooms.map((room) => {
            const rate = roomRateMap[room]?.[selectedPackage] || 0;
            const totalRoomPrice = rate * roomCounts[room];
            return (
            <div key={room} className="flex flex-col gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-3 shadow-sm sm:px-5 sm:py-3.5">
              <div className="flex items-center justify-between">
                <div className="text-base font-medium text-neutral-900 sm:text-[17px]">{room}</div>
                <div className="flex items-center gap-3 sm:gap-4">
                  <button type="button" onClick={() => updateRoomCount(room, -1)} className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-400 text-xl font-bold text-white hover:bg-rose-500 sm:h-10 sm:w-10 sm:text-2xl">−</button>
                  <span className="min-w-[18px] text-center text-lg font-bold text-neutral-800 sm:min-w-[20px] sm:text-xl">{roomCounts[room]}</span>
                  <button type="button" onClick={() => updateRoomCount(room, 1)} className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-300 text-xl font-bold text-white hover:bg-rose-400 sm:h-10 sm:w-10 sm:text-2xl">+</button>
                </div>
              </div>
              <div className="flex justify-between text-xs text-neutral-500">
                <span>₹{rate.toLocaleString("en-IN")} per room</span>
                <span className="font-semibold text-neutral-700">₹{totalRoomPrice.toLocaleString("en-IN")}</span>
              </div>
            </div>
            );
          })}
        </div>
        <div className="mt-6 rounded-xl bg-stone-50 p-4 ring-1 ring-neutral-200 sm:p-5">
          <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-500">Current Selection</div>
          <div className="mt-1 text-lg font-semibold text-neutral-900 sm:text-xl">{selectedBhk}{selectedSize ? ` • ${selectedSize}` : ""}</div>
          <p className="mt-1 text-[11px] text-neutral-600 sm:text-xs">Total selected design spaces: {totalSelectedRooms}</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={`${toSlug(title)}?step=bhk`} className="font-semibold text-rose-500">BACK</Link>
          <Link to={`${toSlug(title)}?step=package`} className="rounded-full bg-rose-500 px-10 py-4 font-bold text-white hover:bg-rose-600">NEXT</Link>
        </div>
      </CalculatorShell>
    );
  }

  if (isHomeInteriorCalculator && calculatorStep === "package") {
    return <PackageStep title={title} step="3/4" packages={packages} selectedPackage={selectedPackage} setSelectedPackage={setSelectedPackage} backLink={`${toSlug(title)}?step=rooms`} nextLink={`${toSlug(title)}?step=quote`} />;
  }

  if (isHomeInteriorCalculator && calculatorStep === "quote") {
    return <QuoteStepShell titleTextForm="Your estimate is almost ready" titleTextResult="Here’s your estimated budget range" step="4/4">
      {quoteStage === "form" ? (
        <>
          {quoteFormBlock}
          <div className="rounded-3xl bg-stone-50 p-5 ring-1 ring-neutral-200 mx-5 sm:mx-8 md:mx-12 mb-6">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500">Your Selection</div>
            <div className="mt-3 text-lg font-bold text-neutral-900">{selectedBhk}{selectedSize ? ` • ${selectedSize}` : ""}</div>
            <div className="mt-2 text-neutral-600">Package: {selectedPackage}</div>
            <div className="mt-2 text-neutral-600">Rooms selected: {totalSelectedRooms}</div>
          </div>
          <StepFooter backLink={`${toSlug(title)}?step=package`} onNext={submitCalculatorQuote} loading={isSubmittingQuote} nextLabel="SUBMIT & VIEW ESTIMATE" />
          {quoteError && <div className="px-8 pb-8 text-sm font-medium text-rose-600 md:px-12">{quoteError}</div>}
        </>
      ) : (
        <EstimateResultCard min={estimatedBudgetMin} max={estimatedBudgetMax} baseCost={estimatedFinalBudget} details={[
          `${selectedBhk}${selectedSize ? ` • ${selectedSize}` : ""}`,
          `Package: ${selectedPackage}`,
          `Rooms selected: ${totalSelectedRooms}`,
          `City: ${String(submittedQuote?.city || "Not specified")}`,
        ]} onEdit={() => { setSubmittedQuote(null); setQuoteStage("form"); }} />
      )}
    </QuoteStepShell>;
  }

  if (isKitchenCalculator && calculatorStep === "calculator") {
    const kitchenLayouts = [
      { name: "L-shaped", image: imageLibrary.calculators.kitchenLayoutLshape },
      { name: "Straight", image: imageLibrary.calculators.kitchenLayoutStraight },
      { name: "U-shaped", image: imageLibrary.calculators.kitchenLayoutUshape },
      { name: "Parallel", image: imageLibrary.calculators.kitchenLayoutParallel },
      { name: "Island", image: imageLibrary.calculators.kitchenLayoutIsland },
    ];
    return (
      <CalculatorShell step="1/4" label="Kitchen Layout" titleText="Select the layout of your kitchen">
        <button className="mt-3 text-xs font-semibold text-cyan-700 underline underline-offset-4">Want to know more. Check here</button>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {kitchenLayouts.map((layout) => (
            <button key={layout.name} type="button" onClick={() => updateCalculatorValue("kitchenShape", layout.name)} className={`overflow-hidden rounded-2xl border bg-white text-left shadow-sm transition ${calculatorValues.kitchenShape === layout.name ? "border-rose-400 ring-2 ring-rose-200" : "border-neutral-200 hover:border-rose-300"}`}>
              <div className="relative">
                <SmartImage src={layout.image} alt={layout.name} className="h-44 w-full object-cover" />
                <div className={`absolute right-3 top-3 h-5 w-5 rounded-full border-2 ${calculatorValues.kitchenShape === layout.name ? "border-rose-500 bg-rose-500" : "border-neutral-400 bg-white"}`} />
              </div>
              <div className="px-4 py-3 text-center text-sm font-semibold text-neutral-800 sm:text-base">{layout.name}</div>
            </button>
          ))}
        </div>
        {calculatorValues.kitchenShape === "Island" && <p className="mt-4 text-xs text-neutral-600 sm:text-sm">Island means a separate counter in the middle of the kitchen.</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={toSlug(title)} className="font-semibold text-rose-500">BACK</Link>
          <Link to={`${toSlug(title)}?step=measurements`} className="rounded-full bg-rose-500 px-10 py-4 font-bold text-white hover:bg-rose-600">NEXT</Link>
        </div>
      </CalculatorShell>
    );
  }

  if (isKitchenCalculator && calculatorStep === "measurements") {
    return (
      <CalculatorShell step="2/4" label="Measurements" titleText="Now review the measurements for accuracy">
        <div className="mx-auto max-w-2xl rounded-2xl bg-[#f2ebe8] p-6">
          <KitchenDiagram shape={calculatorValues.kitchenShape} />
        </div>
        <div className="mx-auto mt-6 max-w-2xl rounded-lg bg-amber-100 px-4 py-3 text-center text-sm text-amber-900">Standard size has been set for your convenience</div>
        <div className="mx-auto mt-8 max-w-2xl space-y-4">
          <MeasureInput label="A" value={calculatorValues.kitchenA} onChange={(v) => updateCalculatorValue("kitchenA", v)} />
          {calculatorValues.kitchenShape !== "Straight" && <MeasureInput label="B" value={calculatorValues.kitchenB} onChange={(v) => updateCalculatorValue("kitchenB", v)} />}
          {calculatorValues.kitchenShape === "U-shaped" && <MeasureInput label="C" value={calculatorValues.kitchenC} onChange={(v) => updateCalculatorValue("kitchenC", v)} />}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={`${toSlug(title)}?step=calculator`} className="font-semibold text-rose-500">BACK</Link>
          <Link to={`${toSlug(title)}?step=package`} className="rounded-full bg-rose-500 px-10 py-4 font-bold text-white hover:bg-rose-600">NEXT</Link>
        </div>
      </CalculatorShell>
    );
  }

  if (isKitchenCalculator && calculatorStep === "package") {
    return <PackageStep title={title} step="3/4" packages={packages} selectedPackage={selectedPackage} setSelectedPackage={setSelectedPackage} backLink={`${toSlug(title)}?step=measurements`} nextLink={`${toSlug(title)}?step=quote`} />;
  }

  if (isKitchenCalculator && calculatorStep === "quote") {
    return <QuoteStepShell titleTextForm="Your kitchen estimate is almost ready" titleTextResult="Here’s your estimated budget range" step="4/4">
      {quoteStage === "form" ? (
        <>
          {quoteFormBlock}
          <div className="rounded-3xl bg-stone-50 p-5 ring-1 ring-neutral-200 mx-5 sm:mx-8 md:mx-12 mb-6">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500">Your Selection</div>
            <div className="mt-3 text-lg font-bold text-neutral-900">{calculatorValues.kitchenShape}</div>
            <div className="mt-2 text-neutral-600">Measurements: A = {calculatorValues.kitchenA} ft{calculatorValues.kitchenShape !== "Straight" ? `, B = ${calculatorValues.kitchenB} ft` : ""}{calculatorValues.kitchenShape === "U-shaped" ? `, C = ${calculatorValues.kitchenC} ft` : ""}</div>
            <div className="mt-2 text-neutral-600">Package: {selectedPackage}</div>
          </div>
          <StepFooter backLink={`${toSlug(title)}?step=package`} onNext={submitCalculatorQuote} loading={isSubmittingQuote} nextLabel="SUBMIT & VIEW ESTIMATE" />
          {quoteError && <div className="px-8 pb-8 text-sm font-medium text-rose-600 md:px-12">{quoteError}</div>}
        </>
      ) : (
        <EstimateResultCard min={kitchenEstimatedBudgetMin} max={kitchenEstimatedBudgetMax} baseCost={kitchenEstimatedFinalBudget} rateNote={`Rate used: ₹${(kitchenRateMap[selectedPackage] || 1400).toLocaleString("en-IN")} / sq ft`} details={[
          `${calculatorValues.kitchenShape}`,
          `Measurements: A = ${calculatorValues.kitchenA} ft${calculatorValues.kitchenShape !== "Straight" ? `, B = ${calculatorValues.kitchenB} ft` : ""}${calculatorValues.kitchenShape === "U-shaped" ? `, C = ${calculatorValues.kitchenC} ft` : ""}`,
          `Estimated area: ${kitchenMeasuredArea} sq ft`,
          `Package: ${selectedPackage}`,
          `City: ${String(submittedQuote?.city || "Not specified")}`,
        ]} onEdit={() => { setSubmittedQuote(null); setQuoteStage("form"); }} />
      )}
    </QuoteStepShell>;
  }

  if (isWardrobeCalculator && calculatorStep === "calculator") {
    const wardrobeTypes = [
      { name: "Sliding", desc: "Movable doors that slide horizontally along a metal rail and save floor space.", sub: "Make a style statement even in a compact space.", image: imageLibrary.calculators.wardrobeSliding },
      { name: "Swing", desc: "Movable doors that swing out to open, giving better visibility and storage space.", sub: "A cost-effective option that never goes out of style.", image: imageLibrary.calculators.wardrobeSwing },
    ];
    return (
      <CalculatorShell step="1/3" label="Wardrobe Details" titleText="What is the height and width of your wardrobe?">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-neutral-700">Width (ft)</label>
            <input type="number" min="2" max="20" value={calculatorValues.wardrobeWidth} onChange={(e) => updateCalculatorValue("wardrobeWidth", Number(e.target.value) || 0)} className="w-full rounded-xl border border-neutral-300 px-4 py-3 outline-none" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-neutral-700">Height (ft)</label>
            <input type="number" min="5" max="12" value={calculatorValues.wardrobeHeight} onChange={(e) => updateCalculatorValue("wardrobeHeight", Number(e.target.value) || 0)} className="w-full rounded-xl border border-neutral-300 px-4 py-3 outline-none" />
          </div>
        </div>
        <div className="mt-8">
          <h3 className="text-base font-semibold text-neutral-900 sm:text-lg">Select the type of wardrobe</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {wardrobeTypes.map((type) => (
              <button key={type.name} type="button" onClick={() => updateCalculatorValue("wardrobeType", type.name)} className={`overflow-hidden rounded-2xl border bg-white text-left shadow-sm transition ${calculatorValues.wardrobeType === type.name ? "border-rose-400 ring-2 ring-rose-200" : "border-neutral-200 hover:border-rose-300"}`}>
                <SmartImage src={type.image} alt={type.name} className="h-48 w-full object-cover" />
                <div className="p-5">
                  <div className="text-lg font-bold text-neutral-900">{type.name}</div>
                  <p className="mt-2 text-sm text-neutral-600">{type.desc}</p>
                  <p className="mt-4 text-sm font-medium text-neutral-800">{type.sub}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={toSlug(title)} className="font-semibold text-rose-500">BACK</Link>
          <Link to={`${toSlug(title)}?step=quote`} className="rounded-full bg-rose-500 px-10 py-4 font-bold text-white hover:bg-rose-600">NEXT</Link>
        </div>
      </CalculatorShell>
    );
  }

  if (isWardrobeCalculator && calculatorStep === "quote") {
    return <QuoteStepShell titleTextForm="Your wardrobe estimate is almost ready" titleTextResult="Here’s your estimated budget range" step="2/3">
      {quoteStage === "form" ? (
        <>
          {quoteFormBlock}
          <div className="rounded-3xl bg-stone-50 p-5 ring-1 ring-neutral-200 mx-5 sm:mx-8 md:mx-12 mb-6">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500">Your Selection</div>
            <div className="mt-3 text-lg font-bold text-neutral-900">{calculatorValues.wardrobeType}</div>
            <div className="mt-2 text-neutral-600">Width: {calculatorValues.wardrobeWidth} ft • Height: {calculatorValues.wardrobeHeight} ft</div>
          </div>
          <StepFooter backLink={`${toSlug(title)}?step=calculator`} onNext={submitCalculatorQuote} loading={isSubmittingQuote} nextLabel="SUBMIT & VIEW ESTIMATE" />
          {quoteError && <div className="px-8 pb-8 text-sm font-medium text-rose-600 md:px-12">{quoteError}</div>}
        </>
      ) : (
        <EstimateResultCard min={wardrobeEstimatedBudgetMin} max={wardrobeEstimatedBudgetMax} baseCost={wardrobeEstimatedFinalBudget} rateNote={`Rate used: ₹${(wardrobeRateMap[calculatorValues.wardrobeType] || 1200).toLocaleString("en-IN")} / sq ft`} details={[
          `${calculatorValues.wardrobeType}`,
          `Width: ${calculatorValues.wardrobeWidth} ft • Height: ${calculatorValues.wardrobeHeight} ft`,
          `Estimated area: ${wardrobeMeasuredArea} sq ft`,
          `City: ${String(submittedQuote?.city || "Not specified")}`,
        ]} onEdit={() => { setSubmittedQuote(null); setQuoteStage("form"); }} />
      )}
    </QuoteStepShell>;
  }

  if (group === "Design Ideas") {
    const designImageSets: Record<string, string[]> = {
      "Modular Kitchen Designs": designIdeaImageMap["Modular Kitchen Designs"] || [imageLibrary.calculators.kitchen],
      "Wardrobe Designs": designIdeaImageMap["Wardrobe Designs"] || [imageLibrary.calculators.wardrobe],
      "Bathroom Designs": designIdeaImageMap["Bathroom Designs"] || [imageLibrary.brand.hero2],
      "Master Bedroom Designs": designIdeaImageMap["Master Bedroom Designs"] || [imageLibrary.brand.hero3],
      "Living Room Designs": designIdeaImageMap["Living Room Designs"] || [imageLibrary.brand.hero1],
      "Pooja Room Designs": [img("design-ideas/pooja-room-1.jpg"), img("design-ideas/pooja-room-2.jpg"), img("design-ideas/pooja-room-3.jpg"), img("design-ideas/pooja-room-4.jpg")],
      "TV Unit Designs": designIdeaImageMap["TV Unit Designs"] || [imageLibrary.brand.hero1],
      "False Ceiling Designs": designIdeaImageMap["False Ceiling Designs"] || [imageLibrary.brand.hero2],
      "Kids Bedroom Designs": [img("design-ideas/kids-bedroom-1.jpg"), img("design-ideas/kids-bedroom-2.jpg"), img("design-ideas/kids-bedroom-3.jpg"), img("design-ideas/kids-bedroom-4.jpg")],
      "Balcony Designs": [img("design-ideas/balcony-1.jpg"), img("design-ideas/balcony-2.jpg"), img("design-ideas/balcony-3.jpg"), img("design-ideas/balcony-4.jpg")],
      "Dining Room Designs": [img("design-ideas/dining-room-1.jpg"), img("design-ideas/dining-room-2.jpg"), img("design-ideas/dining-room-3.jpg"), img("design-ideas/dining-room-4.jpg")],
      "Foyer Designs": [img("design-ideas/foyer-1.jpg"), img("design-ideas/foyer-2.jpg"), img("design-ideas/foyer-3.jpg"), img("design-ideas/foyer-4.jpg")],
      "Home Office Designs": designIdeaImageMap["Home Office Designs"] || [imageLibrary.brand.hero4],
      "Guest Bedroom Designs": [img("design-ideas/guest-bedroom-1.jpg"), img("design-ideas/guest-bedroom-2.jpg"), img("design-ideas/guest-bedroom-3.jpg"), img("design-ideas/guest-bedroom-4.jpg")],
      "Window Designs": designIdeaImageMap["Window Designs"] || [imageLibrary.brand.hero1],
      "Flooring Designs": [img("design-ideas/flooring-1.jpg"), img("design-ideas/flooring-2.jpg"), img("design-ideas/flooring-3.jpg"), img("design-ideas/flooring-4.jpg")],
      "Wall Decor Designs": [img("design-ideas/wall-decor-1.jpg"), img("design-ideas/wall-decor-2.jpg"), img("design-ideas/wall-decor-3.jpg"), img("design-ideas/wall-decor-4.jpg")],
      "Wall Paint Designs": [img("design-ideas/wall-paint-1.jpg"), img("design-ideas/wall-paint-2.jpg"), img("design-ideas/wall-paint-3.jpg"), img("design-ideas/wall-paint-4.jpg")],
      "Home Wallpaper Designs": [img("design-ideas/wallpaper-1.jpg"), img("design-ideas/wallpaper-2.jpg"), img("design-ideas/wallpaper-3.jpg"), img("design-ideas/wallpaper-4.jpg")],
      "Tile Designs": [img("design-ideas/tile-1.jpg"), img("design-ideas/tile-2.jpg"), img("design-ideas/tile-3.jpg"), img("design-ideas/tile-4.jpg")],
      "Study Room Designs": [img("design-ideas/study-room-1.jpg"), img("design-ideas/study-room-2.jpg"), img("design-ideas/study-room-3.jpg"), img("design-ideas/study-room-4.jpg")],
      "Kitchen Sinks": [img("design-ideas/kitchen-sink-1.jpg"), img("design-ideas/kitchen-sink-2.jpg"), img("design-ideas/kitchen-sink-3.jpg"), img("design-ideas/kitchen-sink-4.jpg")],
      "Space Saving Designs": [img("design-ideas/space-saving-1.jpg"), img("design-ideas/space-saving-2.jpg"), img("design-ideas/space-saving-3.jpg"), img("design-ideas/space-saving-4.jpg")],
      "Door Designs": designIdeaImageMap["Door Designs"] || [imageLibrary.brand.hero2],
      "Staircase Designs": designIdeaImageMap["Staircase Designs"] || [imageLibrary.brand.hero3],
      "Crockery Unit Designs": designIdeaImageMap["Crockery Unit Designs"] || [imageLibrary.brand.hero4],
      "Home Bar Designs": [img("design-ideas/home-bar-1.jpg"), img("design-ideas/home-bar-2.jpg"), img("design-ideas/home-bar-3.jpg"), img("design-ideas/home-bar-4.jpg")],
    };

    const designMenuItems = designIdeas;
    const designGalleryImages = designImageSets[title] || [
      img("design-ideas/default-1.jpg"),
      img("design-ideas/default-2.jpg"),
      img("design-ideas/default-3.jpg"),
      img("design-ideas/default-4.jpg"),
    ];
    const designHeroImage = designGalleryImages[0];
    const relatedDesigns = designIdeas.filter((item) => item !== title).slice(0, 8);
    const designHighlights = [
      "Style-led inspiration for Indian homes",
      "Layout-aware and storage-friendly ideas",
      "Modern finishes, textures and color cues",
      "Get expert help to adapt any idea to your space",
    ];
    const seoArticle = designSeoContent[title];

    return (
      <div className="bg-stone-50">
        <section className="border-b border-neutral-200 bg-white">
          <div className="mx-auto flex max-w-7xl gap-3 overflow-x-auto px-6 py-4 text-sm font-medium text-neutral-600">
            <Link to="/design-ideas" className="whitespace-nowrap rounded-full bg-neutral-900 px-4 py-2 text-white">Design Ideas Home</Link>
            {designMenuItems.map((item) => (
              <Link
                key={item}
                to={toSlug(item)}
                className={`whitespace-nowrap rounded-full px-4 py-2 transition ${item === title ? "bg-rose-50 text-rose-600 ring-1 ring-rose-200" : "bg-stone-50 hover:bg-stone-100"}`}
              >
                {item}
              </Link>
            ))}
          </div>
        </section>

        <section className={`bg-gradient-to-r ${color} py-20 text-white`}>
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-10 md:grid-cols-[1.05fr_0.95fr] md:items-center">
              <div>
                <div className="text-sm uppercase tracking-[0.24em] text-white/70">Design Ideas</div>
                <h1 className="mt-4 text-4xl font-bold md:text-6xl">{title}</h1>
                <p className="mt-6 max-w-3xl text-white/85">Browse curated inspiration, functional ideas and modern styling directions for {title.toLowerCase()} that can be tailored to your space, taste and budget.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/get-quote" className="rounded-2xl bg-white px-6 py-3 font-semibold text-neutral-900">Get Free Quote</Link>
                  <Link to="/contact-us" className="rounded-2xl border border-white px-6 py-3 font-semibold text-white">Talk to a Designer</Link>
                </div>
              </div>
              <div className="rounded-[32px] bg-white/10 p-5 backdrop-blur-sm ring-1 ring-white/15">
                <div className="mb-5 overflow-hidden rounded-[24px]">
                  <SmartImage src={designHeroImage} alt={title} className="h-[260px] w-full object-cover" />
                </div>
                <div className="grid gap-3">
                  {designHighlights.map((point) => (
                    <div key={point} className="rounded-2xl bg-white/10 px-4 py-3 text-white/90 ring-1 ring-white/10">{point}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="space-y-8">
              <div className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-500">What to look for</div>
                <h2 className="mt-3 text-3xl font-bold text-neutral-900">Good design is more than just looks</h2>
                <div className="mt-5 space-y-4 text-neutral-600 leading-7">
                  <p>Great inspiration pages should help users compare layouts, storage ideas, finish direction, lighting strategy and practicality — not just show decorative images.</p>
                  <p>Use this page to understand the visual language you like, then adapt it based on room size, family needs, maintenance level and overall project budget.</p>
                </div>
              </div>

              <div className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Inspiration Gallery</div>
                <p className="mt-3 max-w-2xl text-neutral-600">Browse handpicked references to compare layout, panel treatment, lighting style, storage detailing and overall finish language before finalising your design direction.</p>
                <h2 className="mt-3 text-3xl font-bold text-neutral-900">Curated design inspirations</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {designGalleryImages.map((image, idx) => (
                    <div key={idx} className="overflow-hidden rounded-[24px] bg-stone-100 ring-1 ring-neutral-200">
                      <SmartImage src={image} alt={`${title} inspiration ${idx + 1}`} className="h-56 w-full object-cover" />
                      <div className="p-4 text-sm font-medium text-neutral-700">{title} inspiration {idx + 1}</div>
                    </div>
                  ))}
                </div>
              </div>

              {seoArticle && (
                <div className="space-y-8">
                  <div className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
                    <div className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-600">{seoArticle.category}</div>
                    <h2 className="mt-3 text-3xl font-bold text-neutral-900">{title} in Hassan and Alur</h2>
                    <p className="mt-5 text-neutral-600 leading-7">{seoArticle.summary}</p>
                  </div>

                  {seoArticle.sections.map((section) => (
                    <div key={section.heading} className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
                      <div className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-500">{seoArticle.category}</div>
                      <h2 className="mt-3 text-3xl font-bold text-neutral-900">{section.heading}</h2>
                      <div className="mt-5 space-y-4 text-neutral-600 leading-7">
                        {section.body.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-8">
              <div className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-600">Related Design Ideas</div>
                <h3 className="mt-3 text-2xl font-bold text-neutral-900">Explore more categories</h3>
                <div className="mt-5 grid gap-3">
                  {relatedDesigns.map((related) => (
                    <Link key={related} to={toSlug(related)} className="rounded-2xl bg-stone-50 px-4 py-3 text-neutral-700 ring-1 ring-neutral-200 transition hover:bg-white hover:text-neutral-900 hover:ring-rose-200">
                      {related}
                    </Link>
                  ))}
                </div>
              </div>

              {seoArticle && (
                <div className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
                  <div className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">FAQs</div>
                  <h3 className="mt-3 text-2xl font-bold text-neutral-900">Common questions about {title.toLowerCase()}</h3>
                  <div className="mt-5 space-y-4">
                    {seoArticle.faq.map((item) => (
                      <div key={item.q} className="rounded-2xl bg-stone-50 p-4 ring-1 ring-neutral-200">
                        <div className="font-semibold text-neutral-900">{item.q}</div>
                        <div className="mt-2 text-sm leading-6 text-neutral-600">{item.a}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(15,23,42,0.96),rgba(30,41,59,0.92))] p-8 text-white shadow-[0_28px_70px_rgba(15,23,42,0.24)] backdrop-blur-xl">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Need this for your project?</div>
                <h3 className="mt-3 text-2xl font-bold">Turn inspiration into a real design plan</h3>
                <p className="mt-4 text-white/80">Get expert help to adapt these ideas to your room size, finish preferences and project budget.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/get-quote" className="rounded-2xl bg-white px-5 py-3 font-semibold text-neutral-900">Get Quote</Link>
                  
                </div>
              </div>
            </div>
          </div>
        </section>

              </div>
    );
  }

  if (group === "Offerings") {
    const offering = offeringContent[title] || {
      badge: "Our Offering",
      headline: title,
      summary: intro,
      bullets: ["Project-specific planning", "Material and finish guidance", "Budget-aligned scope discussion", "Execution support from AMJ Consterior"],
      inclusions: ["Design consultation", "Planning support", "Execution guidance", "Free quote assistance"],
      cta: "Get Quote",
    };

    return (
      <div className="bg-stone-50">
        <section className={`bg-gradient-to-r ${color} py-20 text-white`}>
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-10 md:grid-cols-[1.05fr_0.95fr] md:items-center">
              <div>
                <div className="text-sm uppercase tracking-[0.24em] text-white/70">{offering.badge}</div>
                <h1 className="mt-4 text-4xl font-bold md:text-6xl">{title}</h1>
                <p className="mt-6 max-w-3xl text-white/85">{offering.summary}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/get-quote" className="rounded-2xl bg-white px-6 py-3 font-semibold text-neutral-900">{offering.cta}</Link>
                  
                </div>
              </div>
              <div className="rounded-[36px] border border-white/12 bg-white/8 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.18)] backdrop-blur-xl ring-1 ring-white/15">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Why choose this offering</div>
                <div className="mt-5 grid gap-3">
                  {offering.bullets.map((point) => (
                    <div key={point} className="rounded-2xl bg-white/10 px-4 py-3 text-white/90 ring-1 ring-white/10">{point}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="space-y-8">
              <div className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-500">Overview</div>
                <h2 className="mt-3 text-3xl font-bold text-neutral-900">{offering.headline}</h2>
                <p className="mt-5 text-neutral-600 leading-7">{offering.summary}</p>
              </div>

              <div className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">What’s typically included</div>
                <h2 className="mt-3 text-3xl font-bold text-neutral-900">Package inclusions</h2>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {offering.inclusions.map((item) => (
                    <div key={item} className="rounded-2xl bg-stone-50 px-4 py-3 text-neutral-700 ring-1 ring-neutral-200">{item}</div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-600">Explore more offerings</div>
                <h3 className="mt-3 text-2xl font-bold text-neutral-900">Related service packages</h3>
                <div className="mt-5 grid gap-3">
                  {offeringsMenu.filter((item) => item !== title).map((item) => (
                    <Link key={item} to={toSlug(item)} className="rounded-2xl bg-stone-50 px-4 py-3 text-neutral-700 ring-1 ring-neutral-200 transition hover:bg-white hover:text-neutral-900 hover:ring-rose-200">
                      {item}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(15,23,42,0.96),rgba(30,41,59,0.92))] p-8 text-white shadow-[0_28px_70px_rgba(15,23,42,0.24)] backdrop-blur-xl">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Need a customised scope?</div>
                <h3 className="mt-3 text-2xl font-bold">Talk to AMJ Consterior</h3>
                <p className="mt-4 text-white/80">We can adapt packages based on room size, finish level, project type and execution needs.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/get-quote" className="rounded-2xl bg-white px-5 py-3 font-semibold text-neutral-900">Get Quote</Link>
                  
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (group === "Knowledge Center") {
    const articleHeroImage = knowledgeHeroImageMap[title] || img("knowledge-center/default-hero.jpg");
    const relatedArticles = knowledgeCenter.filter((item) => item !== title).slice(0, 8);
    const articleHighlights = [
      "Practical guidance for real homes and projects",
      "Design ideas explained in a simple way",
      "Useful planning tips before execution starts",
      "Get expert help for interiors, renovation and materials",
    ];

    return (
      <div className="bg-stone-50">
        <section className={`bg-gradient-to-r ${color} py-20 text-white`}>
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-10 md:grid-cols-[1.05fr_0.95fr] md:items-center">
              <div>
                <div className="text-sm uppercase tracking-[0.24em] text-white/70">Knowledge Center</div>
                <h1 className="mt-4 text-4xl font-bold md:text-6xl">{title}</h1>
                <p className="mt-6 max-w-3xl text-white/85">Read practical ideas, expert perspectives and useful interior guidance related to {title.toLowerCase()} so you can make better planning and design decisions.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/get-quote" className="rounded-2xl bg-white px-6 py-3 font-semibold text-neutral-900">Get Free Consultation</Link>
                  <Link to="/knowledge-center" className="rounded-2xl border border-white px-6 py-3 font-semibold text-white">Back to Knowledge Center</Link>
                </div>
              </div>
              <div className="rounded-[36px] border border-white/12 bg-white/8 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.18)] backdrop-blur-xl ring-1 ring-white/15">
                <div className="overflow-hidden rounded-[24px]">
                  <SmartImage src={articleHeroImage} alt={title} className="h-[280px] w-full object-cover" />
                </div>
                <div className="mt-5 grid gap-3">
                  {articleHighlights.map((point) => (
                    <div key={point} className="rounded-2xl bg-white/10 px-4 py-3 text-white/90 ring-1 ring-white/10">{point}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="space-y-8">
              <div className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-500">Featured Article</div>
                <h2 className="mt-3 text-3xl font-bold text-neutral-900">Understanding {title.toLowerCase()}</h2>
                <div className="mt-5 space-y-4 text-neutral-600 leading-7">
                  <p>{title} is an important part of creating a well-balanced interior because it affects both visual impact and everyday usability. Good planning helps homeowners avoid random choices and create spaces that feel complete.</p>
                  <p>Before finalising any interior decision, it is helpful to compare materials, maintenance needs, visual style, budget, lighting and how the space will actually be used. That is where knowledge-led planning becomes valuable.</p>
                  <p>Use this article as a starting point to understand key ideas and then adapt them based on your room size, family lifestyle and project goals in Hassan, Alur or nearby Karnataka locations.</p>
                </div>
              </div>

              <div className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Why this matters</div>
                <h2 className="mt-3 text-3xl font-bold text-neutral-900">Better decisions lead to better interiors</h2>
                <div className="mt-5 space-y-4 text-neutral-600 leading-7">
                  <p>When homeowners understand the basics of design, materials and space planning, they usually make more confident decisions and avoid expensive changes later in execution.</p>
                  <p>Whether the topic is ceilings, lighting, furniture, renovation or wall styling, the goal is the same: create a space that looks elegant, performs well and stays practical in everyday life.</p>
                </div>
              </div>

              <div className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-600">Need help applying this?</div>
                <h2 className="mt-3 text-3xl font-bold text-neutral-900">Talk to AMJ Consterior</h2>
                <p className="mt-5 text-neutral-600 leading-7">If you want expert help converting these ideas into a real project plan, our team can guide you on design direction, material selection, pricing and execution support.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/get-quote" className="rounded-2xl bg-neutral-900 px-5 py-3 font-semibold text-white">Get Quote</Link>
                  
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">More from Knowledge Center</div>
                <h3 className="mt-3 text-2xl font-bold text-neutral-900">Related articles</h3>
                <div className="mt-5 grid gap-3">
                  {relatedArticles.map((related) => (
                    <Link key={related} to={toSlug(related)} className="rounded-2xl bg-stone-50 px-4 py-3 text-neutral-700 ring-1 ring-neutral-200 transition hover:bg-white hover:text-neutral-900 hover:ring-rose-200">
                      {related}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(15,23,42,0.96),rgba(30,41,59,0.92))] p-8 text-white shadow-[0_28px_70px_rgba(15,23,42,0.24)] backdrop-blur-xl">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Plan your project smarter</div>
                <h3 className="mt-3 text-2xl font-bold">Use knowledge before execution</h3>
                <p className="mt-4 text-white/80">From interiors and renovation to materials and room planning, expert guidance early in the process saves time and improves outcomes.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (title === "Contact Us") {
    const contactSection = (
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-[32px] bg-white p-8 shadow-[0_18px_48px_rgba(15,23,42,0.10)] ring-1 ring-black/5 md:p-12">
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-500">Get in Touch</div>
                <h2 className="mt-3 text-3xl font-bold text-neutral-900 md:text-4xl">Let’s discuss your project</h2>
                <p className="mt-4 text-neutral-600">Planning interiors, renovation, roofing, fabrication, or turnkey work? Share your requirement and our team will contact you shortly.</p>

                <div className="mt-8 space-y-5 text-neutral-700">
                  <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-neutral-200">
                    <div className="font-semibold text-neutral-900">Phone</div>
                    <div className="mt-1">+91 9611278818</div>
                  </div>
                  <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-neutral-200">
                    <div className="font-semibold text-neutral-900">Location</div>
                    <div className="mt-1">Alur, Hassan, Karnataka</div>
                  </div>
                  <div className="rounded-2xl bg-stone-50 p-5 ring-1 ring-neutral-200">
                    <div className="font-semibold text-neutral-900">Working Hours</div>
                    <div className="mt-1">Mon - Sat • 9:00 AM to 7:00 PM</div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                <input value={contactForm.name} onChange={(e) => updateContactForm("name", e.target.value)} className="rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none sm:px-5 sm:py-4 sm:text-base" placeholder="Full Name *" />
                <input value={contactForm.phone} onChange={(e) => updateContactForm("phone", e.target.value)} inputMode="numeric" maxLength={10} className="rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none sm:px-5 sm:py-4 sm:text-base" placeholder="Mobile Number *" />
                <input value={contactForm.city} onChange={(e) => updateContactForm("city", e.target.value)} className="rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none sm:px-5 sm:py-4 sm:text-base" placeholder="City / Area *" />
                <select value={contactForm.service} onChange={(e) => updateContactForm("service", e.target.value)} className="rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none sm:px-5 sm:py-4 sm:text-base">
                  <option value="">Choose Service</option>
                  <option>Home Interior</option>
                  <option>Renovation</option>
                  <option>Roofing</option>
                  <option>Fabrication</option>
                  <option>Commercial Interior</option>
                  <option>Construction</option>
                </select>
                <textarea value={contactForm.requirement} onChange={(e) => updateContactForm("requirement", e.target.value)} className="min-h-[130px] rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none sm:px-5 sm:py-4 sm:text-base" placeholder="Tell us your requirement"></textarea>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button type="button" onClick={submitContactLead} disabled={contactStatus === "saving"} className="rounded-2xl bg-neutral-900 px-6 py-4 font-semibold text-white disabled:opacity-60">{contactStatus === "saving" ? "Sending..." : "Send Enquiry"}</button>
                  
                </div>
                {contactStatus === "done" && <div className="text-sm font-medium text-emerald-600">Enquiry sent successfully.</div>}
                {contactError && <div className="text-sm font-medium text-rose-600">{contactError}</div>}
              </div>
            </div>
          </div>
        </div>
      </section>
    );

    return (
      <div className="bg-stone-50">
        <section className={`bg-gradient-to-r ${color} py-20 text-white`}>
          <div className="mx-auto max-w-7xl px-6 text-center">
            <div className="text-sm uppercase tracking-[0.24em] text-white/70">AMJ Consterior</div>
            <h1 className="mt-4 text-4xl font-bold md:text-6xl">Contact Us</h1>
            <p className="mx-auto mt-6 max-w-3xl text-white/85">We design and build beautiful spaces with quality execution. Reach out for homes, offices, roofing, fabrication, and renovation projects.</p>
          </div>
        </section>
        {contactSection}
      </div>
    );
  }

  if (title === "About Us") {
    return (
      <div className="bg-stone-50">
        <section className={`bg-gradient-to-r ${color} py-20 text-white`}>
          <div className="mx-auto max-w-7xl px-6 text-center">
            <div className="text-sm uppercase tracking-[0.24em] text-white/70">Our Story</div>
            <h1 className="mt-4 text-4xl font-bold md:text-6xl">About AMJ Consterior</h1>
            <p className="mx-auto mt-6 max-w-4xl text-white/85">From interiors to construction excellence — delivering end-to-end solutions with modern systems, skilled manpower, and trusted execution.</p>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 grid gap-8 md:grid-cols-2">
            <div className="rounded-[28px] bg-white p-8 shadow-xl ring-1 ring-black/5">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-500">About Our Origin</div>
              <h2 className="mt-3 text-3xl font-bold text-neutral-900">Started in 2018</h2>
              <p className="mt-5 text-neutral-600 leading-7">Consterior Solutions began offering interior design turnkey projects, construction works, false ceiling solutions and modular services with a strong commitment to quality and timely delivery. We established our presence in Kolkata, Bengaluru and surrounding regions.</p>
            </div>

            <div className="rounded-[28px] bg-white p-8 shadow-xl ring-1 ring-black/5">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">New Expansion in 2025</div>
              <h2 className="mt-3 text-3xl font-bold text-neutral-900">AMJ Consterior Solutions</h2>
              <p className="mt-5 text-neutral-600 leading-7">Due to increasing demand, we expanded services across Karnataka through new setups in collaboration with AMJ Solutions and restructured as AMJ Consterior Solutions.</p>
              <ul className="mt-5 space-y-2 text-neutral-700">
                <li>✔ Modern design practices</li>
                <li>✔ Skilled manpower</li>
                <li>✔ Quality materials</li>
                <li>✔ Steel, wood & aluminium interiors</li>
                <li>✔ Transparent project management</li>
                <li>✔ Professional supervision</li>
                <li>✔ Modern construction techniques</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="pb-16">
          <div className="mx-auto max-w-7xl px-6 grid gap-8 md:grid-cols-2">
            <div className="rounded-[28px] bg-white p-8 shadow-xl ring-1 ring-black/5">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-600">Vision</div>
              <p className="mt-4 text-neutral-700 leading-7">To be a market leader in stainless modular kitchens by transforming conventional legacy kitchens into hygienic, sustainable and durable spaces.</p>

              <div className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-rose-500">Mission</div>
              <ul className="mt-4 space-y-3 text-neutral-700 leading-7">
                <li>• Build AMJ Consterior as a trusted market brand through innovation and customer satisfaction.</li>
                <li>• Establish nationwide supply chains, dealers and distribution networks.</li>
                <li>• Continually adopt new technology, methods and materials.</li>
                <li>• Develop strong manufacturing and R&D systems for future products.</li>
              </ul>
            </div>

            <div className="rounded-[28px] bg-white p-8 shadow-xl ring-1 ring-black/5">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Our Capabilities</div>
              <h2 className="mt-3 text-3xl font-bold text-neutral-900">What We Deliver</h2>
              <ul className="mt-5 space-y-3 text-neutral-700 leading-7">
                <li>✔ Constructions (Residential & Commercial)</li>
                <li>✔ Interiors (Steel, Wood & Aluminium)</li>
                <li>✔ Modular Furniture</li>
                <li>✔ False Ceilings</li>
                <li>✔ Glass & Aluminium Work</li>
                <li>✔ Civil Work</li>
                <li>✔ Architectural Drawings & 3D Visualisation</li>
              </ul>
              <p className="mt-6 text-neutral-600 leading-7">We bring advanced design technicians and trained professionals to every project.</p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (title === "Refer a Friend") {
    return (
      <div className="bg-stone-50">
        <section className={`bg-gradient-to-r ${color} py-20 text-white`}>
          <div className="mx-auto max-w-7xl px-6 text-center">
            <div className="text-sm uppercase tracking-[0.24em] text-white/70">Grow With Us</div>
            <h1 className="mt-4 text-4xl font-bold md:text-6xl">Refer a Friend</h1>
            <p className="mx-auto mt-6 max-w-3xl text-white/85">Refer friends, family, neighbors, builders, or business contacts who need roofing, interiors, fabrication, railings, or renovation services.</p>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-6xl px-6 grid gap-8 md:grid-cols-2">
            <div className="rounded-[28px] bg-white p-8 shadow-xl ring-1 ring-black/5">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-500">Who You Can Refer</div>
              <h2 className="mt-3 text-3xl font-bold text-neutral-900">Ideal Referrals</h2>
              <ul className="mt-5 space-y-3 text-neutral-700 leading-7">
                <li>✔ New home owners</li>
                <li>✔ Builders & contractors</li>
                <li>✔ Shops, offices & commercial spaces</li>
                <li>✔ Anyone planning renovation or roofing work</li>
              </ul>
            </div>

            <div className="rounded-[28px] bg-white p-8 shadow-xl ring-1 ring-black/5">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">How It Works</div>
              <h2 className="mt-3 text-3xl font-bold text-neutral-900">Simple Process</h2>
              <ul className="mt-5 space-y-3 text-neutral-700 leading-7">
                <li>1. Share customer name and mobile number.</li>
                <li>2. Tell us the required work or project type.</li>
                <li>3. Our team will contact and provide quotation.</li>
                <li>4. Earn referral benefits after successful order confirmation.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="pb-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="rounded-[28px] bg-gradient-to-r from-emerald-500 to-teal-600 p-8 text-white shadow-xl">
              <div className="grid gap-6 md:grid-cols-2 md:items-center">
                <div>
                  <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/80">Referral Contact</div>
                  <h2 className="mt-3 text-3xl font-bold">Send Leads Today</h2>
                  <p className="mt-3 text-white/90 leading-7">Help someone get quality work done and earn rewards with AMJ Consterior Solutions.</p>
                </div>
                <div className="rounded-2xl bg-white/15 p-6 backdrop-blur space-y-3 text-lg">
                  <div><a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello AMJ Consterior, I want to send a referral lead.')}`} target="_blank" rel="noopener noreferrer" className="underline decoration-white/40 underline-offset-4 inline-flex items-center">📞 WhatsApp: 9611278818</a></div>
                  <div>📧 Email: amjconsterior@gmail.com</div>
                  <div>🎁 Rewards on successful confirmed projects</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (title === "Careers") {
    return (
      <div className="bg-stone-50">
        <section className={`bg-gradient-to-r ${color} py-20 text-white`}>
          <div className="mx-auto max-w-7xl px-6 text-center">
            <div className="text-sm uppercase tracking-[0.24em] text-white/70">Join Our Team</div>
            <h1 className="mt-4 text-4xl font-bold md:text-6xl">Career Opportunities</h1>
            <p className="mx-auto mt-6 max-w-3xl text-white/85">We are hiring passionate professionals to grow with AMJ Consterior Solutions.</p>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-5xl px-6">
            <div className="space-y-8">
            <div className="rounded-[28px] bg-white p-8 shadow-xl ring-1 ring-black/5">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-500">Now Hiring</div>
              <h2 className="mt-3 text-3xl font-bold text-neutral-900">Sales Manager</h2>
              <p className="mt-5 text-neutral-600 leading-7">Lead business growth, manage client relationships, generate new business, supervise field teams, and achieve monthly targets for interior and construction projects.</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2 text-neutral-700">
                <div>
                  <h3 className="font-semibold">Requirements</h3>
                  <ul className="mt-3 space-y-2">
                    <li>✔ Experience in sales / business development</li>
                    <li>✔ Strong communication skills</li>
                    <li>✔ Leadership & team handling ability</li>
                    <li>✔ Field marketing knowledge preferred</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold">Apply Now</h3>
                  <ul className="mt-3 space-y-2">
                    <li>📞 Call / WhatsApp: 9611278818</li>
                    <li>📧 Email: amjconsterior@gmail.com</li>
                    <li>📍 Karnataka Openings</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] bg-white p-8 shadow-xl ring-1 ring-black/5">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Now Hiring</div>
              <h2 className="mt-3 text-3xl font-bold text-neutral-900">Site Engineer</h2>
              <p className="mt-5 text-neutral-600 leading-7">Manage site execution, coordinate labour and vendors, monitor quality, supervise progress, and ensure project delivery as per drawings, budget, and timeline.</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2 text-neutral-700">
                <div>
                  <h3 className="font-semibold">Requirements</h3>
                  <ul className="mt-3 space-y-2">
                    <li>✔ Experience in construction / site supervision</li>
                    <li>✔ Knowledge of drawings, measurements and material handling</li>
                    <li>✔ Ability to manage labour, contractors and daily site work</li>
                    <li>✔ Strong reporting and coordination skills</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold">Apply Now</h3>
                  <ul className="mt-3 space-y-2">
                    <li>📞 Call / WhatsApp: 9611278818</li>
                    <li>📧 Email: amjconsterior@gmail.com</li>
                    <li>📍 Karnataka Openings</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] bg-white p-8 shadow-xl ring-1 ring-black/5">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-600">Now Hiring</div>
              <h2 className="mt-3 text-3xl font-bold text-neutral-900">Design Engineer</h2>
              <p className="mt-5 text-neutral-600 leading-7">Prepare design concepts, technical drawings, production details, and project coordination documents for interior, modular, fabrication, and construction works.</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2 text-neutral-700">
                <div>
                  <h3 className="font-semibold">Requirements</h3>
                  <ul className="mt-3 space-y-2">
                    <li>✔ Experience in design, drafting or project planning</li>
                    <li>✔ Knowledge of AutoCAD, 3D views or design coordination</li>
                    <li>✔ Understanding of materials, measurements and execution details</li>
                    <li>✔ Good communication and documentation skills</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold">Apply Now</h3>
                  <ul className="mt-3 space-y-2">
                    <li>📞 Call / WhatsApp: 9611278818</li>
                    <li>📧 Email: amjconsterior@gmail.com</li>
                    <li>📍 Karnataka Openings</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>
    );
  }

  if (title === "Own a Franchise") {
    const benefits = [
      "Strong brand support and local market guidance",
      "Interior, renovation, and execution business model",
      "Marketing assets, enquiry flow, and pricing framework",
      "Training support for sales, site visits, and customer handling",
    ];

    const steps = [
      "Submit your franchise enquiry",
      "Initial discussion with our team",
      "Location and investment review",
      "Final approval and onboarding",
    ];

    return (
      <div className="bg-stone-50">
        <section className={`bg-gradient-to-r ${color} py-20 text-white`}>
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
              <div>
                <div className="text-sm uppercase tracking-[0.24em] text-white/70">Business Opportunity</div>
                <h1 className="mt-4 text-4xl font-bold md:text-6xl">Own an AMJ Consterior Franchise</h1>
                <p className="mt-6 max-w-2xl text-white/85">Partner with us to grow a premium interior, renovation, and home solutions business in your city with brand, process, and execution support.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#franchise-form" className="rounded-2xl bg-white px-6 py-3 font-semibold text-neutral-900">Apply Now</a>
                  
                </div>
              </div>
              <div className="rounded-[32px] bg-white/10 p-8 backdrop-blur-sm ring-1 ring-white/15">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Why partner with us</div>
                <div className="mt-5 grid gap-4">
                  {benefits.map((benefit) => (
                    <div key={benefit} className="rounded-2xl bg-white/10 px-4 py-4 text-white/90 ring-1 ring-white/10">{benefit}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-500">Ideal Partner Profile</div>
                <h2 className="mt-3 text-3xl font-bold text-neutral-900">Who should apply</h2>
                <div className="mt-6 space-y-4 text-neutral-600">
                  <p>Entrepreneurs looking to build a premium interiors and renovation business.</p>
                  <p>Business owners who already have local market knowledge, customer network, or execution team advantage.</p>
                  <p>Professionals ready to invest in brand building, customer service, and long-term business growth.</p>
                </div>
              </div>

              <div className="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">How it works</div>
                <h2 className="mt-3 text-3xl font-bold text-neutral-900">Simple onboarding process</h2>
                <div className="mt-6 space-y-4">
                  {steps.map((step, idx) => (
                    <div key={step} className="flex items-start gap-4 rounded-2xl bg-stone-50 px-4 py-4 ring-1 ring-neutral-200">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-sm font-bold text-white">{idx + 1}</div>
                      <div className="pt-1 text-neutral-700">{step}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="franchise-form" className="pb-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="rounded-[32px] bg-white p-8 shadow-[0_18px_48px_rgba(15,23,42,0.10)] ring-1 ring-black/5 md:p-12">
              <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">
                <div>
                  <div className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-500">Franchise Enquiry</div>
                  <h2 className="mt-3 text-3xl font-bold text-neutral-900 md:text-4xl">Let’s explore your city opportunity</h2>
                  <p className="mt-4 text-neutral-600">Share your contact details, city, expected investment range, and a little about your background. Our team will review and connect with you.</p>
                </div>

                <div className="grid gap-4">
                  <input value={franchiseForm.name} onChange={(e) => updateFranchiseForm("name", e.target.value)} className="rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none sm:px-5 sm:py-4 sm:text-base" placeholder="Full Name *" />
                  <input value={franchiseForm.phone} onChange={(e) => updateFranchiseForm("phone", e.target.value)} inputMode="numeric" maxLength={10} className="rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none sm:px-5 sm:py-4 sm:text-base" placeholder="Mobile Number *" />
                  <input value={franchiseForm.city} onChange={(e) => updateFranchiseForm("city", e.target.value)} className="rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none sm:px-5 sm:py-4 sm:text-base" placeholder="Preferred City *" />
                  <input value={franchiseForm.investment} onChange={(e) => updateFranchiseForm("investment", e.target.value)} className="rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none sm:px-5 sm:py-4 sm:text-base" placeholder="Expected Investment Range" />
                  <input value={franchiseForm.experience} onChange={(e) => updateFranchiseForm("experience", e.target.value)} className="rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none sm:px-5 sm:py-4 sm:text-base" placeholder="Business / Industry Experience" />
                  <textarea value={franchiseForm.message} onChange={(e) => updateFranchiseForm("message", e.target.value)} className="min-h-[130px] rounded-2xl border border-neutral-300 px-5 py-4 outline-none" placeholder="Tell us about your interest, location, or business plan" />
                  <button type="button" onClick={submitFranchiseLead} disabled={franchiseStatus === "saving"} className="rounded-2xl bg-neutral-900 px-6 py-4 font-semibold text-white disabled:opacity-60">{franchiseStatus === "saving" ? "Submitting..." : "Submit Franchise Enquiry"}</button>
                  {franchiseStatus === "done" && <div className="text-sm font-medium text-emerald-600">Franchise enquiry submitted successfully.</div>}
                  {franchiseError && <div className="text-sm font-medium text-rose-600">{franchiseError}</div>}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <section className={`bg-gradient-to-r ${color} py-20 text-white`}>
      <div className="mx-auto max-w-7xl px-6 text-center">
        <div className="text-sm uppercase tracking-[0.25em] text-white/70">{group}</div>
        <h1 className="mt-4 text-4xl font-bold md:text-6xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-3xl text-white/80">{intro}</p>
        <Link to="/" className="mt-8 inline-block rounded-2xl bg-white px-6 py-3 font-semibold text-neutral-900">Back to Home</Link>
      </div>
    </section>
  );
}

function LandingHero({ titleTop, titleMain, titleBottom, image, nextLink, features }: { titleTop: string; titleMain: string; titleBottom: string; image: string; nextLink: string; features: string[] }) {
  return (
    <div>
      <section className="relative min-h-[78vh] overflow-hidden text-white">
        <SmartImage src={image} alt={titleMain} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/35 to-black/70" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-[1fr_0.95fr] md:items-center">
          <div />
          <div className="rounded-[32px] border border-white/10 bg-black/20 p-8 text-left shadow-2xl backdrop-blur-sm md:p-10">
            <div className="text-2xl font-medium text-white/90 md:text-4xl">{titleTop}</div>
            <h1 className="mt-2 text-4xl font-extrabold leading-tight md:text-6xl">{titleMain}</h1>
            <div className="mt-2 text-2xl font-semibold text-white/90 md:text-4xl">{titleBottom}</div>
            <Link to={nextLink} className="mt-8 inline-flex rounded-2xl bg-cyan-500 px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-cyan-400">Calculate Now</Link>
            <div className="mt-8 grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
              {features.map((item) => (
                <div key={item} className="text-sm font-medium text-white/90">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function CalculatorShell({ children, step, label, titleText }: { children: React.ReactNode; step: string; label: string; titleText: string }) {
  return (
    <div className="min-h-[90vh] bg-stone-100 py-10 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-[28px] bg-white shadow-xl ring-1 ring-neutral-200 md:rounded-[36px]">
          <div className="border-b border-neutral-200 px-8 py-6 md:px-12">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700 sm:text-sm sm:tracking-[0.22em]">{label}</div>
                <h1 className="mt-2 text-xl font-semibold text-neutral-900 md:text-2xl">{titleText}</h1>
              </div>
              <div className="text-sm font-semibold text-neutral-500">{step}</div>
            </div>
          </div>
          <div className="px-5 py-8 sm:px-8 md:px-12">{children}</div>
        </div>
      </div>
    </div>
  );
}

function PackageStep({ title, step, packages, selectedPackage, setSelectedPackage, backLink, nextLink }: { title: string; step: string; packages: Array<{ name: string; desc: string; points: string[]; image: string }>; selectedPackage: string; setSelectedPackage: (value: string) => void; backLink: string; nextLink: string }) {
  return (
    <CalculatorShell step={step} label="Package" titleText="Pick your package">
      <div className="grid gap-4 p-0 md:grid-cols-3">
        {packages.map((pkg) => (
          <button key={pkg.name} type="button" onClick={() => setSelectedPackage(pkg.name)} className={`rounded-2xl border p-4 text-left transition ${selectedPackage === pkg.name ? "border-rose-500 ring-2 ring-rose-200" : "border-neutral-200 hover:border-rose-300"}`}>
            <div className="text-lg font-bold text-neutral-900">{pkg.name}</div>
            <p className="mt-1 text-sm text-neutral-600">{pkg.desc}</p>
            <SmartImage src={pkg.image} alt={pkg.name} className="mt-3 h-40 w-full rounded-xl object-cover" />
            <ul className="mt-4 space-y-2 text-sm text-neutral-700">
              {pkg.points.map((p) => <li key={p}>✔ {p}</li>)}
            </ul>
          </button>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to={backLink} className="font-semibold text-rose-500">BACK</Link>
        <Link to={nextLink} className="rounded-full bg-rose-500 px-8 py-3 font-bold text-white hover:bg-rose-600">GET QUOTE</Link>
      </div>
    </CalculatorShell>
  );
}

function QuoteStepShell({ children, titleTextForm, titleTextResult, step }: { children: React.ReactNode; titleTextForm: string; titleTextResult: string; step: string }) {
  return (
    <div className="min-h-[90vh] bg-stone-100 py-10 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-[28px] bg-white shadow-xl ring-1 ring-neutral-200 md:rounded-[36px]">{children}</div>
      </div>
    </div>
  );
}

function StepFooter({ backLink, onNext, loading, nextLabel }: { backLink: string; onNext: () => void; loading: boolean; nextLabel: string }) {
  return (
    <div className="flex flex-col items-stretch justify-between gap-3 border-t border-neutral-200 px-5 py-5 sm:flex-row sm:items-center md:px-12">
      <Link to={backLink} className="font-semibold text-rose-500">BACK</Link>
      <button type="button" onClick={onNext} disabled={loading} className="rounded-full bg-rose-500 px-10 py-4 font-bold text-white hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-60">
        {loading ? "SUBMITTING..." : nextLabel}
      </button>
    </div>
  );
}

function EstimateResultCard({ min, max, baseCost, rateNote, details, onEdit }: { min: number; max: number; baseCost?: number; rateNote?: string; details: string[]; onEdit: () => void }) {
  return (
    <>
      <div className="px-5 py-8 sm:px-8 md:px-12">
        <div className="mx-auto max-w-2xl space-y-6">
          <div className="rounded-[32px] bg-gradient-to-r from-rose-500 to-pink-500 p-8 text-white shadow-lg">
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">Estimated Budget Range</div>
            <div className="mt-4 text-4xl font-extrabold md:text-5xl">₹{min.toLocaleString("en-IN")} – ₹{max.toLocaleString("en-IN")}</div>
            <p className="mt-4 max-w-xl text-white/90">This isn't a final quote and can be customised to suit your needs.</p>
            {typeof baseCost === "number" && (
              <div className="mt-5 rounded-2xl bg-white/15 px-5 py-4 backdrop-blur-sm ring-1 ring-white/20">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-white/75">Approx Base Cost</div>
                <div className="mt-2 text-2xl font-extrabold text-white">₹{baseCost.toLocaleString("en-IN")}</div>
                {rateNote && <div className="mt-1 text-sm text-white/85">{rateNote}</div>}
              </div>
            )}
            <button type="button" className="mt-6 rounded-2xl bg-white px-6 py-3 font-semibold text-rose-600">View detailed summary</button>
          </div>
          <div className="rounded-3xl bg-stone-50 p-6 ring-1 ring-neutral-200">
            <h3 className="text-2xl font-bold text-neutral-900">Want an accurate quote?</h3>
            <p className="mt-3 text-neutral-600">Book a free consultation with our designer to get a detailed quote for your interiors.</p>
            <button type="button" className="mt-6 rounded-2xl bg-neutral-900 px-6 py-3 font-semibold text-white">Get Detailed Quote</button>
          </div>
          <div className="rounded-3xl bg-white p-6 ring-1 ring-neutral-200">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500">Calculated From</div>
            {details.map((detail) => <div key={detail} className="mt-2 text-neutral-600">{detail}</div>)}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-neutral-200 px-8 py-6 md:px-12">
        <button type="button" onClick={onEdit} className="font-semibold text-rose-500">BACK</button>
        <button type="button" onClick={onEdit} className="rounded-full bg-neutral-900 px-10 py-4 font-bold text-white">EDIT DETAILS</button>
      </div>
    </>
  );
}

function KitchenDiagram({ shape }: { shape: string }) {
  switch (shape) {
    case "Straight":
      return <svg viewBox="0 0 320 170" className="h-40 w-full"><rect x="70" y="72" width="180" height="28" rx="6" fill="#eadfda" stroke="#d9a8a0" /><rect x="125" y="54" width="70" height="28" rx="4" fill="none" stroke="#e5928d" strokeWidth="2" /><text x="160" y="73" textAnchor="middle" fontSize="18" fill="#4b3446">A</text></svg>;
    case "U-shaped":
      return <svg viewBox="0 0 320 170" className="h-40 w-full"><rect x="75" y="40" width="26" height="90" rx="6" fill="#eadfda" stroke="#d9a8a0" /><rect x="219" y="40" width="26" height="90" rx="6" fill="#eadfda" stroke="#d9a8a0" /><rect x="75" y="104" width="170" height="26" rx="6" fill="#eadfda" stroke="#d9a8a0" /><rect x="121" y="20" width="78" height="28" rx="4" fill="none" stroke="#e5928d" strokeWidth="2" /><text x="160" y="39" textAnchor="middle" fontSize="18" fill="#4b3446">A</text><rect x="252" y="64" width="28" height="64" rx="4" fill="none" stroke="#e5928d" strokeWidth="2" /><text x="266" y="102" textAnchor="middle" fontSize="18" fill="#4b3446">B</text><rect x="38" y="64" width="28" height="64" rx="4" fill="none" stroke="#e5928d" strokeWidth="2" /><text x="52" y="102" textAnchor="middle" fontSize="18" fill="#4b3446">C</text></svg>;
    case "Parallel":
      return <svg viewBox="0 0 320 170" className="h-40 w-full"><rect x="70" y="42" width="180" height="24" rx="6" fill="#eadfda" stroke="#d9a8a0" /><rect x="70" y="104" width="180" height="24" rx="6" fill="#eadfda" stroke="#d9a8a0" /><rect x="124" y="16" width="72" height="24" rx="4" fill="none" stroke="#e5928d" strokeWidth="2" /><text x="160" y="33" textAnchor="middle" fontSize="18" fill="#4b3446">A</text><rect x="258" y="69" width="24" height="32" rx="4" fill="none" stroke="#e5928d" strokeWidth="2" /><text x="270" y="90" textAnchor="middle" fontSize="18" fill="#4b3446">B</text></svg>;
    case "Island":
      return <svg viewBox="0 0 320 170" className="h-40 w-full"><rect x="70" y="38" width="180" height="24" rx="6" fill="#eadfda" stroke="#d9a8a0" /><rect x="124" y="95" width="72" height="24" rx="6" fill="#eadfda" stroke="#d9a8a0" /><rect x="124" y="14" width="72" height="22" rx="4" fill="none" stroke="#e5928d" strokeWidth="2" /><text x="160" y="29" textAnchor="middle" fontSize="18" fill="#4b3446">A</text><rect x="204" y="95" width="22" height="24" rx="4" fill="none" stroke="#e5928d" strokeWidth="2" /><text x="215" y="112" textAnchor="middle" fontSize="18" fill="#4b3446">B</text></svg>;
    default:
      return <svg viewBox="0 0 320 170" className="h-40 w-full"><rect x="70" y="42" width="116" height="26" rx="6" fill="#eadfda" stroke="#d9a8a0" /><rect x="160" y="42" width="26" height="84" rx="6" fill="#eadfda" stroke="#d9a8a0" /><rect x="112" y="18" width="78" height="24" rx="4" fill="none" stroke="#e5928d" strokeWidth="2" /><text x="151" y="35" textAnchor="middle" fontSize="18" fill="#4b3446">A</text><rect x="194" y="66" width="24" height="52" rx="4" fill="none" stroke="#e5928d" strokeWidth="2" /><text x="206" y="99" textAnchor="middle" fontSize="18" fill="#4b3446">B</text></svg>;
  }
}

function MeasureInput({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <div className="flex items-center gap-4">
      <label className="w-6 text-3xl font-semibold text-slate-700">{label}</label>
      <input type="number" min="4" max="30" value={value} onChange={(e) => onChange(Number(e.target.value) || 0)} className="w-full rounded-xl border border-neutral-300 px-4 py-3 outline-none" />
      <span className="text-3xl text-slate-700">ft.</span>
    </div>
  );
}

function DesignIdeasHomePage() {
  const featuredDesigns = [
    {
      title: "Modular Kitchen Designs",
      image: img("design-ideas/modular-kitchen-featured.jpg"),
      excerpt: "Explore layout-led kitchen ideas with storage-friendly planning, finish combinations, and modern Indian usability.",
    },
    {
      title: "TV Unit Designs",
      image: img("design-ideas/tv-unit-featured-1.jpg"),
      excerpt: "Discover marble panels, floating consoles, slatted backdrops and premium entertainment wall concepts.",
    },
    {
      title: "Wardrobe Designs",
      image: img("design-ideas/wardrobe-featured.jpg"),
      excerpt: "Find sliding, hinged and storage-smart wardrobe ideas designed around real bedroom use and room size.",
    },
  ];

  const categoryRows = [
    {
      label: "Most Popular",
      items: ["Modular Kitchen Designs", "Living Room Designs", "Master Bedroom Designs", "Wardrobe Designs", "False Ceiling Designs", "Bathroom Designs"],
    },
    {
      label: "Space Ideas",
      items: ["Balcony Designs", "Dining Room Designs", "Home Office Designs", "Study Room Designs", "Kids Bedroom Designs", "Guest Bedroom Designs"],
    },
    {
      label: "Details & Surfaces",
      items: ["TV Unit Designs", "Wall Decor Designs", "Wall Paint Designs", "Home Wallpaper Designs", "Flooring Designs", "Tile Designs"],
    },
  ];

  return (
    <div className="bg-stone-50">
      <section className="bg-gradient-to-r from-amber-950 via-stone-900 to-neutral-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div>
              <div className="text-sm uppercase tracking-[0.24em] text-white/70">AMJ Design Ideas</div>
              <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">Browse design inspiration for every room and detail</h1>
              <p className="mt-6 max-w-2xl text-white/80">Explore curated inspiration across kitchens, bedrooms, bathrooms, wardrobes, ceilings, walls, balconies and more to find styles that match your space and budget.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to={toSlug(featuredDesigns[0].title)} className="rounded-2xl bg-white px-6 py-3 font-semibold text-neutral-900">Explore Top Designs</Link>
                <Link to="/get-quote" className="rounded-2xl border border-white/20 px-6 py-3 font-semibold text-white">Book Free Consultation</Link>
              </div>
            </div>
            <div className="rounded-[36px] border border-white/12 bg-white/8 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.18)] backdrop-blur-xl ring-1 ring-white/15">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Browse by category</div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {["Kitchen", "Living", "Bedroom", "Wardrobe", "Ceiling", "Bathroom"].map((item) => (
                  <div key={item} className="rounded-2xl bg-white/10 px-4 py-3 text-white/90 ring-1 ring-white/10">{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-500">Featured Design Categories</div>
            <h2 className="mt-3 text-3xl font-bold text-neutral-900">Start with the most searched ideas</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <Link to={toSlug(featuredDesigns[0].title)} className="group overflow-hidden rounded-[36px] border border-white/70 bg-white/88 shadow-[0_24px_60px_rgba(15,23,42,0.12)] ring-1 ring-black/5 backdrop-blur-sm">
              <div className="h-[340px] overflow-hidden">
                <SmartImage src={featuredDesigns[0].image} alt={featuredDesigns[0].title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-8">
                <div className="text-xs font-bold uppercase tracking-[0.18em] text-rose-500">Editor’s Pick</div>
                <h3 className="mt-3 text-3xl font-bold text-neutral-900">{featuredDesigns[0].title}</h3>
                <p className="mt-4 text-neutral-600 leading-7">{featuredDesigns[0].excerpt}</p>
              </div>
            </Link>
            <div className="grid gap-6">
              {featuredDesigns.slice(1).map((item) => (
                <Link key={item.title} to={toSlug(item.title)} className="group grid overflow-hidden rounded-[32px] border border-white/70 bg-white/88 shadow-[0_18px_48px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm sm:grid-cols-[0.42fr_0.58fr]">
                  <div className="h-48 overflow-hidden sm:h-full">
                    <SmartImage src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <div className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-700">Popular</div>
                    <h3 className="mt-3 text-2xl font-bold text-neutral-900">{item.title}</h3>
                    <p className="mt-3 text-neutral-600 leading-7">{item.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-6 space-y-8">
          {categoryRows.map((row) => (
            <div key={row.label} className="rounded-[34px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-600">{row.label}</div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {row.items.map((item) => (
                  <Link key={item} to={toSlug(item)} className="rounded-2xl bg-stone-50 px-5 py-4 text-neutral-700 ring-1 ring-neutral-200 transition hover:bg-white hover:text-neutral-900 hover:ring-rose-200">
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function MagazineHomePage() {
  const featuredArticles = [
    {
      title: "Ceiling Design",
      image: img("knowledge-center/ceiling-design-featured.jpg"),
      excerpt: "Modern ceiling planning ideas that improve lighting, proportion and the premium feel of your home.",
    },
    {
      title: "Home Renovation Ideas",
      image: img("knowledge-center/renovation-featured.jpg"),
      excerpt: "Plan renovation in the right sequence to avoid delays, hidden costs and poor finish quality.",
    },
    {
      title: "Materials Guide",
      image: img("knowledge-center/materials-featured.jpg"),
      excerpt: "Compare finishes, surfaces and practical material choices before you commit to execution.",
    },
  ];

  const roomTopics = ["Room Ideas", "Furniture Ideas", "Home Decor", "Wall Design Ideas"];
  const practicalTopics = ["Interior Advice", "Expert Advice", "Home Organisation", "Vastu Tips"];
  const trendingTopics = ["Lighting Ideas", "Ceiling Design", "Materials Guide", "Commercial Interiors"];

  return (
    <div className="bg-stone-50">
      <section className="bg-gradient-to-r from-neutral-950 via-slate-900 to-neutral-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="text-sm uppercase tracking-[0.24em] text-white/70">AMJ Design Magazine</div>
              <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">Ideas, guides and expert knowledge for better spaces</h1>
              <p className="mt-6 max-w-2xl text-white/80">Explore design inspiration, renovation tips, materials guidance and practical planning advice for homes, offices and modern interiors.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to={toSlug(featuredArticles[0].title)} className="rounded-2xl bg-white px-6 py-3 font-semibold text-neutral-900">Read Featured Story</Link>
                <Link to="/get-quote" className="rounded-2xl border border-white/20 px-6 py-3 font-semibold text-white">Get Free Consultation</Link>
              </div>
            </div>
            <div className="rounded-[36px] border border-white/12 bg-white/8 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.18)] backdrop-blur-xl ring-1 ring-white/15">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Trending now</div>
              <div className="mt-5 grid gap-3">
                {trendingTopics.map((item) => (
                  <Link key={item} to={toSlug(item)} className="rounded-2xl bg-white/10 px-4 py-3 text-white/90 ring-1 ring-white/10 transition hover:bg-white/15">
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-500">Featured Stories</div>
              <h2 className="mt-3 text-3xl font-bold text-neutral-900">Start with our top reads</h2>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <Link to={toSlug(featuredArticles[0].title)} className="group overflow-hidden rounded-[36px] border border-white/70 bg-white/88 shadow-[0_24px_60px_rgba(15,23,42,0.12)] ring-1 ring-black/5 backdrop-blur-sm">
              <div className="h-[320px] overflow-hidden">
                <SmartImage src={featuredArticles[0].image} alt={featuredArticles[0].title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-8">
                <div className="text-xs font-bold uppercase tracking-[0.18em] text-rose-500">Editor’s Pick</div>
                <h3 className="mt-3 text-3xl font-bold text-neutral-900">{featuredArticles[0].title}</h3>
                <p className="mt-4 text-neutral-600 leading-7">{featuredArticles[0].excerpt}</p>
                <div className="mt-6 inline-flex items-center gap-2 font-semibold text-neutral-900">Read article <ArrowRight className="h-4 w-4" /></div>
              </div>
            </Link>
            <div className="grid gap-6">
              {featuredArticles.slice(1).map((item) => (
                <Link key={item.title} to={toSlug(item.title)} className="group grid overflow-hidden rounded-[32px] border border-white/70 bg-white/88 shadow-[0_18px_48px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm sm:grid-cols-[0.42fr_0.58fr]">
                  <div className="h-48 overflow-hidden sm:h-full">
                    <SmartImage src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <div className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-700">Featured</div>
                    <h3 className="mt-3 text-2xl font-bold text-neutral-900">{item.title}</h3>
                    <p className="mt-3 text-neutral-600 leading-7">{item.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-6 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[34px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-600">Room by Room</div>
            <h2 className="mt-3 text-3xl font-bold text-neutral-900">Design ideas for everyday spaces</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {roomTopics.map((item) => (
                <Link key={item} to={toSlug(item)} className="rounded-2xl bg-stone-50 px-4 py-4 text-neutral-700 ring-1 ring-neutral-200 transition hover:bg-white hover:ring-rose-200">
                  {item}
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-[34px] border border-white/70 bg-white/90 p-8 shadow-[0_22px_56px_rgba(15,23,42,0.10)] ring-1 ring-black/5 backdrop-blur-sm">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">Practical Knowledge</div>
            <h2 className="mt-3 text-3xl font-bold text-neutral-900">Guides that help you decide better</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {practicalTopics.map((item) => (
                <Link key={item} to={toSlug(item)} className="rounded-2xl bg-stone-50 px-4 py-4 text-neutral-700 ring-1 ring-neutral-200 transition hover:bg-white hover:ring-rose-200">
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-[32px] bg-gradient-to-r from-neutral-900 to-slate-800 p-8 text-white shadow-[0_18px_48px_rgba(15,23,42,0.18)] md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Need help with your project?</div>
                <h2 className="mt-3 text-3xl font-bold md:text-4xl">Turn design inspiration into real execution</h2>
                <p className="mt-4 max-w-2xl text-white/80">Get help with interiors, roofing, renovation, fabrication and room planning from AMJ Consterior.</p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Link to="/get-quote" className="rounded-2xl bg-white px-6 py-3 font-semibold text-neutral-900">Get Quote</Link>
                
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FloatingWhatsApp() {
  const location = useLocation();
  const pageLabel = useMemo(() => {
    if (location.pathname === "/") return "homepage";
    return location.pathname.replace(/^\//, "").replace(/-/g, " ") || "website";
  }, [location.pathname]);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[80] flex justify-end px-3 pb-4 sm:px-4 sm:pb-4">
      <div className="relative pointer-events-auto">
        <div className="absolute inset-0 rounded-full bg-[#25D366]/30 blur-xl" />
        <a
          href={getWhatsAppLink(`Hello AMJ Consterior, I am interested in your services. I am currently viewing the ${pageLabel} page.`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with AMJ Consterior on WhatsApp"
          className="group relative flex h-11 w-11 items-center justify-center rounded-full sm:h-12 sm:w-12 border border-white/30 bg-[linear-gradient(135deg,rgba(37,211,102,0.96),rgba(22,163,74,0.96))] text-white shadow-[0_14px_32px_rgba(37,211,102,0.32)] ring-1 ring-black/5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_18px_40px_rgba(37,211,102,0.40)] sm:h-[52px] sm:w-[52px]"
          title="WhatsApp Us"
        >
          <span className="absolute inset-0 rounded-full border border-white/20 opacity-60 animate-pulse" />
          <svg viewBox="0 0 32 32" className="relative h-5 w-5 fill-current sm:h-[22px] sm:w-[22px]" aria-hidden="true">
            <path d="M19.11 17.34c-.27-.14-1.61-.79-1.86-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.33-.8-.71-1.34-1.58-1.5-1.85-.16-.27-.02-.41.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.45-.61-.46l-.52-.01c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.26 0 1.33.97 2.61 1.11 2.79.14.18 1.91 2.92 4.63 4.09.65.28 1.16.44 1.55.56.65.21 1.24.18 1.71.11.52-.08 1.61-.66 1.84-1.3.23-.64.23-1.19.16-1.3-.07-.11-.25-.18-.52-.32z" />
            <path d="M16.03 3C8.84 3 3 8.73 3 15.79c0 2.26.61 4.46 1.78 6.39L3 29l7.07-1.84a13.13 13.13 0 0 0 5.96 1.42h.01C23.22 28.58 29 22.85 29 15.79 29 8.73 23.22 3 16.03 3zm0 23.38h-.01a10.9 10.9 0 0 1-5.56-1.52l-.4-.24-4.19 1.09 1.12-4.05-.26-.41a10.52 10.52 0 0 1-1.63-5.46c0-5.84 4.9-10.59 10.93-10.59 6.03 0 10.93 4.75 10.93 10.59 0 5.84-4.91 10.59-10.94 10.59z" />
          </svg>
        </a>
      </div>
    </div>
  );
}

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24 text-center">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-4 text-neutral-600">The page you requested does not exist. Return home or contact us for help.</p>
      <Link to="/" className="mt-8 inline-block rounded-2xl bg-neutral-900 px-6 py-3 font-semibold text-white">Go to Home</Link>
    </section>
  );
}



export default function InteriorDesignWebsite({ url }: { url?: string }) {
  const content = (
    <>
      <SiteMetadata pages={getPublicPages()} />
      <ScrollManager />
      <div className="min-h-screen bg-stone-50 text-neutral-900">
        <Header />
        <FloatingWhatsApp />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/design-ideas" element={<DesignIdeasHomePage />} />
          <Route path="/knowledge-center" element={<MagazineHomePage />} />
          <Route path="/get-quote" element={<QuoteLeadPage />} />
          <Route path="/privacy-policy" element={<PrivacyPage />} />
          {allPages.map((page) => (
            <Route key={page.slug} path={page.slug} element={<SubPage title={page.title} group={page.group} intro={page.intro} color={page.color} />} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </>
  );
  return url ? <StaticRouter location={url}>{content}</StaticRouter> : <BrowserRouter>{content}</BrowserRouter>;
}

