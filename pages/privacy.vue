<script setup lang="ts">
import { ArrowLeft } from '@lucide/vue'
import { heroContent } from '~/features/hero/content'
import { storeTargetSection } from '~/utils/portfolioNavigation'

const {
  public: { siteUrl }
} = useRuntimeConfig()
const canonicalSiteUrl = siteUrl.replace(/\/$/, '')
const privacyUrl = `${canonicalSiteUrl}/privacy`
const pageTitle = `Privacy Policy | ${heroContent.name}`
const pageDescription =
  'How personal information is collected and used on the portfolio website of Lukasz Luminski.'

async function navigateToContact() {
  storeTargetSection('contact')
  await navigateTo('/')
}

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  ogType: 'website',
  ogUrl: privacyUrl
})

useHead({
  link: [{ rel: 'canonical', href: privacyUrl }]
})
</script>

<template>
  <main class="min-h-screen bg-[#07090d] text-white">
    <section class="relative overflow-hidden pb-20 pt-28 sm:pb-28">
      <div
        class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.032)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.032)_1px,transparent_1px)] bg-[size:44px_44px]"
      />
      <div
        class="absolute inset-0 bg-[radial-gradient(ellipse_at_16%_4%,rgba(14,165,233,0.16),transparent_34%),radial-gradient(ellipse_at_82%_0%,rgba(245,158,11,0.09),transparent_30%),linear-gradient(180deg,rgba(7,9,13,0.42),rgba(7,9,13,0.98)_42%)]"
      />

      <div class="container relative">
        <NuxtLink
          to="/"
          class="text-white/62 inline-flex items-center gap-2 text-sm font-medium transition hover:text-white"
        >
          <ArrowLeft class="size-4" />
          Back to portfolio
        </NuxtLink>

        <div class="mt-8 max-w-3xl">
          <p
            class="text-sm font-semibold uppercase tracking-[0.22em] text-sky-200/55"
          >
            Your information
          </p>
          <h1
            class="mt-4 text-3xl font-semibold leading-tight text-white sm:text-[2.5rem]"
          >
            Privacy Policy
          </h1>
          <p class="text-white/68 mt-5 text-lg leading-8">
            This policy explains what information this website collects, why it
            is used, and the choices available to you.
          </p>
          <p class="text-white/48 mt-3 text-sm">Last updated: 31 August 2026</p>
        </div>

        <div
          class="mt-12 max-w-3xl rounded border border-white/10 bg-white/[0.035] p-6 shadow-line sm:p-8"
        >
          <section class="pb-6 sm:pb-8">
            <h2 class="text-xl font-semibold text-white">Who is responsible</h2>
            <div class="text-white/68 mt-4 space-y-4 text-base leading-8">
              <p>
                I, Lukasz Luminski, am responsible for how personal information
                collected through this portfolio website is used. You can ask me
                about your information through the
                <button
                  type="button"
                  class="text-white/68 font-medium underline decoration-current underline-offset-4 transition hover:text-white"
                  @click="navigateToContact"
                >
                  contact form</button
                >.
              </p>
            </div>
          </section>

          <section class="border-t border-white/10 py-6 sm:py-8">
            <h2 class="text-xl font-semibold text-white">Contact enquiries</h2>
            <div class="text-white/68 mt-4 space-y-4 text-base leading-8">
              <p>
                When you use the contact form, the website collects your name,
                email address, subject, and message. This information is used
                only to review and respond to your enquiry and to continue any
                correspondence you request.
              </p>
              <p>
                I need this information to reply to you. If you contact me about
                working together, I process it because it may be necessary to
                discuss a contract. For other genuine enquiries, replying is a
                legitimate business interest.
              </p>
              <p>
                Form submissions are delivered using Resend, which processes the
                information as an email service provider. Ordinary enquiries are
                normally deleted within 12 months of the last exchange, unless
                they need to be kept longer for an ongoing relationship or legal
                obligation.
              </p>
            </div>
          </section>

          <section class="border-t border-white/10 py-6 sm:py-8">
            <h2 class="text-xl font-semibold text-white">
              Portfolio assistant
            </h2>
            <div class="text-white/68 mt-4 space-y-4 text-base leading-8">
              <p>
                Questions submitted to the portfolio assistant, together with
                the recent conversation needed to answer them, are sent to
                OpenAI to generate a response. OpenAI is instructed not to store
                these API responses. Do not include confidential or sensitive
                personal information in a question.
              </p>
              <p>
                If you use voice dictation, the site sends your recording to
                OpenAI to convert it to text. You can edit the text before
                submitting it as a question. The site does not save the audio in
                your conversation history.
              </p>
              <p>
                Conversation history is stored in your browser's session storage
                so it remains available while you use the site. It is removed
                when you reset the conversation or end the browser session. Your
                IP address is also used in server memory to enforce request
                limits for questions and dictation. This information is needed
                to provide the assistant and protect it from misuse.
              </p>
            </div>
          </section>

          <section class="border-t border-white/10 py-6 sm:py-8">
            <h2 class="text-xl font-semibold text-white">
              Who receives your information
            </h2>
            <div class="text-white/68 mt-4 space-y-4 text-base leading-8">
              <p>
                Information is shared only with providers needed to operate the
                website: the hosting and infrastructure provider, Resend for
                contact-form delivery, and OpenAI for assistant responses and
                voice transcription. These providers may handle information in
                other countries. When data protection law requires it, approved
                transfer arrangements or contracts are used to protect that
                information.
              </p>
              <p>
                Information may also be disclosed where required by law or when
                necessary to deal with a legal claim. It is not sold or used for
                advertising.
              </p>
            </div>
          </section>

          <section class="border-t border-white/10 py-6 sm:py-8">
            <h2 class="text-xl font-semibold text-white">
              Cookies and temporary browser storage
            </h2>
            <div class="text-white/68 mt-4 space-y-4 text-base leading-8">
              <p>
                This website does not set advertising or analytics cookies. It
                uses browser session storage for assistant conversation history
                and temporary navigation state. Session storage remains on your
                device and is normally cleared when the browser tab or session
                is closed.
              </p>
            </div>
          </section>

          <section class="border-t border-white/10 pt-6 sm:pt-8">
            <h2 class="text-xl font-semibold text-white">Your rights</h2>
            <div class="text-white/68 mt-4 space-y-4 text-base leading-8">
              <p>
                Depending on where you live and the circumstances, you may have
                rights to ask for a copy of your personal information, correct
                it, delete it, limit how it is used, or object to its use. You
                can make a request through the contact form.
              </p>
              <p>
                You may also complain to the data-protection authority where you
                live or work. This policy will be updated if the way this
                website uses personal information changes.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>
  </main>
</template>
