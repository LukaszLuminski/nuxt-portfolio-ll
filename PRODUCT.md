# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The portfolio serves both frontend employers and project clients. Employers and recruiters evaluate Łukasz's suitability for frontend roles; clients evaluate his suitability for their web projects. Neither audience has priority over the other.

## Product Purpose

Present Łukasz Łumiński's frontend experience and selected work so visitors can assess his skills and start a conversation about a role or project. Successful visits lead to relevant role or project enquiries.

## Positioning

Łukasz is a frontend developer specialising in Vue, Nuxt, and TypeScript, with professional frontend experience since June 2020. His work focuses on responsive, accessible, maintainable interfaces and careful attention to usability and detail.

## Operating Context

Visitors can explore selected projects and case studies, review skills and background, download a résumé, follow GitHub and LinkedIn links, and send an enquiry. A portfolio assistant answers questions using bundled project context. An optional blog provides longer-form technical writing.

## Capabilities and Constraints

- The existing application uses Nuxt, Vue, TypeScript, Tailwind CSS, and Nuxt Content.
- Project content is maintained in `content/projects/*.yml`; blog content is in `content/blog/*.md`; homepage copy is in `features/*/content.ts`.
- Project detail pages support implementation details, stack, highlights, case-study content, and live or source links.
- The contact form includes validation and spam handling. Email delivery requires the configured Resend credentials and sender/recipient settings.
- The portfolio assistant requires server-side OpenAI configuration.
- The blog is opt-in through `NUXT_PUBLIC_BLOG_ENABLED`.
- The site supports responsive web layouts. Preserve access to projects, résumé, contact, and assistant when changing the interface.

## Brand Commitments

The public name is Lukasz Luminski; the Polish spelling is Łukasz Łumiński. Existing public copy is in English. Preserve the confirmed identity, specialisation, and experience history. No additional binding brand constraints were specified during initialization.

## Evidence on Hand

- Project records: `content/projects/`, including Body & Soul Therapy, Euphoria Sports Therapy, a burger restaurant, a Vue currency converter, and this portfolio. Use each record's actual scope and links when describing the work.
- Résumé: `public/lukasz_luminski_resume.pdf`.
- Portrait: `public/images/about/lukasz.webp`.
- Experience and background copy: `features/about/content.ts`.
- Professional profile links: `features/hero/content.ts` and `features/contact/content.ts`.
- Technical articles: `content/blog/`; public availability depends on the blog feature flag.

The owner confirmed the core product facts during initialization. Do not invent client endorsements, outcome metrics, or additional experience claims.

## Product Principles

- Help both employers and clients evaluate relevance and make contact.
- Ground skill claims in real project work and confirmed professional experience.
- Keep project purpose, contribution, implementation, and links easy to understand.
- Preserve truthful content and usable, accessible paths through the portfolio.

## Open Decisions

No additional product-specific accessibility standard, audience geography, or availability commitments were established during initialization.
