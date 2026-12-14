/* ==========================================================
   Lead-Pakete, die beim nächsten Laden einmalig in die gemeinsame
   Liste übernommen werden (atomar, ohne Doppelte – Abgleich über
   den Firmennamen). Jedes Paket wird nur einmal angewendet; wer
   danach einen Lead löscht, bekommt ihn nicht zurück.
   ========================================================== */

export const LEAD_BATCHES = [
  {
    // Entwürfe verschickt am 14.12.2026 → Link + Versanddatum + Status setzen (Anruf 5 Werktage später)
    id: "2026-12-14-entwuerfe-verschickt",
    update: true,
    leads: [
      {
        company: "Jan Böhnke – Fotografie aus Leidenschaft",
        phone: "0381 52393",
        set: { draftUrl: "https://fotografwarnemuende.netlify.app/", draftSentDate: "2026-12-14", status: "Entwurf gesendet", phone: "0381 52393" },
        notes: "Entwurf 14.12.2026 verschickt (6 Seiten, nur Jans eigene Fotos). Er hatte nach dem Preis gefragt → beim Anruf Preis nennen.\nLaden & Studio: Kirchenplatz 8a, 18119 Rostock-Warnemünde · Mo–Fr 10–18, Sa 10–17 Uhr · mobil 0170 2871946 · Google 4,8 (68)"
      },
      {
        company: "Schoene Freizeit – Surfschule Usedom",
        set: { draftUrl: "https://surfschuleusedom.netlify.app/", draftSentDate: "2026-12-14", status: "Entwurf gesendet" },
        notes: "Entwurf 14.12.2026 verschickt (Du-Form). Achtung: Entwurf zeigt noch den alten Stand von surfschule-usedom.com (Karlshagen, Wellenreiten). Laut Philipps Mail: Kiten nur mobil Peenemünde/Lubmin/Ückeritz, Wellenreiten raus, SUP + Windsurfen am Pulower See → beim Anruf ansprechen bzw. Entwurf anpassen."
      },
      {
        company: "Ersthelferschule MV",
        set: { draftUrl: "https://erstehilfehst.netlify.app/", draftSentDate: "2026-12-14", status: "Entwurf gesendet", phone: "03831 4432172" },
        notes: "Entwurf 14.12.2026 verschickt (Sie-Form).\nLübecker Allee 49, 18437 Stralsund · Büro Mo–Do 8–15, Fr 8–14 Uhr · WhatsApp 0152 21844555 · Betreiber: Das Pflegeteam Behrens GmbH (René Behrens) · Kurs 50 €, Sa 8–16 Uhr"
      },
      {
        company: "Mecklenburger Schiff- und Rohrbau (MSR Rostock)",
        set: { draftUrl: "https://schiffbau.netlify.app/", draftSentDate: "2026-12-14", status: "Entwurf gesendet" },
        notes: "Entwurf 14.12.2026 verschickt. In der Mail um Projektfotos, Referenzen und E-Mail fürs Formular gebeten (Website war vom Webfilter blockiert, Entwurf nur aus Handelsregister + Google). Büro Mo–Fr 9–14 Uhr."
      }
    ]
  },
  {
    id: "2026-11-30-antworten",
    leads: [
      {
        company: "Fahrschule Zierke",
        contact: "Nicole Kuphal-Zierke",
        phone: "",
        website: "https://www.fahrschulezierke.de",
        status: "Termin vereinbart",
        notes: "Mail-Antwort 30.11.2026: „Dann gerne am 11.12.26 15:45 Uhr in der Fahrschule.“ → Termin im Kalender eingetragen, Entwurf mitbringen.\nFahrschule Zierke UG (haftungsbeschränkt) · Tribseer Straße 6, 18439 Stralsund\nE-Mail: info@fahrschulezierke.de"
      },
      {
        company: "Mecklenburger Schiff- und Rohrbau (MSR Rostock)",
        contact: "Claudia Heusinger von Waldegge (Geschäftsführerin)",
        phone: "0381 45829911",
        website: "https://www.msr-rostock.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 30.11.2026 (Sie): „Ja, schicken Sie mir gerne den Entwurf. Dann schauen wir uns das gerne an.“\nMecklenburger Schiff- und Rohrbau UG (haftungsbeschränkt) · Friedrich-Barnewitz-Str. 3, Haus 1, 18119 Rostock\nE-Mail: info@msr-rostock.de · msr-rostock@outlook.de"
      },
      {
        company: "Cleanwaves.Usedom – Premium Fahrzeugaufbereitung",
        contact: "Kenny Thömke",
        phone: "",
        website: "",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 30.11.2026 (Sie): „Moin, senden Sie mir gerne mal Ihren Entwurf.“\nFahrzeugaufbereitung auf Usedom. Website/Telefon nicht in der Mail – aus Instantly nachtragen.\nE-Mail: thomkekenny@gmail.com"
      },
      {
        company: "TEBEA.EU",
        contact: "",
        phone: "+48 152 0665 7975",
        website: "https://tebea.eu",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort (Sie): „Natürlich können Sie uns gerne Ihre Idee vorstellen.“ (kein Name)\nUl. Topolowa 6, 66-460 Białcz, Polen · in der Signatur als „Mobil DE 0048 – 152 066 57 975“ angegeben.\nE-Mail: tebea.info@gmail.com (aus Signatur, teils verdeckt – prüfen)"
      },
      {
        company: "Schoene Freizeit – Surfschule Usedom",
        notes: "Nachfass 28.11.2026: „Ja ich hatte schon gemailt. Bitte einmal rüber schicken.“ → Entwurf zeitnah schicken!"
      }
    ]
  },
  {
    id: "2026-11-27-jan-boehnke-fotografie",
    leads: [
      {
        company: "Jan Böhnke – Fotografie aus Leidenschaft",
        contact: "Jan Böhnke",
        phone: "",
        website: "https://www.jb-fotografie.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 27.11.2026 (Sie): „Gern schaue ich mir den Entwurf an. Die Frage ist natürlich, was die Überarbeitung kosten würde, wenn mir der Entwurf gefällt.“ → mit dem Entwurf gleich den Preis nennen.\nFotograf aus Warnemünde. Betreut laut Signatur auch plessentin-dessous.de und parfumerie-plessentin-gmbh.jimdosite.com (Jimdo-Baukasten) → evtl. weitere Aufträge.\nTelefon nicht gefunden.\nE-Mail: janboehnke@freenet.de"
      }
    ]
  },
  {
    id: "2026-11-27-schoene-freizeit",
    leads: [
      {
        company: "Schoene Freizeit – Surfschule Usedom",
        contact: "Philipp Schöne M.A.",
        phone: "+49 179 6653396",
        website: "https://www.surfschule-usedom.com",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort (Du): „Kannst du gerne tun.“ – mit aktuellem Angebot für den Entwurf:\n• Kitesurfen nur noch mobil in Peenemünde, Lubmin und Ückeritz\n• Wellenreiten ist raus\n• SUP-Verleih nur noch am Pulower See bzw. Herausgabe der SUPs\n• Windsurfen nach Absprache auf dem Pulower See\nInstitut für Trend- und Outdoorsport · zweite Website: schoenefreizeit.de\nE-Mail: info@schoenefreizeit.com"
      }
    ]
  },
  {
    id: "2026-11-24-ersthelferschule-mv",
    leads: [
      {
        company: "Ersthelferschule MV",
        contact: "",
        phone: "",
        website: "https://www.ersthelferschule-mv.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 24.11.2026 auf „Der Entwurf ist fertig. Dürfen wir Ihnen kurz zeigen …“: „Hallo! Ja, gerne! Gruß“ → Entwurf-Link schicken (Sie-Form, kein Name in der Mail).\nErste-Hilfe-Kurse in MV. Ansprechpartner, Telefon und Ort nicht gefunden (Website aus E-Mail-Domain abgeleitet) – im Impressum nachsehen.\nE-Mail: post@ersthelferschule-mv.de"
      }
    ]
  },
  {
    // Entwürfe verschickt am 22.11.2026 → Link + Versanddatum + Status setzen (Anruf 5 Werktage später)
    id: "2026-11-22-entwuerfe-verschickt",
    update: true,
    leads: [
      {
        company: "Halbinsel Peenemünde (Halbinselbetriebsgesellschaft mbH)",
        set: { draftUrl: "https://halbinsel-peenemuende.netlify.app/", draftSentDate: "2026-11-22", status: "Entwurf gesendet" }
      },
      {
        company: "GateCom Germany",
        set: { draftUrl: "https://gatecomtbr.netlify.app/", draftSentDate: "2026-11-22", status: "Entwurf gesendet" }
      },
      {
        company: "IMMO-KONZEPTE Immobilien GmbH",
        set: { draftUrl: "https://immokonzepte.netlify.app/", draftSentDate: "2026-11-22", status: "Entwurf gesendet" }
      },
      {
        company: "Fit-Aktiv Parchim",
        set: { draftUrl: "https://fitaktiv.netlify.app/", draftSentDate: "2026-11-22", status: "Entwurf gesendet" }
      },
      {
        company: "Yogazentrum Rügen",
        set: { draftUrl: "https://yogazentrum.netlify.app/", draftSentDate: "2026-11-22", status: "Entwurf gesendet" }
      }
    ]
  },
  {
    id: "2026-11-22-antik-kunst-troedel",
    leads: [
      {
        company: "Antik Kunst Trödel",
        contact: "B. Düsing",
        phone: "0172 4514884",
        website: "https://www.world-of-video.de",
        status: "Anrufen",
        notes: "Antiquitäten/Trödel · Ringstr. 31, 18528 Bergen auf Rügen · geöffnet bis 21 Uhr.\nAls Website ist world-of-video.de eingetragen – passt nicht zum Namen → Ansatzpunkt: eigene Seite für den Antik-Laden.\nE-Mail: b.duesing@freenet.de (Name „B. Düsing“ aus der E-Mail abgeleitet)"
      }
    ]
  },
  {
    id: "2026-11-22-gatecom-ergaenzung",
    update: true,
    leads: [
      {
        company: "GateCom Germany",
        contact: "Benjamin Ruhnau (Inhaber)",
        notes: "Ergänzung: Firmenname GATECOM TBR – Industrie- & Garagentore, Inhaber Benjamin Ruhnau, seit 2008. Telefon/Adresse noch offen."
      }
    ]
  },
  {
    id: "2026-11-22-halbinsel-peenemuende",
    leads: [
      {
        company: "Halbinsel Peenemünde (Halbinselbetriebsgesellschaft mbH)",
        contact: "Lara Nickel (Verwaltung) · GF Oliver Klotzin",
        phone: "038371 556623",
        website: "https://www.halbinsel-peenemuende.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 22.11.2026: „Hallo Niklas, dann zeig mal her!“ → Entwurf schicken.\nFährstraße 9, 17449 Peenemünde (Insel Usedom) · HRB 8532 AG Stralsund · Geschäftsführer: Oliver Klotzin"
      }
    ]
  },
  {
    id: "2026-11-20-gatecom-germany",
    leads: [
      {
        company: "GateCom Germany",
        contact: "",
        phone: "",
        website: "https://www.gatecom-germany.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 20.11.2026: „Moin moin, dann lass mal kostenfrei sehen. Stürmische Grüße“ → Entwurf schicken.\nAnsprechpartner, Branche und Telefon nicht gefunden (Website konnte nicht geöffnet werden; Domain aus der E-Mail abgeleitet) – aus der Instantly-Kampagne nachtragen.\nE-Mail: info@gatecom-germany.de"
      }
    ]
  },
  {
    id: "2026-11-18-immo-konzepte",
    leads: [
      {
        company: "IMMO-KONZEPTE Immobilien GmbH",
        contact: "Carsten C. Rönndahl (Geschäftsführer)",
        phone: "0385 30200611",
        website: "https://www.immo-konzepte.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 18.11.2026: „Sie können mir gerne den fertigen Entwurf zur Kenntnis geben.“ → Entwurf-Link schicken.\nImmobilienmakler · Jahnstraße 10, 19055 Schwerin · Fax 0385 30200622\nE-Mail: carsten.roenndahl@immo-konzepte.de · info@immo-konzepte.de · Facebook: ImmoKonzepteImmobilienGmbH"
      }
    ]
  },
  {
    id: "2026-11-17-fit-aktiv-parchim",
    leads: [
      {
        company: "Fit-Aktiv Parchim",
        contact: "Matthias Probst",
        phone: "0176 10300738",
        website: "https://www.fit-aktiv.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 17.11.2026 auf „Der Entwurf ist fertig. Dürfen wir Ihnen kurz …“: „Gerne 😊 Für Rückfragen stehe ich gerne zur Verfügung.“ → Entwurf-Link schicken, danach kurz anrufen.\nFitnessstudio-Kette FitAktiv mit Studios in Parchim, Lübz und Mirow (Studio Parchim nach Großbrand 2022 wieder aufgebaut).\nE-Mail: info@fit-aktiv.de"
      }
    ]
  },
  {
    id: "2026-11-16-yogazentrum-ruegen",
    leads: [
      {
        company: "Yogazentrum Rügen",
        contact: "Katharina Jurack",
        phone: "+49 172 3415020",
        website: "https://www.yogazentrum-ruegen.de",
        status: "Entwurf in Arbeit",
        followUpDate: "2026-11-23",
        notes: "Mail-Antwort 16.11.2026: „Gerne könnt Ihr uns mal eure Leistungen präsentieren. Aktuell befinden wir uns im Urlaub. Meldet euch gerne in der nächsten Woche.“ → ab Mo 23.11. melden (Follow-up gesetzt), Entwurf bis dahin fertig.\nYoga, Massage, Yoga-Reisen, Gästehaus · Hof Kranichstein, Silenz 9, 18569 Kluis (Rügen). Website-Logo von 2020, Seite wirkt technisch älter.\nE-Mail: kontakt@yogazentrum-ruegen.de"
      }
    ]
  },
  {
    id: "2026-11-13-tas-baudienstleistung",
    leads: [
      {
        company: "TAS Baudienstleistung",
        contact: "Muslum Tas",
        phone: "",
        website: "",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 13.11.2026: „Ja, Sie können mir den unverbindlichen Entwurf gerne zuschicken. Ist der Entwurf komplett kostenlos und mit keinen weiteren Verpflichtungen verbunden?“ → kurz bestätigen (kostenlos, unverbindlich), dann Entwurf schicken.\nWebsite, Telefon und Ort nicht gefunden – aus der Instantly-Kampagne nachtragen.\nE-Mail: tasm26772@gmail.com"
      }
    ]
  },
  {
    id: "2026-11-13-willys-steakhaus",
    leads: [
      {
        company: "Willy's Steakhaus am Markt (Märchenhotel Bergen)",
        contact: "B. Mehlberg (Inhaber)",
        phone: "03838 2010669",
        website: "https://www.maerchenhotel-ruegen.de/restaurant.html",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 13.11.2026: „Bitte senden Sie uns den Entwurf mal rüber. Wir sehen uns diesen mal an.“\nSteakhaus im Märchenhotel Bergen – gleicher Inhaber, Markt 28, 18528 Bergen auf Rügen. Restaurant hat keine eigene Website, nur eine Unterseite der Hotel-Website.\nAnsatzpunkte: Öffnungszeiten nur für einzelne Monate gepflegt, Tippfehler, Stand der Seite etwa 2019/2020. Entwurf ggf. für Hotel + Steakhaus zusammen denken.\nE-Mail: kontakt@maerchenhotel-ruegen.de · Fax 03838 2010668"
      }
    ]
  },
  {
    id: "2026-11-13-clean-shine",
    leads: [
      {
        company: "Clean Shine (Reinigung)",
        contact: "Dana Ance Gintere",
        phone: "",
        website: "",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 13.11.2026: „Danke für die Nachricht! Schick mir den Entwurf gerne per E-Mail. Ich schaue ihn mir gerne an.“\nVermutlich Reinigungsfirma. Möglicher Treffer: „Clean & Shine Rostock“ (clean-and-shine-ostsee.com) – konnte die Seite nicht öffnen, also nicht bestätigt. Website/Telefon aus der ursprünglichen Instantly-Kampagne nachtragen.\nE-Mail: cleanshineag@gmail.com"
      }
    ]
  },
  {
    id: "2026-11-12-echte-websites",
    update: true,
    leads: [
      {
        company: "Global Fusion Food GmbH",
        phone: "0385 20096306",
        website: "https://www.schreibers-schwerin.de",
        notes: "Echte Website gefunden: Global Fusion Food GmbH betreibt das Restaurant Schreiber's (Restaurant · Café · Bar), Buschstraße 5, 19053 Schwerin – schreibers-schwerin.de, Instagram @schreibersschwerin. Tel. Restaurant 0385 20096306, mobil (Seham Lahdo) 0176 44939787."
      },
      {
        company: "Café Gumpfer",
        phone: "03831 285923",
        website: "https://www.gumpfer.de",
        notes: "Website bestätigt: gumpfer.de (Café Gumpfer Stralsund + Sassnitz). Betreiber: Rügen Café GmbH, Wlatislawstr. 25, 18437 Stralsund. Café: Am Ozeaneum, täglich 9–18 Uhr, Reservierung nur telefonisch. Kontakt mobil 0171 7204009. Seite wirkt technisch veraltet (Slider Revolution, Bilder von 2019, Bestellungen nur per Formular/Überweisung)."
      }
    ]
  },
  {
    // Nur ergänzen: Telefon/Website in leere Felder, Status bleibt wie eingestellt
    id: "2026-11-12-ergaenzung-telefon-website",
    update: true,
    leads: [
      {
        company: "Café Gumpfer",
        phone: "03831 285923",
        website: "https://www.gumpfer.de",
        notes: "Recherche: Tel. 03831 285923 (laut Tripadvisor), E-Mail post@gumpfer.de. Lage laut Tripadvisor „Beim Ozeaneum“ (Hafen), laut Café-Portalen Neue Badenstraße 4. Website gumpfer.de aus der E-Mail-Domain abgeleitet, nicht geprüft."
      },
      {
        company: "Global Fusion Food GmbH",
        notes: "Recherche: Restaurant mit Grillspezialitäten, orientalischen und mediterranen Gerichten + Lebensmittelhandel. Buschstr. 5, 19053 Schwerin (HRB 13679, AG Schwerin). Laut Handelsregister GF: Seham Lahdo. Keine Website und keine Telefonnummer gefunden."
      },
      {
        company: "GLH Schwerin",
        phone: "0385 6767958",
        website: "https://www.glh-schwerin.de",
        notes: "Recherche: Garten-, Landschaftsbau & Holzfachhandel Schwerin GmbH · Görrieser Weg 1a, 19061 Schwerin · Tel. 0385 6767958. Zweite Seite für Carports: glh-carport.de."
      },
      {
        company: "TM Bau Fliesenlegermeister T. Metzenthin",
        website: "https://tmbau-fliesen.de",
        notes: "Recherche: Fliesen, Platten, Naturstein, fugenlose Bäder, Trockenbau · Schwerin und Umgebung (100 km). Auf der Website steht keine Telefonnummer und keine Adresse."
      }
    ]
  },
  {
    id: "2026-11-12-cafe-gumpfer",
    leads: [
      {
        company: "Café Gumpfer",
        contact: "",
        phone: "",
        website: "",
        status: "Anrufen",
        notes: "Café in der Altstadt: Kaffeespezialitäten, hausgemachter Kuchen, großes Frühstücks- und Brunchangebot.\nNeue Badenstraße 4, 18439 Stralsund\nKeine eigene Website gefunden (nur Einträge auf Speisekarten-/Cafe-Portalen) → guter Kandidat für einen Entwurf. Telefon nicht gefunden – vor Ort vorbeischauen oder Google-Maps-Eintrag prüfen."
      }
    ]
  },
  {
    id: "2026-11-12-global-fusion-food",
    leads: [
      {
        company: "Global Fusion Food GmbH",
        contact: "Sefik Ince",
        phone: "",
        website: "",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 12.11.2026: „Entwurf gerne.“\nWebsite, Telefon und Ort nicht gefunden – aus der ursprünglichen Kampagne (Instantly) nachtragen.\nE-Mail: globalfusionfood.gmbh@gmail.com"
      }
    ]
  },
  {
    id: "2026-11-12-tmbau-glh",
    leads: [
      {
        company: "TM Bau Fliesenlegermeister T. Metzenthin",
        contact: "T. Metzenthin",
        phone: "",
        website: "https://www.tmbau-fliesen.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 12.11.2026: „Ja schicke gerne den Entwurf rüber.“\nFliesenlegermeister. Telefon/Ort nicht gefunden – im Impressum nachsehen.\nE-Mail: info@tmbau-fliesen.de · privat: tmetzenthin@icloud.com"
      },
      {
        company: "GLH Schwerin",
        contact: "Sven Jäntsch (Geschäftsführer)",
        phone: "",
        website: "https://www.glh-schwerin.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 12.11.2026: „Ja. Aber nur wenn das Ganze unverbindlich und kostenlos ist. Ich melde mich im Anschluss, wenn ich der Meinung bin, dass ich das Projekt mit euch weiterverfolgen möchte.“ → kostenlos/unverbindlich bestätigen, dann Entwurf schicken.\nBranche, Telefon und Adresse nicht gefunden – im Impressum nachsehen.\nE-Mail: info@glh-schwerin.de"
      }
    ]
  },
  {
    id: "2026-11-10-bmb-stralsund",
    leads: [
      {
        company: "Bau- und Montagebetrieb Reich (BMB Stralsund)",
        contact: "Thomas Reich (staatl. gepr. Bautechniker)",
        phone: "0176 40553731",
        website: "https://www.bmb-stralsund.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 10.11.2026: „Wir können einen Termin vereinbaren und dann dürfen Sie mich überzeugen.“ → Termin vorschlagen, Entwurf zum Termin mitbringen.\nTribseer Wiesen 52, Stralsund\nE-Mail: t.reich@bmb-stralsund.de · info@bmb-stralsund.de"
      }
    ]
  },
  {
    id: "2026-11-08-fahrradverleih-garz",
    leads: [
      {
        company: "Fahrradverleih Garz",
        contact: "",
        phone: "",
        website: "https://www.mein-fahrradverleih.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort (Wochenende 07./08.11.2026): „Ja schick gerne rüber“.\nFahrradverleih in Garz (Rügen). Telefon und Ansprechpartner nicht gefunden – beim Entwurf-Versand erfragen bzw. im Impressum der Website nachsehen.\nE-Mail: kontakt@mein-fahrradverleih.de"
      }
    ]
  },
  {
    id: "2026-11-06-pieper-catering",
    leads: [
      {
        company: "Pieper Catering",
        contact: "René Pieper",
        phone: "03821 7098010",
        website: "https://www.pieper-catering.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 06.11.2026: „Sie sind wirklich hartnäckig… Wenn es Sie glücklich macht, schicken Sie mir gern Ihren unverbindlichen Entwurf.“ → eher skeptisch, Entwurf muss sofort überzeugen.\nAm Bleicherberg 1a, 18311 Ribnitz-Damgarten\nE-Mail: info@pieper-catering.de"
      }
    ]
  },
  {
    id: "2026-11-06-instantly-antworten-2",
    leads: [
      {
        company: "Dog Working Team Hundeschule",
        contact: "Antje Kretschmann",
        phone: "",
        website: "https://www.dog-working-team.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 06.11.2026: „Den Entwurf schaue ich mir gern an, sofern er kostenlos ist. Den Preis für eine neue Seite hätte ich auch gern gleich gewusst.“ → antworten: Entwurf kostenlos + Preis nennen.\nTelefon/Ort nicht gefunden – beim Antworten erfragen.\nE-Mail: info@dog-working-team.de"
      },
      {
        company: "Tischlerei Salzwedel",
        contact: "Dirk Salzwedel",
        phone: "0381 6006913",
        website: "https://www.tischlerei-salzwedel.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 06.11.2026: „Ich würde mir Ihren Entwurf mal unverbindlich ansehen. Grüße aus Bentwisch.“\nAm Umspannwerk 2, 18182 Bentwisch\nE-Mail: info@tischlerei-salzwedel.de"
      },
      {
        company: "Bauservice Nord GmbH",
        contact: "Felix Puschmann (GF)",
        phone: "0385 6173974",
        website: "https://www.bauservice-nord.com",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 06.11.2026: „Moin, na ich bin gespannt, gern her damit.“\nWerkstraße 305, 19061 Schwerin · Mobil 0151 15150120 · Fax 0385 6173976 · HRB 9338 AG Schwerin\nE-Mail: info@bauservice-nord.com"
      }
    ]
  },
  {
    id: "2026-11-06-instantly-antworten",
    leads: [
      {
        company: "Kiteschule Rügen",
        contact: "Tim Dallmann",
        phone: "+49 157 73990523",
        website: "https://www.kiteschule-ruegen.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 06.11.2026: „Moin Niklas :) endlich mal ein Local! Klar – gerne, schau ich mir gerne an.“ → sehr positiv, Local-Bonus nutzen.\nKiteschule auf Rügen + Kiteclub in Sri Lanka (kiteclub-kalpitiya.com). Buchung läuft über eigene App: getstoked.web.app/book. Slogan „GET STOKED“.\nE-Mail: info@kiteschule-ruegen.de"
      },
      {
        company: "Reethäuser auf Rügen (Rohrhus Service- und Vermittlungs GmbH)",
        contact: "Rainer Behling (GF)",
        phone: "038308 5480",
        website: "https://www.rohrhus-ruegen.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 06.11.2026: „Ja gerne“.\nVermietung von Reetdach-Ferienhäusern auf Mönchgut (auch über Booking/Expedia gelistet).\nDorfstr. 07, 18586 Mönchgut\nE-Mail: kontakt@rohrhus-ruegen.de · ruegen-rohrhus@t-online.de"
      },
      {
        company: "igroup Internetagentur",
        contact: "Nikolai Tauscher (Geschäftsführung)",
        phone: "+49 7253 9875600",
        website: "https://www.i-group.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 06.11.2026: „Sehr gerne, ab dafür mit dem Entwurf, schick mal rüber, wir sind gespannt, wieviel mehr da geht 😊👍“\nAchtung: selbst Webdesign-Agentur (Bad Schönborn, BW) → Entwurf muss technisch/gestalterisch klar überzeugen.\nE-Mail: n.tauscher@i-group.de · info@i-group.de · facebook.com/igroup.internetagentur"
      }
    ]
  },
  {
    id: "2026-11-05-blumencafe-ruegen",
    leads: [
      {
        company: "Blumencafé Rügen – Sök di wat ut!",
        contact: "Christin Kieck",
        phone: "038391 769932",
        website: "https://www.blumencafe-ruegen.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 05.11.2026: „Ist dies mit Kosten für mich verbunden?“ → kurz antworten (Entwurf kostenlos & unverbindlich) und Entwurf schicken.\nCafé + Floristik: hausgemachte Kuchen/Torten, Baumkuchen aus eigenem Ofen, Aufstriche & Säfte aus regionalem Obst, Sträuße/Gestecke/Kränze, Hochzeitsfloristik, Sommergarten mit Tieren.\nGerhart-Hauptmann-Str. 6, 18556 Wiek (Rügen)\nE-Mail: info@blumencafe-ruegen.de"
      }
    ]
  },
  {
    id: "2026-11-05-ruegen-architektur",
    leads: [
      {
        company: "Rügen Architektur",
        contact: "Mathias Schurig (Architekt M.Sc.)",
        phone: "0151 16576301",
        website: "https://www.pi-ip.de",
        status: "Anrufen",
        notes: "Architekturbüro: vom Einfamilienhaus bis zum Industriegebäude (Sanierung, Bauantrag, Planung, Bauüberwachung) + Prototyping (Handmade, 3D-Druck, CNC).\nBergener Str. 16, 18573 Altefähr (Rügen)\nAktuelle Seite: IONOS-Baukasten, wenig Inhalt, Domain passt nicht zum Namen (pi-ip.de), Kontakt-Mail ist eine GMX-Adresse (whitewater81@gmx.de) → Ansatzpunkte für den Entwurf.\nTelefon steht auf der Website ohne führende 0 – vor dem Anruf prüfen."
      }
    ]
  },
  {
    id: "2026-11-03-coach-ayk",
    leads: [
      {
        company: "Coach Ayk – Online Fitness Coach",
        contact: "Ayk Brammann",
        phone: "",
        website: "https://coachayk.com",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 02.11.2026: „Ist dein/euer Entwurf kostenfrei?“ → kurz antworten (ja, unverbindlich) und Entwurf schicken.\nOnline Coaching + Personal Training (Remote Coach, Training über TrueCoach-App). Aktuelle Seite mit Baukasten (IONOS MyWebsite Now) gebaut, keine Telefonnummer und kein Ort auf der Website.\nE-Mail: contact@coachayk.com · Instagram: @aykbrammann"
      }
    ]
  },
  {
    id: "2026-11-02-neptun",
    leads: [
      {
        company: "Neptun Fachhandel e.K.",
        contact: "Roland Stade",
        phone: "0381 683637",
        website: "https://www.neptunfachhandel.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort 02.11.2026 (über Instantly): „ja“ → möchte den Entwurf.\nGartengeräte-Fachhandel (u. a. Husqvarna-Händler, Motorgeräte, Wartung/Reparatur) · Neubrandenburger Str. 2c, 18055 Rostock\nE-Mail: info@neptunfachhandel.de"
      }
    ]
  },
  {
    id: "2026-10-29-mail-antworten",
    leads: [
      {
        company: "Tasler Immobilienbewertung",
        contact: "Matthias Tasler",
        phone: "+49 174 33 13 13 3",
        website: "https://www.tasler-immobilienbewertung.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort: „Wenn es keine 0815 KI-Seite ist, bin ich an einem Entwurf interessiert.“ → Entwurf muss individuell/hochwertig wirken.\nDiplom-Sachverständiger für Immobilienbewertung (DIA), DIAZert (LS), MBA Immobilienmanagement.\nE-Mail: kontakt@tasler-immobilienbewertung.de"
      },
      {
        company: "Kartoffelkogge",
        contact: "Michaela Güllstorf & Sascha Rath",
        phone: "0157 54 83 84 12",
        website: "https://www.kartoffelkogge.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort: „Danke für das Angebot. Wir schauen uns das gern einmal an.“\nGüllstorf & Rath GbR · Parkstr. 7, 18057 Rostock\nE-Mail: info@kartoffelkogge.de"
      },
      {
        company: "Hannes Brandenburg – Privatkoch & Event",
        contact: "Hannes Brandenburg",
        phone: "0172 3233 027",
        website: "",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort: „Na los“.\nCatering · Kochkurse · Pop-up-Events · Mietkoch. Zu sehen bei NDR Nordtour („Der Pop-up-König“, Probekochen für „From Garden to Table“).\nE-Mail: kontakthannesbrandenburg@gmail.com\nWebsite + Instagram sind in seiner Signatur verlinkt – Adresse aus der Mail übernehmen."
      },
      {
        company: "Burwitz Legendär Rostock",
        contact: "Anja Düwiger",
        phone: "+49 381 37 566 733",
        website: "https://www.burwitz-legendaer.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort: „Na dann sind wir ja mal gespannt 😊“\nMathias & Anja Düwiger GbR · Neuer Markt 16, 18055 Rostock\nE-Mail: a.duewiger@burwitz-legendaer.de · Fax +49 381 37 566 734"
      },
      {
        company: "Oceans 7 (Ocean's Heaven 7 GmbH)",
        contact: "Frank Sofka (Geschäftsführer)",
        phone: "+49 15565 413084",
        website: "https://www.oceans-7.de",
        status: "Entwurf in Arbeit",
        notes: "Hat per Mail geantwortet (Entwurf gewünscht).\nRestaurant (Fisch/Seafood) · Kempowski-Ufer 7, 18055 Rostock · HRB 16307 AG Rostock\nE-Mail: info@oceans-7.de\nTelefon laut Restaurantportal, noch nicht bestätigt."
      },
      {
        company: "Hafenpub Port 36",
        contact: "Michael Weber",
        phone: "+49 381 25264568",
        website: "https://www.port36-rostock.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort: „Wann möchtest Du uns das zeigen, was du entwickelt hast. Bitte Entwurf senden.“\nWokrenter Str. 36, 18055 Rostock\nE-Mail: port36-rostock@web.de"
      },
      {
        company: "Haustechnik Sagard",
        contact: "v. Einsiedel",
        phone: "038302 2004",
        website: "https://www.haustechnik-sagard.de",
        status: "Entwurf in Arbeit",
        notes: "Mail-Antwort: „Sie können gern unverbindlich den Entwurf senden. Vielleicht überzeugt er mich ja.“\nSassnitzer Str. 18, 18551 Sagard (Rügen)\nE-Mail: info@haustechnik-sagard.de"
      }
    ]
  }
];

export const companyKey = (s) =>
  String(s || "").toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9äöüß]/g, "");
