/* Amicus calendar settings. The only file you should need to edit. */
window.AMICUS_CAL_CONFIG = {
  /* Paste the "Application (client) ID" from Microsoft Entra between the quotes.
     It is not a secret: it only identifies this website to Microsoft. */
  outlookClientId: "20ece670-0635-4d58-8268-955cbe166337",
  outlookTenant: "amicus-properties.com",
  outlookTimeZone: "America/New_York",

  /* Markets shown on the owners' calendar. live:true = has a working calendar.
     To add a market after the trial, set live:true here. */
  markets: [
    { id: "lehigh",     name: "Lehigh",     color: "#C98A3C", page: "lehigh-calendar.html", live: true, outlookCalendar: "Amicus Lehigh Marketing" },
    { id: "binghamton", name: "Binghamton", color: "#4CAF50", live: false },
    { id: "troy",       name: "Troy",       color: "#E05252", live: false },
    { id: "savannah",   name: "Savannah",   color: "#E0B92E", live: false },
    { id: "charleston", name: "Charleston", color: "#C1274C", live: false },
    { id: "tulane",     name: "Tulane",     color: "#2BA99A", live: false }
  ]
};
