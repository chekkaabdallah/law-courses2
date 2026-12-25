# Project memory

## Product intent & audience

- UX/UI redesign of an Arabic university law lecture portal for "Introduction to Legal Sciences" (مدخل إلى العلوم القانونية).
- Hard requirement: preserve all original course content verbatim (10 lecture files) — no rewording, restructuring, or omission of titles/paragraphs.
- Audience: Arabic-speaking law students accessing lecture materials.

## Brand personality & voice

- Professional, academic, trustworthy tone appropriate for a university law faculty.
- Arabic-language interface (RTL implications likely relevant to layout).

## Visual design & UX direction

- Fully redesigned UI expected: beautiful, production-quality, not cookie-cutter (per `.bolt/prompt` styling instructions).
- Stack: Vite + React, Tailwind CSS, lucide-react icons, `@/` path alias — no extra UI/icon packages unless needed.
- Content delivery: lectures served as files from the build output; a redirect/config file maps legacy URLs (e.g. `/coure01_law_social_sciences`) to lecture files so old links keep working.

## Decisions, constraints & rationale

- All 10 lecture files verified present at exact paths the app requests (10/10 OK).
- Content fidelity verified byte-for-byte against the original published site (10/10 identical).
- Build output verified: site page + 10 lecture files + redirects/config file, with all legacy redirects resolving to existing files (10/10).
- Content preservation treated as non-negotiable; redesign applies to presentation only, not content.

## Open questions & assumptions

- Visual/browser preview cannot be verified in the dev environment — user must spot-check the live preview; any unexpected behavior needs user's exact description to fix.
- Assumed lecture file set is stable at 10 files; confirm if more lectures will be added later.
- Legacy URL pattern (`/coure01_law_social_sciences`) suggests a typo ("coure") in the original source — preserved as-is for redirect compatibility; confirm no desire to normalize URLs.