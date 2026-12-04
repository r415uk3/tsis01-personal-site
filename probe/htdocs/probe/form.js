// Probe check 10b: sends the same fields with fetch, as the site's form script will,
// and shows the status and the answer of the form service under the buttons.
const form = document.getElementById("probe-form");
const result = document.getElementById("result");

document.getElementById("send-fetch").addEventListener("click", async () => {
  const fields = Object.fromEntries(new FormData(form));
  delete fields.redirect; // the redirect field is only for the plain form
  result.textContent = "Sending...";
  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(fields),
    });
    const answer = await response.json();
    result.textContent = `HTTP ${response.status}, success: ${answer.success}, message: ${answer.message ?? answer.body?.message}`;
  } catch (error) {
    result.textContent = `No usable answer: ${error.message}`;
  }
});
