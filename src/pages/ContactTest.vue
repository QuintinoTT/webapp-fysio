<script>
import { behandelingen } from "@/data/behandelingen";
import emailjs from "@emailjs/browser";

export default {
  data() {
    return {
      name: "Behandelingen",
      behandelingen,

      formData: {
        voornaam: '',
        achternaam: '',
        telefoon: '',
        email: '',
        klacht: '',
        privacyAkkoord: false,
        middlename: ''
      },
      isSending: false,
      statusMessage: ''
    };
  },
  methods: {
    async sendEmail() {
      if (this.formData.middlename) return;
      if (!this.formData.privacyAkkoord) {
        this.statusMessage = 'U moet akkoord gaan met de privacyverklaring.';
        return;
      }

      this.isSending = true;
      this.statusMessage = '';

      const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      const strip = (str) => str.replace(/<[^>]*>/g, '').trim();

      const templateParams = {
        voornaam: strip(this.formData.voornaam),
        achternaam: strip(this.formData.achternaam),
        telefoon: strip(this.formData.telefoon),
        reply_to: strip(this.formData.email),
        klacht: strip(this.formData.klacht)
      };

      try {
        const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);

        if (response.status === 200) {
          this.statusMessage = 'Uw aanvraag is succesvol verzonden!';
          this.formData = { voornaam: '', achternaam: '', telefoon: '', email: '', klacht: '', privacyAkkoord: false };
        }
      } catch (error) {
        this.statusMessage = 'Er is iets misgegaan. Probeer het later opnieuw.';
      } finally {
        this.isSending = false;
      }
    }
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

        <div class="col-lg-8 d-flex flex-column" data-r data-d="1">
          <form @submit.prevent="sendEmail" class="d-flex flex-column h-100 gap-3">
            <div class="row g-3">
              <div class="col-md-6">
                <label class="contact-label">Voornaam</label>
                <input type="text" v-model="formData.voornaam" class="contact-input" placeholder="Voornaam" required />
              </div>

              <div class="col-md-6">
                <label class="contact-label">Achternaam</label>
                <input type="text" v-model="formData.achternaam" class="contact-input" placeholder="Achternaam" required />
              </div>

              <div class="col-md-6">
                <label class="contact-label">Telefoon</label>
                <input type="tel" pattern="[0-9\s\+\-]{10,15}" v-model="formData.telefoon"
                       class="contact-input" placeholder="06 12345678" required />
              </div>

              <div class="col-md-6">
                <label class="contact-label">E-mail</label>
                <input type="email" v-model="formData.email" class="contact-input" placeholder="naam@email.nl" required />
              </div>
            </div>
            <div class="d-flex flex-column flex-grow-1">
              <label class="contact-label">Klacht</label>
              <textarea v-model="formData.klacht" class="contact-input flex-grow-1"
                        placeholder="Beschrijf uw klacht in het kort.."
                        maxlength="200"
                        required></textarea>
            </div>
            <input type="text" v-model="formData.middlename" style="display:none" tabindex="-1" autocomplete="off" />
            <div>
              <div class="form-check mb-2">
                <input class="form-check-input" type="checkbox" id="p3" v-model="formData.privacyAkkoord" required />
                <label class="form-check-label" for="p3" style="font-size:.8rem;color:var(--mid)">
                  Akkoord met <router-link to="/privacy" style="color:var(--main)">privacyverklaring</router-link>
                </label>
              </div>

              <button type="submit" class="btn-submit-blk" :disabled="isSending">
                {{ isSending ? 'Verzenden...' : 'Afspraak aanvragen →' }}
              </button>

              <div v-if="statusMessage" class="mt-2" style="font-size: 0.9rem; font-weight: bold; color: var(--main);">
                {{ statusMessage }}
              </div>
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
  transition: background .15s;
}
.btn-submit-blk:hover {
  background: var(--brand-dark);
}
.btn-submit-blk:disabled {
  background: var(--mid);
  cursor: not-allowed;
}
.info-row { display: flex; gap: .9rem; margin-bottom: 1.1rem; align-items: flex-start; }
.info-icon { font-size: 1.1rem; color: var(--main); flex-shrink: 0; margin-top: .1rem; }
.info-lbl { font-size: .72rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--mid); }
.info-val { font-size: .9rem; font-weight: 700; color: var(--background); }
.info-val a { color: var(--background); text-decoration: none; }
.info-val a:hover { color: var(--main); }
.hours-line { display: flex; justify-content: space-between; padding: .4rem 0; border-bottom: 1px solid var(--brand-light); font-size: .85rem; }
.hours-line:last-child { border-bottom: none; }
.hl-day { font-weight: 700; color: var(--background); }
.hl-time { color: var(--mid); }
</style>