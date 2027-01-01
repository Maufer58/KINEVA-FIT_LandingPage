/**
 * Keep in sync with app [studioPlanOffered] (lib/constants/studio_plan_availability.dart).
 * Default: Studio & Gym visible on the public landing (same as app default).
 *
 * Preview with Studio hidden: ?studioPlan=0 or ?STUDIO_PLAN_OFFERED=false
 */
(function () {
  const params = new URLSearchParams(window.location.search);
  const hideFromQuery =
    params.get('studioPlan') === '0' || params.get('STUDIO_PLAN_OFFERED') === 'false';

  window.KINEVA_SITE_CONFIG = {
    studioPlanOffered: !hideFromQuery,
  };

  /** i18n keys swapped when Studio is hidden (value = alternate dict key). */
  window.KINEVA_STUDIO_HIDDEN_I18N = {
    'abstract.lead': 'abstract.lead.noStudio',
    'abstract.who.body': 'abstract.who.body.noStudio',
    'abstract.profiles.body': 'abstract.profiles.body.noStudio',
    'mkt.seo.title': 'mkt.seo.title.noStudio',
    'mkt.seo.description': 'mkt.seo.description.noStudio',
    'mkt.lead': 'mkt.lead.noStudio',
    'mkt.who.body': 'mkt.who.body.noStudio',
    'mkt.profiles.body': 'mkt.profiles.body.noStudio',
    'mkt.how.1.body': 'mkt.how.1.body.noStudio',
    'mkt.how.2.body': 'mkt.how.2.body.noStudio',
    'seo.title': 'seo.title.noStudio',
    'seo.description': 'seo.description.noStudio',
    'hero.eyebrow': 'hero.eyebrow.noStudio',
    'hero.lead': 'hero.lead.noStudio',
    'search.title': 'search.title.noStudio',
    'search.lead': 'search.lead.noStudio',
    'search.trainer.title': 'search.trainer.title.noStudio',
    'search.trainer.body': 'search.trainer.body.noStudio',
    'search.pilates.body': 'search.pilates.body.noStudio',
    'plans.offeringNote': 'plans.offeringNote.noStudio',
    'plans.addon.pilates.body': 'plans.addon.pilates.body.noStudio',
    'nav.group.studio': 'nav.group.trainer.noStudio',
    'ipad.cta': 'ipad.cta.noStudio',
    'analytics.cta': 'analytics.cta.noStudio',
    'mobility.body': 'mobility.body.noStudio',
    'features.trainer.title': 'features.trainer.title.noStudio',
    'ipad.caption': 'ipad.caption.noStudio',
    'ipad.line': 'ipad.line.noStudio',
    'ipad.recommend.kicker': 'ipad.recommend.kicker.noStudio',
    'ipad.recommend.seat': 'ipad.recommend.seat.noStudio',
    'ipad.body': 'ipad.body.noStudio',
    'handoff.s1.plan': 'handoff.s1.plan.noStudio',
    'handoff.s1.body': 'handoff.s1.body.noStudio',
    'analytics.caption': 'analytics.caption.noStudio',
    'hist.c3.body': 'hist.c3.body.noStudio',
    'features.sheet.body': 'features.sheet.body.noStudio',
    'features.pilates.body': 'features.pilates.body.noStudio',
    'mobility.s1.body': 'mobility.s1.body.noStudio',
    'backup.routines.who': 'backup.routines.who.noStudio',
    'backup.pdf.who': 'backup.pdf.who.noStudio',
    'plans.athlete.f3': 'plans.athlete.f3.noStudio',
    'screens.trainer.title': 'screens.trainer.title.noStudio',
    'more.h7.body': 'more.h7.body.noStudio',
  };

  function markStudioOnly(el) {
    if (el) el.classList.add('studio-only');
  }

  function applyStudioPaywallCard() {
    const card = document.querySelector('.paywall-card[data-tier="studio"]');
    if (!card) return;
    const offered = window.KINEVA_SITE_CONFIG.studioPlanOffered;
    card.classList.toggle('paywall-card--unavailable', !offered);
    const prep = card.querySelector('.paywall-prep-badge');
    const unavail = card.querySelector('.paywall-unavailable-cta');
    const cta = card.querySelector('.paywall-cta');
    if (prep) prep.hidden = offered;
    if (unavail) unavail.hidden = offered;
    if (cta) cta.hidden = !offered;
  }

  window.applyStudioPlanGating = function applyStudioPlanGating() {
    applyStudioPaywallCard();
    if (window.KINEVA_SITE_CONFIG.studioPlanOffered) {
      document.documentElement.classList.remove('studio-plan-hidden');
      document.body.classList.remove('studio-plan-hidden');
      document.dispatchEvent(new CustomEvent('kineva-studio-plan-change'));
      return;
    }
    document.documentElement.classList.add('studio-plan-hidden');
    document.body.classList.add('studio-plan-hidden');

    ['trainer-studio', 'staff-trainers'].forEach((id) => markStudioOnly(document.getElementById(id)));

    // Keep full paywall (#plans) visible — only marketing/nav copy uses studio-only.
    markStudioOnly(document.querySelector('.plans-offering-note'));

    document.querySelectorAll('[data-studio-only]').forEach((el) => el.classList.add('studio-only'));

    document
      .querySelectorAll('a[href="#trainer-studio"], a[href="#staff-trainers"]')
      .forEach((el) => el.classList.add('studio-only'));

    document.querySelectorAll('.feature-more a[href="#trainer-studio"]').forEach((el) => {
      el.closest('.feature-more')?.classList.add('studio-only');
    });
    document.querySelectorAll('.efficiency-example [data-i18n="eff.ex.assign"]').forEach((el) => {
      el.classList.add('studio-only');
    });
    document
      .querySelectorAll(
        '[data-i18n="backup.ctaStudio"], [data-i18n="staff.ctaStudio"], [data-i18n="backup.ctaStaff"]',
      )
      .forEach((el) => el.classList.add('studio-only'));

    document.querySelectorAll('.nav-drop').forEach((drop) => {
      const menu = drop.querySelector('.nav-drop-menu');
      if (!menu) return;
      const links = [...menu.querySelectorAll('a')];
      const visible = links.filter((a) => !a.classList.contains('studio-only'));
      if (visible.length === 0) markStudioOnly(drop);
    });

    document.dispatchEvent(new CustomEvent('kineva-studio-plan-change'));
  };

  function runStudioPlanGating() {
    window.applyStudioPlanGating();
  }

  if (document.body) {
    runStudioPlanGating();
  } else {
    document.addEventListener('DOMContentLoaded', runStudioPlanGating, { once: true });
  }
})();