const ciscoCredentials = [
  {
    name: "Python Essentials 2",
    issued: "2026-12-11",
    image: "assets/cisco/python-essentials-2.png",
    certificate: "https://www.netacad.com/recognitions/verify/cb344b4e-44d8-42b5-8d37-673f3988b81d",
    badge: "https://www.credly.com/badges/b7906d64-b8a8-4dfe-80a7-b894decd4b84"
  },
  {
    name: "Cyber Threat Management",
    issued: "2026-12-11",
    image: "assets/cisco/cyber-threat-management.png",
    certificate: "https://www.netacad.com/recognitions/verify/83a7156a-37df-4883-a053-f507a531f7fb",
    badge: "https://www.credly.com/badges/738f7a27-706c-43b5-b398-7fe605876a03"
  },
  {
    name: "Endpoint Security",
    issued: "2026-11-19",
    image: "assets/cisco/endpoint-security.png",
    certificate: "https://www.netacad.com/recognitions/verify/866c8250-afc8-4b28-a140-51d07522b247",
    badge: "https://www.credly.com/badges/3ed3b2cb-e6fb-43ed-a3b5-78081d3436f8"
  },
  {
    name: "Python Essentials 1",
    courseNameUk: "Основи Python. Частина 1",
    issued: "2026-11-06",
    image: "assets/cisco/python-essentials-1.png",
    certificate: "https://www.netacad.com/recognitions/verify/e39eaa49-d144-4c6c-bfe8-70f41695d9a7",
    badge: "https://www.credly.com/badges/22855440-f6bf-49ca-94f4-9951cb32e361"
  },
  {
    name: "Networking Devices and Initial Configuration",
    courseNameUk: "Мережні пристрої та початкове налаштування",
    issued: "2026-10-18",
    image: "assets/cisco/networking-devices.png",
    certificate: "https://www.netacad.com/recognitions/verify/2ac8fffb-f7d5-4e86-8e18-4ef2bbd13caf",
    badge: "https://www.credly.com/badges/1e6b3560-09e8-4ff8-b907-df8af96c118b"
  },
  {
    name: "Ethical Hacker",
    issued: "2026-09-16",
    image: "assets/cisco/ethical-hacker.png",
    certificate: "https://www.netacad.com/recognitions/verify/9d98e363-1789-4c75-8418-dba150452553",
    badge: "https://www.credly.com/badges/cbd32df5-70c3-4e1b-a850-860f7f5088b0"
  },
  {
    name: "Introduction to Cybersecurity",
    courseNameUk: "Вступ до кібербезпеки",
    issued: "2026-05-03",
    image: "assets/cisco/introduction-to-cybersecurity.png",
    certificate: "https://www.netacad.com/recognitions/verify/c3245838-e97e-4d51-bf04-5a23fac18097",
    badge: "https://www.credly.com/badges/4cf6738b-8d05-4177-96c5-13d557bdf00c"
  }
];

window.portfolioContent = {
  semesters: [
    {
      number: 2,
      title: { uk: "Мережі та протоколи", en: "Networks and protocols" },
      intro: {
        uk: "Як пристрої знаходять одне одного та обмінюються даними в мережі.",
        en: "How devices find each other and exchange data across a network."
      },
      works: [
        {
          title: { uk: "Шлях запиту до сайту", en: "The path of a web request" },
          type: { uk: "Конспект", en: "Study notes" },
          summary: {
            uk: "Що відбувається між введенням адреси в браузері й появою першої сторінки? Приклад для нового з’єднання через HTTP/2.",
            en: "What happens between typing an address and seeing the first page? A walkthrough of a fresh HTTP/2 connection."
          },
          points: {
            uk: [
              "Якщо адреси ще немає в кеші, браузеру потрібна відповідь DNS із мережевою адресою сервера.",
              "Клієнт встановлює TCP-з’єднання. Під час узгодження TLS браузер перевіряє сертифікат сайту.",
              "Браузер надсилає запит головної сторінки й отримує HTML. Посилання на зображення та стилі в цьому документі можуть спричинити додаткові запити."
            ],
            en: [
              "If the address is missing from the cache, the browser needs a DNS result with the server’s network address.",
              "The client establishes a TCP connection. During the TLS handshake, the browser checks the site’s certificate.",
              "The browser requests the home page and receives HTML. References to images and styles in the document can trigger additional requests."
            ]
          }
        },
        {
          title: { uk: "Карта навчальної мережі", en: "Mapping a classroom network" },
          type: { uk: "Практична робота", en: "Practical exercise" },
          summary: {
            uk: "У вигаданій аудиторії є ноутбук, принтер і маршрутизатор. Який шлях пройде завдання на друк?",
            en: "A fictional classroom has a laptop, a printer and a router. Which path will a print job take?"
          },
          points: {
            uk: [
              "Ноутбук 192.0.2.10 і принтер 192.0.2.20 мають маску /24. Обидві адреси належать підмережі 192.0.2.0/24.",
              "У межах однієї локальної мережі ноутбук передає дані принтеру через комутатор.",
              "Для пакета до іншої підмережі ноутбук обирає маршрут через шлюз 192.0.2.1."
            ],
            en: [
              "The laptop at 192.0.2.10 and printer at 192.0.2.20 both use a /24 prefix. Both addresses belong to the 192.0.2.0/24 subnet.",
              "Within the same local network, the laptop sends the print job to the printer through a switch.",
              "For a packet bound for another subnet, the laptop uses the route through its gateway at 192.0.2.1."
            ]
          }
        }
      ]
    },
    {
      number: 3,
      title: { uk: "Захист інформації", en: "Information protection" },
      intro: {
        uk: "Кому потрібен доступ до даних і як перевірити, що їх можна відновити.",
        en: "Deciding who needs access to data and checking that a backup can restore it."
      },
      works: [
        {
          title: { uk: "Матриця доступу до файлів", en: "A file access matrix" },
          type: { uk: "Практична робота", en: "Practical exercise" },
          summary: {
            uk: "Команда готує відкриту лекцію. Для трьох документів добираємо права доступу відповідно до їхнього вмісту.",
            en: "A team is preparing a public lecture. Three documents need different permissions based on what they contain."
          },
          points: {
            uk: [
              "Афіша доступна всім для читання. Редагувати її може організатор.",
              "Чернетка виступу доступна доповідачу для редагування, а рецензенту для коментарів.",
              "Список реєстрації містить контактні дані. Доступ отримують лише відповідальні за реєстрацію, а після заходу вони переглядають потребу в подальшому зберіганні."
            ],
            en: [
              "Everyone can read the poster. The organiser can edit it.",
              "The speaker can edit the draft talk. A reviewer can leave comments.",
              "The registration list contains contact details. Only registration staff have access, and they review the need to retain the list after the event."
            ]
          }
        },
        {
          title: { uk: "Перевірка резервної копії", en: "Testing a backup" },
          type: { uk: "Контрольний список", en: "Checklist" },
          summary: {
            uk: "Пробне відновлення конспекту з резервної копії в окрему папку.",
            en: "A trial restore of a set of notes from a backup into a separate folder."
          },
          points: {
            uk: [
              "Заздалегідь запишіть дату версії й контрольну суму тестового документа.",
              "Відновіть документ в окрему папку. Відкрийте його та звірте контрольну суму з еталоном.",
              "Запишіть, яку версію вдалося повернути й скільки часу це зайняло. Обидва значення знадобляться для плану відновлення."
            ],
            en: [
              "Record the version date and checksum of the test document in advance.",
              "Restore the document to a separate folder. Open it and compare its checksum with the reference.",
              "Record which version you recovered and how long it took. Both measurements inform the recovery plan."
            ]
          }
        }
      ]
    },
    {
      number: 4,
      title: { uk: "Моніторинг безпеки", en: "Security monitoring" },
      intro: {
        uk: "Як читати журнали подій і перевіряти причину сповіщення.",
        en: "Reading event logs and investigating what triggered an alert."
      },
      works: [
        {
          title: { uk: "Три записи про вхід", en: "Three sign-in records" },
          type: { uk: "Аналіз журналу", en: "Log review" },
          summary: {
            uk: "У навчальному журналі два невдалі входи передують успішному. Що можна з’ясувати з цих трьох записів?",
            en: "A sample log shows two failed sign-ins followed by a successful one. What can those three records tell us?"
          },
          points: {
            uk: [
              "О 09:12 та 09:13 система відхилила пароль для тестового акаунта. О 09:14 вона зафіксувала успішний вхід.",
              "Зіставте обліковий запис, пристрій і часовий пояс у кожному записі, перш ніж поєднувати події.",
              "Послідовність сумісна з помилкою під час введення пароля. Підтвердити причину допоможе власник акаунта або додатковий журнал автентифікації."
            ],
            en: [
              "At 09:12 and 09:13 the system rejected the password for a test account. At 09:14 it recorded a successful sign-in.",
              "Compare the account, device and time zone on each record before linking the events.",
              "The sequence is consistent with a mistyped password. Confirmation requires the account holder or additional authentication logs."
            ]
          }
        },
        {
          title: { uk: "Чому зросла кількість подій?", en: "Why did the event count rise?" },
          type: { uk: "Розбір сповіщення", en: "Alert review" },
          summary: {
            uk: "У прикладі кількість файлових операцій зросла зі звичних 20 до 160 за годину.",
            en: "In this example, hourly file operations rose from a typical count of 20 to 160."
          },
          points: {
            uk: [
              "Обсяг зріс увосьмеро. У журналі видно, що більшість операцій виконав службовий акаунт резервного копіювання.",
              "Зіставте часовий проміжок зі звітом планувальника та перевірте перелік файлів, до яких звертався процес.",
              "Якщо ці відомості збігаються із запланованим копіюванням, додайте посилання на звіт до висновку про причину сповіщення."
            ],
            en: [
              "The volume increased eightfold. The log attributes most operations to the backup service account.",
              "Compare the time window with the scheduler report and review which files the process accessed.",
              "If those details match the scheduled backup, reference its report when documenting the cause of the alert."
            ]
          }
        }
      ]
    },
    {
      number: 5,
      title: { uk: "Реагування на інциденти", en: "Incident response" },
      intro: {
        uk: "Документування подій, розподіл відповідальності та перевірка відновлення.",
        en: "Recording events, assigning responsibilities and verifying recovery."
      },
      works: [
        {
          title: { uk: "Хронологія збою", en: "An outage timeline" },
          type: { uk: "Навчальний сценарій", en: "Tabletop exercise" },
          summary: {
            uk: "Після оновлення перестав відкриватися навчальний портал. Складаємо хронологію з трьох джерел.",
            en: "A learning portal became unavailable after an update. Build a timeline using three sources."
          },
          points: {
            uk: [
              "10:00 UTC — журнал змін зафіксував оновлення. 10:04 UTC — моніторинг зафіксував помилку відповіді.",
              "10:07 UTC — служба підтримки отримала перше звернення. Для кожної події вкажіть джерело й часовий пояс.",
              "Оновлення є можливою причиною збою. Для перевірки цієї версії потрібні записи про помилки застосунку після зміни."
            ],
            en: [
              "10:00 UTC — the change log recorded an update. 10:04 UTC — the monitor recorded a failed response.",
              "10:07 UTC — support received its first report. Record the source and time zone for every event.",
              "The update is a possible cause. Check application errors recorded after the change to assess that explanation."
            ]
          }
        },
        {
          title: { uk: "Повернення сервісу до роботи", en: "Returning a service to use" },
          type: { uk: "План відновлення", en: "Recovery plan" },
          summary: {
            uk: "Команда відновила тестовий портал. Які перевірки потрібні перед повідомленням користувачам?",
            en: "A team has restored a test portal. What should it check before updating its users?"
          },
          points: {
            uk: [
              "Черговий перевіряє доступність головної сторінки, а власник сервісу входить із тестового акаунта й відкриває навчальний матеріал.",
              "Команда звіряє версію матеріалу з очікуваною та переглядає нові записи про помилки за погоджений період спостереження.",
              "Відповідальний записує результати перевірок, час відновлення й ім’я того, хто прийняв сервіс у роботу."
            ],
            en: [
              "The on-call responder checks the home page. The service owner signs in with a test account and opens a learning resource.",
              "The team compares the resource with its expected version and reviews new error logs over the agreed observation period.",
              "The coordinator records the results, the recovery time and the person who signed off on the service."
            ]
          }
        }
      ]
    }
  ],
  profiles: [
    {
      name: "TryHackMe",
      id: "tryhackme",
      galleryLabel: { uk: "Пройдені кімнати", en: "Completed rooms" },
      activities: [
        {
          name: "OhSINT",
          url: "https://tryhackme.com/room/ohsint",
          image: "assets/rooms/ohsint.webp"
        },
        {
          name: "Sakura Room",
          url: "https://tryhackme.com/room/sakura",
          image: "assets/rooms/sakura.webp"
        },
        {
          name: "What is Networking?",
          url: "https://tryhackme.com/room/whatisnetworking",
          image: "assets/rooms/whatisnetworking.webp"
        },
        {
          name: "Careers in Cyber",
          url: "https://tryhackme.com/room/careersincyber",
          image: "assets/rooms/careersincyber.webp"
        },
        {
          name: "Offensive Security Intro",
          url: "https://tryhackme.com/room/offensivesecurityintrokKx12",
          image: "assets/rooms/offensivesecurityintrokKx12.webp"
        },
        {
          name: "SQL Injection Introduction",
          url: "https://tryhackme.com/room/sqlinjectionintroduction",
          image: "assets/rooms/sqlinjectionintroduction.webp"
        },
        {
          name: "Defensive Security Intro",
          url: "https://tryhackme.com/room/defensivesecurityintroexp",
          image: "assets/rooms/defensivesecurityintroexp.webp"
        },
        {
          name: "Cold Boot",
          url: "https://tryhackme.com/room/insideacomputerQwe",
          image: "assets/rooms/insideacomputerQwe.webp"
        },
        {
          name: "Careers in Cyber",
          url: "https://tryhackme.com/room/careersincybersnwtz",
          image: "assets/rooms/careersincybersnwtz.webp"
        },
        {
          name: "Searchlight - IMINT",
          url: "https://tryhackme.com/room/searchlightosint",
          image: "assets/rooms/searchlightosint.webp"
        },
        {
          name: "Intro to LAN",
          url: "https://tryhackme.com/room/introtolan",
          image: "assets/rooms/introtolan.webp"
        },
        {
          name: "Security Awareness",
          url: "https://tryhackme.com/room/securityawarenessintro",
          image: "assets/rooms/securityawarenessintro.webp"
        },
        {
          name: "Red Team Fundamentals",
          url: "https://tryhackme.com/room/redteamfundamentals",
          image: "assets/rooms/redteamfundamentals.webp"
        },
        {
          name: "SOC Fundamentals",
          url: "https://tryhackme.com/room/socfundamentals",
          image: "assets/rooms/socfundamentals.webp"
        },
        {
          name: "Defensive Security Intro",
          url: "https://tryhackme.com/room/defensivesecurityintroezn39",
          image: "assets/rooms/defensivesecurityintroezn39.webp"
        },
        {
          name: "Search Skills",
          url: "https://tryhackme.com/room/searchskillscS",
          image: "assets/rooms/searchskillscS.webp"
        },
        {
          name: "The Brochure",
          url: "https://tryhackme.com/room/hh-thebrochure-081f3e36",
          image: "assets/rooms/hh-thebrochure-081f3e36.webp"
        },
        {
          name: "Linux Fundamentals (Pt1)",
          url: "https://tryhackme.com/room/linuxfundamentalspt15vm",
          image: "assets/rooms/linuxfundamentalspt15vm.webp"
        },
        {
          name: "Introductory Networking",
          url: "https://tryhackme.com/room/introtonetworking",
          image: "assets/rooms/introtonetworking.webp"
        },
        {
          name: "Compiled",
          url: "https://tryhackme.com/room/compiled",
          image: "assets/rooms/compiled.webp"
        },
        {
          name: "SOC L1 Alert Triage",
          url: "https://tryhackme.com/room/socl1alerttriage",
          image: "assets/rooms/socl1alerttriage.webp"
        },
        {
          name: "SOC L1 Alert Reporting",
          url: "https://tryhackme.com/room/socl1alertreporting",
          image: "assets/rooms/socl1alertreporting.webp"
        },
        {
          name: "SOC Role in Blue Team",
          url: "https://tryhackme.com/room/socroleinblueteam",
          image: "assets/rooms/socroleinblueteam.webp"
        },
        {
          name: "AI Threat Modelling Assessment",
          url: "https://tryhackme.com/room/aithreatmodellingassessment",
          image: "assets/rooms/aithreatmodellingassessment.webp"
        },
        {
          name: "Security Analyst Intro",
          url: "https://tryhackme.com/room/securityanalystintroda",
          image: "assets/rooms/securityanalystintroda.webp"
        }
      ],
      url: "https://tryhackme.com/p/palii",
      emptyMessage: { uk: "До портфоліо ще не додано кімнат TryHackMe.", en: "No TryHackMe rooms have been added to this portfolio yet." }
    },
    {
      name: "Hack The Box",
      id: "hackthebox",
      galleryLabel: { uk: "Пройдені модулі та машини", en: "Completed modules and machines" },
      activities: [
        {
          name: "Introduction to Information Security",
          category: "academy",
          url: "https://academy.hackthebox.com/achievement/2301048/293",
          type: { uk: "Модуль HTB Academy", en: "HTB Academy module" },
          image: "assets/htb-introduction-to-information-security.png"
        },
        {
          name: "Meow",
          category: "machines",
          url: "https://labs.hackthebox.com/achievement/machine/3964035/394",
          type: { uk: "Starting Point · Рівень 0 · Linux", en: "Starting Point · Tier 0 · Linux" },
          image: "assets/htb-meow.png"
        }
      ],
      url: "https://app.hackthebox.com/users/3964035",
      accountLabel: { uk: "Профіль paliyd на HTB Labs", en: "View paliyd on HTB Labs" }
    },
    {
      name: "Cisco Networking Academy",
      id: "cisco",
      galleryLabel: { uk: "Курси та бейджі", en: "Courses and badges" },
      activities: ciscoCredentials.flatMap(record => [
        {
          name: record.name, nameUk: record.courseNameUk, category: "courses",
          url: record.certificate, issued: record.issued, image: record.image
        },
        {
          name: record.name, category: "badges",
          url: record.badge, issued: record.issued, image: record.image
        }
      ]),
      url: "https://www.credly.com/users/username.6d9684ed",
      accountLabel: { uk: "Бейджі Дмитрія Палія на Credly", en: "View Dmytrii Palii’s badges on Credly" }
    }
  ]
};
