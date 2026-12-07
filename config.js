// Sapna Mandi — Central Config (Naya product add karne ke liye sirf yahan 1 line jodein)
window.SAPNA_CONFIG = {
  siteName: "SAPNA MANDI",
  // Google Apps Script deploy karne ke baad apna Web App URL yahan paste karein:
  apiUrl: "",
  // Admin PIN (Apps Script me bhi same PIN set karein)
  preUpdateMinutes: 60, // 30 ya 60 min pehle purana rate hat kar Coming Soon dikhega
  products: [
    { id: "disa_icai",       name: "DISA ICAI",       mandiTime: "05:00 AM", mandiMins: 300,  lastTime: "04:50 AM", startYear: 2014 },
    { id: "delhi_aloo",      name: "DELHI ALOO",      mandiTime: "03:00 PM", mandiMins: 900,  lastTime: "02:50 PM", startYear: 2022 },
    { id: "shri_ganna",      name: "SHRI GANNA",      mandiTime: "04:30 PM", mandiMins: 990,  lastTime: "04:19 PM", startYear: 2020 },
    { id: "faridabad_aloo",  name: "FARIDABAD ALOO",  mandiTime: "06:00 PM", mandiMins: 1080, lastTime: "05:50 PM", startYear: 2014 },
    { id: "ghaziabadi_aloo", name: "GHAZIABADI ALOO", mandiTime: "08:30 PM", mandiMins: 1230, lastTime: "08:20 PM", startYear: 2014 },
    { id: "gal_daal",        name: "GAL DAAL",        mandiTime: "11:00 PM", mandiMins: 1380, lastTime: "10:50 PM", startYear: 2014 }
  ]
};
