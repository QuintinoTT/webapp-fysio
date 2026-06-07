<template>
  <section id="contact">
    <div class="container-xl">
      <div class="row mb-5" data-r>
        <div class="col-lg-6">
          <h2 class="section-h">PLAN UW<br><span style="color: var(--main)">AFSPRAAK</span></h2>
        </div>
      </div>
      <div class="row g-4">
        <div class="col-lg-4" data-r>
          <div class="info-row"><i class="bi bi-geo-alt-fill info-icon"></i><div><div class="info-lbl">Adres</div><div class="info-val">Gronausestraat 123<br>7533 EG Enschede</div></div></div>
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
          <div class="row g-3">
            <div class="col-md-6"><label class="contact-label">Voornaam</label><input type="text" class="contact-input" placeholder="Voornaam"/></div>
            <div class="col-md-6"><label class="contact-label">Achternaam</label><input type="text" class="contact-input" placeholder="Achternaam"/></div>
            <div class="col-md-6"><label class="contact-label">Telefoon</label><input type="text" class="contact-input" placeholder="06 12345678"/></div>
            <div class="col-md-6"><label class="contact-label">E-mail</label><input type="email" class="contact-input" placeholder="jan@mail.nl"/></div>
            <div class="col-12">
              <label class="contact-label">Behandeling</label>
              <select class="contact-input">
                <option>Kies een behandeling…</option>
                <option>Sportfysiotherapie</option>
                <option>Manuele therapie</option>
                <option>Dry Needling</option>
                <option>Revalidatie</option>
                <option>Geriatriefysiotherapie</option>
                <option>Shockwave therapie</option>
              </select>
            </div>
            <div class="col-12"><label class="contact-label">Klacht</label><textarea class="contact-input" rows="4" placeholder="Beschrijf uw klacht…"></textarea></div>
            <div class="col-12">
              <div class="form-check mb-2"><input class="form-check-input" type="checkbox" id="p3"/><label class="form-check-label" for="p3" style="font-size:.8rem;color:var(--mid)">Akkoord met <a href="#" style="color:var(--main)">privacyverklaring</a></label></div>
              <button class="btn-submit-blk">Afspraak aanvragen →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<style>
#contact {
  padding: 5rem 0;
  background: var(--brand-light);
}

.contact-input {
  background: white;
  border: 1.5px solid var(--light-line);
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

#contact {
  padding: 5rem 0;
  background: var(--brand-light);
}

.contact-input {
  background: white;
  border: 1.5px solid var(--light-line);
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
</style>