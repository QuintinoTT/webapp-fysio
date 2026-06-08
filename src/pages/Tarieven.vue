<script>
export default {
  data() {
    return {
      tarieven: [
        {
          omschrijving: 'Zitting fysiotherapie in de praktijk',
          tarief: 47.80
        },
        {
          omschrijving: 'Zitting manuele therapie in de praktijk',
          tarief: 58.80
        },
        {
          omschrijving: 'Groepszitting specifieke behandeling',
          tarief: 42.50
        },
        {
          omschrijving: 'Screening, intake en onderzoek',
          tarief: 58.80,
        },
        {
          omschrijving: 'Intake en onderzoek na verwijzing',
          tarief: 58.80
        },
        {
          omschrijving: 'Toeslag voor behandeling aan huis',
          tarief: 18.40
        },
      ],
    };
  },

  methods: {
    formatTarief(bedrag) {
      return new Intl.NumberFormat('nl-NL', {
        style: 'currency',
        currency: 'EUR',
      }).format(bedrag);
    },
  },
}
</script>
<template>
  <p style="background-image: url(@/assets/logoPFT-trimmed.png)"  alt=""></p>
  <section class="tarieven-section">
      <div class="row justify-content-center">
        <div class="col-lg-8 col-xl-6">
          <h2 class="section-title">Onze tarieven</h2>
          <hr class="title-rule" />
          <div class="tarieven-card mt-4">
            <table class="table tarieven-table">
              <thead>
              <tr>
                <th><h6>Behandeling</h6></th>
                <th class="text-end"><h6>Tarief</h6></th>
              </tr>
              </thead>
              <tbody>
              <tr v-for="item in tarieven">
                <td>{{ item.omschrijving }}</td>
                <td class="tarief-col">{{ formatTarief(item.tarief) }}</td>
              </tr>
              </tbody>
            </table>
          </div>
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
  background-image: url('@/assets/logoPFT-trimmed.png');
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  opacity: 0.20;
  pointer-events: none;
}

.title-rule {
  width: 52px;
  height: 3px;
  background: var(--main);
  border: none;
  border-radius: 2px;
  margin: 1.2rem 0 2.2rem;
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