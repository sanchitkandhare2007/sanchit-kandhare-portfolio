
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const safeText = (value) => String(value ?? "");

  // CHECK PORTFOLIO DATA
  function getPortfolioData() {
    const data = window.portfolioData;

    if (!data || !data.personal) {
      console.error("ERROR: portfolioData.js did not load correctly.");
      console.error("Check the filename, path and script loading order.");
      return null;
    }

    console.log("Portfolio data loaded successfully:", data);
    return data;
  }

  const data = getPortfolioData();

  const makeTag = (label) => {
    const el = document.createElement("span");
    el.className = "tag";
    el.textContent = safeText(label);
    return el;
  };

  function addSocialLinks(targetId) {
    const target = $(targetId);
    const email = data.personal.email;

    if (!target || !email) return;

    const link = document.createElement("a");
    link.textContent = "Email";
    link.href = `mailto:${email}`;
    target.appendChild(link);
  }

  function render() {
    if (!data) {
      document.body.insertAdjacentHTML(
        "afterbegin",
        '<div style="position:relative;z-index:9999;background:#7f1d1d;color:white;padding:15px;text-align:center">Portfolio data could not load. Please check portfolioData.js.</div>'
      );
      return;
    }

    // PROFILE PHOTO
    const photo = $("profilePhoto");

    if (photo) {
      photo.src = data.personal.photo || "profile.webp";
      photo.alt = `Portrait of ${data.personal.name || "Sanchit Kandhare"}`;
    }

    // ABOUT
    if ($("aboutText")) {
      $("aboutText").textContent = data.about || "";
    }

    // CONTACT EMAIL
    if ($("contactEmail")) {
      $("contactEmail").textContent = `${data.personal.email || ""} ↗`;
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
    const educationList = $("educationList");

    if (educationList) {
      (data.education || []).forEach((item) => {
        const card = document.createElement("article");
        card.className = "timeline-card";

        const year = document.createElement("span");
        year.className = "year";
        year.textContent = safeText(item.year);

        const heading = document.createElement("h3");
        heading.textContent = safeText(item.qualification);

        const institution = document.createElement("p");
        institution.className = "institution";
        institution.textContent = [item.field, item.institution]
          .filter(Boolean).join(" · ");

        const details = document.createElement("p");
        details.className = "details";
        details.textContent = safeText(item.details);

        card.append(year, heading, institution, details);
        educationList.appendChild(card);
      });
    }

    // TECHNICAL SKILLS
    const skillsList = $("skillsList");

    if (skillsList) {
      (data.skills || []).forEach((group) => {
        const card = document.createElement("article");
        card.className = "skill-card";

        const heading = document.createElement("h3");
        heading.textContent = safeText(group.group);

        const cloud = document.createElement("div");
        cloud.className = "tag-cloud";

        (group.items || []).forEach((skill) => {
          cloud.appendChild(makeTag(skill));
        });

        card.append(heading, cloud);
        skillsList.appendChild(card);
      });
    }

    // PERSONAL SKILLS
    const personalSkills = $("personalSkills");

    if (personalSkills) {
      (data.personalSkills || []).forEach((skill) => {
        personalSkills.appendChild(makeTag(skill));
      });
    }

    // PROJECTS
    const projectsList = $("projectsList");

    if (projectsList) {
      (data.projects || []).forEach((project, index) => {
        const card = document.createElement("article");
        card.className = "project-card";

        const number = document.createElement("span");
        number.className = "project-number";
        number.textContent = `PROJECT / ${String(index + 1).padStart(2, "0")}`;

        const heading = document.createElement("h3");
        heading.textContent = safeText(project.name);

        const description = document.createElement("p");
        description.textContent = safeText(project.description);

        const tags = document.createElement("div");
        tags.className = "tag-cloud";

        (project.tags || []).forEach((tag) => {
          tags.appendChild(makeTag(tag));
        });

        const links = document.createElement("div");
        links.className = "project-links";

        if (project.demo) {
          const link = document.createElement("a");
          link.textContent = "Live Demo ↗";
          link.href = project.demo;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          links.appendChild(link);
        }

        card.append(number, heading, description, tags, links);
        projectsList.appendChild(card);
      });
    }

    // CERTIFICATES
    const certificatesList = $("certificatesList");
    const certificates = data.certificates || [];

    if ($("certificateEmpty")) {
      $("certificateEmpty").hidden = certificates.length > 0;
    }

    if (certificatesList) {
      certificates.forEach((cert) => {
        const imagePath = cert.image || cert.imageUrl;
        const titleText = cert.title || cert.name || "Certificate";

        const card = document.createElement("article");
        card.className = "certificate-card";

        if (imagePath) {
          card.classList.add("certificate-clickable");
          card.tabIndex = 0;
          card.setAttribute("role", "link");

          const openCertificate = () => {
            window.open(imagePath, "_blank", "noopener,noreferrer");
          };

          card.addEventListener("click", openCertificate);
          card.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              openCertificate();
            }
          });

          const image = document.createElement("img");
          image.src = imagePath;
          image.alt = `${titleText} certificate`;
          image.loading = "lazy";

          image.onerror = () => {
            image.alt = "Certificate image unavailable";
            image.classList.add("certificate-image-error");
          };

          card.appendChild(image);
        }

        const heading = document.createElement("h3");
        heading.textContent = safeText(titleText);

        const organization = document.createElement("p");
        organization.textContent = [
          cert.organization || cert.issuer,
          cert.date
        ].filter(Boolean).join(" · ");

        card.append(heading, organization);

        if (imagePath) {
          const view = document.createElement("span");
          view.className = "certificate-view";
          view.textContent = "View Certificate ↗";
          card.appendChild(view);
        }

        certificatesList.appendChild(card);
      });
    }

    // ACTIVITIES
    const activitiesList = $("activitiesList");

    if (activitiesList) {
      (data.activities || []).forEach((activity) => {
        const item = document.createElement("div");
        item.className = "activity-item";
        item.textContent = safeText(activity);
        activitiesList.appendChild(item);
      });
    }

    // EMAIL LINKS
    addSocialLinks("heroSocial");
    addSocialLinks("contactSocial");

    // FOOTER YEAR
    if ($("year")) {
      $("year").textContent = new Date().getFullYear();
    }

    console.log("Portfolio rendering completed.");
  }

  // DARK THEME DEFAULT
  function setupTheme() {
    const button = $("themeToggle");

    document.body.classList.remove("light");

    if (!button) return;

    button.addEventListener("click", () => {
      document.body.classList.toggle("light");
    });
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

    const roles = data?.roles?.length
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

  // INITIALIZE
  render();
  setupTheme();
  setupMenu();

  if (data) {
    setupTyping();
  }

})();
