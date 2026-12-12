"use client";

import { useEffect, useState } from "react";
import ContactModal from "@/components/site/contact-modal";

/**
 * GlobalContactModal — listens for a custom DOM event `open-contact-modal`
 * (optionally with `detail: { service?: string }`) fired by any CTA across the site.
 */
export default function GlobalContactModal() {
  const [open, setOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState("");

  useEffect(() => {
    const onOpen = (e: Event) => {
      e.preventDefault();
      const custom = e as CustomEvent<{ service?: string }>;
      if (custom.detail?.service) {
        setPreselectedService(custom.detail.service);
      } else {
        setPreselectedService("");
      }
      setOpen(true);
    };
    window.addEventListener("open-contact-modal", onOpen as EventListener);
    return () =>
      window.removeEventListener("open-contact-modal", onOpen as EventListener);
  }, []);

  return (
    <ContactModal
      open={open}
      initialService={preselectedService}
      onClose={() => setOpen(false)}
    />
  );
}
