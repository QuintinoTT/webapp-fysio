<script setup>
import { computed, reactive, ref, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import emailjs from '@emailjs/browser'
import DOMPurify from 'dompurify'
import site from '@/data/site.json'

const { t } = useI18n()

const emptyForm = () => ({
  voornaam: '',
  achternaam: '',
  telefoon: '',
  email: '',
  klacht: '',
  privacyAkkoord: false,
  middelsteNaam: ''
})

const formData = reactive(emptyForm())
const formEl = ref(null)
const submitEl = ref(null)
let submitObserver = null

function setRootClass(name, on) {
  document.documentElement.classList.toggle(name, on)
}

function onFormFocusIn() {
  setRootClass('form-active', true)
}

function onFormFocusOut(e) {
  if (!formEl.value?.contains(e.relatedTarget)) setRootClass('form-active', false)
}

onMounted(() => {
  if ('IntersectionObserver' in window && submitEl.value) {
    submitObserver = new IntersectionObserver(([entry]) => {
      setRootClass('submit-visible', entry.isIntersecting)
    })
    submitObserver.observe(submitEl.value)
  }
})

onBeforeUnmount(() => {
  submitObserver?.disconnect()
  setRootClass('submit-visible', false)
  setRootClass('form-active', false)
})
const touched = reactive({})
const isSending = ref(false)
const status = ref(null)

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validateField(name) {
  const value = String(formData[name] ?? '').trim()
  if (name === 'privacyAkkoord') return formData.privacyAkkoord ? '' : 'contact.status.privacy'
  if (!value) return 'contact.validation.required'
  if (name === 'telefoon') {
    const digits = value.replace(/\D/g, '')
    if (!/^[0-9\s+\-()]+$/.test(value) || digits.length < 10 || digits.length > 15) {
      return 'contact.validation.phone'
    }
  }
  if (name === 'email' && !EMAIL_RE.test(value)) return 'contact.validation.email'
  return ''
}

const FIELDS = ['voornaam', 'achternaam', 'telefoon', 'email', 'klacht', 'privacyAkkoord']

const errors = computed(() => {
  const out = {}
  for (const name of FIELDS) {
    if (touched[name]) {
      const key = validateField(name)
      if (key) out[name] = key
    }
  }
  return out
})

function onBlur(name) {
  if (String(formData[name] ?? '').trim() || touched[name]) touched[name] = true
}

const statusMessage = computed(() => (status.value ? t(status.value.key) : ''))
const statusIcon = computed(() => ({
  success: 'bi-check-circle-fill',
  error: 'bi-exclamation-octagon-fill',
  warning: 'bi-exclamation-triangle-fill',
}[status.value?.type] ?? ''))

const strip = (dirtyHtml) => {
  const cleanHtml = DOMPurify.sanitize(dirtyHtml)
  const div = document.createElement('div')
  div.innerHTML = cleanHtml
  return div.textContent.trim()
}

async function sendEmail() {
  if (formData.middelsteNaam) return

  FIELDS.forEach((name) => { touched[name] = true })
  if (Object.keys(errors.value).length) {
    const onlyPrivacy = Object.keys(errors.value).length === 1 && errors.value.privacyAkkoord
    status.value = { type: 'warning', key: onlyPrivacy ? 'contact.status.privacy' : 'contact.status.invalid' }
    const first = FIELDS.find((name) => errors.value[name])
    document.getElementById(`contact-${first}`)?.focus()
    return
  }

  isSending.value = true
  status.value = null

  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const TEMPLATE_ID_BUSINESS = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_BUSINESS
  const TEMPLATE_ID_CUSTOMER = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_CUSTOMER
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

  const templateParams = {
    voornaam: strip(formData.voornaam),
    achternaam: strip(formData.achternaam),
    telefoon: strip(formData.telefoon),
    reply_to: strip(formData.email),
    klacht: strip(formData.klacht)
  }

  try {
    const responseBusiness = await emailjs.send(SERVICE_ID, TEMPLATE_ID_BUSINESS, templateParams, PUBLIC_KEY)
    const responseCustomer = await emailjs.send(SERVICE_ID, TEMPLATE_ID_CUSTOMER, templateParams, PUBLIC_KEY)

    if (responseCustomer.status === 200 && responseBusiness.status === 200) {
      status.value = { type: 'success', key: 'contact.status.success' }
      Object.assign(formData, emptyForm())
      Object.keys(touched).forEach((k) => delete touched[k])
    } else {
      status.value = { type: 'error', key: 'contact.status.error' }
    }
  } catch (error) {
    status.value = { type: 'error', key: 'contact.status.error' }
  } finally {
    isSending.value = false
  }
}
</script>

<template>
  <section id="contact" class="min-vh-100">
    <div class="container-xl py-5">
      <h1 class="section-h">
        {{ t('contact.title') }} <span class="text-main">{{ t('contact.highlight') }}</span>
      </h1>

      <hr class="title-rule" />

      <div class="row g-4">
        <div class="col-lg-4">

          <div class="info-row">
            <i class="bi bi-geo-alt-fill info-icon" aria-hidden="true"></i>
            <div>
              <div class="info-lbl">{{ t('contact.adresLabel') }}</div>
              <div class="info-val">
                {{ site.address.street }}<br>
                {{ site.address.postalCode }} {{ site.address.city }}
              </div>
            </div>
          </div>

          <div class="info-row">
            <i class="bi bi-telephone-fill info-icon" aria-hidden="true"></i>
            <div>
              <div class="info-lbl">{{ t('contact.phoneLabel') }}</div>
              <div class="info-val">
                <a :href="`tel:${site.phoneIntl}`">
                  {{ site.phone }}
                </a>
              </div>
            </div>
          </div>

          <div class="info-row">
            <i class="bi bi-envelope-fill info-icon" aria-hidden="true"></i>
            <div>
              <div class="info-lbl">{{ t('contact.emailLabel') }}</div>
              <div class="info-val">
                <a :href="`mailto:${site.email}`">
                  {{ site.email }}
                </a>
              </div>
            </div>
          </div>

          <hr>

          <h2 class="hours-title">
            {{ t('common.openingstijden.title') }}
          </h2>

          <div
              v-for="tijd in site.openingHours"
              :key="tijd.day"
              class="d-flex justify-content-between info-lbl"
          >
            <span>{{ t(`common.openingstijden.days.${tijd.day}`) }}:</span>
            <span>{{ tijd.opens }} - {{ tijd.closes }}</span>
          </div>

          <hr>

          <p class="info-lbl mb-0">
            {{ t('contact.klachtenregeling.text') }}
            <RouterLink class="text-main" :to="{ name: 'informatie', hash: '#klachtenregeling' }">{{ t('contact.klachtenregeling.link') }}</RouterLink>
          </p>
        </div>
        <div class="col-lg-8 d-flex flex-column">

          <form
              ref="formEl"
              @submit.prevent="sendEmail"
              @focusin="onFormFocusIn"
              @focusout="onFormFocusOut"
              class="d-flex flex-column h-100 gap-3"
              novalidate
          >

            <div class="row g-3">

              <div class="col-md-6">
                <label class="contact-label" for="contact-voornaam">
                  {{ t('contact.form.firstName') }}
                </label>

                <input
                    id="contact-voornaam"
                    type="text"
                    v-model="formData.voornaam"
                    class="contact-input"
                    :class="{ invalid: errors.voornaam }"
                    maxlength="100"
                    autocomplete="given-name"
                    :placeholder="t('contact.form.firstNamePlaceholder')"
                    :aria-invalid="!!errors.voornaam"
                    :aria-describedby="errors.voornaam ? 'contact-voornaam-error' : undefined"
                    required
                    @blur="onBlur('voornaam')"
                />
                <p v-if="errors.voornaam" id="contact-voornaam-error" class="field-error">
                  <i class="bi bi-exclamation-circle-fill" aria-hidden="true"></i>
                  {{ t(errors.voornaam) }}
                </p>
              </div>

              <div class="col-md-6">
                <label class="contact-label" for="contact-achternaam">
                  {{ t('contact.form.lastName') }}
                </label>

                <input
                    id="contact-achternaam"
                    type="text"
                    v-model="formData.achternaam"
                    class="contact-input"
                    :class="{ invalid: errors.achternaam }"
                    maxlength="100"
                    autocomplete="family-name"
                    :placeholder="t('contact.form.lastNamePlaceholder')"
                    :aria-invalid="!!errors.achternaam"
                    :aria-describedby="errors.achternaam ? 'contact-achternaam-error' : undefined"
                    required
                    @blur="onBlur('achternaam')"
                />
                <p v-if="errors.achternaam" id="contact-achternaam-error" class="field-error">
                  <i class="bi bi-exclamation-circle-fill" aria-hidden="true"></i>
                  {{ t(errors.achternaam) }}
                </p>
              </div>

              <div class="col-md-6">
                <label class="contact-label" for="contact-telefoon">
                  {{ t('contact.phoneLabel') }}
                </label>

                <input
                    id="contact-telefoon"
                    type="tel"
                    inputmode="tel"
                    v-model="formData.telefoon"
                    class="contact-input"
                    :class="{ invalid: errors.telefoon }"
                    maxlength="20"
                    autocomplete="tel"
                    :placeholder="t('contact.phonePlaceholder')"
                    :aria-invalid="!!errors.telefoon"
                    :aria-describedby="errors.telefoon ? 'contact-telefoon-error' : undefined"
                    required
                    @blur="onBlur('telefoon')"
                />
                <p v-if="errors.telefoon" id="contact-telefoon-error" class="field-error">
                  <i class="bi bi-exclamation-circle-fill" aria-hidden="true"></i>
                  {{ t(errors.telefoon) }}
                </p>
              </div>

              <div class="col-md-6">
                <label class="contact-label" for="contact-email">
                  {{ t('contact.form.email') }}
                </label>

                <input
                    id="contact-email"
                    type="email"
                    v-model="formData.email"
                    class="contact-input"
                    :class="{ invalid: errors.email }"
                    maxlength="254"
                    autocomplete="email"
                    :placeholder="t('contact.form.emailPlaceholder')"
                    :aria-invalid="!!errors.email"
                    :aria-describedby="errors.email ? 'contact-email-error' : undefined"
                    required
                    @blur="onBlur('email')"
                />
                <p v-if="errors.email" id="contact-email-error" class="field-error">
                  <i class="bi bi-exclamation-circle-fill" aria-hidden="true"></i>
                  {{ t(errors.email) }}
                </p>
              </div>

            </div>

            <div class="d-flex flex-column flex-grow-1">

              <label class="contact-label" for="contact-klacht">
                {{ t('contact.form.complaint') }}
              </label>

              <textarea
                  id="contact-klacht"
                  v-model="formData.klacht"
                  class="contact-input flex-grow-1"
                  :class="{ invalid: errors.klacht }"
                  :placeholder="t('contact.form.complaintPlaceholder')"
                  maxlength="200"
                  :aria-invalid="!!errors.klacht"
                  :aria-describedby="errors.klacht ? 'contact-klacht-error' : undefined"
                  required
                  @blur="onBlur('klacht')"
              ></textarea>
              <p v-if="errors.klacht" id="contact-klacht-error" class="field-error">
                <i class="bi bi-exclamation-circle-fill" aria-hidden="true"></i>
                {{ t(errors.klacht) }}
              </p>

            </div>

            <input
                type="text"
                v-model="formData.middelsteNaam"
                style="display:none"
                tabindex="-1"
                autocomplete="off"
                aria-hidden="true"
            />

            <div>

              <div class="form-check mb-2">

                <input
                    class="form-check-input"
                    type="checkbox"
                    id="contact-privacyAkkoord"
                    v-model="formData.privacyAkkoord"
                    :aria-invalid="!!errors.privacyAkkoord"
                    required
                    @change="touched.privacyAkkoord = true"
                />

                <label
                    class="form-check-label"
                    for="contact-privacyAkkoord"
                    style="font-size:.8rem;"
                >
                  {{ t('contact.form.agree') }}
                  <router-link :to="{ name: 'privacy' }" class="privacy-link">
                    {{ t('contact.form.privacyPolicy') }}
                  </router-link>
                </label>

              </div>

              <button
                  ref="submitEl"
                  type="submit"
                  class="btn btn-brand w-100"
                  :disabled="isSending"
                  :aria-busy="isSending"
              >
                <span
                    v-if="isSending"
                    class="send-spinner me-2"
                    aria-hidden="true"
                ></span>
                {{
                  isSending
                      ? t('contact.form.sending')
                      : t('contact.form.submit')
                }}
              </button>

              <div class="mt-3" aria-live="polite" role="status">
                <div
                    v-if="status"
                    class="form-status"
                    :class="`form-status--${status.type}`"
                >
                  <i class="bi" :class="statusIcon" aria-hidden="true"></i>
                  <span>{{ statusMessage }}</span>
                </div>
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
  font-family: 'Roboto', sans-serif;
  width: 100%;
  transition: border-color .2s, box-shadow .2s;
}
.contact-input:focus {
  outline: none;
}
.contact-input:focus-visible {
  outline: none;
  border-color: var(--main-ink);
  box-shadow: var(--focus-ring);
}
.contact-input.invalid {
  border-color: var(--danger);
}
.contact-input.invalid:focus-visible {
  box-shadow: 0 0 0 3px rgba(161, 42, 42, 0.25);
}
.contact-label {
  font-size: .72rem;
  font-weight: 700; letter-spacing: .1em;
  text-transform: uppercase; color: var(--main-ink);
  margin-bottom: .3rem; display: block;
}
.field-error {
  display: flex;
  gap: .35rem;
  align-items: flex-start;
  margin: .35rem 0 0;
  font-size: .8rem;
  color: var(--danger);
}
.hours-title {
  font-family: 'Roboto', sans-serif;
  font-size: .72rem;
  font-weight: 700;
  letter-spacing: .1em;
  text-transform: uppercase;
  margin-bottom: .8rem;
}
.privacy-link {
  color: var(--main-ink);
}
.btn-brand:disabled {
  background-color: var(--main);
  border-color: var(--main);
  color: var(--brand-dark);
  opacity: .75;
  cursor: progress;
}
.send-spinner {
  display: inline-block;
  width: .9em;
  height: .9em;
  vertical-align: -0.1em;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: send-spin .75s linear infinite;
}
@keyframes send-spin {
  to { transform: rotate(360deg); }
}
.form-status {
  display: flex;
  gap: .6rem;
  align-items: flex-start;
  padding: .85rem 1rem;
  font-size: .9rem;
  border-left: 4px solid currentColor;
}
.form-status i {
  font-size: 1.1rem;
  line-height: 1.2;
}
.form-status--success {
  color: var(--success);
  background: var(--success-bg);
  font-weight: 600;
}
.form-status--error {
  color: var(--danger);
  background: var(--danger-bg);
  font-weight: 700;
}
.form-status--warning {
  color: #7a4b00;
  background: #fff6e5;
  font-weight: 600;
}
.info-row {
  display: flex; gap: .9rem;
  margin-bottom: 1.1rem;
  align-items: flex-start;
}
.info-icon {
  font-size: 1.1rem;
  color: var(--main-ink);
  flex-shrink: 0;
  margin-top: .1rem;
}
.info-lbl {
  font-size: .72rem;
  font-weight: 700;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.info-val {
  font-size: .9rem;
  font-weight: 700;
}

.info-val a {
  text-decoration: none;
  color: var(--brand-dark);
}

@media (hover: hover) {
  .info-val a:hover {
    color: var(--main-ink);
  }
}

@media (prefers-reduced-motion: reduce) {
  .contact-input { transition: none; }
  .send-spinner { animation-duration: 2s; }
}
</style>
