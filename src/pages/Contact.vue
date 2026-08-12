<script setup>
import { useI18n } from "vue-i18n";
import {computed} from "vue";

const { t, tm } = useI18n()

const openingstijden = computed(() =>
    tm('common.openingstijden.items').map(item => ({
      dag: item.dag,
      openingstijd: item.tijd,
    }))
)
</script>
<script>
import { behandelingen } from "@/data/behandelingen.js";
import emailjs from "@emailjs/browser";

import { useI18n } from "vue-i18n";
import DOMPurify from "dompurify";
import {computed} from "vue";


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
        middelsteNaam: ''
      },
      isSending: false,
      statusMessage: ''
    };
  },
  methods: {
    async sendEmail() {
      if (this.formData.middelsteNaam) return;
      if (!this.formData.privacyAkkoord) {
        this.statusMessage = 'U moet akkoord gaan met de privacyverklaring.';
        return;
      }

      this.isSending = true;
      this.statusMessage = '';

      const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const TEMPLATE_ID_BUSINESS = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_BUSINESS;
      const TEMPLATE_ID_CUSTOMER = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_CUSTOMER;
      const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      const strip = (dirtyHtml) => {
        const cleanHtml = DOMPurify.sanitize(dirtyHtml);
        const div = document.createElement('div');
        div.innerHTML = cleanHtml;
        return div.textContent.trim();
      };

      const templateParams = {
        voornaam: strip(this.formData.voornaam),
        achternaam: strip(this.formData.achternaam),
        telefoon: strip(this.formData.telefoon),
        reply_to: strip(this.formData.email),
        klacht: strip(this.formData.klacht)
      };

      try {
        const responseBusiness = await emailjs.send(SERVICE_ID, TEMPLATE_ID_BUSINESS, templateParams, PUBLIC_KEY);
        const responseCustomer = await emailjs.send(SERVICE_ID, TEMPLATE_ID_CUSTOMER, templateParams, PUBLIC_KEY);


        if (responseCustomer.status === 200 && responseBusiness.status === 200) {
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
      <h2 class="section-h">
        {{ t('contact.title') }}
        <span style="color: var(--main)">
          {{ t('contact.highlight') }}
        </span>
      </h2>

      <hr class="title-rule" />

      <div class="row g-4">
        <div class="col-lg-4" data-r>

          <div class="info-row">
            <i class="bi bi-geo-alt-fill info-icon"></i>
            <div>
              <div class="info-lbl">{{ t('contact.adresLabel') }}</div>
              <div class="info-val">
                {{ t('common.siteData.address.street') }}<br>
                {{ t('common.siteData.address.postalCode') }} {{ t('common.siteData.address.city') }}
              </div>
            </div>
          </div>

          <div class="info-row">
            <i class="bi bi-telephone-fill info-icon"></i>
            <div>
              <div class="info-lbl">{{ t('contact.phoneLabel') }}</div>
              <div class="info-val">
                <a href="tel:0627500183">
                  {{ t('common.siteData.phone') }}
                </a>
              </div>
            </div>
          </div>

          <div class="info-row">
            <i class="bi bi-envelope-fill info-icon"></i>
            <div>
              <div class="info-lbl">EMAIL</div>
              <div class="info-val">
                <a href="mailto:info@performancefysiotwente.com">
                  {{ t('common.siteData.email') }}
                </a>
              </div>
            </div>
          </div>

          <hr style="border-color:var(--light-line)" />

          <p
              style="font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--mid);margin-bottom:.8rem"
          >
            {{ t('common.openingstijden.title') }}
          </p>

          <div
              v-for="tijd in openingstijden"
              :key="tijd.dag"
              class="d-flex justify-content-between info-lbl"
          >
            <span>{{ tijd.dag }}:</span>
            <span>{{ tijd.openingstijd }}</span>
          </div>
        </div>
        <div class="col-lg-8 d-flex flex-column" data-r data-d="1">

          <form
              @submit.prevent="sendEmail"
              class="d-flex flex-column h-100 gap-3"
          >

            <div class="row g-3">

              <div class="col-md-6">
                <label class="contact-label">
                  {{ t('contact.form.firstName') }}
                </label>

                <input
                    type="text"
                    v-model="formData.voornaam"
                    class="contact-input"
                    maxlength="20"
                    :placeholder="t('contact.form.firstNamePlaceholder')"
                    required
                />
              </div>

              <div class="col-md-6">
                <label class="contact-label">
                  {{ t('contact.form.lastName') }}
                </label>

                <input
                    type="text"
                    v-model="formData.achternaam"
                    class="contact-input"
                    maxlength="20"
                    :placeholder="t('contact.form.lastNamePlaceholder')"
                    required
                />
              </div>

              <div class="col-md-6">
                <label class="contact-label">
                  {{ t('contact.phoneLabel') }}
                </label>

                <input
                    type="tel"
                    pattern="[0-9\s\+\-]{10,15}"
                    v-model="formData.telefoon"
                    class="contact-input"
                    :placeholder="t('contact.phonePlaceholder')"
                    required
                />
              </div>

              <div class="col-md-6">
                <label class="contact-label">
                  {{ t('contact.form.email') }}
                </label>

                <input
                    type="email"
                    v-model="formData.email"
                    class="contact-input"
                    maxlength="50"
                    :placeholder="t('contact.form.emailPlaceholder')"
                    required
                />
              </div>

            </div>

            <div class="d-flex flex-column flex-grow-1">

              <label class="contact-label">
                {{ t('contact.form.complaint') }}
              </label>

              <textarea
                  v-model="formData.klacht"
                  class="contact-input flex-grow-1"
                  :placeholder="t('contact.form.complaintPlaceholder')"
                  maxlength="200"
                  required
              ></textarea>

            </div>

            <input
                type="text"
                v-model="formData.middelsteNaam"
                style="display:none"
                tabindex="-1"
                autocomplete="off"
            />

            <div>

              <div class="form-check mb-2">

                <input
                    class="form-check-input"
                    type="checkbox"
                    id="p3"
                    v-model="formData.privacyAkkoord"
                    required
                />

                <label
                    class="form-check-label"
                    for="p3"
                    style="font-size:.8rem;color:var(--mid)"
                >
                  {{ t('contact.form.agree') }}
                  <router-link
                      to="/privacy"
                      style="color:var(--main)"
                  >
                    {{ t('contact.form.privacyPolicy') }}
                  </router-link>
                </label>

              </div>

              <button
                  type="submit"
                  class="btn-submit-blk"
                  :disabled="isSending"
              >
                {{
                  isSending
                      ? t('contact.form.sending')
                      : t('contact.form.submit')
                }}
              </button>

              <div
                  v-if="statusMessage"
                  class="mt-2"
                  style="font-size:0.9rem;font-weight:bold;color:var(--main)"
              >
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
</style>