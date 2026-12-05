// Certificate page: unlock after all lessons, then print the learner's name and date

const certArea = document.querySelector("#certificate-area");

function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

function makeCertificateId(name, isoDate) {
  const date = new Date(isoDate);
  const day = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
  const total = [...`${name}${isoDate}`].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return `NP-${day}-${total.toString(16).toUpperCase().padStart(4, "0")}`;
}

function showLocked(completed) {
  const remaining = lessons.filter((lesson) => !completed.includes(lesson.id));

  certArea.innerHTML = `
    <div class="locked">
      <p class="progress">You have completed ${completed.length} of ${lessons.length} lessons.</p>
      <progress value="${completed.length}" max="${lessons.length}"></progress>
      <p>Pass the quiz at the end of each remaining lesson to unlock your certificate:</p>
      <ul class="remaining">
        ${remaining.map((lesson) => `<li><a href="lesson.html?id=${lesson.id}">${lesson.title}</a></li>`).join("")}
      </ul>
    </div>`;
}

function showForm() {
  certArea.innerHTML = `
    <form id="cert-form" class="signup-form">
      <p>Congratulations, you finished all ${lessons.length} lessons! Enter your name exactly as it should appear on the certificate.</p>
      <label for="certname">Full name <span class="req" aria-hidden="true">*</span></label>
      <input type="text" id="certname" name="certname" autocomplete="name" minlength="3" required>
      <button type="submit" class="button">Create my certificate</button>
    </form>`;

  document.querySelector("#cert-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#certname").value.trim();
    const certificate = { name: name, date: new Date().toISOString() };
    localStorage.setItem("np-certificate", JSON.stringify(certificate));
    showCertificate(certificate);
  });
}

function showCertificate(certificate) {
  certArea.innerHTML = `
    <div class="certificate" id="certificate">
      <img src="images/logo.svg" alt="" width="64" height="64">
      <p class="cert-label">Certificate of Completion</p>
      <p class="cert-small">This certifies that</p>
      <p class="cert-name">${certificate.name}</p>
      <p class="cert-small">has successfully completed the Neural Path course</p>
      <p class="cert-course">Artificial Intelligence: From the Basics to Large Language Models</p>
      <p class="cert-small">${lessons.length} lessons &middot; 3 levels &middot; ${lessons.reduce((sum, lesson) => sum + lesson.minutes, 0)} minutes of study</p>
      <div class="cert-footer">
        <div><span>${formatDate(certificate.date)}</span>Date of completion</div>
        <div><span>${makeCertificateId(certificate.name, certificate.date)}</span>Certificate ID</div>
      </div>
    </div>
    <div class="cert-actions">
      <button type="button" class="button" id="print-cert">Print or save as PDF</button>
      <button type="button" class="filter-button" id="edit-cert">Change name</button>
    </div>`;

  document.querySelector("#print-cert").addEventListener("click", () => window.print());
  document.querySelector("#edit-cert").addEventListener("click", showForm);
}

function initCertificate() {
  const completed = getCompleted();
  const saved = JSON.parse(localStorage.getItem("np-certificate"));

  if (completed.length < lessons.length) {
    showLocked(completed);
  } else if (saved) {
    showCertificate(saved);
  } else {
    showForm();
  }
}

initCertificate();
