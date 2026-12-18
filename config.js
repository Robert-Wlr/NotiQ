/* NotiQ – zentrale Einstellungen. Eine Version für alle: persönliche Vorlagen kommen über
   Korrektur → Vorlagen → Importieren (Datei), nicht hierher. Alles, was fehlt, bekommt den Standardwert aus js/00-konfiguration.js. */
self.NOTIQ_CONFIG = {
  zusatz: "",                  // steht hinter dem Logo (leer = NotiQ)
  kennung: "notiq",            // Vorsilbe im Browserspeicher (notiq.v1) – NICHT ändern, sonst sind vorhandene Daten nicht mehr da
  dateiname: "NotiQ",
  logo: "voll",
  ueberSeite: "about.html",
  speicher: "verschluesselt",
  offline: true,

  bereiche: { muendlich: true, korrektur: true, export: true, timer: true },
  oberflaeche: { leiste: true, panel: true, schublade: true, liste: true, einzeln: true, spalte: true, schnell: true },
  vorlagePflege: true,

  start: { schuljahr: "", kuerzel: "", klassen: [], demo: false },

  klassenvorgabe: {
    system: "Noten", ausgabe: "Jahresschnitt", gew: 75,
    nKA: 2, nKA1: 2, nKA2: 2, nM: 2, nM1: 2, nM2: 2,
    tests: false, gfs: false,
    arten: { t: { n1: 2, n2: 2, mode: "s", f: 1, p: 20, rule: "alle", min: 2, drop: 0 } }
  },

  // Cloud-Konto direkt verbinden (Computer, iPad, Handy). Schlüssel einmal anlegen, Anleitung im README.
  // Leer = Dienst wird nicht angeboten.
  cloud: {
    dropbox: { appKey: "n2gj4hu82x517xb" },      // Dropbox App Console → App key
    google: { clientId: "604046289407-4g2ivu87othqgso895uest09f0gbl9ds.apps.googleusercontent.com" },  // Google Cloud → Clients → Client-ID
    onedrive: { clientId: "" }    // Microsoft Entra → App-Registrierung → Anwendungs-ID (Client-ID)
  },

  fachkuerzel: { "Deutsch": "D", "Englisch": "E", "Mathematik": "M", "Gemeinschaftskunde": "GK", "Kunst": "Ku", "Musik": "Mu", "Literatur und Theater": "LuT", "Pflege": "" }
};
