/*
 * NutriCare Nutrition Clinic — Website #13 of the 100 Websites Challenge
 * Built by Abdullah Mahmood.
 *
 * Shared behaviour for all 6 pages (index, plans, consultation,
 * booking, about, contact). Every feature is guarded: a page simply
 * skips the features it does not contain, so one file serves the
 * whole site. No backend: bookings show an on-page confirmation only,
 * built with textContent (no innerHTML for user input).
 */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function on(el, ev, fn) { if (el) el.addEventListener(ev, fn); }

  /* --- Mobile menu ----------------------------------------------------- */
  var menuBtn = $('menuBtn'), navLinks = $('navLinks');
  on(menuBtn, 'click', function () {
    var open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  on(navLinks, 'click', function (e) {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* --- Consultation tabs: in-clinic vs online (consultation page) ------ */
  var tabClinic = $('tabClinic'), tabOnline = $('tabOnline');
  var feeClinic = $('feeClinic'), feeOnline = $('feeOnline');
  if (tabClinic && tabOnline && feeClinic && feeOnline) {
    function showTab(which) {
      var isClinic = which === 'clinic';
      tabClinic.classList.toggle('active', isClinic);
      tabOnline.classList.toggle('active', !isClinic);
      tabClinic.setAttribute('aria-selected', isClinic);
      tabOnline.setAttribute('aria-selected', !isClinic);
      feeClinic.hidden = !isClinic;
      feeOnline.hidden = isClinic;
    }
    on(tabClinic, 'click', function () { showTab('clinic'); });
    on(tabOnline, 'click', function () { showTab('online'); });
  }

  /* --- Diet-plan filter by goal (plans page) --------------------------- */
  var svcGrid = $('svcGrid'), filterNote = $('filterNote');
  var filterBtns = document.querySelectorAll('.filter-btn');
  if (svcGrid && filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.getAttribute('data-filter');
        var shown = 0;
        svcGrid.querySelectorAll('.svc').forEach(function (card) {
          var goals = (card.getAttribute('data-goals') || '').split(' ');
          var show = f === 'all' || goals.indexOf(f) > -1;
          card.style.display = show ? '' : 'none';
          if (show) shown++;
        });
        if (filterNote) {
          filterNote.textContent = f === 'all'
            ? 'Showing all 6 diet plans — prices are shown before you start.'
            : 'Showing ' + shown + ' plan' + (shown === 1 ? '' : 's') +
              ' for your goal — prices are shown before you start.';
        }
      });
    });
  }

  /* --- BMI checker (consultation page) --------------------------------- */
  // BMI = weight (kg) / height (m)^2. Categories: WHO standard ranges.
  var bmiForm = $('bmiForm'), bmiResult = $('bmiResult');
  if (bmiForm && bmiResult) {
    bmiForm.addEventListener('submit', function (e) {
      e.preventDefault();
      bmiResult.textContent = '';
      var h = Number($('bmiHeight').value), w = Number($('bmiWeight').value);
      if (!h || !w || h < 100 || h > 250 || w < 20 || w > 300) {
        bmiResult.className = 'success show';
        bmiResult.style.borderColor = '#d97706';
        bmiResult.textContent = 'Please enter a height between 100–250 cm and a weight between 20–300 kg.';
        return;
      }
      var bmi = w / Math.pow(h / 100, 2);
      var cat = '', plan = '';
      if (bmi < 18.5) { cat = 'Underweight'; plan = 'Our Weight Gain Plan (Rs. 4,500/month) builds healthy weight with calorie-dense, balanced desi meals.'; }
      else if (bmi < 25) { cat = 'Healthy weight'; plan = 'Our General Wellness Plan (Rs. 3,500/month) keeps you there with balanced meals and simple habits.'; }
      else if (bmi < 30) { cat = 'Overweight'; plan = 'Our Weight Loss Plan (Rs. 5,000/month) is the usual starting point — steady, sustainable fat loss without starving.'; }
      else { cat = 'Obese'; plan = 'Our Weight Loss Plan (Rs. 5,000/month) plus a full assessment is the recommended start — your nutritionist builds the plan around your health history.'; }
      bmiResult.className = 'success show';
      bmiResult.style.borderColor = '#22a06b';
      var b = document.createElement('b');
      b.textContent = 'Your BMI is ' + bmi.toFixed(1) + ' — ' + cat + '. ';
      bmiResult.appendChild(b);
      bmiResult.appendChild(document.createTextNode(plan + ' BMI is a guide, not a diagnosis — book a consultation and we will measure body composition properly.'));
    });
  }

  /* --- Booking form + live summary + reference + WhatsApp (booking) ---- */
  var goal = 'Weight Loss';
  var goalPick = $('goalPick');
  var consult = $('consult'), planAdd = $('planAdd'), mode = $('mode');
  var nutri = $('nutri'), dateEl = $('date'), timeEl = $('time');
  var clientName = $('clientName'), phone = $('phone');
  var sumGoal = $('sumGoal'), sumConsult = $('sumConsult'), sumPlan = $('sumPlan');
  var sumNutri = $('sumNutri'), sumMode = $('sumMode');
  var sumDate = $('sumDate'), sumTime = $('sumTime'), sumTotal = $('sumTotal');
  if (consult && goalPick) {
    var today = new Date();
    if (dateEl) dateEl.min = today.toISOString().split('T')[0];
    function fmtDate(v) {
      if (!v) return 'Select a date';
      var d = new Date(v + 'T00:00:00');
      return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    }
    function update() {
      if (sumGoal) sumGoal.textContent = goal;
      var copt = consult.options[consult.selectedIndex];
      if (sumConsult) sumConsult.textContent = copt.getAttribute('data-label');
      var popt = planAdd.options[planAdd.selectedIndex];
      if (sumPlan) sumPlan.textContent = popt.getAttribute('data-label');
      if (sumNutri && nutri) sumNutri.textContent = nutri.value;
      if (sumMode && mode) sumMode.textContent = mode.options[mode.selectedIndex].getAttribute('data-label');
      if (sumDate && dateEl) sumDate.textContent = fmtDate(dateEl.value);
      if (sumTime && timeEl) sumTime.textContent = timeEl.value;
      // Video consultations save Rs. 500: mode value is 0 (in-clinic) or -500 (video).
      if (sumTotal) sumTotal.textContent = 'Rs. ' + (Number(consult.value) + Number(planAdd.value) + Number(mode.value)).toLocaleString('en-PK');
    }
    goalPick.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON') return;
      goalPick.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
      e.target.classList.add('active');
      goal = e.target.getAttribute('data-goal');
      update();
    });
    [consult, planAdd, mode, nutri, dateEl, timeEl].forEach(function (el) {
      if (el) { el.addEventListener('change', update); el.addEventListener('input', update); }
    });
    update();

    // Confirmation messages are built with DOM nodes + textContent only,
    // so anything the visitor types is shown as plain text and can never
    // inject markup into the page.
    function msgEl(tag, text) { var n = document.createElement(tag); if (text != null) n.textContent = text; return n; }
    function msgText(text) { return document.createTextNode(text); }

    var bookForm = $('bookForm');
    if (bookForm) bookForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var box = $('successBox');
      box.textContent = '';
      var waWrap = $('waWrap'), waLink = $('waLink');
      if (waWrap) waWrap.hidden = true;
      if (!clientName.value.trim() || !phone.value.trim() || !dateEl.value) {
        box.className = 'success show'; box.style.borderColor = '#d97706'; box.style.background = 'var(--amber-soft)';
        box.appendChild(msgEl('b', '⚠️ Almost there!'));
        box.appendChild(document.createElement('br'));
        box.appendChild(msgText('Please fill in your name, mobile number and a preferred date, then confirm again.'));
        box.scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
      }
      // Booking reference, e.g. NC-7K2Q9A — generated in the browser only.
      var chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', ref = 'NC-';
      for (var i = 0; i < 6; i++) ref += chars[Math.floor(Math.random() * chars.length)];
      box.className = 'success show'; box.style.borderColor = '#22a06b'; box.style.background = '';
      box.appendChild(msgEl('b', '✅ Consultation request received!'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('Thank you, ' + clientName.value.trim() + '! '));
      box.appendChild(msgText('Your goal is '));
      box.appendChild(msgEl('b', goal));
      box.appendChild(msgText(', booked for '));
      box.appendChild(msgEl('b', sumConsult.textContent));
      box.appendChild(msgText(' with '));
      box.appendChild(msgEl('b', nutri.value));
      box.appendChild(msgText(' (' + mode.options[mode.selectedIndex].getAttribute('data-label') + ') on '));
      box.appendChild(msgEl('b', fmtDate(dateEl.value)));
      box.appendChild(msgText(' at '));
      box.appendChild(msgEl('b', timeEl.value));
      box.appendChild(msgText('. Plan: '));
      box.appendChild(msgEl('b', sumPlan.textContent));
      box.appendChild(msgText('. Estimated cost: '));
      box.appendChild(msgEl('b', sumTotal.textContent));
      box.appendChild(msgText('. Your booking reference is '));
      box.appendChild(msgEl('b', ref));
      box.appendChild(msgText('.'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('We will call '));
      box.appendChild(msgEl('b', phone.value.trim()));
      box.appendChild(msgText(' shortly to confirm.'));
      // WhatsApp confirmation: opens a pre-filled message to the clinic.
      if (waWrap && waLink) {
        var msg = 'Hello NutriCare! I would like to confirm my booking ' + ref + ': ' +
          sumConsult.textContent + ' with ' + nutri.value + ' (' + mode.options[mode.selectedIndex].getAttribute('data-label') + ') on ' +
          fmtDate(dateEl.value) + ' at ' + timeEl.value + '. Goal: ' + goal +
          '. Plan: ' + sumPlan.textContent + '. Estimated cost: ' + sumTotal.textContent +
          '. My name is ' + clientName.value.trim() + '.';
        waLink.href = 'https://wa.me/923009876543?text=' + encodeURIComponent(msg);
        waWrap.hidden = false;
      }
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* --- Contact form (contact page): on-page confirmation only ---------- */
  var contactForm = $('contactForm'), contactResult = $('contactResult');
  if (contactForm && contactResult) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      contactResult.textContent = '';
      var name = $('cName').value.trim(), ph = $('cPhone').value.trim(), msg = $('cMsg').value.trim();
      if (!name || !ph || !msg) {
        contactResult.className = 'success show'; contactResult.style.borderColor = '#d97706';
        contactResult.textContent = 'Please fill in your name, mobile number and message.';
        return;
      }
      contactResult.className = 'success show'; contactResult.style.borderColor = '#22a06b';
      var b = document.createElement('b'); b.textContent = '✅ Message received — thank you, ' + name + '! ';
      contactResult.appendChild(b);
      contactResult.appendChild(document.createTextNode('We will reply to ' + ph + ' during clinic hours. To book faster, call 0300 987 6543.'));
    });
  }

  /* --- FAQ accordion (about page) -------------------------------------- */
  document.querySelectorAll('.faq-item button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement, wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
        i.querySelector('button').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* --- Highlight today's hours (contact page) --------------------------- */
  var day = new Date().getDay();
  document.querySelectorAll('#hoursTable tr[data-day]').forEach(function (tr) {
    if (Number(tr.getAttribute('data-day')) === day) {
      tr.classList.add('today');
      tr.cells[0].innerHTML += ' · <small>Today</small>'; // static label only, no user input
    }
  });

  /* --- Hero status: "Clinic Open Now" only during the clinic's own ---- */
  /* opening hours (see the hours table); otherwise closed. Times are    */
  /* minutes after midnight: 10:00=600, 20:00=1200, Fri break            */
  /* 13:00=780 to 15:00=900. Sunday closed.                              */
  function clinicOpenAt(d) {
    var mins = d.getHours() * 60 + d.getMinutes(), dow = d.getDay();
    function within(a, b) { return mins >= a && mins < b; }
    if (dow === 0) return false;                                // Sunday closed
    if (dow === 5) return within(600, 780) || within(900, 1200); // Friday 10–1 and 3–8
    return within(600, 1200);                                   // Mon–Thu & Sat 10:00 AM – 8:00 PM
  }
  var statusTitle = $('statusTitle'), statusDot = $('statusDot');
  if (statusTitle && statusDot) {
    function updateStatus() {
      var open = clinicOpenAt(new Date());
      statusTitle.textContent = open ? 'Clinic Open Now' : 'Clinic Closed — Book Online Anytime';
      statusDot.classList.toggle('closed', !open);
    }
    updateStatus();
    setInterval(updateStatus, 60000);
  }
})();
