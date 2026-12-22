"use client";

import { useLocale } from "../../i18n/LocaleProvider";

export function SkipLink() {
  const { t } = useLocale();
  return (
    <a href="#main-content" className="skip-link">
      {t.ui.skip}
    </a>
  );
}
