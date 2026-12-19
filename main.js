(() => {
  "use strict";
  const data = window.portfolioData || {};
  const $ = (id) => document.getElementById(id);
  const safeText = (value) => String(value ?? "");
  const makeTag = (label) => { const el = document.createElement("span"); el.className = "tag"; el.textContent = label; return el; };

  function addSocialLinks(targetId) {
    const target = $(targetId);
    if (!target) return;
    const links = [
      ["Email", data.personal?.email ? `mailto:${data.personal.email}` : ""],
      ["LinkedIn", data.personal?.linkedin],
      ["GitHub", data.personal?.github],
      ["Instagram", data.personal?.instagram]
    ];
    links.forEach(([label, url]) => {
      if (!url) return;
      const a = document.createElement("a");
      a.textContent = label;
      a.href = url;
      if (!url.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
      target.appendChild(a);
    });
  }

  function render() {
    if (!data.personal) return;
    $("profilePhoto").src = data.personal.photo || "assets/images/profile.webp";
    $("profilePhoto").alt = `Portrait of ${data.personal.name || "portfolio owner"}`;
    $("aboutText").textContent = data.about || "";
    $("contactEmail").textContent = `${data.personal.email || ""} ↗`;
    $("contactEmail").href = data.personal.email ? `mailto:${data.personal.email}` : "#contact";
    $("resumeButton").href = data.personal.resume || "#";
    if (!data.personal.resume) $("resumeButton").hidden = true;

    (data.education || []).forEach((item) => {
      const card = document.createElement("article"); card.className = "timeline-card";
      card.innerHTML = `<span class="year"></span><h3></h3><p class="institution"></p><p class="details"></p>`;
      card.querySelector(".year").textContent = safeText(item.year);
      card.querySelector("h3").textContent = safeText(item.qualification);
      card.querySelector(".institution").textContent = [item.field, item.institution].filter(Boolean).join(" · ");
      card.querySelector(".details").textContent = safeText(item.details);
      $("educationList").appendChild(card);
    });

    (data.skills || []).forEach((group) => {
      const card = document.createElement("article"); card.className = "skill-card";
      const heading = document.createElement("h3"); heading.textContent = safeText(group.group); card.appendChild(heading);
      const cloud = document.createElement("div"); cloud.className = "tag-cloud";
      (group.items || []).forEach((skill) => cloud.appendChild(makeTag(skill)));
      card.appendChild(cloud); $("skillsList").appendChild(card);
    });
    (data.personalSkills || []).forEach((skill) => $("personalSkills").appendChild(makeTag(skill)));

    (data.projects || []).forEach((project, index) => {
      const card = document.createElement("article"); card.className = "project-card";
      const number = document.createElement("span"); number.className = "project-number"; number.textContent = `PROJECT / 0${index + 1}`;
      const title = document.createElement("h3"); title.textContent = safeText(project.name);
      const desc = document.createElement("p"); desc.textContent = safeText(project.description);
      const tags = document.createElement("div"); tags.className = "tag-cloud";
      (project.tags || []).forEach((tag) => tags.appendChild(makeTag(tag)));
      const links = document.createElement("div"); links.className = "project-links";
      [["GitHub", project.github], ["Live Demo", project.demo]].forEach(([label, url]) => {
        const a = document.createElement("a"); a.textContent = url ? `${label} ↗` : `${label} (add link)`;
        if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; }
        else { a.href = "#projects"; a.className = "disabled-link"; a.setAttribute("aria-disabled", "true"); }
        links.appendChild(a);
      });
      [number, title, desc, tags, links].forEach((node) => card.appendChild(node));
      $("projectsList").appendChild(card);
    });

    const certs = data.certificates || [];
    $("certificateEmpty").hidden = certs.length > 0;
    certs.forEach((cert) => {
      const card = document.createElement("article"); card.className = "certificate-card";
      if (cert.image) { const img = document.createElement("img"); img.src = cert.image; img.alt = `${safeText(cert.title)} certificate`; img.loading = "lazy"; card.appendChild(img); }
      const title = document.createElement("h3"); title.textContent = safeText(cert.title);
      const org = document.createElement("p"); org.textContent = [cert.organization, cert.date].filter(Boolean).join(" · ");
      card.append(title, org);
      if (cert.link) { const a = document.createElement("a"); a.className = "project-links"; a.href = cert.link; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = "View Certificate ↗"; card.appendChild(a); }
      $("certificatesList").appendChild(card);
    });
    (data.activities || []).forEach((activity) => { const item = document.createElement("div"); item.className = "activity-item"; item.textContent = activity; $("activitiesList").appendChild(item); });
    addSocialLinks("heroSocial"); addSocialLinks("contactSocial");
    $("year").textContent = new Date().getFullYear();
  }

  function setupTheme() {
    const saved = localStorage.getItem("sanchit-portfolio-theme");
    if (saved === "light") document.body.classList.add("light");
    $("themeToggle").addEventListener("click", () => {
      document.body.classList.toggle("light");
      localStorage.setItem("sanchit-portfolio-theme", document.body.classList.contains("light") ? "light" : "dark");
    });
  }
  function setupMenu() {
    const button = $("menuToggle"), nav = $("nav");
    button.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("open"); button.setAttribute("aria-expanded", "false");
    }));
  }
  function setupTyping() {
    const target = $("typedRole"), roles = data.roles?.length ? data.roles : ["AI & Data Science Engineer"];
    let role = 0, index = 0, deleting = false;
    function tick() {
      const word = roles[role];
      target.textContent = word.slice(0, index);
      if (!deleting && index < word.length) index++;
      else if (deleting && index > 0) index--;
      else if (!deleting) { deleting = true; setTimeout(tick, 1100); return; }
      else { deleting = false; role = (role + 1) % roles.length; }
      setTimeout(tick, deleting ? 42 : 78);
    }
    tick();
  }
  render(); setupTheme(); setupMenu(); setupTyping();
})();