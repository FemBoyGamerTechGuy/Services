// FemBoyGamerTechGuy — Services site script.
// Builds the contact email from split parts (spam precaution), wires the
// "Request a job" mailto links with a prefilled checklist, and adds a
// "Copy email" button. No external requests, no tracking.
(function () {
  "use strict";

  // Email address split into parts so it never appears whole in the HTML.
  var user = "FemBoyGamerTechGuy";
  var user2 = "Work1";
  var domain = "proton";
  var tld = "me";
  var EMAIL = user + user2 + "@" + domain + "." + tld; // FemBoyGamerTechGuyWork1@proton.me

  var SUBJECT = "Job request for FemBoyGamerTechGuy";
  var BODY_LINES = [
    "Hi FemBoyGamerTechGuy,",
    "",
    "I'd like to request a job. Details:",
    "",
    "1. What it should do:",
    "2. What platform/browser/OS it runs on:",
    "3. Any files, formats or accounts involved:",
    "4. What is NOT included:",
    "5. Deadline, if any:",
    "",
    "Thanks."
  ];
  var MAILTO = "mailto:" + encodeURIComponent(EMAIL) +
    "?subject=" + encodeURIComponent(SUBJECT) +
    "&body=" + encodeURIComponent(BODY_LINES.join("\n"));

  // Show the email address on the page.
  var emailText = document.getElementById("emailText");
  if (emailText) {
    emailText.textContent = EMAIL;
    var emailBox = document.getElementById("emailBox");
    if (emailBox) { emailBox.hidden = false; }
  }

  // Wire every "Request a job" link to the prefilled mailto.
  var mailtoLinks = document.querySelectorAll("[data-mailto]");
  for (var i = 0; i < mailtoLinks.length; i++) {
    mailtoLinks[i].href = MAILTO;
  }

  // "Copy email" button with text feedback.
  var copyBtn = document.getElementById("copyEmail");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      function done(ok) {
        copyBtn.textContent = ok ? "Copied!" : "Copy failed — select the address above";
        window.setTimeout(function () {
          copyBtn.textContent = "Copy email";
        }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(
          function () { done(true); },
          function () { legacyCopy(); }
        );
      } else {
        legacyCopy();
      }
      function legacyCopy() {
        try {
          var ta = document.createElement("textarea");
          ta.value = EMAIL;
          // Keep it on-screen but out of the way for assistive tech.
          ta.setAttribute("aria-hidden", "true");
          ta.style.position = "fixed";
          ta.style.top = "0";
          ta.style.left = "-9999px";
          document.body.appendChild(ta);
          ta.select();
          var ok = document.execCommand("copy");
          document.body.removeChild(ta);
          done(ok);
        } catch (e) {
          done(false);
        }
      }
    });
  }
})();
