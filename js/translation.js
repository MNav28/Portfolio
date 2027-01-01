let currentLanguage = localStorage.getItem("language") || "en";

const translations = {
    en: {
        nav: {
            about: "About me",
            projects: "Projects"
        },
        hero: {
            title: "Frontend Developer",
            work: "Check my work",
            contact: "Contact me"
        },
        banner: {
            title: "Frontend Developer",
            location: "Based in München",
            available: "Available for remote work",
            status: "Open to work"
        },
        info: {
            title: "Who i am",
            aboutMe: "About me",
            motivation: "I'm Michael, a Frontend Developer based in Munich, passionate about turning ideas into modern, intuitive, and functional web applications. What I particularly enjoy is the combination of creative design and technical implementation bringing individual components together to create a cohesive digital experience.",
            location: "I'm based in Munich and flexible when it comes to working arrangements. Whether in the office, hybrid, or remotely, I'm open to different ways of working and look forward to collaborating with a dedicated team.",
            interest: "Web development is constantly evolving, and that's one of the things I find most exciting about it. I'm curious about new technologies and concepts and continuously work on expanding my skills to build modern and maintainable solutions.",
            approach: "When facing a challenge, I take a structured and solution-oriented approach. I analyze the problem, break it down into smaller steps, and explore different approaches until I find a clean and efficient solution. Analytical thinking, creativity, and persistence help me along the way.",
        },
        skill: {
            title: "Technologies",
            description: "I have a solid knowledge of modern frontend technologies and use them to build responsive, well-structured, and user-friendly web applications. I value clean code, clear structures, and a good user experience. As web development is constantly evolving, continuous learning is an essential part of my work. I'm open to new frameworks, tools, and technologies and continuously strive to expand and deepen my skills.",
            text1: "Do you need another",
            text2: "skill?",
            contact: "Feel free to contact me. I look forward to expanding on my previous knowledge.",
            talk: "Let's talk",
        },
        project: {
            title: "Featured Projects",
            description: "Explore a selection of my work here - interact with projects to see my skills in action.",
        },
        feedback: {
            title: "What my colleagues say about me",
        },
        contact: {
            title: "Contact me",
            h2: "Let's work together",
            problemSolve: "Got a problem to solve?",
            content: "I'm always open to new opportunities and exciting projects where I can contribute my skills as a Frontend Developer. Whether you're looking to build a new website, improve an existing application, or have a problem that needs a solution, I'd be happy to hear from you. Let's talk about your ideas and see how I can contribute to your project. Feel free to get in touch. I'm looking forward to hearing from you! ",
            question: "Do you need a Frontend Developer?",
            questionHighlight: "Let's talk!",
            formName: "What's your name",
            formEmail: "What's your email?",
            formMessage: "How can I help you?",
            formNamePlaceholder: "Enter your name",
            formMessagePlaceholder: "Hello Michael, I am interested in ...",
            privacyStart: "I've read the",
            privacyLink: "privacy policy",
            privacyEnd: "and agree to the processing of my data as outlined.",
            errorName: "Oops! it seems like your name is missing.",
            errorEmail: "Oops! Your email address is required.",
            errorMessage: "What do you need to develope?",
            submit: "Say Hello ;)",
            status: {
                success: "Thank you! Your message has been sent successfully.",
                error: "Unfortunately, an error occurred. Please try again later."
            }
        },
        footer: {
            position: "Web Developer",
            location: "Munich Germany",
            impressum: "Legal Notice",
        },
        popup: {
            about: "What is this project about?",
            nextProject: "Next project"
        },
        policy: {
            title: "Privacy Policy",
            overview: {
                title: "Privacy at a Glance",
                general: {
                    title: "General Information",
                    text: "The following information provides a brief overview of what happens to your personal data when you visit this website. Personal data is any data that can be used to identify you personally. For detailed information on the subject of data protection, please refer to our Privacy Policy set out below."
                },
                collection: {
                    title: "Data Collection on This Website",
                    responsibility: {
                        title: "Who is responsible for collecting data on this website?",
                        text: "Data processing on this website is carried out by the website operator. You can find the operator's contact details in the section entitled 'Information about the controller' in this Privacy Policy. "
                    },
                    methods: {
                        title: "How do we collect your data?",
                        text1: "Some of your data is collected when you provide it to us. This may include, for example, data that you enter into a contact form.",
                        text2: "Other data is collected automatically or, where applicable, after you have given your consent when you visit the website. This is primarily technical data (e.g. your internet browser, operating system or the time at which the page was accessed). This data is collected automatically as soon as you access this website."
                    },
                    purpose: {
                        title: "What do we use your data for?",
                        text: "Some of the data is collected to ensure that the website is provided without errors.",
                    },
                    rights: {
                        title: "What rights do you have regarding your data?",
                        text1: "You have the right at any time to obtain, free of charge, information about the origin, recipients and purpose of your stored personal data. You also have the right to request the rectification or erasure of this data. If you have given your consent to data processing, you may withdraw that consent at any time with effect for the future. Furthermore, under certain circumstances, you have the right to request the restriction of the processing of your personal data. You also have the right to lodge a complaint with the competent supervisory authority.",
                        text2: "You can contact us at any time regarding this and any other questions about data protection.",
                    }
                },
            },
            hosting: {
                title: "2. Hosting",
                introduction: "We host the content of our website with the following provider:",
                external: {
                    title: "External Hosting",
                    text1: "This website is hosted externally. The personal data collected on this website is stored on the servers of the hosting provider(s). This may include, in particular, IP addresses, contact requests, metadata and communication data, contract data, contact details, names, website access data and other data generated through a website.",
                    text2: "External hosting is carried out for the purpose of fulfilling our contractual obligations towards our potential and existing customers (Art. 6(1)(b) GDPR) and in the interest of providing our online services securely, quickly and efficiently through a professional provider (Art. 6(1)(f) GDPR). Where consent has been requested, processing is carried out exclusively on the basis of Art. 6(1)(a) GDPR and Section 25(1) of the German Telecommunications Digital Services Data Protection Act (TDDDG), insofar as the consent covers the storage of cookies or access to information on the user's device (e.g. device fingerprinting) within the meaning of the TDDDG. Consent may be withdrawn at any time.",
                    text3: "Our hosting provider(s) will process your data only to the extent necessary to fulfil their service obligations and will follow our instructions with regard to this data."
                },
                provider: {
                    title: "We use the following hosting provider:",
                },
                agreement: {
                    title: "Data Processing Agreement",
                    text: "We have entered into a data processing agreement (DPA) for the use of the service mentioned above. This is an agreement required by data protection law which ensures that the provider processes the personal data of our website visitors only in accordance with our instructions and in compliance with the GDPR.",
                }
            },
            general: {
                title: "3. General Information and Mandatory Disclosures",
                dataProtection: {
                    title: "Data Protection",
                    text1: "The operators of this website take the protection of your personal data very seriously. We treat your personal data confidentially and in accordance with the applicable data protection laws and this Privacy Policy.",
                    text2: "When you use this website, various items of personal data are collected. Personal data is data that can be used to identify you personally. This Privacy Policy explains what data we collect and what we use it for. It also explains how and for what purpose this is done.",
                    text3: "Please note that data transmission over the internet (e.g. when communicating by email) may be subject to security vulnerabilities. Complete protection of data against access by third parties is not possible.",
                },
                controller: {
                    title: "Information about the Controller",
                    introduction: "The controller responsible for data processing on this website is:",
                    contact: {
                        phone: "Phone: 01513223555",
                    },
                    text: "The controller is the natural or legal person who, alone or jointly with others, determines the purposes and means of the processing of personal data (e.g. names, email addresses or similar).",
                },
                storage: {
                    title: "Storage Period",
                    text: "Unless a more specific storage period has been stated in this Privacy Policy, your personal data will remain with us until the purpose for which it was processed no longer applies. If you submit a legitimate request for erasure or withdraw your consent to data processing, your data will be erased unless we have other legally permissible grounds for storing your personal data (e.g. statutory retention periods under tax or commercial law); in the latter case, erasure will take place once those grounds no longer apply.",
                },
                legalBasis: {
                    title: "General Information on the Legal Bases for Data Processing on This Website",
                    text: "If you have consented to data processing, we process your personal data on the basis of Art. 6(1)(a) GDPR or Art. 9(2)(a) GDPR, where special categories of personal data within the meaning of Art. 9(1) GDPR are processed. If you have expressly consented to the transfer of personal data to third countries, data processing is also carried out on the basis of Art. 49(1)(a) GDPR. If you have consented to the storage of cookies or to access to information on your device (e.g. via device fingerprinting), data processing is additionally based on Section 25(1) TDDDG. Consent may be withdrawn at any time. If your data is required for the performance of a contract or for taking steps prior to entering into a contract, we process your data on the basis of Art. 6(1)(b) GDPR. Furthermore, we process your data if this is necessary to comply with a legal obligation, on the basis of Art. 6(1)(c) GDPR. Data processing may also be based on our legitimate interest pursuant to Art. 6(1)(f) GDPR. Information about the legal basis applicable in each individual case is provided in the following sections of this Privacy Policy.",
                },
                recipients: {
                    title: "Recipients of Personal Data",
                    text: "In the course of our business activities, we work with various external parties. In some cases, this also requires the transfer of personal data to these external parties. We disclose personal data to external parties only if this is necessary for the performance of a contract, if we are legally obliged to do so (e.g. disclosure of data to tax authorities), if we have a legitimate interest in the disclosure pursuant to Art. 6(1)(f) GDPR, or if another legal basis permits the disclosure. When using processors, we disclose our customers' personal data only on the basis of a valid data processing agreement. In the case of joint processing, an agreement on joint controllership is concluded.",
                },
                withdrawal: {
                    title: "Withdrawal of Your Consent to Data Processing",
                    text: "Many data processing operations are possible only with your express consent. You may withdraw any consent you have already given at any time. The lawfulness of data processing carried out before the withdrawal remains unaffected by the withdrawal.",
                },
                objection: {
                    title: "Right to Object to Data Collection in Specific Cases and to Direct Marketing (Art. 21 GDPR)",
                    text1: "IF DATA PROCESSING IS CARRIED OUT ON THE BASIS OF ART. 6(1)(E) OR (F) GDPR, YOU HAVE THE RIGHT AT ANY TIME TO OBJECT, ON GROUNDS RELATING TO YOUR PARTICULAR SITUATION, TO THE PROCESSING OF YOUR PERSONAL DATA; THIS ALSO APPLIES TO PROFILING BASED ON THESE PROVISIONS. THE RELEVANT LEGAL BASIS ON WHICH PROCESSING IS BASED CAN BE FOUND IN THIS PRIVACY POLICY. IF YOU OBJECT, WE WILL NO LONGER PROCESS YOUR PERSONAL DATA CONCERNED UNLESS WE CAN DEMONSTRATE COMPELLING LEGITIMATE GROUNDS FOR THE PROCESSING WHICH OVERRIDE YOUR INTERESTS, RIGHTS AND FREEDOMS, OR THE PROCESSING SERVES THE ESTABLISHMENT, EXERCISE OR DEFENCE OF LEGAL CLAIMS (OBJECTION PURSUANT TO ART. 21(1) GDPR).",
                    text2: "IF YOUR PERSONAL DATA IS PROCESSED FOR DIRECT MARKETING PURPOSES, YOU HAVE THE RIGHT TO OBJECT AT ANY TIME TO THE PROCESSING OF PERSONAL DATA CONCERNING YOU FOR THE PURPOSES OF SUCH MARKETING; THIS ALSO APPLIES TO PROFILING TO THE EXTENT THAT IT IS RELATED TO SUCH DIRECT MARKETING. IF YOU OBJECT, YOUR PERSONAL DATA WILL NO LONGER BE USED FOR DIRECT MARKETING PURPOSES (OBJECTION PURSUANT TO ART. 21(2) GDPR).",
                },
                complaint: {
                    title: "Right to Lodge a Complaint with the Competent Supervisory Authority",
                    text: "In the event of violations of the GDPR, data subjects have the right to lodge a complaint with a supervisory authority, in particular in the Member State of their habitual residence, place of work or the place of the alleged infringement. This right to lodge a complaint exists without prejudice to other administrative or judicial remedies.",
                },
                portability: {
                    title: "Right to Data Portability",
                    text: "You have the right to receive data that we process automatically on the basis of your consent or in fulfilment of a contract, either for yourself or for a third party, in a commonly used, machine-readable format. If you request the direct transfer of the data to another controller, this will be done only where technically feasible.",
                },
                access: {
                    title: "Access, Rectification and Erasure",
                    text: "Within the scope of the applicable legal provisions, you have the right at any time to obtain, free of charge, information about your stored personal data, its origin and recipients, and the purpose of the data processing, and, where applicable, the right to have this data rectified or erased. You can contact us at any time regarding this and any other questions about personal data.",
                },
                restriction: {
                    title: "Right to Restriction of Processing",
                    text1: "You have the right to request the restriction of the processing of your personal data. You can contact us at any time to do so. The right to restriction of processing applies in the following cases:",
                    item1: "If you contest the accuracy of your personal data stored by us, we will generally need time to verify this. For the duration of the verification, you have the right to request the restriction of the processing of your personal data.",
                    item2: "If the processing of your personal data was/is unlawful, you may request the restriction of data processing instead of erasure.",
                    item3: "If we no longer need your personal data, but you need it for the establishment, exercise or defence of legal claims, you have the right to request the restriction of processing instead of erasure.",
                    item4: "If you have lodged an objection pursuant to Art. 21(1) GDPR, a balance must be struck between your interests and ours. As long as it has not yet been determined whose interests prevail, you have the right to request the restriction of the processing of your personal data.",
                    text2: "If you have restricted the processing of your personal data, such data may - apart from being stored - be processed only with your consent or for the establishment, exercise or defence of legal claims, or for the protection of the rights of another natural or legal person, or for reasons of important public interest of the European Union or a Member State.",
                },
                ssl: {
                    title: "SSL/TLS Encryption",
                    text1: "For security reasons and to protect the transmission of confidential content, such as orders or enquiries that you send to us as the website operator, this website uses SSL/TLS encryption. You can recognise an encrypted connection by the change in the browser's address bar from 'http://' to 'https://' and by the lock symbol displayed in your browser.",
                    text2: "When SSL/TLS encryption is enabled, the data you transmit to us cannot be read by third parties.",
                },
            },
            collection: {
                title: "4. Data Collection on This Website",
                contactForm: {
                    title: "Contact Form",
                    text1: "If you send us enquiries via the contact form, the information you provide in the enquiry form, including the contact details you enter there, will be stored by us for the purpose of processing your enquiry and in case of follow-up questions. We will not pass this data on without your consent. This data is processed on the basis of Art. 6(1)(b) GDPR if your enquiry is related to the performance of a contract or is necessary for taking steps prior to entering into a contract. In all other cases, processing is based on our legitimate interest in effectively handling enquiries addressed to us (Art. 6(1)(f) GDPR) or on your consent (Art. 6(1)(a) GDPR), if requested; consent may be withdrawn at any time.",
                    text2: "The data you enter in the contact form will remain with us until you request its erasure, withdraw your consent to its storage, or the purpose for storing the data no longer applies (e.g. after your enquiry has been fully processed). Mandatory statutory provisions - in particular statutory retention periods - remain unaffected.",
                },
                email: {
                    title: "Enquiries by Email or Telephone",
                    text1: "If you contact us by email or telephone, your enquiry, including all personal data resulting from it (name, enquiry), will be stored and processed by us for the purpose of handling your request. We will not pass this data on without your consent.",
                    text2: "This data is processed on the basis of Art. 6(1)(b) GDPR if your enquiry is related to the performance of a contract or is necessary for taking steps prior to entering into a contract. In all other cases, processing is based on our legitimate interest in effectively handling enquiries addressed to us (Art. 6(1)(f) GDPR) or on your consent (Art. 6(1)(a) GDPR), if requested; consent may be withdrawn at any time.",
                    text3: "The data sent to us through contact enquiries will remain with us until you request its erasure, withdraw your consent to its storage, or the purpose for storing the data no longer applies (e.g. after your request has been fully processed). Mandatory statutory provisions - in particular statutory retention periods - remain unaffected.",
                }
            },
            source: {
                title: "Source:",
            }
        },
        imprint: {
            title: "Legal Notice",
            header1: "Imprint",
            header2: "Contact",
            header3: "Responsibilities",
            source: "Source: https://www.e-recht24.de"
        }
    },

    de: {
        nav: {
            about: "Über mich",
            projects: "Projekte"
        },
        hero: {
            title: "Frontend Entwickler",
            work: "Meine Projekte",
            contact: "Kontaktieren"
        },
        banner: {
            title: "Frontend Entwickler",
            location: "Komme aus München",
            available: "Verfügbar für Remote",
            status: "Offen für Arbeit"
        },
        info: {
            title: "Wer ich bin",
            aboutMe: "Über mich",
            motivation: "Ich bin Michael, Frontend Entwickler aus München und begeistere mich dafür, Ideen in moderne, intuitive und funktionale Webanwendungen zu verwandeln. Besonders spannend finde ich die Verbindung aus kreativem Design und technischer Umsetzung aus einzelnen Komponenten ein stimmiges digitales Erlebnis zu entwickeln.",
            location: "Ich lebe in München und bin flexibel, wenn es um die Zusammenarbeit geht. Ob im Büro, hybrid oder remote, ich bin offen für unterschiedliche Arbeitsmodelle und freue mich auf die Zusammenarbeit in einem engagierten Team.",
            interest: "Die Webentwicklung entwickelt sich ständig weiter, genau das macht sie für mich besonders spannend. Ich bin neugierig auf neue Technologien und Konzepte und möchte meine Fähigkeiten kontinuierlich erweitern, um moderne und nachhaltige Lösungen entwickeln zu können.",
            approach: "Bei Herausforderungen gehe ich strukturiert und lösungsorientiert vor. Ich analysiere ein Problem, zerlege es in kleinere Schritte und probiere unterschiedliche Ansätze aus, bis ich eine saubere und effiziente Lösung gefunden habe. Dabei helfen mir analytisches Denken, Kreativität und Ausdauer.",
        },
        skill: {
            title: "Technologien",
            description: "Ich verfüge über fundierte Kenntnisse in modernen Frontend Technologien und setze diese ein, um responsive, strukturierte und benutzerfreundliche Webanwendungen zu entwickeln. Dabei lege ich Wert auf sauberen Code, klare Strukturen und eine gute Benutzerfreundlichkeit. Da sich die Webentwicklung ständig weiterentwickelt, ist kontinuierliches Lernen für mich ein fester Bestandteil meiner Arbeit. Ich bin offen für neue Frameworks, Tools und Technologien und möchte meine Skills kontinuierlich erweitern und vertiefen.",
            text1: "Brauchst du noch eine",
            text2: "Fähigkeit?",
            contact: "Kontaktiere mich gerne. Ich freue mich darauf, mein Wissen weiter auszubauen.",
            talk: "Lass uns reden",
        },
        project: {
            title: "Ausgewählte Projekte",
            description: "Entdecke hier eine Auswahl meiner Arbeiten und interagiere mit den Projekten, um meine Fähigkeiten in der Praxis zu sehen.",
        },
        feedback: {
            title: "Was Kollegen über mich sagen",
        },
        contact: {
            title: "Kontaktiere mich",
            h2: "Lass uns zusammenarbeiten",
            problemSolve: "Gibt es ein Problem zu lösen?",
            content: "Ich bin immer offen für neue Möglichkeiten und spannende Projekte, bei denen ich meine Fähigkeiten als Frontend-Entwickler einbringen kann. Egal, ob du eine neue Website entwickeln, eine bestehende Anwendung verbessern oder eine Herausforderung lösen möchtest - ich freue mich darauf, von dir zu hören. Lass uns über deine Ideen sprechen und gemeinsam herausfinden, wie ich dein Projekt unterstützen kann. Schreib mir gerne - ich freue mich auf deine Nachricht!",
            question: "Brauchen Sie einen Frontend-Entwickler?",
            questionHighlight: "Lass uns reden!",
            formName: "Wie ist dein Name?",
            formEmail: "Wie ist deine Email?",
            formMessage: "Wie kann ich dir helfen?",
            formNamePlaceholder: "Gib deinen Namen ein",
            formMessagePlaceholder: "Hallo Michael, ich interessiere mich für ...",
            privacyStart: "Ich habe die",
            privacyLink: "Datenschutzerklärung",
            privacyEnd: "gelesen und stimme der Verarbeitung meiner Daten gemäß dieser zu.",
            errorName: "Oops! Es scheint, als würde dein Name fehlen.",
            errorEmail: "Oops! Deine Email-Adresse wird benötigt.",
            errorMessage: "Was möchtest du entwickeln?",
            submit: "Los geht's ;)",
            status: {
                success: "Vielen Dank! Deine Nachricht wurde erfolgreich gesendet.",
                error: "Leider ist ein Fehler aufgetreten. Bitte versuche es später erneut."
            }
        },
        footer: {
            position: "Web Entwickler",
            location: "München Deutschland",
            impressum: "Impressum",
        },
        popup: {
            about: "Worum geht es in diesem Projekt?",
            nextProject: "Nächstes Projekt"
        },
        policy: {
            title: "Datenschutzerklärung",
            overview: {
                title: "Datenschutz auf einen Blick",
                general: {
                    title: "Allgemeine Hinweise",
                    text: "Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text aufgeführten Datenschutzerklärung."
                },
                collection: {
                    title: "Datenerfassung auf dieser Website",
                    responsibility: {
                        title: "Wer ist verantwortlich für die Datenerfassung auf dieser Website?",
                        text: "Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Abschnitt „Hinweis zur verantwortlichen Stelle“ in dieser Datenschutzerklärung entnehmen."
                    },
                    methods: {
                        title: "Wie erfassen wir Ihre Daten?",
                        text1: "Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich z. B. um Daten handeln, die Sie in ein Kontaktformular eingeben.",
                        text2: "Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere ITSysteme erfasst. Das sind vor allem technische Daten (z. B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs). Die Erfassung dieser Daten erfolgt automatisch, sobald Sie diese Website betreten."
                    },
                    purpose: {
                        title: "Wofür nutzen wir Ihre Daten?",
                        text: "Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten.",
                    },
                    rights: {
                        title: "Welche Rechte haben Sie bezüglich Ihrer Daten?",
                        text1: "Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese Einwilligung jederzeit für die Zukunft widerrufen. Außerdem haben Sie das Recht, unter bestimmten Umständen die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Des Weiteren steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu. ",
                        text2: "Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit an uns wenden."
                    }
                },
            },
            hosting: {
                title: "2. Hosting",
                introduction: "Wir hosten die Inhalte unserer Website bei folgendem Anbieter:",
                external: {
                    title: "Externes Hosting",
                    text1: "Diese Website wird extern gehostet. Die personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters / der Hoster gespeichert. Hierbei kann es sich v. a. um IP-Adressen, Kontaktanfragen, Meta- und Kommunikationsdaten, Vertragsdaten, Kontaktdaten, Namen, Websitezugriffe und sonstige Daten, die über eine Website generiert werden, handeln.",
                    text2: "Das externe Hosting erfolgt zum Zwecke der Vertragserfüllung gegenüber unseren potenziellen und bestehenden Kunden (Art. 6 Abs. 1 lit. b DSGVO) und im Interesse einer sicheren, schnellen und effizienten Bereitstellung unseres Online-Angebots durch einen professionellen Anbieter (Art. 6 Abs. 1 lit. f DSGVO). Sofern eine entsprechende Einwilligung abgefragt wurde, erfolgt die Verarbeitung ausschließlich auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG, soweit die Einwilligung die Speicherung von Cookies oder den Zugriff auf Informationen im Endgerät des Nutzers (z. B. Device-Fingerprinting) im Sinne des TDDDG umfasst. Die Einwilligung ist jederzeit widerrufbar.",
                    text3: "Unser(e) Hoster wird bzw. werden Ihre Daten nur insoweit verarbeiten, wie dies zur Erfüllung seiner Leistungspflichten erforderlich ist und unsere Weisungen in Bezug auf diese Daten befolgen."
                },
                provider: {
                    title: "Wir setzen folgende(n) Hoster ein:",
                },
                agreement: {
                    title: "Auftragsverarbeitung",
                    text: "Wir haben einen Vertrag über Auftragsverarbeitung (AVV) zur Nutzung des oben genannten Dienstes geschlossen. Hierbei handelt es sich um einen datenschutzrechtlich vorgeschriebenen Vertrag, der gewährleistet, dass dieser die personenbezogenen Daten unserer Websitebesucher nur nach unseren Weisungen und unter Einhaltung der DSGVO verarbeitet.",
                }
            },
            general: {
                title: "3. Allgemeine Hinweise und Pflichtinformationen",
                dataProtection: {
                    title: "Datenschutz",
                    text1: "Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.",
                    text2: "Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden können. Die vorliegende Datenschutzerklärung erläutert, welche Daten wir erheben und wofür wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht.",
                    text3: "Wir weisen darauf hin, dass die Datenübertragung im Internet (z. B. bei der Kommunikation per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht möglich.",
                },
                controller: {
                    title: "Hinweis zur verantwortlichen Stelle",
                    introduction: "Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:",
                    contact: {
                        phone: "Telefon: 01513223555",
                    },
                    text: "Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten (z. B. Namen, E-Mail-Adressen o. Ä.) entscheidet.",
                },
                storage: {
                    title: "Speicherdauer",
                    text: " Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die Datenverarbeitung entfällt. Wenn Sie ein berechtigtes Löschersuchen geltend machen oder eine Einwilligung zur Datenverarbeitung widerrufen, werden Ihre Daten gelöscht, sofern wir keine anderen rechtlich zulässigen Gründe für die Speicherung Ihrer personenbezogenen Daten haben (z. B. steuer- oder handelsrechtliche Aufbewahrungsfristen); im letztgenannten Fall erfolgt die Löschung nach Fortfall dieser Gründe.",
                },
                legalBasis: {
                    title: "Allgemeine Hinweise zu den Rechtsgrundlagen der Datenverarbeitung auf dieser Website",
                    text: "Sofern Sie in die Datenverarbeitung eingewilligt haben, verarbeiten wir Ihre personenbezogenen Daten auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO bzw. Art. 9 Abs. 2 lit. a DSGVO, sofern besondere Datenkategorien nach Art. 9 Abs. 1 DSGVO verarbeitet werden. Im Falle einer ausdrücklichen Einwilligung in die Übertragung personenbezogener Daten in Drittstaaten erfolgt die Datenverarbeitung außerdem auf Grundlage von Art. 49 Abs. 1 lit. a DSGVO. Sofern Sie in die Speicherung von Cookies oder in den Zugriff auf Informationen in Ihr Endgerät (z. B. via Device-Fingerprinting) eingewilligt haben, erfolgt die Datenverarbeitung zusätzlich auf Grundlage von § 25 Abs. 1 TDDDG. Die Einwilligung ist jederzeit widerrufbar. Sind Ihre Daten zur Vertragserfüllung oder zur Durchführung vorvertraglicher Maßnahmen erforderlich, verarbeiten wir Ihre Daten auf Grundlage des Art. 6 Abs. 1 lit. b DSGVO. Des Weiteren verarbeiten wir Ihre Daten, sofern diese zur Erfüllung einer rechtlichen Verpflichtung erforderlich sind, auf Grundlage von Art. 6 Abs. 1 lit. c DSGVO. Die Datenverarbeitung kann ferner auf Grundlage unseres berechtigten Interesses nach Art. 6 Abs. 1 lit. f DSGVO erfolgen. Über die jeweils im Einzelfall einschlägigen Rechtsgrundlagen wird in den folgenden Absätzen dieser Datenschutzerklärung informiert.",
                },
                recipients: {
                    title: "Empfänger von personenbezogenen Daten",
                    text: "Im Rahmen unserer Geschäftstätigkeit arbeiten wir mit verschiedenen externen Stellen zusammen. Dabei ist teilweise auch eine Übermittlung von personenbezogenen Daten an diese externen Stellen erforderlich. Wir geben personenbezogene Daten nur dann an externe Stellen weiter, wenn dies im Rahmen einer Vertragserfüllung erforderlich ist, wenn wir gesetzlich hierzu verpflichtet sind (z. B. Weitergabe von Daten an Steuerbehörden), wenn wir ein berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO an der Weitergabe haben oder wenn eine sonstige Rechtsgrundlage die Datenweitergabe erlaubt. Beim Einsatz von Auftragsverarbeitern geben wir personenbezogene Daten unserer Kunden nur auf Grundlage eines gültigen Vertrags über Auftragsverarbeitung weiter. Im Falle einer gemeinsamen Verarbeitung wird ein Vertrag über gemeinsame Verarbeitung geschlossen.",
                },
                withdrawal: {
                    title: "Widerruf Ihrer Einwilligung zur Datenverarbeitung",
                    text: "Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.",
                },
                objection: {
                    title: "Widerspruchsrecht gegen die Datenerhebung in besonderen Fällen sowie gegen Direktwerbung (Art. 21 DSGVO)",
                    text1: "WENN DIE DATENVERARBEITUNG AUF GRUNDLAGE VON ART. 6 ABS. 1 LIT. E ODER F DSGVO ERFOLGT, HABEN SIE JEDERZEIT DAS RECHT, AUS GRÜNDEN, DIE SICH AUS IHRER BESONDEREN SITUATION ERGEBEN, GEGEN DIE VERARBEITUNG IHRER PERSONENBEZOGENEN DATEN WIDERSPRUCH EINZULEGEN; DIES GILT AUCH FÜR EIN AUF DIESE BESTIMMUNGEN GESTÜTZTES PROFILING. DIE JEWEILIGE RECHTSGRUNDLAGE, AUF DENEN EINE VERARBEITUNG BERUHT, ENTNEHMEN SIE DIESER DATENSCHUTZERKLÄRUNG. WENN SIE WIDERSPRUCH EINLEGEN, WERDEN WIR IHRE BETROFFENEN PERSONENBEZOGENEN DATEN NICHT MEHR VERARBEITEN, ES SEI DENN, WIR KÖNNEN ZWINGENDE SCHUTZWÜRDIGE GRÜNDE FÜR DIE VERARBEITUNG NACHWEISEN, DIE IHRE INTERESSEN, RECHTE UND FREIHEITEN ÜBERWIEGEN ODER DIE VERARBEITUNG DIENT DER GELTENDMACHUNG, AUSÜBUNG ODER VERTEIDIGUNG VON RECHTSANSPRÜCHEN (WIDERSPRUCH NACH ART. 21 ABS. 1 DSGVO).",
                    text2: "WERDEN IHRE PERSONENBEZOGENEN DATEN VERARBEITET, UM DIREKTWERBUNG ZU BETREIBEN, SO HABEN SIE DAS RECHT, JEDERZEIT WIDERSPRUCH GEGEN DIE VERARBEITUNG SIE BETREFFENDER PERSONENBEZOGENER DATEN ZUM ZWECKE DERARTIGER WERBUNG EINZULEGEN; DIES GILT AUCH FÜR DAS PROFILING, SOWEIT ES MIT SOLCHER DIREKTWERBUNG IN VERBINDUNG STEHT. WENN SIE WIDERSPRECHEN, WERDEN IHRE PERSONENBEZOGENEN DATEN ANSCHLIESSEND NICHT MEHR ZUM ZWECKE DER DIREKTWERBUNG VERWENDET (WIDERSPRUCH NACH ART. 21 ABS. 2 DSGVO).",
                },
                complaint: {
                    title: "Beschwerderecht bei der zuständigen Aufsichtsbehörde",
                    text: "Im Falle von Verstößen gegen die DSGVO steht den Betroffenen ein Beschwerderecht bei einer Aufsichtsbehörde, insbesondere in dem Mitgliedstaat ihres gewöhnlichen Aufenthalts, ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes zu. Das Beschwerderecht besteht unbeschadet anderweitiger verwaltungsrechtlicher oder gerichtlicher Rechtsbehelfe.",
                },
                portability: {
                    title: "Recht auf Datenübertragbarkeit",
                    text: "Sie haben das Recht, Daten, die wir auf Grundlage Ihrer Einwilligung oder in Erfüllung eines Vertrags automatisiert verarbeiten, an sich oder an einen Dritten in einem gängigen, maschinenlesbaren Format aushändigen zu lassen. Sofern Sie die direkte Übertragung der Daten an einen anderen Verantwortlichen verlangen, erfolgt dies nur, soweit es technisch machbar ist.",
                },
                access: {
                    title: "Auskunft, Berichtigung und Löschung",
                    text: "Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht auf Berichtigung oder Löschung dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema personenbezogene Daten können Sie sich jederzeit an uns wenden.",
                },
                restriction: {
                    title: "Recht auf Einschränkung der Verarbeitung",
                    text1: "Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Hierzu können Sie sich jederzeit an uns wenden. Das Recht auf Einschränkung der Verarbeitung besteht in folgenden Fällen:",
                    item1: "Wenn Sie die Richtigkeit Ihrer bei uns gespeicherten personenbezogenen Daten bestreiten, benötigen wir in der Regel Zeit, um dies zu überprüfen. Für die Dauer der Prüfung haben Sie das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.",
                    item2: "Wenn die Verarbeitung Ihrer personenbezogenen Daten unrechtmäßig geschah/geschieht, können Sie statt der Löschung die Einschränkung der Datenverarbeitung verlangen.",
                    item3: "Wenn wir Ihre personenbezogenen Daten nicht mehr benötigen, Sie sie jedoch zur Ausübung, Verteidigung oder Geltendmachung von Rechtsansprüchen benötigen, haben Sie das Recht, statt der Löschung die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.",
                    item4: "Wenn Sie einen Widerspruch nach Art. 21 Abs. 1 DSGVO eingelegt haben, muss eine Abwägung zwischen Ihren und unseren Interessen vorgenommen werden. Solange noch nicht feststeht, wessen Interessen überwiegen, haben Sie das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.",
                    text2: "Wenn Sie die Verarbeitung Ihrer personenbezogenen Daten eingeschränkt haben, dürfen diese Daten - von ihrer Speicherung abgesehen - nur mit Ihrer Einwilligung oder zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen oder zum Schutz der Rechte einer anderen natürlichen oder juristischen Person oder aus Gründen eines wichtigen öffentlichen Interesses der Europäischen Union oder eines Mitgliedstaats verarbeitet werden.",
                },
                ssl: {
                    title: "SSL- bzw. TLS-Verschlüsselung",
                    text1: "Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, wie zum Beispiel Bestellungen oder Anfragen, die Sie an uns als Seitenbetreiber senden, eine SSL- bzw. TLSVerschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von „http://“ auf „https://“ wechselt und an dem Schloss-Symbol in Ihrer Browserzeile.",
                    text2: "Wenn die SSL- bzw. TLS-Verschlüsselung aktiviert ist, können die Daten, die Sie an uns übermitteln, nicht von Dritten mitgelesen werden.",
                },
            },
            collection: {
                title: "4. Datenerfassung auf dieser Website",
                contactForm: {
                    title: "Kontaktformular",
                    text1: " Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter. Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen beruht die Verarbeitung auf unserem berechtigten Interesse an der effektiven Bearbeitung der an uns gerichteten Anfragen (Art. 6 Abs. 1 lit. f DSGVO) oder auf Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) sofern diese abgefragt wurde; die Einwilligung ist jederzeit widerrufbar",
                    text2: "Die von Ihnen im Kontaktformular eingegebenen Daten verbleiben bei uns, bis Sie uns zur Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen oder der Zweck für die Datenspeicherung entfällt (z. B. nach abgeschlossener Bearbeitung Ihrer Anfrage). Zwingende gesetzliche Bestimmungen - insbesondere Aufbewahrungsfristen - bleiben unberührt.",
                },
                email: {
                    title: "Anfrage per E-Mail oder Telefon",
                    text1: "Wenn Sie uns per E-Mail oder Telefon kontaktieren, wird Ihre Anfrage inklusive aller daraus hervorgehenden personenbezogenen Daten (Name, Anfrage) zum Zwecke der Bearbeitung Ihres Anliegens bei uns gespeichert und verarbeitet. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.",
                    text2: "Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen beruht die Verarbeitung auf unserem berechtigten Interesse an der effektiven Bearbeitung der an uns gerichteten Anfragen (Art. 6 Abs. 1 lit. f DSGVO) oder auf Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) sofern diese abgefragt wurde; die Einwilligung ist jederzeit widerrufbar.",
                    text3: "Die von Ihnen an uns per Kontaktanfragen übersandten Daten verbleiben bei uns, bis Sie uns zur Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen oder der Zweck für die Datenspeicherung entfällt (z. B. nach abgeschlossener Bearbeitung  Ihres Anliegens). Zwingende gesetzliche Bestimmungen - insbesondere gesetzliche Aufbewahrungsfristen - bleiben unberührt.",
                }
            },
            source: {
                title: "Quelle:",
            }
        },
        imprint: {
            title: "Rechtliche Hinweise",
            header1: "Impressum",
            header2: "Kontakt",
            header3: "Verantwortlichkeiten",
            source: "Quelle: https://www.e-recht24.de"
        }
    }
};

function changeLanguage(language) {
    currentLanguage = language;
    localStorage.setItem("language", language);
    updateLanguageButtons(language);
    translatePage();
    renderFeedbacks();
}

function updateLanguageButtons(language) {
    const englishButtons = document.querySelectorAll(".lang-btn-left");
    const germanButtons = document.querySelectorAll(".lang-btn-right");

    if (language === "en") {
        englishButtons.forEach((btn) => {
            btn.classList.add("active-language");
            btn.classList.remove("inactive-language");
        });
        germanButtons.forEach((btn) => {
            btn.classList.add("inactive-language");
            btn.classList.remove("active-language");
        });
    } else {
        germanButtons.forEach((btn) => {
            btn.classList.add("active-language");
            btn.classList.remove("inactive-language");
        });
        englishButtons.forEach((btn) => {
            btn.classList.add("inactive-language");
            btn.classList.remove("active-language");
        });
    }
}

function translatePage() {
    const elements = document.querySelectorAll("[data-i18n]");

    elements.forEach(element => {
        const key = element.dataset.i18n;
        element.textContent = getTranslation(key);
    });

    const placeholderElements = document.querySelectorAll("[data-i18n-placeholder]");

    placeholderElements.forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        element.placeholder = getTranslation(key);
    });
}

function getTranslation(key) {
    let translation = translations[currentLanguage];
    const keys = key.split(".");

    for (const property of keys) {
        translation = translation[property];
    }

    return translation;
}





