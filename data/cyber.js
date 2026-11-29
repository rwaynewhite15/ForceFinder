// Cybersecurity layer: notable cyberattacks, intrusions and major outages affecting the US and the
// conflicts on the map, from public open-source reporting. Attribution is often disputed or
// unproven, so each entry records who reported it and how firmly (see `attr`).
//
// kind = sabotage   (attack meant to affect physical systems: industrial controls, refrigeration, utilities)
//        intrusion  (unauthorized access, espionage or data theft)
//        ransomware (ransomware or data-extortion attack)
//        disruption (denial of service, defacement, fake alerts)
//        outage     (major outage examined as a possible attack but blamed on other causes)
//        warning    (official warning, attribution or response plan)
// attr = official   (a government formally attributed it)
//        suspected  (officials or investigators name a suspect, unproven)
//        claimed    (a hacker group or one side claims it, unconfirmed)
//        unknown    (no one has been blamed)
//        not-cyber  (investigators found no sign of a cyberattack)
// Points mark the affected organisation's location; for attacks without one place (ships at sea,
// many countries) the point is symbolic and `cc` says so. Entries are kept for 60 days.
window.FF_CYBER_AS_OF = "2026-11-29";

// Short situation note shown at the top of the Cyber section.
window.FF_CYBER_STATUS = {
  headline: "Elevated threat, no confirmed attack on the scale of a national emergency",
  points: [
    { text: "Newsweek reported on Nov. 27 on the federal plan for responding to a \"black\" (level 5) cyber incident, the top of CISA's severity scale, meaning an imminent threat to essential infrastructure, government stability or American lives. It is a response plan, not a report that such an attack has happened.",
      src: [{ label: "Newsweek", url: "https://www.newsweek.com/us-nationwide-response-black-level-cyber-attack-12774288" }] },
    { text: "A cluster of US outages on Nov. 12–17 (FAA, Chase, Microsoft 365 and others) was blamed by the organisations involved on technical faults; officials said they found no sign of a coordinated cyberattack.",
      src: [{ label: "CBS News", url: "https://www.cbsnews.com/news/faa-issues-nationwide-ground-stop/" },
            { label: "US News", url: "https://www.usnews.com/news/u-s-news-decision-points/articles/2026-11-18/first-flights-then-banks-is-the-u-s-under-a-coordinated-cyberattack" }] },
    { text: "Separately, DHS says Iran-backed actors have targeted US transportation, finance, energy, healthcare and water systems since the war began, and real intrusions continue, including the Air Force's Cloud One platform and dozens of commercial ships.",
      src: [{ label: "Bloomberg", url: "https://www.bloomberg.com/news/articles/2026-11-18/iran-has-targeted-us-energy-and-finance-networks-mullin-says" }] },
  ],
};

window.FF_CYBER = [
  { date: "2026-11-27", title: "Hackers breach US Air Force Cloud One platform", kind: "intrusion", sector: "Military / government",
    actor: "Unknown", attr: "unknown", cc: "United States", lat: 38.87, lon: -77.06,
    d: "Reuters reported that hackers breached the Air Force's flagship Cloud One platform, found during a platform upgrade; who was responsible, how far they got and whether data was taken were not determined. Reports also said a CIA open-source analysis system and systems at ODNI and the NGA were affected; the Pentagon said its systems are safe and secure.",
    src: [{ label: "Bloomberg", url: "https://www.bloomberg.com/news/articles/2026-11-27/hackers-breached-us-air-force-s-cloud-platform" },
          { label: "CBS News", url: "https://www.cbsnews.com/news/u-s-air-force-cloud-platform-breached-by-hackers/" },
          { label: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/us-air-force-cloud-platform-reportedly-hacked-in-latest-federal-breach/" },
          { label: "Fortune", url: "https://fortune.com/2026/11/28/cyberattacks-air-force-cloud-one-cia-director-national-intelligence-dni-nga-black-october-hackers/" }] },
  { date: "2026-11-27", title: "Ransomware spreads from water plant to local government network", kind: "ransomware", sector: "Water",
    actor: "Booba ransomware", attr: "unknown", cc: "US East Coast (location not disclosed)", lat: 39.30, lon: -76.60,
    d: "Industrial Cyber reported Booba ransomware began on a water treatment plant's network and spread to the local government's network; responders locked down 48 machines, and the plant's control systems were reportedly not reached, with no boil-water notice. The utility's location was not disclosed, so the point is symbolic.",
    src: [{ label: "Industrial Cyber", url: "https://industrialcyber.co/threats-attacks/booba-ransomware-spreads-from-us-water-treatment-plant-to-local-government-network-exposing-it-ot-network-security-gap/" }] },
  { date: "2026-11-27", title: "Newsweek details US response plan for a \"black\" level cyberattack", kind: "warning", sector: "National",
    actor: "—", attr: "official", cc: "United States", lat: 38.90, lon: -77.04,
    d: "Newsweek reported on the national plan for responding to a level-5 \"black\" cyber incident, the top of CISA's severity scale: an imminent threat to essential infrastructure, government stability or American lives. Former officials quoted warned that cyberattacks and outages could become the new norm. The plan describes a response; it does not report that such an attack has occurred.",
    src: [{ label: "Newsweek", url: "https://www.newsweek.com/us-nationwide-response-black-level-cyber-attack-12774288" }] },
  { date: "2026-11-24", title: "US investigates Iranian ties to hacks of up to 50 commercial ships", kind: "intrusion", sector: "Shipping",
    actor: "Iran (suspected)", attr: "suspected", cc: "Ships at sea in Asia and Europe (symbolic point)", lat: 12.00, lon: 70.00,
    d: "A US official told NPR that hackers used known flaws in Fortinet FortiGate devices to break into as many as 50 tankers and other commercial vessels, in some cases reaching the systems that control physical equipment. Iran is the leading suspect but has not been named; the FBI and Coast Guard said no disruptions or physical danger had been reported.",
    src: [{ label: "NPR", url: "https://www.npr.org/2026/11/24/nx-s1-6052994/hack-commercial-vessels-iran" },
          { label: "Cloud Security Alliance", url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-maritime-vessel-cyber-campaign-systemic-ri" }] },
  { date: "2026-11-18", title: "DHS: Iran-backed hackers target US infrastructure, not behind outages", kind: "warning", sector: "Multiple",
    actor: "Iran", attr: "official", cc: "United States", lat: 38.89, lon: -77.01,
    d: "In written testimony, Homeland Security Secretary Markwayne Mullin said Iranian government and Tehran-backed actors have targeted US transportation, financial services, energy, healthcare and water systems since February. He said there was nothing to indicate Iran was behind the recent bank, airline and government outages.",
    src: [{ label: "Bloomberg", url: "https://www.bloomberg.com/news/articles/2026-11-18/iran-has-targeted-us-energy-and-finance-networks-mullin-says" },
          { label: "Jerusalem Post", url: "https://www.jpost.com/middle-east/iran-news/article-915348" },
          { label: "Washington Examiner", url: "http://www.washingtonexaminer.com/news/house/4807967/cybersecurity-attack-outages-worldwide-threats-house-hearing-congress/" }] },
  { date: "2026-11-17", title: "Officials find no coordinated attack behind US outage cluster", kind: "outage", sector: "Multiple",
    actor: "—", attr: "not-cyber", cc: "United States", lat: 40.71, lon: -74.01,
    d: "Outages at Microsoft 365, the FAA, Workday, Chase, United, an NSA network, Apple and Marriott between Nov. 12 and 17 prompted speculation about a coordinated attack; none was attributed to hackers by the organisations involved, and officials said they saw no coordinated or state-sponsored activity.",
    src: [{ label: "US News", url: "https://www.usnews.com/news/u-s-news-decision-points/articles/2026-11-18/first-flights-then-banks-is-the-u-s-under-a-coordinated-cyberattack" },
          { label: "Fox News live updates", url: "https://www.foxnews.com/live-news/tech-outages-microsoft-banks-faa-fbi-11-17-26" }] },
  { date: "2026-11-16", title: "Chase outage blamed on software bug", kind: "outage", sector: "Finance",
    actor: "—", attr: "not-cyber", cc: "New York, United States", lat: 40.76, lon: -73.98,
    d: "JPMorgan Chase's online banking and payments were disrupted for hours; Chase blamed a software bug in on-premises hardware and said there was no evidence it was cyber-related.",
    src: [{ label: "Fox News live updates", url: "https://www.foxnews.com/live-news/tech-outages-microsoft-banks-faa-fbi-11-17-26" },
          { label: "NewsNation", url: "https://www.newsnationnow.com/business/tech/tech-outages-blackout-banks-airlines-government-agencies/" }] },
  { date: "2026-11-13", title: "FAA nationwide ground stop caused by faulty router", kind: "outage", sector: "Aviation",
    actor: "—", attr: "not-cyber", cc: "United States", lat: 38.72, lon: -77.80,
    d: "A flood of data on the FAA's telecommunications network destabilised legacy air traffic control equipment, causing a roughly five-hour nationwide ground stop and thousands of cancelled flights; a faulty router installed the previous week was blamed, and the White House said there was no indication of a nefarious act.",
    src: [{ label: "CBS News", url: "https://www.cbsnews.com/news/faa-issues-nationwide-ground-stop/" },
          { label: "NBC News", url: "https://www.nbcnews.com/news/us-news/faa-orders-nationwide-ground-stop-departing-flights-reasons-safety-rcna609247" }] },
  { date: "2026-11-12", title: "Expedia confirms breach through third-party data platform", kind: "ransomware", sector: "Travel",
    actor: "n0n (extortion group)", attr: "claimed", cc: "Seattle, United States", lat: 47.62, lon: -122.35,
    d: "Expedia confirmed attackers reached its systems through a compromised third-party data platform provider; the extortion group n0n claims to have stolen more than a terabyte of data, far more than Expedia has verified.",
    src: [{ label: "McAfee", url: "https://www.mcafee.com/blogs/security-news/expedia-data-breach/" },
          { label: "Cyber Daily", url: "https://www.cyberdaily.au/security/14440-exclusive-cyber-extortion-group-claims-breach-of-expedia-millions-of-customers-allegedly-exposed" }] },
  { date: "2026-11-02", title: "Freezer systems hit at grocery stores in nine European countries", kind: "sabotage", sector: "Food / healthcare",
    actor: "Pro-Russian groups (claimed)", attr: "claimed", cc: "Europe, nine countries (symbolic point)", lat: 50.85, lon: 4.35,
    d: "Grocery stores in at least nine European countries were hit by a suspected attack on freezer systems. Two groups linked to Russian military intelligence claimed attacks on refrigeration, including changing blood-storage temperatures, according to The Times as cited by LIGA; the claims are unconfirmed.",
    src: [{ label: "LIGA (citing The Times)", url: "https://news.liga.net/en/war/news/pro-russian-hackers-claimed-to-have-compromised-refrigeration-systems-in-supermarkets-across-nine-european-countries" },
          { label: "The Hacker News", url: "https://thehackernews.com/2026/11/france-blames-iran-for-sabotage-attack.html" }] },
  { date: "2026-11-01", title: "Fake alerts sent through Russian and Ukrainian emergency apps", kind: "disruption", sector: "Public safety",
    actor: "Ukraine; unknown", attr: "official", cc: "Russia and Ukraine", lat: 55.76, lon: 37.62,
    d: "Russia's emergencies ministry said hackers used its app to send false alerts to 33 regions, while Ukrainian users received fake warnings of radiation and chemical threats in Kyiv; Zelensky confirmed Ukraine carried out a retaliatory cyberattack.",
    src: [{ label: "Digital Watch", url: "https://dig.watch/updates/russia-ukraine-report-cyberattacks-emergency-apps" },
          { label: "eNCA", url: "https://www.enca.com/news/cyber-attacks-hit-russia-ukraine-after-truce-ends" }] },
  { date: "2026-11-01", title: "Russian statistics agency Rosstat admits breach", kind: "intrusion", sector: "Government",
    actor: "Belarusian Cyber Partisans, Silent Crow (claimed)", attr: "claimed", cc: "Moscow, Russia", lat: 55.75, lon: 37.60,
    d: "Rosstat admitted a breach between Oct. 29 and Nov. 1; the Belarusian Cyber Partisans and Silent Crow claim to have taken about 23 TB of data, including war casualty figures, which Rosstat has not confirmed.",
    src: [{ label: "TechRadar", url: "https://www.techradar.com/pro/security/russian-federal-state-statistics-service-says-it-was-hit-by-massive-cyberattack-hackers-steal-23tb-of-data-including-ukraine-war-casualty-figures" }] },
  { date: "2026-10-12", title: "IRGC unit sabotages refrigeration at about 700 French stores", kind: "sabotage", sector: "Food / retail",
    actor: "Iran (IRGC, Shahid Kaveh)", attr: "official", cc: "France", lat: 48.86, lon: 2.35,
    d: "On Nov. 9 France formally blamed Shahid Kaveh, an IRGC cyber unit, for an Oct. 12 attack on refrigeration controllers at about 700 retail sites that caused food losses and at least 15 fires; it named three individuals and plans to seek EU sanctions. Iran denies it.",
    src: [{ label: "NBC News", url: "https://www.nbcnews.com/world/france/france-supermarket-cyberattacks-iran-revolutionary-guard-corps-accused-rcna608354" },
          { label: "The Hacker News", url: "https://thehackernews.com/2026/11/france-blames-iran-for-sabotage-attack.html" },
          { label: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/france-blames-iranian-hackers-for-supermarket-attacks-that-sparked-fires/" }] },
];
