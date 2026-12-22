<template>
  <div class="min-h-screen bg-brand-navy text-white font-sans">
    <TheNavbar />
    <main>
      <AlfHero />
      <AlfProblemBar />
      <AlfFeaturesSection />
      <AlfCaseStudy />
      <InlineCta message="Families are reading reviews right now. Don't let a 2-star response cost you a move-in." />
      <AlfHowItWorks />
      <AlfPricing />
      <AlfFaq />
      <AlfDemoCta />
    </main>
    <TheFooter />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { marketingHead } from '~/data/marketingHead'

export default Vue.extend({
  name: 'AlfReputationEngine',
  head() {
    return marketingHead(
      '/alf-reputation-engine',
      'Assisted Living Review Management | ALF Reputation Engine',
      'Monitor reviews, draft responses with AI, and request feedback from families. Explore Acefluento’s reputation management plans for assisted living communities.'
    )
  },
})
</script>
