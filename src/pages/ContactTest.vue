<script setup>
import { ref } from "vue";
import { behandelingen } from "@/data/behandelingen";

// 1. Paste your Web3Forms access key here:
const ACCESS_KEY = "YOUR_ACCESS_KEY_HERE";

// Form state using v-model targets
const form = ref({
  voornaam: "",
  achternaam: "",
  telefoon: "",
  email: "",
  klacht: "",
  privacyAkkoord: false,
  botcheck: "" // Hidden anti-spam field
});

const isSubmitting = ref(false);
const status = ref(""); // Track: '', 'SUCCESS', or 'ERROR'

const handleFormSubmit = async () => {
  // Guard clause if user didn't check privacy, or if it's already sending
  if (!form.value.privacyAkkoord || isSubmitting.value) return;

  isSubmitting.value = true;
  status.value = "";

  // Prepare data format for Web3Forms API
  const payload = {
    access_key: ACCESS_KEY,
    subject: `Nieuwe afspraak aanvraag van ${form.value.voornaam} ${form.value.achternaam}`,
    from_name: "Performance Fysio Twente",
    "Voornaam": form.value.voornaam,
    "Achternaam": form.value.achternaam,
    "Telefoonnummer": form.value.telefoon,
    "E-mailadres": form.value.email,
    "Klachtomschrijving": form.value.klacht,
  };

  if (form.value.botcheck) {
    payload.botcheck = form.value.botcheck;
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (result.success) {
      status.value = "SUCCESS";
      // Clear form inputs
      form.value.voornaam = "";
      form.value.achternaam = "";
      form.value.telefoon = "";
      form.value.email = "";
      form.value.klacht = "";
      form.value.privacyAkkoord = false;
    } else {
      status.value = "ERROR";
    }
  } catch (error) {
    console.error("Fout bij versturen:", error);
    status.value = "ERROR";
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <section id="contact" class="min-vh-100">
    <div class="container-xl py-5">
      <h2 class="section-h">PLAN UW <span style="color: var(--main)">AFSPRAAK</span></h2>
      <hr class="title-rule" />
      <div class="row g-4">
        <div class="col-lg-4" data-r>
          <div class="info-row"><i class="bi bi-geo-alt-fill info-icon"></i><div><div class="info-lbl">Adres</div><div class="info-val">Rigtersbleek-Aalten 35<br>7521 RA Enschede </div></div></div>
          <div class="info-row"><i class="bi bi-telephone-fill info-icon"></i><div><div class="info-lbl">Telefoon</div><div class="info-val"><a href="tel:0534000000">053 400 0000</a></div></div></div>
          <div class="info-row"><i class="bi bi-envelope-fill info-icon"></i><div><div class="info-lbl">Email</div><div class="info-val"><a href="mailto:info@performancefysiotwente.nl">info@performancefysiotwente.nl</a></div></div></div>
          <hr style="border-color:var(--light-line)"/>
          <p style="font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--mid);margin-bottom:.8rem">Openingstijden</p>
          <div class="hours-line"><span class="hl-day">Maandag</span><span class="hl-time">08:00–20:00</span></div>
          <div class="hours-line"><span class="hl-day">Dinsdag</span><span class="hl-time">08:00–20:00</span></div>
          <div class="hours-line"><span class="hl-day">Woensdag</span><span class="hl-time">08:00–18:00</span></div>
          <div class="hours-line"><span class="hl-day">Donderdag</span><span class="hl-time">08:00–20:00</span></div>
          <div class="hours-line"><span class="hl-day">Vrijdag</span><span class="hl-time">08:00–17:00</span></div>
          <div class="hours-line"><span class="hl-day">Zaterdag</span><span class="hl-time">09:00–13:00</span></div>
          <div class="hours-line"><span class="hl-day">Zondag</span><span class="hl-time">Gesloten</span></div>
        </div>

        <div class="col-lg-8" data-r data-d="1">
          <div v-if="status === 'SUCCESS'" class="alert alert-success py-4 mb-4 text-center">
            <h4 class="mb-2">✓ Aanvraag succesvol verstuurd!</h4>
            <p class="mb-0">We nemen zo snel mogelijk contact met u op.</p>
          </div>

          <div v-if="status === 'ERROR'" class="alert alert-danger py-3 mb-4 text-center">
            <p class="mb-0">Er is iets misgegaan. Probeer het later opnieuw of neem telefonisch contact op.</p>
          </div>

          <form @submit.prevent="handleFormSubmit" class="row g-3">
            <div class="col-md-6">
              <label class="contact-label">Voornaam</label>
              <input v-model="form.voornaam" type="text" class="contact-input" placeholder="Voornaam" required/>
            </div>
            <div class="col-md-6">
              <label class="contact-label">Achternaam</label>
              <input v-model="form.achternaam" type="text" class="contact-input" placeholder="Achternaam" required/>
            </div>
            <div class="col-md-6">
              <label class="contact-label">Telefoon</label>
              <input v-model="form.telefoon" type="text" class="contact-input" placeholder="06 12345678" required/>
            </div>
            <div class="col-md-6">
              <label class="contact-label">E-mail</label>
              <input v-model="form.email" type="email" class="contact-input" placeholder="naam@email.nl" required/>
            </div>
            <div class="col-12">
              <label class="contact-label">Klacht</label>
              <textarea v-model="form.klacht" class="contact-input" rows="4" placeholder="Beschrijf uw klacht in het kort.." required></textarea>
            </div>

            <input v-model="form.botcheck" type="text" name="botcheck" style="display: none;" />

            <div class="col-12">
              <div class="form-check mb-2">
                <input v-model="form.privacyAkkoord" class="form-check-input" type="checkbox" id="p3" required/>
                <label class="form-check-label" for="p3" style="font-size:.8rem;color:var(--mid)">
                  Akkoord met <a href="#" style="color:var(--main)">privacyverklaring</a>
                </label>
              </div>

              <button
                  type="submit"
                  class="btn-submit-blk"
                  :disabled="isSubmitting || !form.privacyAkkoord"
              >
                {{ isSubmitting ? 'Verzenden...' : 'Afspraak aanvragen →' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-input {
  background: white;
  border: 1px solid var(--brand-dark);
  border-radius: 0;
  padding: .75rem .9rem;
  font-size: .9rem;
  font-family: 'Barlow', sans-serif;
  width: 100%;
  color: var(--background);
  transition: border-color .2s;
}
.contact-input:focus {
  outline: none; border-color: var(--main);
}
.contact-label {
  font-size: .72rem;
  font-weight: 700; letter-spacing: .1em;
  text-transform: uppercase; color: var(--main);
  margin-bottom: .3rem; display: block;
}

.btn-submit-blk {
  background: var(--main);
  color: white;
  font-family: 'Barlow', sans-serif;
  font-weight: 900;
  font-size: .85rem;
  letter-spacing: .12em;
  text-transform: uppercase;
  border: none;
  padding: .95rem 2rem;
  width: 100%;
  clip-path: polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%);
  transition: background .15s, opacity .15s;
  cursor: pointer;
}
.btn-submit-blk:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.btn-submit-blk:hover:not(:disabled) {
  background: var(--brand-dark);
}

.info-row {
  display: flex;
  gap: .9rem;
  margin-bottom: 1.1rem;
  align-items: flex-start;
}
.info-icon {
  font-size: 1.1rem;
  color: var(--main);
  flex-shrink: 0;
  margin-top: .1rem;
}
.info-lbl {
  font-size: .72rem;
  font-weight: 700;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--mid);
}
.info-val {
  font-size: .9rem;
  font-weight: 700;
  color: var(--background);
}
.info-val a {
  color: var(--background);
  text-decoration: none;
}
.info-val a:hover {
  color: var(--main);
}
.hours-line {
  display: flex;
  justify-content: space-between;
  padding: .4rem 0;
  border-bottom: 1px solid var(--brand-light);
  font-size: .85rem;
}
.hours-line:last-child {
  border-bottom: none;
}
.hl-day {
  font-weight: 700;
  color: var(--background);
}
.hl-time {
  color: var(--mid);
}

/* Custom Alert Styling if Bootstrap classes aren't loading global styles */
.alert {
  padding: 1rem;
  border-radius: 4px;
}
.alert-success {
  background-color: #d1e7dd;
  color: #0f5132;
  border: 1px solid #badbcc;
}
.alert-danger {
  background-color: #f8d7da;
  color: #842029;
  border: 1px solid #f5c2c7;
}
</style>