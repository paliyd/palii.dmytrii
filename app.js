(() => {
  "use strict";

  const { semesters, profiles } = window.portfolioContent;
  const strings = {
    uk: {
      education: "Освіта",
      contacts: "Контакти",
      experience: "Досвід",
      skills: "Практичні навички",
      goals: "Професійні цілі",
      studySince2025: "2025 — ...",
      studySince2026: "2026 — ...",
      studyIT: "Інформаційні системи та технології",
      studyLaw: "Право",
      studyElectrical: "Експлуатація та ремонт інженерних електротехнічних засобів",
      studyCodeIT: "Спеціальність 126",
      studyCodeLaw: "Спеціальність 081",
      studyCodeElectrical: "Спеціальність 500300",
      studyCadet: "ХНУВС · Курсант 2-го курсу",
      studyStudent: "ХНУВС · Студент 2-го курсу",
      studyReserve: "КВП КПНУ · Підготовка офіцерів запасу",
      groupIT: "Група ННІ4-25-203",
      groupLaw: "Група ПЗЗСР-25-2",
      cyberCentre: "Кіберцентр",
      cyberCentreText: "У навчально-тренувальному центрі пошукової та аналітичної роботи в кіберсфері беру участь у проєкті «Департамент протидії кіберзлочинності».",
      ctf: "CTF-змагання",
      ctfText: "Розв’язував завдання з Reverse Engineering, OSINT, Cryptography, Forensics і Steganography.",
      englishTraining: "Англійська мова",
      englishTrainingText: "Пройшов 60-годинну програму професійного розвитку з англійської мови за підтримки Посольства США в Києві.",
      sambo: "Самбо",
      samboText: "Входжу до збірної університету з боротьби самбо.",
      openSources: "OSINT",
      openSourcesText: "Збираю, перевіряю й аналізую відкриті дані. Працюю з цифровими слідами та індикаторами.",
      networksSoc: "Мережі та моніторинг безпеки",
      networksSocText: "Знаю основи мережевих технологій і принципи роботи комп’ютерних мереж. Маю базове розуміння того, як SOC-команда відстежує події безпеки та проводить первинний аналіз інцидентів.",
      systemsData: "Операційні системи й бази даних",
      systemsDataText: "Працюю з macOS, Windows і базами даних.",
      internalSystems: "Інформаційно-комунікаційні системи",
      internalSystemsText: "Маю досвід роботи з ІПНП та ІС «Рубін» — системами МВС і Національної поліції України.",
      goalApply: "Застосовувати набуті навички у професійній діяльності.",
      goalCerts: "Здобути міжнародні сертифікати з кібербезпеки.",
      goalIntelligence: "Опанувати сучасні інструменти кіберрозвідки.",
      goalCitizens: "Сприяти підвищенню інформаційної безпеки громадян.",
      goalAutomation: "Опанувати навички автоматизації та оптимізації систем.",
      goalInfrastructure: "Засвоїти методи захисту інформаційної інфраструктури.",
      goalNetworks: "Вдосконалити навички адміністрування мереж і серверного обладнання.",
      goalForensics: "Засвоїти основи цифрової криміналістики.",
      goalIntegration: "Вивчити порядок інтеграції новітніх технологій.",
      goalSql: "Поглибити знання SQL і методів захисту від SQL-ін’єкцій (SQLi).",
      skip: "До основного вмісту", home: "Головна", profiles: "Профілі",
      field: "Інформаційні системи та технології", portfolio: "Портфоліо", first: "Дмитрій", last: "Палій",
      intro: "Навчаюся за спеціальністю F6 «Інформаційні системи та технології». Беру активну участь у роботі кіберцентру, зокрема у проєкті ВАЗ (Відділ аналітичних завдань), де займаюся поглибленим аналізом і дослідженнями.",
      myProfiles: "Мої профілі",
      profileIntro: "Профіль і навчальні кабінети на трьох платформах.",
      fullName: "Палій Дмитрій Олегович", specialty: "F6 · Інформаційні системи та технології",
      title: "Дмитрій Палій — навчальне портфоліо",
      description: "Навчальне портфоліо Дмитрія Палія. F6 Інформаційні системи та технології, навчальні досягнення та профілі.",
      nav: "Головна навігація", language: "Мова", close: "Закрити", semester: "Семестр",
      back: "На головну", switch: "Інші семестри",
      backProfiles: "До всіх профілів", openProfile: "Відкрити профіль", completed: "Пройдено", earned: "Отримано",
      samples: "Роботи нижче — навчальні приклади.", newTab: "відкриється в новій вкладці"
    },
    en: {
      education: "Education",
      contacts: "Contact",
      experience: "Experience",
      skills: "Practical skills",
      goals: "Professional goals",
      studySince2025: "2025 — ...",
      studySince2026: "2026 — ...",
      studyIT: "Information Systems and Technologies",
      studyLaw: "Law",
      studyElectrical: "Operation and Repair of Electrical Engineering Equipment",
      studyCodeIT: "Speciality 126",
      studyCodeLaw: "Speciality 081",
      studyCodeElectrical: "Speciality 500300",
      studyCadet: "Kharkiv National University of Internal Affairs · Second-year cadet",
      studyStudent: "Kharkiv National University of Internal Affairs · Second-year student",
      studyReserve: "КВП КПНУ · Reserve officer training",
      groupIT: "Group ННІ4-25-203",
      groupLaw: "Group ПЗЗСР-25-2",
      cyberCentre: "Cyber training centre",
      cyberCentreText: "I take part in the ‘Department for Countering Cybercrime’ project at the training centre for cyber research and analysis.",
      ctf: "CTF competitions",
      ctfText: "I have solved challenges in reverse engineering, OSINT, cryptography, forensics and steganography.",
      englishTraining: "English language training",
      englishTrainingText: "I completed a 60-hour English language professional development programme supported by the U.S. Embassy in Kyiv.",
      sambo: "Sambo",
      samboText: "I am a member of the university sambo team.",
      openSources: "OSINT",
      openSourcesText: "I collect, verify and analyse open-source data, and work with digital traces and indicators.",
      networksSoc: "Networks and security monitoring",
      networksSocText: "I understand networking fundamentals and how computer networks operate. I have a basic understanding of how a security operations centre (SOC) monitors security events and performs initial incident analysis.",
      systemsData: "Operating systems and databases",
      systemsDataText: "I work with macOS, Windows and databases.",
      internalSystems: "Information and communications systems",
      internalSystemsText: "I have worked with ІПНП and ІС «Рубін», systems used by Ukraine’s Ministry of Internal Affairs and National Police.",
      goalApply: "Apply the skills I have gained in my professional work.",
      goalCerts: "Earn international cybersecurity certifications.",
      goalIntelligence: "Learn to use modern cyber intelligence tools.",
      goalCitizens: "Help improve information security for the public.",
      goalAutomation: "Develop skills in system automation and optimisation.",
      goalInfrastructure: "Learn methods for protecting information infrastructure.",
      goalNetworks: "Improve my skills in administering networks and server hardware.",
      goalForensics: "Learn the fundamentals of digital forensics.",
      goalIntegration: "Learn how to integrate emerging technologies.",
      goalSql: "Deepen my knowledge of SQL and methods for preventing SQL injection (SQLi).",
      skip: "Skip to main content", home: "Home", profiles: "Profiles",
      field: "Information Systems and Technologies", portfolio: "Portfolio", first: "Dmytrii", last: "Palii",
      intro: "I study Information Systems and Technologies (F6). I am an active member of the cyber centre. As part of its VAZ project (Analytical Tasks Department), I carry out in-depth analysis and research.",
      myProfiles: "My profiles",
      profileIntro: "My profile and learning accounts across three platforms.",
      fullName: "Dmytrii Olehovych Palii", specialty: "F6 · Information Systems and Technologies",
      title: "Dmytrii Palii — academic portfolio",
      description: "The academic portfolio of Dmytrii Palii. F6 Information Systems and Technologies, learning achievements and profiles.",
      nav: "Main navigation", language: "Language", close: "Close", semester: "Semester",
      back: "Back to home", switch: "Other semesters",
      backProfiles: "Back to all profiles", openProfile: "Open profile", completed: "Completed", earned: "Earned",
      samples: "The works below are learning examples.", newTab: "opens in a new tab"
    }
  };

  const iconPaths = {
    phone: ["M7.1 3.2 9 7.5l-2.1 2.1a14.4 14.4 0 0 0 7.5 7.5l2.1-2.1 4.3 1.9v2.3a1.8 1.8 0 0 1-2 1.8C10.3 20 4 13.7 3 5.2a1.8 1.8 0 0 1 1.8-2Z"],
    mail: ["M3 5h18v14H3z", "m3.5 6 8.5 6.6L20.5 6"],
    telegram: ["m2.5 10.3 18.8-7.1-3.5 17.6-6.1-4.6-3.1 2.9.4-5.4z", "m9 13.7 7.5-6.1-5.8 7.7 1 .9"],
    user: ["M15.8 7.4a3.8 3.8 0 1 1-7.6 0 3.8 3.8 0 0 1 7.6 0Z", "M4.8 20v-1.5a5 5 0 0 1 5-5h4.4a5 5 0 0 1 5 5V20"],
    layers: ["m12 3 9 5-9 5-9-5Z", "m3 12 9 5 9-5", "m3 16 9 5 9-5"],
    close: ["m6 6 12 12M18 6 6 18"],
    cloud: ["M6.8 18.4H17a4.2 4.2 0 0 0 .5-8.4 5.5 5.5 0 0 0-10.6-1.2 4.8 4.8 0 1 0-.1 9.6Z"],
    cube: ["m12 2 9 5v10l-9 5-9-5V7Z", "m3.2 7.2 8.8 5 8.8-5M12 12.2V22"],
    cisco: ["M3 10v4m3-7v10m3-12v14m3-10v6m3-8v10m3-12v14m3-9v4"]
  };
  const platformIcons = { "TryHackMe": "cloud", "Hack The Box": "cube", "Cisco Networking Academy": "cisco" };
  const home = document.getElementById("home-page");
  const detail = document.getElementById("semester-page");
  const gallery = document.getElementById("platform-page");
  const dialog = document.getElementById("work-dialog");
  const languageKey = "palii-portfolio-language";
  let language = "uk";
  try {
    if (localStorage.getItem(languageKey) === "en") language = "en";
  } catch {
    // Browsers can disable storage for local files and private sessions.
  }

  function t(key) {
    return strings[language][key];
  }

  function element(tag, className, label) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (label) node.textContent = label;
    return node;
  }

  function icon(name) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    for (const [key, value] of Object.entries({
      viewBox: "0 0 24 24", width: "24", height: "24", fill: "none", stroke: "currentColor",
      "stroke-width": "1.6", "stroke-linecap": "round", "stroke-linejoin": "round",
      "aria-hidden": "true", focusable: "false"
    })) svg.setAttribute(key, value);
    for (const d of iconPaths[name]) {
      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", d);
      svg.append(path);
    }
    return svg;
  }

  function labelFor(semester) {
    return t("semester") + " " + semester.number;
  }

  function externalLink(className, url, label) {
    const link = element("a", className);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.title = label + " (" + t("newTab") + ")";
    return link;
  }

  function renderProfileCards() {
    const profileCards = profiles.map(profile => {
      const card = element("a", "profile-card");
      card.href = "#" + profile.id;
      const glyph = element("span", "profile-icon");
      glyph.append(icon(platformIcons[profile.name] || "user"));
      const info = element("div", "profile-content");
      let description = profile.activities.length
        ? profile.galleryLabel[language] + " · " + profile.activities.length
        : profile.galleryLabel[language];
      if (profile.id === "cisco") {
        description = galleryCategories.cisco.map(category => {
          const count = profile.activities.filter(activity => activity.category === category.id).length;
          return category[language] + " · " + count;
        }).join(" / ");
      }
      info.append(element("h3", "", profile.name), element("p", "", description));
      card.append(glyph, info);
      return card;
    });
    document.getElementById("profile-grid").replaceChildren(...profileCards);
  }

  function showWork(work) {
    const title = element("h2", "", work.title[language]);
    title.id = "work-title";
    const list = element("ul");
    for (const point of work.points[language]) list.append(element("li", "", point));
    document.getElementById("work-body").replaceChildren(
      element("p", "eyebrow", work.type[language]),
      title, element("p", "dialog-summary", work.summary[language]), list
    );
    dialog.showModal();
  }

  function renderDetail(semester) {
    const body = element("div", "wrap detail");
    const back = element("a", "back", t("back"));
    back.href = "#home";
    const title = element("h1", "", semester.title[language]);
    title.tabIndex = -1;
    body.append(back, element("p", "eyebrow", labelFor(semester)), title,
      element("p", "detail-intro", semester.intro[language]), element("p", "sample-note", t("samples")));
    const list = element("div", "work-list");
    for (const work of semester.works) {
      const button = element("button", "work-card");
      button.type = "button";
      button.setAttribute("aria-haspopup", "dialog");
      button.append(element("span", "work-type", work.type[language]), element("h2", "", work.title[language]),
        element("p", "", work.summary[language]));
      button.addEventListener("click", () => showWork(work));
      list.append(button);
    }
    const others = element("nav", "semester-switch");
    others.setAttribute("aria-label", t("switch"));
    for (const other of semesters.filter(item => item !== semester)) {
      const link = element("a", "", labelFor(other));
      link.href = "#semester-" + other.number;
      others.append(link);
    }
    body.append(list, others);
    detail.replaceChildren(body);
  }

  const galleryCategories = {
    hackthebox: [
      { id: "academy", uk: "HTB Academy", en: "HTB Academy" },
      { id: "machines", uk: "Машини", en: "Machines" },
      { id: "challenges", uk: "Завдання", en: "Challenges" },
      { id: "sherlocks", uk: "Sherlocks", en: "Sherlocks" }
    ],
    cisco: [
      { id: "courses", uk: "Курси", en: "Courses" },
      { id: "badges", uk: "Бейджі", en: "Badges" }
    ]
  };

  function selectActivities(profile, body) {
    const categories = galleryCategories[profile.id];
    if (!categories) return profile.activities;

    const groups = categories.map(category =>
      profile.activities.filter(activity => activity.category === category.id)
    );
    const requested = location.hash.split("/")[1];
    const fallback = Math.max(0, groups.findIndex(group => group.length > 0));
    const active = requested && groups[Number(requested)] ? Number(requested) : fallback;
    const uk = language === "uk";
    const nav = element("nav", "catalogue-tabs");
    nav.setAttribute("aria-label", uk ? "Категорії" : "Categories");
    categories.forEach((category, index) => {
      const link = element("a", "", category[language] + " · " + groups[index].length);
      link.href = "#" + profile.id + "/" + index;
      if (index === active) link.setAttribute("aria-current", "page");
      nav.append(link);
    });
    body.append(nav);
    if (!groups[active].length) {
      body.append(element("p", "detail-intro", uk ? "У цій категорії ще немає досягнень." : "No achievements in this category yet."));
    }
    return groups[active];
  }

  function renderGallery(profile) {
    const body = element("div", "wrap platform-detail");
    const back = element("a", "back", t("backProfiles"));
    back.href = "#profiles";
    const heading = element("h1", "", profile.galleryLabel[language]);
    heading.id = "gallery-title";
    heading.tabIndex = -1;
    const header = element("div", "gallery-heading");
    header.append(heading);
    if (profile.activities.length) header.append(element("span", "gallery-count", String(profile.activities.length)));
    body.append(back, element("p", "eyebrow", profile.name), header);

    if (profile.url) {
      const accountLabel = profile.accountLabel?.[language] || t("openProfile") + " " + profile.name;
      const profileLink = externalLink("gallery-profile", profile.url, accountLabel);
      profileLink.textContent = accountLabel;
      body.append(profileLink);
    }

    const activities = selectActivities(profile, body);
    const nameCounts = new Map();
    for (const { name } of activities) nameCounts.set(name, (nameCounts.get(name) || 0) + 1);
    const list = element("ul", "activity-grid");
    for (const activity of activities) {
      const item = element("li");
      const displayName = (language === "uk" && activity.nameUk) || activity.name;
      const link = externalLink("activity-card", activity.url, displayName);
      const art = element("span", "activity-art");
      art.setAttribute("aria-hidden", "true");
      const fallback = icon(platformIcons[profile.name] || "layers");
      if (activity.image) {
        const image = element("img");
        image.alt = "";
        image.loading = "lazy";
        image.decoding = "async";
        image.referrerPolicy = "no-referrer";
        image.addEventListener("error", () => art.replaceChildren(fallback), { once: true });
        image.src = activity.image;
        art.append(image);
      } else {
        art.append(fallback);
      }
      const copy = element("span", "activity-copy");
      copy.append(element("span", "activity-name", displayName));
      if (activity.type) copy.append(element("small", "activity-variant", activity.type[language]));
      if (activity.issued) {
        const date = new Date(activity.issued + "T00:00:00Z").toLocaleDateString(language === "uk" ? "uk-UA" : "en-GB", {
          day: "numeric", month: "short", year: "numeric", timeZone: "UTC"
        });
        const issuer = activity.category === "courses" ? "Cisco" : "Credly";
        const issueDate = element("time", "activity-variant", issuer + " · " + date);
        issueDate.dateTime = activity.issued;
        copy.append(issueDate);
      }
      if (nameCounts.get(activity.name) > 1) {
        const slug = new URL(activity.url, document.baseURI).pathname.split("/").filter(Boolean).pop();
        copy.append(element("small", "activity-variant", slug));
      }
      copy.append(element("span", "activity-status", t(activity.category === "badges" ? "earned" : "completed")));
      link.append(art, copy);
      item.append(link);
      list.append(item);
    }
    if (list.childElementCount) body.append(list);
    gallery.replaceChildren(body);
  }

  function updateRoute(scroll, focus) {
    const hash = location.hash.slice(1);
    const semester = semesters.find(item => hash === "semester-" + item.number);
    const profile = profiles.find(item => hash.split("/")[0] === item.id);
    const section = ["profiles", "education", "experience", "contacts"].includes(hash) ? hash : "home";
    if (dialog.open) dialog.close();
    home.hidden = Boolean(semester || profile);
    detail.hidden = !semester;
    gallery.hidden = !profile;
    if (semester) renderDetail(semester);
    if (profile) renderGallery(profile);
    const active = profile ? "profiles" : section;
    document.querySelectorAll("[data-nav]").forEach(link => {
      if (link.dataset.nav === active) link.setAttribute("aria-current", home.hidden ? "location" : "page");
      else link.removeAttribute("aria-current");
    });
    let pageTitle = "";
    if (semester) pageTitle = labelFor(semester);
    if (profile) pageTitle = profile.galleryLabel[language] + " · " + profile.name;
    document.title = pageTitle ? pageTitle + " · " + t("first") + " " + t("last") : t("title");
    if (!scroll) return;
    const currentPage = semester ? detail : profile ? gallery : document.getElementById(section);
    const heading = currentPage.querySelector("h1, h2");
    if (focus && heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    if (home.hidden || section === "home") window.scrollTo(0, 0);
    else document.getElementById(section).scrollIntoView({ block: "start" });
  }

  function translate() {
    document.documentElement.lang = language;
    document.querySelector('meta[name="description"]').content = t("description");
    document.querySelectorAll("[data-t]").forEach(node => { node.textContent = t(node.dataset.t); });
    document.querySelector(".nav").setAttribute("aria-label", t("nav"));
    document.getElementById("brand").setAttribute("aria-label", "palii / " + t("home"));
    document.querySelector(".languages").setAttribute("aria-label", t("language"));
    document.getElementById("close-dialog").setAttribute("aria-label", t("close"));
    document.querySelectorAll("[data-lang]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === language));
    });
    renderProfileCards();
  }

  document.querySelectorAll("[data-icon]").forEach(span => span.append(icon(span.dataset.icon)));
  document.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", () => {
      if (language === button.dataset.lang) return;
      language = button.dataset.lang;
      try { localStorage.setItem(languageKey, language); } catch { /* Session-only preference. */ }
      translate();
      updateRoute(false, false);
    });
  });
  document.getElementById("close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  document.querySelector(".skip").addEventListener("click", event => {
    event.preventDefault();
    document.getElementById("main").focus();
  });
  document.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (location.hash && link.getAttribute("href") === location.hash) {
      event.preventDefault();
      updateRoute(true, true);
    }
  });
  window.addEventListener("hashchange", () => updateRoute(true, true));
  translate();
  updateRoute(Boolean(location.hash), false);
})();
