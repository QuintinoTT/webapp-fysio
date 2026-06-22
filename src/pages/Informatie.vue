<script setup>
import { ref } from 'vue'

const activeTab = ref('klachten')
</script>
<template>
  <section class="container my-5">
    <div class="text-center mb-5">
      <h1>Praktijk<span class="text-main">informatie</span></h1>
      <p class="text-muted">Klachtenregeling & Huisregels</p>
    </div>

    <ul class="nav nav-tabs" role="tablist">
      <li class="nav-item" role="presentation">
        <button
            class="nav-link"
            :class="{ active: activeTab === 'klachten' }"
            type="button"
            @click="activeTab = 'klachten'"
        >
          Klachtenregeling
        </button>
      </li>
      <li class="nav-item" role="presentation">
        <button
            class="nav-link"
            :class="{ active: activeTab === 'huisregels' }"
            type="button"
            @click="activeTab = 'huisregels'"
        >
          Huisregels
        </button>
      </li>
    </ul>

    <div class="p-4 bg-white">
      <div v-if="activeTab === 'klachten'">
        <h3>Klachtenregeling</h3>

        <h5 class="mt-4">1. Doel</h5>
        <p>
          Wij streven naar hoogwaardige zorg en tevreden cliënten. Toch kan het voorkomen dat u ergens niet tevreden over bent.
          Wij nemen klachten serieus en zoeken samen naar een oplossing.
        </p>

        <h5>2. Bespreek uw klacht</h5>
        <p>
          Bespreek uw klacht eerst met uw fysiotherapeut. Vaak kan dit direct worden opgelost.
        </p>

        <h5>3. Formele klacht</h5>
        <p>
          Indien nodig kunt u een schriftelijke klacht indienen met uw gegevens, datum en omschrijving, naar <a class="text-main" href="mailto:info@performancefysiotwente.com">info@performancefysiotwente.com</a>
        </p>

        <h5>4. Externe klachtencommissie</h5>
        <p>
          Indien u niet tevreden bent, kunt u terecht bij een onafhankelijke klachtenfunctionaris via uw beroepsorganisatie.
        </p>

        <h5>5. Vertrouwelijkheid</h5>
        <p>
          Alle klachten worden vertrouwelijk behandeld volgens de AVG.
        </p>
      </div>

      <div v-if="activeTab === 'huisregels'">
        <h3>Huisregels</h3>

        <h5 class="mt-4">1. Algemeen</h5>
        <ul>
          <li>Wees 5-10 minuten voor uw afspraak aanwezig</li>
          <li>Respecteer rust in de praktijk</li>
          <li>Volg aanwijzingen van medewerkers</li>
        </ul>

        <h5>2. Afspraken</h5>
        <ul>
          <li>Minimaal 24 uur van tevoren annuleren</li>
          <li>Te late annuleringen kunnen worden gefactureerd</li>
          <li>Te laat komen kan de behandeltijd verkorten</li>
        </ul>

        <h5>3. Hygiëne</h5>
        <ul>
          <li>Kom schoon naar de behandeling</li>
          <li>Draag geschikte kleding</li>
        </ul>

        <h5>4. Privacy & gedrag</h5>
        <ul>
          <li>Respecteer andere cliënten</li>
          <li>Geen foto/video zonder toestemming</li>
          <li>Gegevens worden vertrouwelijk behandeld</li>
        </ul>

        <h5>5. Betaling</h5>
        <ul>
          <li>Facturen dienen tijdig te worden betaald</li>
          <li>Controleer vergoeding bij uw zorgverzekeraar</li>
        </ul>

        <h5>6. Veiligheid</h5>
        <ul>
          <li>Volg instructies bij oefeningen</li>
          <li>Praktijk is niet verantwoordelijk voor verlies/diefstal</li>
        </ul>
      </div>
    </div>
  </section>
</template>
<style scoped>
.nav-tabs .nav-link {
  border: none;
  padding: 0.6rem 1.25rem;
}


h5 {
  font-size: 1rem;
  letter-spacing: 0.1em;
  color: var(--main);
}


ul {
  list-style: none;
  padding-left: 0;
  margin: 0.25rem 0 0.75rem;
}

ul li {
  font-size: 0.95rem;
  line-height: 1.7;
  color: #333;
  padding: 0.2rem 0 0.2rem 1.25rem;
  position: relative;
}
</style>