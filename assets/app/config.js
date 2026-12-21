/* Dermaga Harapan: where the app talks to a server. Leave a value empty and that part runs on its
   own in the browser: the campus search uses the link bank and the written answers, the rating stays
   on the device, and AI Labs says in the page that it is not connected. */
window.DH_CONFIG = {
  aiEndpoint: 'https://dermaga-ai.dermaga-harapan.workers.dev',      /* POST { messages, lang, context } -> { reply } */
  searchEndpoint: '',  /* POST { q, lang } -> { links: [{ cat, title, desc, url }], text } */
  ratingEndpoint: '',  /* POST { v, arch, sample } */
  bank: 'v1',         /* question bank: 'v1' (30 questions, the default) or 'v2' (the rumpun → bidang → jurusan funnel). tes.html?bank=v2 tries v2 without changing this */
  pickEndpoint: '',    /* POST { type: 'pick', ... }: which recommended major fits the dream best. Set to the sheetEndpoint URL once sheet.gs is redeployed */
  sheetEndpoint: 'https://script.google.com/macros/s/AKfycby-IrMK2dytXsHrT9JZCXKp1dsMXfv0-INdLh_TAQakqxooxLzYjgIVEYQjOh4TpfPylw/exec'    /* the Apps Script web app of the team spreadsheet (see _dev/backend/sheet.gs) */
};
