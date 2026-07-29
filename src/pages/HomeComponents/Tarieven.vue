<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm, locale } = useI18n()

const tarievenData = [
  { tarief: 47.80 },
  { tarief: 58.80 },
  { tarief: 42.50 },
  { tarief: 58.80 },
  { tarief: 58.80 },
  { tarief: 18.40 },
]

const tarieven = computed(() =>
    tm('home.tarieven.items').map((item, i) => ({
      omschrijving: item.omschrijving,
      tarief: tarievenData[i].tarief,
    }))
)

function formatTarief(bedrag) {
  const localeMap = { nl: 'nl-NL', en: 'en-GB' }
  return new Intl.NumberFormat(localeMap[locale.value] || 'nl-NL', {
    style: 'currency',
    currency: 'EUR',
  }).format(bedrag)
}
</script>

<template>
  <section id="tarieven" class="tarieven-section">
    <div class="container">
      <h2 class="section-title">
        {{ t('home.tarieven.titlePre') }}<span style="color: var(--main)">{{ t('home.tarieven.titleHighlight') }}</span>
      </h2>
      <div class="tarieven-card mt-4">
        <table class="table tarieven-table">
          <thead>
          <tr>
            <th><h6>{{ t('home.tarieven.tableHeaders.behandeling') }}</h6></th>
            <th class="text-end"><h6>{{ t('home.tarieven.tableHeaders.tarief') }}</h6></th>
          </tr>
          </thead>
          <tbody>
          <tr v-for="(item, i) in tarieven" :key="i" class="anim-fly-left" :style="{ '--delay': 0.1 * i + 's' }">
            <td>{{ item.omschrijving }}</td>
            <td class="tarief-col">{{ formatTarief(item.tarief) }}</td>
          </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<style>
.tarieven-section {
  padding: 4rem 0 5rem;
}

.tarieven-section::before {
  content: '';
  position: absolute;
  inset: 0;
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  opacity: 0.20;
  pointer-events: none;
}

.tarieven-card {
  border: none;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 8px 40px rgba(187, 150, 153, 0.18), 0 2px 8px rgba(0,0,0,.06);
}

.tarieven-table {
  margin-bottom: 0;
  font-size: .93rem;
}

.tarieven-table thead th {
  background: var(--main);
  letter-spacing: .12em;
  text-transform: uppercase;
  padding: 1rem 1.4rem;
}

.tarieven-table tbody tr {
  border-bottom: 1px solid rgba(187, 150, 153, 0.14);
}

.tarieven-table tbody tr:last-child {
  border-bottom: none;
}

.tarieven-table tbody td {
  padding: .9rem 1.4rem;
  color: var(--brand-dark);
  vertical-align: middle;
  border: none;
}

.tarieven-table td.tarief-col {
  color: var(--main);
  white-space: nowrap;
  text-align: right;
}
.tarieven-table tbody tr:nth-child(even) td {
  background: var(--main);
  color: var(--brand-light);
  opacity: 80%;
}
</style>