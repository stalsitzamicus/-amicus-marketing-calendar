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
    { id: "lehigh",     name: "Lehigh",     color: "#C98A3C", live: true, outlookCalendar: "Amicus Lehigh Marketing" },
    { id: "binghamton", name: "Binghamton", color: "#4CAF50", live: true },
    { id: "troy",       name: "Troy",       color: "#E05252", live: true },
    { id: "savannah",   name: "Savannah",   color: "#E0B92E", live: true },
    { id: "charleston", name: "Charleston", color: "#D6487A", live: true },
    { id: "tulane",     name: "Tulane",     color: "#2BA99A", live: true },
    { id: "ohio",       name: "Ohio",       color: "#7C9CF0", live: true }
  ]
};
