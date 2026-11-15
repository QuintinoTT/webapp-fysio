<script>
import { defineComponent } from "vue";
import { useI18n } from "vue-i18n";
import zorgverzekeraarsImage from "@/assets/img/Zorgverzekeraars.webp";

export default defineComponent({
  name: "Zorgverzekeraars",

  setup() {
    const { t } = useI18n();

    return {
      t,
      zorgverzekeraarsImage
    };
  }
});
</script>

<template>
  <section
      class="zorgverzekeraars-section"
      :style="{ backgroundImage: `url(${zorgverzekeraarsImage})` }"
  >
    <div class="zorgverzekeraars-overlay"></div>

    <div class="container position-relative">
      <div class="row align-items-center">
        <div class="col-lg-7">
          <div class="zorgverzekeraars-content">
            <span class="section-label">
              {{ t("home.zorgverzekeraars.label") }}
            </span>

            <h2 class="heading-caps">
              {{ t("home.zorgverzekeraars.title") }}
            </h2>

            <div class="accent-line"></div>

            <p class="highlight-text">
              {{ t("home.zorgverzekeraars.highlight") }}
            </p>
            <RouterLink :to="{ name: 'vergoedingen' }" class="btn btn-brand">{{ t('home.zorgverzekeraars.link') }}</RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.zorgverzekeraars-section {
  position: relative;
  min-height: 430px;
  display: flex;
  align-items: center;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  overflow: hidden;
}

.zorgverzekeraars-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
      to left,
      rgba(15, 40, 80, 0.9) 0%,
      rgba(15, 40, 80, 0.6) 45%,
      rgba(15, 40, 80, 0.4) 75%,
      rgba(15, 40, 80, 0.1) 100%
  );
}

.zorgverzekeraars-content {
  position: relative;
  max-width: 620px;
  padding: 3rem 3.5rem;
  background: rgba(255, 255, 255, 0.9);
  border-left: 4px solid var(--main);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.12);
  backdrop-filter: blur(5px);
}

.section-label {
  display: inline-block;
  margin-bottom: 0.8rem;
  color: var(--main-ink);
  font-family: "Montserrat", sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.zorgverzekeraars-content h2 {
  margin-bottom: 1.2rem;
  font-size: 2.2rem;
  line-height: 1.2;
}

.accent-line {
  width: 55px;
  height: 3px;
  margin-bottom: 1.5rem;
  background-color: var(--main);
}

.highlight-text {
  margin-bottom: 1rem;
  color: var(--brand-dark);
  font-family: "Montserrat", sans-serif;
  font-size: 1.1rem;
  font-weight: 600;
  line-height: 1.7;
}

.description {
  margin-bottom: 0;
  color: #64748b;
  font-size: 1rem;
  line-height: 1.8;
}

@media (max-width: 991.98px) {
  .zorgverzekeraars-section {
    min-height: 400px;
    background-position: center right;
  }

  .zorgverzekeraars-overlay {
    background:
        linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.97) 0%,
            rgba(255, 255, 255, 0.9) 60%,
            rgba(255, 255, 255, 0.35) 100%
        );
  }

  .zorgverzekeraars-content {
    max-width: 560px;
    background: white;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
}

@media (max-width: 767.98px) {
  .zorgverzekeraars-section {
    min-height: 500px;
    background-position: center;
  }

  .zorgverzekeraars-overlay {
    background: rgba(255, 255, 255, 0.88);
  }

  .zorgverzekeraars-content {
    padding: 2rem;
  }

  .zorgverzekeraars-content h2 {
    font-size: 1.8rem;
  }

  .highlight-text {
    font-size: 1rem;
  }
}
</style>