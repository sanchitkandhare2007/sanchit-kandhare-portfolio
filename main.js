
(() => {
  "use strict";

  const data = window.portfolioData || {};
  const $ = (id) => document.getElementById(id);

  const safeText = (value) => String(value ?? "");

  const makeTag = (label) => {
    const el = document.createElement("span");
    el.className = "tag";
    el.textContent = safeText(label);
    return el;
  };

  // SOCIAL LINKS
  function addSocialLinks(targetId) {
    const target = $(targetId);
    if (!target) return;

    const links = [
      ["Email", data.personal?.email
        ? `mailto:${data.personal.email}` : ""],
      ["LinkedIn", data.personal?.linkedin],
      ["GitHub", data.personal?.github],
      ["Instagram", data.personal?.instagram]
    ];

    links.forEach(([label, url]) => {
      if (!url) return;

      const a = document.createElement("a");
      a.textContent = label;
      a.href = url;

      if (!url.startsWith("mailto:")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }

      target.appendChild(a);
    });
  }

  // RENDER PORTFOLIO CONTENT
  function render() {
    if (!data.personal) return;

    // PROFILE PHOTO
    const photo = $("profilePhoto");

    if (photo) {
      photo.src = data.personal.photo || "profile.webp";
      photo.alt = `Portrait of ${data.personal.name || "portfolio owner"}`;

      photo.onerror = () => {
        photo.onerror = null;
        photo.alt = "Profile photo unavailable";
      };
    }

    // ABOUT
    if ($("aboutText")) {
      $("aboutText").textContent = data.about || "";
    }

    // EMAIL
    if ($("contactEmail")) {
      $("contactEmail").textContent =
        `${data.personal.email || ""} ↗`;

      $("contactEmail").href = data.personal.email
        ? `mailto:${data.personal.email}`
        : "#contact";
    }

    // RESUME
    if ($("resumeButton")) {
      $("resumeButton").href = data.personal.resume || "#";
      $("resumeButton").hidden = !data.personal.resume;
    }

    // EDUCATION
    (data.education || []).forEach((item) => {
      const list = $("educationList");
      if (!list) return;

      const card = document.createElement("article");
      card.className = "timeline-card";

      card.innerHTML = `
        <span class="year"></span>
        <h3></h3>
        <p class="institution"></p>
        <p class="details"></p>
      `;

      card.querySelector(".year").textContent =
        safeText(item.year);

      card.querySelector("h3").textContent =
        safeText(item.qualification);

      card.querySelector(".institution").textContent =
        [item.field, item.institution]
          .filter(Boolean).join(" · ");

      card.querySelector(".details").textContent =
        safeText(item.details);

      list.appendChild(card);
    });

    // TECHNICAL SKILLS
    (data.skills || []).forEach((group) => {
      const list = $("skillsList");
      if (!list) return;

      const card = document.createElement("article");
      card.className = "skill-card";

      const heading = document.createElement("h3");
      heading.textContent = safeText(group.group);
      card.appendChild(heading);

      const cloud = document.createElement("div");
      cloud.className = "tag-cloud";

      (group.items || []).forEach((skill) => {
        cloud.appendChild(makeTag(skill));
      });

      card.appendChild(cloud);
      list.appendChild(card);
    });

    // PERSONAL SKILLS
    (data.personalSkills || []).forEach((skill) => {
      const list = $("personalSkills");
      if (list) list.appendChild(makeTag(skill));
    });

    // PROJECTS
    (data.projects || []).forEach((project, index) => {
      const list = $("projectsList");
      if (!list) return;

      const card = document.createElement("article");
      card.className = "project-card";

      const number = document.createElement("span");
      number.className = "project-number";
      number.textContent =
        `PROJECT / ${String(index + 1).padStart(2, "0")}`;

      const title = document.createElement("h3");
      title.textContent = safeText(project.name);

      const desc = document.createElement("p");
      desc.textContent = safeText(project.description);

      const tags = document.createElement("div");
      tags.className = "tag-cloud";

      (project.tags || []).forEach((tag) => {
        tags.appendChild(makeTag(tag));
      });

      const links = document.createElement("div");
      links.className = "project-links";

      [
        ["GitHub", project.github],
        ["Live Demo", project.demo]
      ].forEach(([label, url]) => {
        if (!url) return;

        const a = document.createElement("a");
        a.textContent = `${label} ↗`;
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";

        links.appendChild(a);
      });

      [number, title, desc, tags, links].forEach((node) => {
        card.appendChild(node);
      });

      list.appendChild(card);
    });

    // CLICKABLE CERTIFICATES
    const certs = data.certificates || [];
    const certificateList = $("certificatesList");

    if ($("certificateEmpty")) {
      $("certificateEmpty").hidden = certs.length > 0;
    }

    if (certificateList) {
      certs.forEach((cert) => {
        const imagePath = cert.image || cert.imageUrl;
        const certificateTitle = cert.title || cert.name || "Certificate";

        const card = document.createElement("article");
        card.className = "certificate-card";

        // Make the complete certificate card clickable
        if (imagePath) {
          card.classList.add("certificate-clickable");
          card.setAttribute("role", "link");
          card.setAttribute("tabindex", "0");
          card.setAttribute(
            "aria-label",
            `View full certificate: ${safeText(certificateTitle)}`
          );

          const openCertificate = () => {
            window.open(
              imagePath,
              "_blank",
              "noopener,noreferrer"
            );
          };

          card.addEventListener("click", openCertificate);

          card.addEventListener("keydown", (event) => {
            if (
              event.key === "Enter" ||
              event.key === " "
            ) {
              event.preventDefault();
              openCertificate();
            }
          });
        }

        // Certificate image
        if (imagePath) {
          const img = document.createElement("img");

          img.src = imagePath;
          img.alt = `${safeText(certificateTitle)} certificate`;
          img.loading = "lazy";

          img.onerror = () => {
            img.onerror = null;
            img.alt = "Certificate image could not be loaded";
            img.classList.add("certificate-image-error");
          };

          card.appendChild(img);
        }

        // Certificate title
        const title = document.createElement("h3");
        title.textContent = safeText(certificateTitle);

        // Certificate organization and date
        const org = document.createElement("p");
        org.textContent = [
          cert.organization || cert.issuer,
          cert.date
        ].filter(Boolean).join(" · ");

        card.append(title, org);

        // View certificate indicator
        if (imagePath) {
          const view = document.createElement("span");
          view.className = "certificate-view";
          view.textContent = "View Certificate ↗";
          card.appendChild(view);
        }

        certificateList.appendChild(card);
      });
    }

    // ACTIVITIES
    (data.activities || []).forEach((activity) => {
      const list = $("activitiesList");
      if (!list) return;

      const item = document.createElement("div");
      item.className = "activity-item";
      item.textContent = safeText(activity);

      list.appendChild(item);
    });

    // SOCIAL LINKS
    addSocialLinks("heroSocial");
    addSocialLinks("contactSocial");

    // FOOTER YEAR
    if ($("year")) {
      $("year").textContent = new Date().getFullYear();
    }
  }

  // DARK / LIGHT THEME
  function setupTheme() {
    const button = $("themeToggle");
    if (!button) return;

    try {
      const saved = localStorage.getItem(
        "sanchit-portfolio-theme"
      );

      if (saved === "light") {
        document.body.classList.add("light");
      }

      button.addEventListener("click", () => {
        document.body.classList.toggle("light");

        try {
          localStorage.setItem(
            "sanchit-portfolio-theme",
            document.body.classList.contains("light")
              ? "light"
              : "dark"
          );
        } catch (error) {
          console.warn("Theme preference could not be saved.");
        }
      });
    } catch (error) {
      console.warn("Theme preference unavailable.");
    }
  }

  // MOBILE NAVIGATION
  function setupMenu() {
    const button = $("menuToggle");
    const nav = $("nav");

    if (!button || !nav) return;

    button.addEventListener("click", () => {
      const open = nav.classList.toggle("open");

      button.setAttribute("aria-expanded", String(open));
      button.setAttribute(
        "aria-label",
        open ? "Close navigation" : "Open navigation"
      );
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
      });
    });
  }

  // TYPING ANIMATION
  function setupTyping() {
    const target = $("typedRole");
    if (!target) return;

    const roles = data.roles?.length
      ? data.roles
      : ["AI & Data Science Student"];

    let role = 0;
    let index = 0;
    let deleting = false;

    function tick() {
      const word = safeText(roles[role]);

      target.textContent = word.slice(0, index);

      if (!deleting && index < word.length) {
        index++;
      } else if (deleting && index > 0) {
        index--;
      } else if (!deleting) {
        deleting = true;
        setTimeout(tick, 1100);
        return;
      } else {
        deleting = false;
        role = (role + 1) % roles.length;
      }

      setTimeout(tick, deleting ? 42 : 78);
    }

    tick();
  }

  // INITIALIZE WEBSITE
  render();
  setupTheme();
  setupMenu();
  setupTyping();

})();
