/* The contact form with JavaScript (ADR-004; FR-10; AC-17, AC-18, AC-19).

   Without this file the form still works: the browser checks the attributes of the fields
   and posts the form to the form service itself. This file makes three things better:
   1. the messages beside the fields are in the language of the page;
   2. the message is sent with fetch, so the visitor stays on the page;
   3. the page says in its own words whether the message was sent.

   The script holds no text. Every message is an attribute (data-msg-…) that the build
   wrote into the page from content/<lang>.json. */
(function () {
  'use strict';

  var form = document.getElementById('contact-form');

  /* An old browser without fetch or AbortController: change nothing and let the browser
     post the form in the ordinary way. */
  if (!form || !window.fetch || !window.AbortController) {
    return;
  }

  var fields = form.querySelectorAll('.field__control'); /* name, email, message */
  var trap = form.elements._gotcha;                       /* the field no person can see */
  var button = form.querySelector('.form__send');
  var status = document.getElementById('form-status');
  var buttonLabel = button.textContent;                   /* "Send", to put back later */

  /* Something, an @, something, a dot, something; no spaces. Deliberately simple: it
     catches typing mistakes, and only a reply can prove that an address exists. */
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /* From here on this script checks the fields, so the browser's own bubbles are off. */
  form.noValidate = true;

  /* What is wrong with a field: 'required', 'short', 'long', 'invalid', or '' when it is
     fine. The limits are read from the field's own attributes, so the rules exist once. */
  function problemOf(field) {
    var value = field.value.trim();
    var min = Number(field.getAttribute('minlength')) || 0;
    var max = Number(field.getAttribute('maxlength')) || Infinity;

    if (value === '') {
      return 'required';
    }
    if (value.length < min) {
      return 'short';
    }
    if (value.length > max) {
      return 'long';
    }
    if (field.type === 'email' && !EMAIL.test(value)) {
      return 'invalid';
    }
    return '';
  }

  /* Checks one field and shows or removes its message. Returns true when it is fine.
     textContent, never innerHTML: nothing is ever put into the page as HTML. */
  function check(field) {
    var problem = problemOf(field);
    var error = document.getElementById(field.id + '-error');

    if (problem) {
      error.textContent = field.getAttribute('data-msg-' + problem);
      error.hidden = false;
      field.setAttribute('aria-invalid', 'true');
      return false;
    }
    error.textContent = '';
    error.hidden = true;
    field.removeAttribute('aria-invalid');
    return true;
  }

  /* Writes a result into the status region. kind is 'summary', 'success' or 'failure':
     the name of the attribute that holds the text. state is the class for the style. */
  function say(kind, state) {
    status.textContent = status.getAttribute('data-msg-' + kind);
    status.className = 'form__status ' + state;
  }

  function clearStatus() {
    status.textContent = '';
    status.className = 'form__status';
  }

  /* A field that was marked wrong is checked again while the visitor corrects it. */
  fields.forEach(function (field) {
    field.addEventListener('input', function () {
      if (field.hasAttribute('aria-invalid')) {
        check(field);
      }
    });
  });

  form.addEventListener('submit', async function (event) {
    event.preventDefault(); /* the browser does not post the form; this script decides */

    /* A message is already on its way: ignore a second press. */
    if (button.disabled) {
      return;
    }

    /* The trap is filled: a program filled the form. Send nothing and say nothing. */
    if (trap && trap.value !== '') {
      return;
    }

    /* Check every field (not only the first wrong one), so all messages show at once. */
    var firstWrong = null;
    fields.forEach(function (field) {
      if (!check(field) && !firstWrong) {
        firstWrong = field;
      }
    });

    if (firstWrong) {
      say('summary', 'is-error');
      firstWrong.focus();
      return; /* nothing is sent */
    }

    /* What goes to the form service: the subject line and the three fields, packed the
       way a browser packs an ordinary form (URLSearchParams). The empty trap field is
       left out. */
    var message = new URLSearchParams({
      _subject: form.elements._subject.value,
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      message: form.elements.message.value.trim()
    });

    clearStatus();
    button.disabled = true;
    button.textContent = button.getAttribute('data-label-sending');

    /* Give up when the service has not answered in time (data-timeout, in milliseconds). */
    var controller = new AbortController();
    var timer = setTimeout(function () {
      controller.abort();
    }, Number(form.getAttribute('data-timeout')) || 10000);

    var sent = false;
    try {
      var response = await fetch(form.getAttribute('action'), {
        method: 'POST',
        /* "Answer with JSON, not with your thank-you page." No other header: the body
           then goes out as an ordinary form, which a browser may send to another site
           without asking that site first. */
        headers: { Accept: 'application/json' },
        body: message,
        signal: controller.signal
      });
      var answer = await response.json();
      /* Sent means: the service answered "OK" and its JSON says ok. */
      sent = response.ok && answer.ok === true;
    } catch (error) {
      /* No network, a time-out, or an answer that is not JSON: all count as "not sent".
         The visitor gets one plain sentence and no technical detail (AC-19). */
      sent = false;
    }

    clearTimeout(timer);
    button.disabled = false;
    button.textContent = buttonLabel;

    if (sent) {
      form.reset(); /* empty the fields; no field is marked wrong at this point */
      say('success', 'is-success');
    } else {
      say('failure', 'is-error'); /* what was typed stays in the fields */
    }
    status.focus(); /* so a keyboard or screen-reader user lands on the result */
  });
})();
