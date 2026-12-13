/* Dermaga Harapan: where the app talks to a server. Leave a value empty and that part runs on its
   own in the browser: the campus search uses the link bank and the written answers, the rating stays
   on the device, and AI Labs says in the page that it is not connected. */
window.DH_CONFIG = {
  aiEndpoint: '',      /* POST { messages, lang, context } -> { reply } */
  searchEndpoint: '',  /* POST { q, lang } -> { links: [{ cat, title, desc, url }], text } */
  ratingEndpoint: '',  /* POST { v, arch, sample } */
  sheetEndpoint: ''    /* the Apps Script web app of the team spreadsheet (see _dev/backend/sheet.gs) */
};https://script.google.com/macros/s/AKfycby-IrMK2dytXsHrT9JZCXKp1dsMXfv0-INdLh_TAQakqxooxLzYjgIVEYQjOh4TpfPylw/exec
