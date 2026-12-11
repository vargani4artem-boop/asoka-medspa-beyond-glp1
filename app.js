/* ==========================================================================
   Asōka MedSpa — Beyond GLP-1 Interactive Experience
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function setDrawer(open) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => setDrawer(true));
    mobileDrawer.querySelectorAll('[data-close-drawer]').forEach((el) => {
      el.addEventListener('click', () => setDrawer(false));
    });
  }

  /* ------------------------------------------------------------------------
     3. Semaglutide vs. Tirzepatide Interactive Focus Switcher
     ------------------------------------------------------------------------ */
  const glpTabs = document.querySelectorAll('[data-glp-focus]');
  const cardSema = document.getElementById('cardSema');
  const cardTirz = document.getElementById('cardTirz');

  glpTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const focus = tab.getAttribute('data-glp-focus');
      glpTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      if (cardSema && cardTirz) {
        if (focus === 'both') {
          cardSema.classList.add('is-highlighted');
          cardTirz.classList.add('is-highlighted');
          cardSema.style.opacity = '1';
          cardTirz.style.opacity = '1';
        } else if (focus === 'sema') {
          cardSema.classList.add('is-highlighted');
          cardTirz.classList.remove('is-highlighted');
          cardSema.style.opacity = '1';
          cardTirz.style.opacity = '0.68';
        } else {
          cardTirz.classList.add('is-highlighted');
          cardSema.classList.remove('is-highlighted');
          cardTirz.style.opacity = '1';
          cardSema.style.opacity = '0.68';
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Interactive 60-Second Personal Protocol Blueprint & Live BMI Preview
     ------------------------------------------------------------------------ */
  const state = {
    goal: '15-30',
    format: 'clinic',
    addons: new Set(['EMSculpt Muscle Preservation'])
  };

  const heightFt = document.getElementById('heightFt');
  const heightIn = document.getElementById('heightIn');
  const weightLbs = document.getElementById('weightLbs');

  const bpTitle = document.getElementById('bpTitle');
  const bpBmiVal = document.getElementById('bpBmiVal');
  const bpBmiStatus = document.getElementById('bpBmiStatus');
  const bpBmiHint = document.getElementById('bpBmiHint');
  const bpList = document.getElementById('bpList');
  const bpBookBtn = document.getElementById('bpBookBtn');

  function updateBlueprint() {
    if (!bpTitle || !bpList) return;

    // Calculate BMI live
    const ft = Math.max(4, Math.min(7, parseFloat(heightFt?.value) || 5));
    const inc = Math.max(0, Math.min(11, parseFloat(heightIn?.value) || 0));
    const lbs = Math.max(85, Math.min(500, parseFloat(weightLbs?.value) || 180));
    const totalInches = ft * 12 + inc;
    const bmi = (lbs / (totalInches * totalInches)) * 703;
    const bmiRounded = Number.isFinite(bmi) ? bmi.toFixed(1) : '—';

    if (bpBmiVal) bpBmiVal.textContent = bmiRounded;

    if (bpBmiStatus && bpBmiHint) {
      if (bmi >= 30) {
        bpBmiStatus.textContent = 'Primary Clinical GLP-1 Candidate Range';
        bpBmiHint.textContent = 'Meets typical BMI >= 30 range; provider & lab screening confirms exact protocol.';
      } else if (bmi >= 27) {
        bpBmiStatus.textContent = 'Strong Clinical Candidate Window';
        bpBmiHint.textContent = 'BMI 27–29.9 is commonly evaluated alongside metabolic labs & risk markers.';
      } else if (bmi >= 23) {
        bpBmiStatus.textContent = 'Metabolic & Body-Sculpting Focus';
        bpBmiHint.textContent = 'Ideal for EMSculpt toning, hormone/metabolic labs & individualized medical guidance.';
      } else {
        bpBmiStatus.textContent = 'Body Contouring & Wellness Focus';
        bpBmiHint.textContent = 'Provider consultation recommended to prioritize muscle tone, peptides & longevity.';
      }
    }

    // Build tailored track title
    let title = 'Beyond GLP-1 + EMS Sculpting Track';
    if (state.format === 'telehealth') {
      if (state.goal === '30-plus') title = '5-State Telehealth Comprehensive GLP-1 Track';
      else if (state.goal === 'plateau') title = '5-State Telehealth Metabolic & Hormone Reset';
      else if (state.goal === 'tone') title = '5-State Telehealth Muscle-Protective GLP-1 Care';
      else title = '5-State Telehealth Physician-Led GLP-1 Track';
    } else {
      if (state.goal === '30-plus') title = 'Boca Raton Comprehensive Beyond GLP-1 + EMS Track';
      else if (state.goal === 'plateau') title = 'Boca Raton Metabolic, Hormone & GLP-1 Reset';
      else if (state.goal === 'tone') title = 'Boca Raton EMSculpt + RF Skin-Tightening Synergy';
      else title = 'Boca Raton Beyond GLP-1 + EMS Sculpting Track';
    }
    bpTitle.textContent = title;

    // Build tailored protocol checklist
    const items = [];
    if (state.format === 'telehealth') {
      items.push('Private licensed state Telehealth evaluation (FL, TX, CA, MD or PA)');
    } else {
      items.push('In-clinic Boca Raton evaluation & body composition analysis');
    }

    items.push('Comprehensive metabolic bloodwork & medication safety review');

    if (state.goal === 'tone') {
      items.push('Lean-muscle preservation strategy + protein-protective nutrition plan');
    } else if (state.goal === '30-plus') {
      items.push('Provider-guided Semaglutide or dual-receptor Tirzepatide titration');
    } else if (state.goal === 'plateau') {
      items.push('Root-cause insulin, thyroid & hormone assessment + personalized GLP-1 dosing');
    } else {
      items.push('Personalized Semaglutide or Tirzepatide dosing with regular follow-ups');
    }

    if (state.addons.size > 0) {
      const selectedAddons = Array.from(state.addons).slice(0, 3).join(' · ');
      items.push('Synergy add-ons: ' + selectedAddons);
    } else {
      items.push('Sustainable nutrition & long-term maintenance coaching');
    }

    bpList.innerHTML = items.map((line) => '<li>' + line + '</li>').join('');

    if (bpBookBtn) {
      bpBookBtn.setAttribute('data-blueprint-summary', title + (state.addons.size ? ' (' + Array.from(state.addons).join(', ') + ')' : ''));
    }
  }

  document.querySelectorAll('[data-choice-group]').forEach((group) => {
    const key = group.getAttribute('data-choice-group');
    group.querySelectorAll('.choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.choice-btn').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        state[key] = btn.getAttribute('data-value');
        updateBlueprint();
      });
    });
  });

  document.querySelectorAll('#addonPills .addon-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const val = pill.getAttribute('data-addon');
      if (state.addons.has(val)) {
        state.addons.delete(val);
        pill.classList.remove('is-selected');
      } else {
        state.addons.add(val);
        pill.classList.add('is-selected');
      }
      updateBlueprint();
    });
  });

  [heightFt, heightIn, weightLbs].forEach((inp) => {
    if (inp) inp.addEventListener('input', updateBlueprint);
  });

  updateBlueprint();

  /* ------------------------------------------------------------------------
     5. FAQ Accessible Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-item').forEach((item) => {
    const btn = item.querySelector('.faq-q');
    const body = item.querySelector('.faq-a');
    if (!btn || !body) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      // Close siblings cleanly
      document.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
        if (openItem !== item) {
          openItem.classList.remove('is-open');
          const b = openItem.querySelector('.faq-q');
          const a = openItem.querySelector('.faq-a');
          if (b) b.setAttribute('aria-expanded', 'false');
          if (a) a.style.maxHeight = '0px';
        }
      });

      if (isOpen) {
        item.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        body.style.maxHeight = '0px';
      } else {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Consultation Request Modal (HIPAA-Safe)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('consultModal');
  const modalFormWrap = document.getElementById('modalFormWrap');
  const modalSuccess = document.getElementById('modalSuccess');
  const modalSuccessMsg = document.getElementById('modalSuccessMsg');
  const consultForm = document.getElementById('consultForm');
  const leadContext = document.getElementById('leadContext');
  const leadFormat = document.getElementById('leadFormat');

  function openModal(contextText, preferTelehealth) {
    if (!modal) return;
    if (modalFormWrap) modalFormWrap.style.display = 'block';
    if (modalSuccess) modalSuccess.classList.remove('is-visible');
    if (leadContext && contextText) leadContext.value = contextText;
    if (leadFormat && preferTelehealth) leadFormat.value = 'Telehealth — Florida';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const ctx = trigger.getAttribute('data-open-modal');
      openModal(ctx, ctx.toLowerCase().includes('telehealth'));
    });
  });

  if (bpBookBtn) {
    bpBookBtn.addEventListener('click', () => {
      const summary = bpBookBtn.getAttribute('data-blueprint-summary') || 'Beyond GLP-1 Custom Plan';
      openModal(summary, state.format === 'telehealth');
    });
  }

  if (modal) {
    modal.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      setDrawer(false);
    }
  });

  if (consultForm) {
    consultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('leadName')?.value || '').trim();
      const fmt = leadFormat?.value || 'Boca Raton Consultation';
      if (modalFormWrap) modalFormWrap.style.display = 'none';
      if (modalSuccess) modalSuccess.classList.add('is-visible');
      if (modalSuccessMsg) {
        modalSuccessMsg.textContent =
          'Thank you' +
          (name ? ', ' + name : '') +
          '! Your ' +
          fmt +
          ' request has been prepared. To lock in an exact appointment time immediately, continue to our live MyAestheticsPro calendar or call (561) 444-0769.';
      }
      consultForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     7. Graceful Scroll Reveal
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
})();
