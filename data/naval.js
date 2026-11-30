// Approximate positions of US aircraft carriers and big-deck amphibious ships,
// compiled from public open-source reporting (USNI News Fleet & Marine Tracker,
// The War Zone "Where Are The Aircraft Carriers?"). Ships at sea are placed at a
// representative point in the reported body of water — NOT a real-time fix.
//
// confidence: high   = in port / reported at a named location
//             medium = reported in a named sea or exercise area
//             low    = not covered by recent reporting; shown at homeport/yard
// The uncertainty ring drawn on the globe scales with confidence.
// w = Wikipedia article title, used to fetch the ship's photo.
window.FF_NAVAL_AS_OF = "2026-11-30";
window.FF_NAVAL_SOURCES = [
  { label: "USNI News Fleet & Marine Tracker (Nov. 30, 2026)", url: "https://news.usni.org/2026/11/30/usni-news-fleet-and-marine-tracker-nov-30-2026" },
  { label: "USNI News: George Washington Carrier Strike Group now in the South China Sea (Nov. 30, 2026)", url: "https://news.usni.org/2026/11/30/george-washington-carrier-strike-group-now-in-the-south-china-sea" },
  { label: "USNI News: Amphibs USS Makin Island, USS John P. Murtha depart Singapore (Nov. 24, 2026)", url: "https://news.usni.org/2026/11/24/amphibs-uss-makin-island-uss-john-p-murtha-depart-singapore" },
  { label: "INSS: US force posture in the Middle East vis-à-vis Iran, Nov. 22-28, 2026", url: "https://inss.org.il/publication/us-forces-november-22-28" },
  { label: "USNI News Fleet & Marine Tracker (Nov. 23, 2026)", url: "https://news.usni.org/2026/11/23/usni-news-fleet-and-marine-tracker-nov-23-2026" },
  { label: "USNI News: Carrier USS George Washington leaves Middle East after three months (Nov. 18, 2026)", url: "https://news.usni.org/2026/11/18/carrier-uss-george-washington-leaves-middle-east-after-three-months" },
  { label: "Task & Purpose: George Washington leaves the Middle East after Theodore Roosevelt arrives (Nov. 2026)", url: "https://taskandpurpose.com/news/uss-george-washington-leaves-middle-east-iran/" },
  { label: "Stars and Stripes: Roosevelt joins 2 other carriers in Mideast (Nov. 16, 2026)", url: "https://www.stripes.com/branches/navy/2026-11-16/roosevelt-middle-east-iran-attacks-bahrain-23481485.html" },
  { label: "The National: USS Theodore Roosevelt arrives in Middle East (Nov. 16, 2026)", url: "https://www.thenationalnews.com/news/us/2026/11/16/uss-theodore-roosevelt-middle-east-centcom/" },
  { label: "APA, citing the New York Times: third carrier to join two others in the Middle East (Nov. 15, 2026)", url: "https://en.apa.az/america/another-us-aircraft-carrier-to-join-two-others-in-middle-east-tomorrow-536215" },
  { label: "The Week: Theodore Roosevelt leaves Singapore for the Middle East (Nov. 9, 2026)", url: "https://www.theweek.in/news/middle-east/2026/11/09/uss-theodore-roosevelt-leaves-singapore-for-middle-east-as-centcom-prepares-for-renewed-war.html" },
  { label: "USNI News Fleet & Marine Tracker (Nov. 9, 2026)", url: "https://news.usni.org/2026/11/09/usni-news-fleet-and-marine-tracker-nov-9-2026" },
  { label: "Maritime Executive: Theodore Roosevelt CSG leaves Singapore (Nov. 2026)", url: "https://maritime-executive.com/article/uss-theodore-roosevelt-csg-leaves-singapore-bound-for-the-gulf" },
  { label: "Misbar: tracking Theodore Roosevelt from Singapore (Nov. 9, 2026)", url: "https://www.misbar.com/en/editorial/2026/11/09/misbar-tracks-uss-theodore-roosevelts-transit-singapore-toward-middle-east" },
  { label: "USNI News: Theodore Roosevelt CSG pulls into Singapore (Nov. 6, 2026)", url: "https://news.usni.org/2026/11/06/theodore-roosevelt-carrier-strike-group-pulls-into-singapore" },
  { label: "TWZ: USS Theodore Roosevelt arrives in Singapore (Nov. 2026)", url: "https://www.twz.com/sea/uss-theodore-roosevelt-arrives-in-singapore-last-stop-before-third-strike-group-reaches-the-middle-east" },
  { label: "RANE: U.S. Naval Update Map (Nov. 5, 2026)", url: "https://worldview.ranenetwork.com/content/analysis/2026-11-04/u-s-naval-update-map-nov-5-2026/fff4e3015afc59f8" },
  { label: "Misbar: satellite images of USS Theodore Roosevelt transiting (Nov. 5, 2026)", url: "https://www.misbar.com/en/editorial/2026/11/05/satellite-images-show-uss-roosevelt-transiting-southeast-asia-middle-east" },
  { label: "Defence Blog: satellite imagery of Theodore Roosevelt CSG (Nov. 4, 2026)", url: "https://defence-blog.com/chinese-satellites-track-u-s-carrier-group-crossing-south-china-sea/" },
  { label: "USNI News Fleet & Marine Tracker (Nov. 2, 2026)", url: "https://news.usni.org/2026/11/02/usni-news-fleet-and-marine-tracker-nov-2-2026" },
  { label: "USNI News Fleet & Marine Tracker (Oct. 26, 2026)", url: "https://news.usni.org/2026/10/26/usni-news-fleet-and-marine-tracker-oct-26-2026" },
  { label: "TWZ: Where Are The Aircraft Carriers? (Oct. 27, 2026)", url: "https://www.twz.com/sea/where-are-the-aircraft-carriers-october-27-2026" },
  { label: "US Navy: Makin Island ARG / 13th MEU arrive in Yokosuka (Oct. 26, 2026)", url: "https://www.navy.mil/Press-Office/News-Stories/display-news/Article/4633316/makin-island-amphibious-ready-group-13th-marine-expeditionary-unit-arrive-in-yo/" },
  { label: "19FortyFive: USS Harry S. Truman out of action (Oct. 2026)", url: "https://www.19fortyfive.com/2026/10/100000-ton-us-navy-nuclear-nimitz-class-aircraft-carrier-uss-harry-s-truman-just-declared-out-of-action-indefinitely/" },
  { label: "USS Gerald R. Ford (Wikipedia)", url: "https://en.wikipedia.org/wiki/USS_Gerald_R._Ford" },
  { label: "TWZ: Where Are The Aircraft Carriers? (Oct. 17, 2026)", url: "https://www.twz.com/sea/where-are-the-aircraft-carriers-october-17-2026" },
  { label: "USNI News Fleet & Marine Tracker (Oct. 5, 2026)", url: "https://news.usni.org/2026/10/05/usni-news-fleet-and-marine-tracker-oct-5-2026" },
];

window.FF_NAVAL = [
  // ---------------- Aircraft carriers ----------------
  { n: "USS Nimitz (CVN-68)", w: "USS Nimitz", t: "carrier", lat: 36.6, lon: -75.0, conf: "medium", status: "Underway for training", area: "Atlantic Ocean",
    d: "Final years of service; used mainly for training ahead of planned deactivation in 2027. Got underway for training Oct. 27 and listed underway in the Atlantic on RANE's Nov. 5 naval map." },
  { n: "USS Dwight D. Eisenhower (CVN-69)", w: "USS Dwight D. Eisenhower", t: "carrier", lat: 36.3, lon: -74.3, conf: "medium", status: "Work-ups", area: "Virginia Capes operating area (est.)",
    d: "Departed Naval Station Norfolk Oct. 24 for pre-deployment work-ups; listed underway in the Atlantic on RANE's Nov. 5 naval map." },
  { n: "USS Carl Vinson (CVN-70)", w: "USS Carl Vinson", t: "carrier", lat: 32.699, lon: -117.215, conf: "low", status: "Not in recent reporting", area: "Homeport: NAS North Island, San Diego",
    d: "Shown at homeport; no current location found in recent public reporting." },
  { n: "USS Theodore Roosevelt (CVN-71)", w: "USS Theodore Roosevelt (CVN-71)", t: "carrier", lat: 17.5, lon: 64.5, conf: "medium", status: "Deployed — Middle East operations", area: "Arabian Sea",
    d: "Entered Central Command's area on Nov. 15 with Carrier Air Wing 11 and escorts USS Chosin, USS Paul Hamilton and USS Decatur. USNI News reported on Nov. 30 that the Roosevelt and George H.W. Bush strike groups are the two carrier groups remaining in the Middle East; exact position not published, so a representative Arabian Sea point is shown." },
  { n: "USS Abraham Lincoln (CVN-72)", w: "USS Abraham Lincoln (CVN-72)", t: "carrier", lat: 32.699, lon: -117.215, conf: "high", status: "In port — post-deployment", area: "San Diego, CA",
    d: "Returned Oct. 8 from a 321-day deployment. Expected homeport shift to Bremerton, WA, for overhaul." },
  { n: "USS George Washington (CVN-73)", w: "USS George Washington (CVN-73)", t: "carrier", lat: 12.0, lon: 113.0, conf: "medium", status: "Deployed — returning to Western Pacific", area: "South China Sea",
    d: "USNI News reported on Nov. 30 that the forward-deployed (Yokosuka) carrier and destroyers USS John Finn, USS Milius and USS Higgins were in the South China Sea, a Navy official confirmed, after transiting the Singapore Strait eastbound on Nov. 29 following three months in the Middle East." },
  { n: "USS John C. Stennis (CVN-74)", w: "USS John C. Stennis", t: "carrier", lat: 36.985, lon: -76.443, conf: "medium", status: "Refueling and complex overhaul", area: "Newport News Shipbuilding, VA",
    d: "Mid-life refueling and complex overhaul (RCOH)." },
  { n: "USS Harry S. Truman (CVN-75)", w: "USS Harry S. Truman", t: "carrier", lat: 36.990, lon: -76.450, conf: "high", status: "Refueling and complex overhaul", area: "Newport News Shipbuilding, VA",
    d: "Reported to have entered the shipyard phase of its mid-life refueling and complex overhaul (RCOH) on Sept. 30; completion scheduled for 2031." },
  { n: "USS Ronald Reagan (CVN-76)", w: "USS Ronald Reagan", t: "carrier", lat: 32.705, lon: -117.205, conf: "medium", status: "Carrier qualifications / in port", area: "San Diego, CA",
    d: "Completed Fleet Replacement Squadron carrier qualifications off Southern California; moored at NAS North Island Oct. 27." },
  { n: "USS George H.W. Bush (CVN-77)", w: "USS George H.W. Bush", t: "carrier", lat: 22.5, lon: 60.8, conf: "medium", status: "Deployed — Middle East operations", area: "Arabian Sea / Gulf of Oman",
    d: "In the region since April; USNI News reported on Nov. 30 that it and the Theodore Roosevelt are the two carrier strike groups remaining in the Middle East. Exact position not published; representative point shown." },
  { n: "USS Gerald R. Ford (CVN-78)", w: "USS Gerald R. Ford", t: "carrier", lat: 36.815, lon: -76.295, conf: "high", status: "Planned incremental availability", area: "Norfolk Naval Shipyard, Portsmouth, VA",
    d: "In a planned maintenance period at Norfolk Naval Shipyard since July, after a 326-day deployment that ended in May." },

  // ---------------- Amphibious assault ships ----------------
  { n: "USS Tripoli (LHA-7)", w: "USS Tripoli (LHA-7)", t: "amphib", lat: 33.160, lon: 129.716, conf: "medium", status: "Forward-deployed — in port", area: "Sasebo, Japan",
    d: "Forward-deployed amphibious assault ship; reported in port in Sasebo (Oct. 5 tracker)." },
  { n: "USS Makin Island (LHD-8) ARG / 13th MEU", w: "USS Makin Island", t: "amphib", lat: 7.0, lon: 88.0, conf: "low", status: "Deployed — transiting to Middle East", area: "Indian Ocean (est.)",
    d: "USNI News reported that Makin Island and USS John P. Murtha left Sembawang, Singapore, on Nov. 24 and headed northbound through the Malacca Strait toward the Indian Ocean with the oiler USNS Rappahannock; they are expected to relieve the Boxer Amphibious Ready Group in the Middle East. USS Anchorage remained at Yokosuka. No position has been reported since; the point is an estimate." },
];
