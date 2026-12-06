const icons = {
  emi: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19h16M6 16V9m4 7V5m4 11v-4m4 4V7"/><path d="m5 7 4-3 4 3 6-4"/></svg>',
  gst: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6"/></svg>',
  age: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-12 5h.01M12 15h.01M15 15h.01"/></svg>',
  image: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',
  photo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/></svg>',
  idcard: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5 16c.8-1.6 5.2-1.6 6 0m3-6h5m-5 4h5"/></svg>',
  word: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7V4h16v3M9 20h6M12 4v16M5 11h4m6 0h4m-14 5h3m8 0h3"/></svg>',
  text: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7V4h16v3M9 20h6M12 4v16M5 11h4m6 0h4"/></svg>',
  calc: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8v4H8zm0 8h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/></svg>',
  date: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  pdf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 14h2a1.5 1.5 0 0 0 0-3H9v6m6 0v-6h1a3 3 0 0 1 0 6h-1"/></svg>',
  imagePdf: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="12" height="12" rx="2"/><circle cx="7" cy="7" r="1"/><path d="m15 11-4-4-6 7m9-1h6v8h-8v-6m2 2 2 2 4-4"/></svg>',
  merge: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3v5a4 4 0 0 0 4 4h6a4 4 0 0 1 4 4v5m-14-2v2m14-2v2M5 3h0m14 0v5a4 4 0 0 1-4 4m4-9v0M3 19h4m10 0h4"/></svg>',
  split: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v7m0 4v7M5 3h14M5 21h14M5 3v4a5 5 0 0 0 5 5h4a5 5 0 0 1 5 5v4"/></svg>',
  crop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v13a2 2 0 0 0 2 2h13M3 6h13a2 2 0 0 1 2 2v13"/></svg>',
  photoText: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="2"/><path d="m21 15-5-5-4 4-2-2-7 7m10-8h4m-4 3h4"/></svg>',
  signature: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18c3-1 4-10 7-10 2 0 0 8 2 8 1 0 2-4 3-4s0 4 2 4c1 0 2-1 4-2M3 21h18"/></svg>'
};

const iconStrokeColors = {
  purple: '#725ce8',
  green: '#4ca78e',
  blue: '#5781d6',
  yellow: '#c19132',
  pink: '#d47ea4',
  orange: '#d08b53',
  teal: '#44999c',
  red: '#da747b'
};
const pdfLibUrl = 'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js';
const pdfJsVersion = '6.5.438';
let pdfLibPromise = null;
let pdfJsPromise = null;
let qrCodePromise = null;
let generatedDocument = null;
let currentAccountIsOwner = false;

function iconImageSource(svg, color) {
  const stroke = iconStrokeColors[color] || iconStrokeColors.purple;
  const image = svg.replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${stroke}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" `);
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(image)}`;
}

function loadPdfLib() {
  if (window.PDFLib) return Promise.resolve(window.PDFLib);
  if (!pdfLibPromise) {
    pdfLibPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = pdfLibUrl;
      script.crossOrigin = 'anonymous';
      script.onload = () => {
        if (window.PDFLib) resolve(window.PDFLib);
        else {
          pdfLibPromise = null;
          reject(new Error('PDF library load nahi ho payi. Internet connection check karke dobara try karein.'));
        }
      };
      script.onerror = () => {
        script.remove();
        pdfLibPromise = null;
        reject(new Error('PDF library load nahi ho payi. Internet connection check karke dobara try karein.'));
      };
      document.head.appendChild(script);
    });
  }
  return pdfLibPromise;
}

function loadPdfJs() {
  if (!pdfJsPromise) {
    const source = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfJsVersion}/build/pdf.mjs`;
    pdfJsPromise = import(source).then(pdfjs => {
      pdfjs.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfJsVersion}/build/pdf.worker.mjs`;
      return pdfjs;
    }).catch(() => {
      pdfJsPromise = null;
      throw new Error('PDF renderer load nahi ho paya. Internet connection check karke dobara try karein.');
    });
  }
  return pdfJsPromise;
}

function loadQrCodeLibrary() {
  if (typeof window.QRCode === 'function' && window.QRCode.CorrectLevel) return Promise.resolve(window.QRCode);
  if (!qrCodePromise) {
    qrCodePromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
      script.crossOrigin = 'anonymous';
      script.onload = () => {
        if (typeof window.QRCode === 'function' && window.QRCode.CorrectLevel) resolve(window.QRCode);
        else {
          qrCodePromise = null;
          reject(new Error('QR library load nahi ho payi. Internet connection check karke dobara try karein.'));
        }
      };
      script.onerror = () => {
        script.remove();
        qrCodePromise = null;
        reject(new Error('QR library load nahi ho payi. Internet connection check karke dobara try karein.'));
      };
      document.head.appendChild(script);
    });
  }
  return qrCodePromise;
}

const tools = [
  { id: 'smart-ai', name: 'CSC AI Assistant', desc: '8 bhashaon mein sawal poochhein, samjhein aur drafts banayein.', category: 'Smart AI', icon: icons.text, color: 'purple', popular: true },
  { id: 'emi', name: 'EMI Calculator', desc: 'Loan ki monthly EMI aur total interest aasani se jaanein.', category: 'Finance', icon: icons.emi, color: 'purple', popular: true },
  { id: 'gst', name: 'GST Calculator', desc: 'Kisi bhi amount par GST jodein ya GST alag karein.', category: 'Finance', icon: icons.gst, color: 'green', popular: true },
  { id: 'age', name: 'Age Calculator', desc: 'Date of birth se exact umar saal, mahine aur din mein.', category: 'Everyday', icon: icons.age, color: 'blue', popular: true },
  { id: 'image', name: 'Photo Compressor', desc: 'Target file size, quality aur dimensions ke saath photo compress karein.', category: 'Image', icon: icons.image, color: 'yellow', popular: true, converter: true },
  { id: 'svg-to-png', name: 'SVG to PNG', desc: 'SVG artwork ko PNG image mein export karein.', category: 'Converter', icon: icons.image, color: 'blue', converter: true },
  { id: 'jpg-to-svg', name: 'JPG to SVG', desc: 'JPG photo ko SVG container mein embed karein (vector tracing nahi).', category: 'Converter', icon: icons.image, color: 'purple', converter: true },
  { id: 'photo-maker', name: 'Passport Photo Maker', desc: 'Passport-size photos banayein aur 4×6 sheet par print ke liye set karein.', category: 'Image', icon: icons.photo, color: 'pink', converter: true },
  { id: 'aadhaar-print', name: 'Aadhaar 4×6 Print Sheet', desc: 'Aadhaar ke front aur back ko 4×6-inch sheet par print ke liye arrange karein.', category: 'Image', icon: icons.idcard, color: 'teal', converter: true },
  { id: 'aadhaar-pdf', name: 'Aadhaar PDF Print Layout', desc: 'Aadhaar PDF ko standard card-size layout ya 4×6/A4 print-ready PDF mein badlein.', category: 'Image', icon: icons.idcard, color: 'teal', converter: true },
  { id: 'word', name: 'Word Counter', desc: 'Words, characters aur reading time turant count karein.', category: 'Text', icon: icons.word, color: 'pink' },
  { id: 'text', name: 'Text Case Converter', desc: 'Text ko uppercase, lowercase ya title case mein badlein.', category: 'Text', icon: icons.text, color: 'orange', converter: true },
  { id: 'pdf-to-jpg', name: 'PDF to JPG', desc: 'PDF ke chuninda pages ko JPG images mein badlein.', category: 'Converter', icon: icons.pdf, color: 'red', converter: true },
  { id: 'image-to-pdf', name: 'Image to PDF', desc: 'JPG, PNG ya WebP images ko ek PDF mein banayein.', category: 'Converter', icon: icons.imagePdf, color: 'blue', converter: true },
  { id: 'pdf-merge', name: 'PDF Merge', desc: 'Kai PDF files ko select kiye hue order mein jodein.', category: 'Converter', icon: icons.merge, color: 'purple', converter: true },
  { id: 'pdf-split', name: 'PDF Splitter', desc: 'Page range ko alag PDF ya har page ko alag file banayein.', category: 'Converter', icon: icons.split, color: 'orange', converter: true },
  { id: 'image-cropper', name: 'Image Cropper', desc: 'Photo ka crop area control karke nayi image download karein.', category: 'Converter', icon: icons.crop, color: 'teal', converter: true },
  { id: 'photo-name-date', name: 'Name & Date on Photo', desc: 'Photo par naam aur date ka readable label lagayein.', category: 'Converter', icon: icons.photoText, color: 'pink', converter: true },
  { id: 'photo-signature', name: 'Photo + Signature', desc: 'Photo aur signature ko ek print-ready image mein jodein.', category: 'Converter', icon: icons.signature, color: 'green', converter: true },
  { id: 'calc', name: 'Quick Calculator', desc: 'Roz ke hisaab-kitaab ke liye ek simple calculator.', category: 'Everyday', icon: icons.calc, color: 'teal' },
  { id: 'date', name: 'Days Between Dates', desc: 'Do dates ke beech kitne din hain, turant pata karein.', category: 'Everyday', icon: icons.date, color: 'red' }
];

const moreTools = [
  { id: 'whatsapp-qr', name: 'WhatsApp QR Generator', desc: 'Apne WhatsApp chat link ka QR code banayein. Number aur message browser mein hi rehte hain.', category: 'Quick tools', emoji: '▦', color: 'green', available: true },
  { id: 'csc-billing', name: 'CSC Billing Tool', desc: 'Service details aur tax ke saath ek saaf, printable self-prepared receipt banayein.', category: 'Business tools', emoji: '₹', color: 'purple', available: true },
  { id: 'affidavit-maker', name: 'Affidavit Draft Maker', desc: 'Apni details se editable affidavit draft taiyar karein; notarization shamil nahi hai.', category: 'Document drafts', emoji: '✍', color: 'blue', available: true },
  { id: 'agreement-maker', name: 'Agreement Draft Maker', desc: 'Parties aur terms ke liye ek editable agreement draft banayein.', category: 'Document drafts', emoji: '§', color: 'orange', available: true },
  { id: 'bank-application', name: 'Bank Application Writer', desc: 'Common bank requests ke liye formal application letter ka draft banayein.', category: 'Document drafts', emoji: '🏦', color: 'teal', available: true },
  { id: 'bank-statement-request', name: 'Bank Statement Request', desc: 'Apne bank se asli account statement maangne ke liye request letter banayein.', category: 'Document drafts', emoji: '📄', color: 'pink', available: true },
  { id: 'application-maker', name: 'Application Letter Maker', desc: 'Kisi office ya organization ke liye apna application letter draft karein.', category: 'Document drafts', emoji: '📝', color: 'yellow', available: true },
  { id: 'biodata-maker', name: 'Biodata Maker', desc: 'Apni profile details se ek simple, editable biodata draft taiyar karein.', category: 'Personal tools', emoji: '👤', color: 'purple', available: true },
  { id: 'invitation-maker', name: 'Invitation Maker', desc: 'Ek simple invitation draft aur preview banayein.', category: 'Design tools', emoji: '💌', color: 'pink', available: true },
  { id: 'poster-maker', name: 'Poster Maker', desc: 'Heading aur details ke saath quick poster preview banayein.', category: 'Design tools', emoji: '🎨', color: 'orange', available: true },
  { id: 'mini-documents-album', name: 'Mini Documents Album', desc: 'Mini document album ke liye printable details list banayein.', category: 'Print tools', emoji: '🗂️', color: 'blue', available: true },
  { id: 'visiting-card-design', name: 'Visiting Card Design', desc: 'Business card ke naam, number aur address ka preview banayein.', category: 'Design tools', emoji: '💼', color: 'teal', available: true },
  { id: 'id-card-album-cover', name: 'ID Card Album Cover', desc: 'ID album cover title aur details ka printable preview banayein.', category: 'Design tools', emoji: '🪪', color: 'yellow', available: true },
  { id: 'epson-pvc-print', name: 'EPSON PVC Card Print', desc: 'PVC card ke print layout ke liye quick text setup banayein.', category: 'Print tools', emoji: '🖨️', color: 'green', available: true },
  { id: 'smart-csc-scanner', name: 'Smart CSC Scanner', desc: 'Document scan checklist aur page details ka preview banayein.', category: 'Document tools', emoji: '📠', color: 'purple', available: true },
  { id: 'joint-passport-photo', name: 'Joint Passport Photo', desc: 'Multiple passport photos ke sheet details ka preview banayein.', category: 'Photo tools', emoji: '📷', color: 'pink', available: true },
  { id: 'ai-joint-photo', name: 'Joint Passport Photo Layout', desc: 'Joint photo layout ke liye title aur details preview banayein; yeh AI image generation nahi hai.', category: 'Photo tools', emoji: '👥', color: 'blue', available: true },
  { id: 'ai-family-photo', name: 'Family Photo Layout', desc: 'Family photo sheet ka title aur member details preview banayein; yeh AI image generation nahi hai.', category: 'Photo tools', emoji: '👨‍👩‍👧', color: 'orange', available: true }
];

const previewOnlyToolIds = new Set([
  'invitation-maker', 'poster-maker', 'mini-documents-album',
  'visiting-card-design', 'id-card-album-cover', 'epson-pvc-print',
  'smart-csc-scanner', 'joint-passport-photo', 'ai-joint-photo', 'ai-family-photo'
]);

const documentToolIds = new Set(['aadhaar-print', 'aadhaar-pdf', 'pdf-to-jpg', 'image-to-pdf', 'pdf-merge', 'pdf-split']);
const calculatorToolIds = new Set(['emi', 'gst', 'age', 'calc', 'date']);
const utilityToolIds = new Set(tools
  .filter(tool => !documentToolIds.has(tool.id) && !calculatorToolIds.has(tool.id) && tool.category !== 'Smart AI')
  .map(tool => tool.id));

const serviceIcons = {
  portal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h7v7h-7z"/></svg>',
  identity: icons.idcard,
  health: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/><path d="M8 12h2l1-2 2 4 1-2h2"/></svg>',
  certificate: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14v14H5z"/><path d="M8 7h8M8 10h8m-8 3h5m-4 4-1 5 4-2 4 2-1-5"/></svg>',
  document: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h5M9 12h6m-6 4h6"/></svg>',
  passport: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="11" r="4"/><path d="M8 11h8m-4-4a9 9 0 0 1 0 8m-3 4h6"/></svg>',
  person: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0M8 3l1-2m6 2-1-2"/></svg>',
  pension: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5c-.6-.8-1.5-1.2-2.7-1.2-1.5 0-2.5.8-2.5 1.9 0 3 5.4 1.1 5.4 4.3 0 1.2-1.1 2.2-2.9 2.2-1.3 0-2.4-.5-3.1-1.4M12 5v14"/></svg>',
  farmer: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4c-8 0-14 3-14 10a6 6 0 0 0 6 6c7 0 8-8 8-16Z"/><path d="M4 21c2-5 6-8 12-11"/></svg>',
  business: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h18l-2-5H5zM5 9v11h14V9M9 20v-6h6v6"/><path d="M3 9a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0"/></svg>',
  stamp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14a5 5 0 1 1 10 0v2H7zm-3 2h16v4H4z"/><path d="m9 8 2 2 4-4"/></svg>',
  bank: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 9 9-6 9 6M4 10h16M5 10v9m4-9v9m6-9v9m4-9v9M3 21h18m-16-2h14"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h15a2 2 0 0 1 2 2v12H4a2 2 0 0 1-2-2V6a3 3 0 0 1 3-3h13v3"/><path d="M21 11h-5a2 2 0 0 0 0 4h5m-5-2h.01"/></svg>',
  shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>',
  loan: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M17 6H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6"/></svg>',
  gas: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-4.5 7-11a7 7 0 0 0-14 0c0 6.5 7 11 7 11Z"/><path d="M12 15a4 4 0 0 0 2-3.5c0-1.5-1-2.5-2-3.5-1 1.5-2 2.5-2 4a2 2 0 0 0 2 3Z"/></svg>',
  tv: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="m8 3 4 3 4-3m-8 19h8m-4-3v3"/></svg>',
  power: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m13 2-3 9h7L9 22l2-9H5z"/></svg>',
  road: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H5L2 21h6l2-18h4l2 18h6L19 3h-3"/><path d="M12 4v3m0 4v3m0 4v2"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4"/></svg>',
  water: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22a8 8 0 0 0 8-8c0-4-8-12-8-12S4 10 4 14a8 8 0 0 0 8 8Z"/><path d="M9 15a3 3 0 0 0 3 3"/></svg>',
  education: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3 3 9 3 12 0v-5m4-2v7"/></svg>',
  travel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/></svg>',
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-6h6v6"/></svg>'
};

const cscServices = [
  { name: 'Digital Seva Portal', category: 'Government', icon: 'portal', desc: 'VLE login portal aur CSC ke G2C/B2C service access.', url: 'https://digitalseva.csc.gov.in/' },
  { name: 'Aadhaar Services', category: 'Government', icon: 'identity', desc: 'CSC Aadhaar services ki jaankari aur official access.', url: 'https://jaankari.csccloud.in/aadhaar-main.html' },
  { name: 'Ayushman Bharat', category: 'Government', icon: 'health', desc: 'PM-JAY health cover aur CSC service information.', url: 'https://jaankari.csccloud.in/ayushman-bharat-yojana.html' },
  { name: 'Jeevan Pramaan', category: 'Government', icon: 'certificate', desc: 'Pensioners ke Digital Life Certificate service details.', url: 'https://jaankari.csccloud.in/jeevan-pramaan.html' },
  { name: 'PAN Card', category: 'Government', icon: 'document', desc: 'CSC ke through PAN card service ki jaankari.', url: 'https://jaankari.csccloud.in/pan-card.html' },
  { name: 'Passport Seva', category: 'Government', icon: 'passport', desc: 'Passport application support aur service information.', url: 'https://jaankari.csccloud.in/passport.html' },
  { name: 'e-Shram', category: 'Government', icon: 'person', desc: 'Unorganised workers ke e-Shram portal ki service details.', url: 'https://jaankari.csccloud.in/pm-eshramyojna.html' },
  { name: 'PM Shram Yogi Maandhan', category: 'Government', icon: 'pension', desc: 'Eligible workers ke pension scheme ki jaankari.', url: 'https://jaankari.csccloud.in/pm-maandhanyojna.html' },
  { name: 'PM-KISAN', category: 'Government', icon: 'farmer', desc: 'Farmer income-support scheme ki CSC service details.', url: 'https://jaankari.csccloud.in/pm-kisansamman-nidhi-yojana.html' },
  { name: 'PM-Kisan Maandhan', category: 'Government', icon: 'pension', desc: 'Farmers ke pension scheme ki jaankari.', url: 'https://jaankari.csccloud.in/pm-kisanmaandhanyojna.html' },
  { name: 'PM Fasal Bima Yojana', category: 'Government', icon: 'farmer', desc: 'Crop insurance scheme aur CSC assistance details.', url: 'https://jaankari.csccloud.in/pm-fasalbimayojana.html' },
  { name: 'PM-SVANidhi', category: 'Government', icon: 'business', desc: 'Street vendors ke micro-credit scheme ka official portal.', url: 'https://pmsvanidhi.mohua.gov.in/' },
  { name: 'PM Vishwakarma', category: 'Government', icon: 'business', desc: 'Artisans ke training, toolkit aur credit support scheme ka portal.', url: 'https://pmvishwakarma.gov.in/' },
  { name: 'Udyam Services', category: 'Government', icon: 'business', desc: 'MSME/Udyam related CSC service information.', url: 'https://jaankari.csccloud.in/udyam.html' },
  { name: 'e-Stamp', category: 'Government', icon: 'stamp', desc: 'CSC e-stamp service information.', url: 'https://jaankari.csccloud.in/estamp.html' },
  { name: 'State Government Services', category: 'Government', icon: 'portal', desc: 'State-wise service availability official Digital Seva portal par check karein.', url: 'https://digitalseva.csc.gov.in/', linkLabel: 'Browse Digital Seva' },
  { name: 'Banking Services', category: 'Finance', icon: 'bank', desc: 'CSC banking aur financial inclusion services.', url: 'https://jaankari.csccloud.in/banking-services.html' },
  { name: 'DigiPay', category: 'Finance', icon: 'wallet', desc: 'CSC DigiPay service portal.', url: 'https://digipay.csccloud.in/' },
  { name: 'Insurance Services', category: 'Finance', icon: 'shield', desc: 'CSC insurance products aur service information.', url: 'https://jaankari.csccloud.in/insurance-main.html' },
  { name: 'NPS & Pension', category: 'Finance', icon: 'pension', desc: 'National Pension System aur pension service details.', url: 'https://jaankari.csccloud.in/nationalpesion-services.html' },
  { name: 'Loan Services', category: 'Finance', icon: 'loan', desc: 'CSC loan services aur available offerings.', url: 'https://jaankari.csccloud.in/loan-services.html' },
  { name: 'LPG Services', category: 'Bill payment', icon: 'gas', desc: 'CSC LPG services ki jaankari.', url: 'https://jaankari.csccloud.in/lpg-services.html' },
  { name: 'Gas Bill', category: 'Bill payment', icon: 'gas', desc: 'Gas bill provider aur availability Digital Seva portal par check karein.', url: 'https://digitalseva.csc.gov.in/', linkLabel: 'Check Digital Seva' },
  { name: 'DTH Recharge', category: 'Bill payment', icon: 'tv', desc: 'DTH recharge services ke liye CSC information.', url: 'https://jaankari.csccloud.in/dth-recharge.html' },
  { name: 'Electricity Bill', category: 'Bill payment', icon: 'power', desc: 'Electricity bill collection service information.', url: 'https://jaankari.csccloud.in/electricity-bill-collection.html' },
  { name: 'FASTag Services', category: 'Bill payment', icon: 'road', desc: 'FASTag related CSC services.', url: 'https://jaankari.csccloud.in/fastag-services.html' },
  { name: 'Mobile Recharge & Telecom', category: 'Bill payment', icon: 'phone', desc: 'Mobile recharge aur telecom services.', url: 'https://jaankari.csccloud.in/mobile-recharge.html' },
  { name: 'Water Bill', category: 'Bill payment', icon: 'water', desc: 'CSC water bill payment service details.', url: 'https://jaankari.csccloud.in/water.html' },
  { name: 'Education & Fee Payment', category: 'Education', icon: 'education', desc: 'Education services aur fee payment information.', url: 'https://jaankari.csccloud.in/education-main.html' },
  { name: 'Skill Courses', category: 'Education', icon: 'education', desc: 'CSC skill development and training offerings.', url: 'https://jaankari.csccloud.in/skill-courses.html' },
  { name: 'Health Services', category: 'Other', icon: 'health', desc: 'CSC health and wellness service information.', url: 'https://jaankari.csccloud.in/health-main.html' },
  { name: 'Travel Services', category: 'Other', icon: 'travel', desc: 'CSC travel and tour booking service details.', url: 'https://jaankari.csccloud.in/tours-travels-main.html' }
];

const state = { category: 'All', query: '', favoritesOnly: false, favorites: loadFavorites() };
const serviceState = { category: 'All', query: '' };
const grid = document.getElementById('toolGrid');
const serviceGrid = document.getElementById('serviceGrid');
const converterGrid = document.getElementById('converterGrid');
const moreToolsGrid = document.getElementById('moreToolsGrid');
const searchInput = document.getElementById('searchInput');
const serviceSearch = document.getElementById('serviceSearch');
const resultsLabel = document.getElementById('resultsLabel');
const emptyState = document.getElementById('emptyState');
const modal = document.getElementById('toolModal');
const modalBody = document.getElementById('modalBody');
const modalResult = document.getElementById('modalResult');
let lastFocusedElement = null;
let imagePreviewUrl = null;
let photoMakerUrl = null;
let photoMakerImage = null;
let cropperImageUrl = null;
let cropperImage = null;
let cropperImageFile = null;

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem('csc-toolkit-favorites') || '[]');
    return Array.isArray(saved) ? saved.filter(id => tools.some(tool => tool.id === id)) : [];
  } catch (error) {
    console.warn('Could not load saved tools from local storage.', error);
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem('csc-toolkit-favorites', JSON.stringify(state.favorites));
  } catch (error) {
    console.warn('Could not save tools to local storage.', error);
  }
}

function renderTools() {
  const query = state.query.trim().toLocaleLowerCase();
  const visible = tools.filter(tool => {
    const matchesCategory = state.category === 'All'
      || (state.category === 'Document Tools' && documentToolIds.has(tool.id))
      || (state.category === 'Converters' && tool.converter)
      || (state.category === 'Calculators' && calculatorToolIds.has(tool.id))
      || (state.category === 'Utilities' && utilityToolIds.has(tool.id))
      || (state.category === 'Smart AI' && tool.category === 'Smart AI');
    const matchesQuery = !query || `${tool.name} ${tool.desc} ${tool.category}`.toLocaleLowerCase().includes(query);
    const matchesFavorites = !state.favoritesOnly || state.favorites.includes(tool.id);
    return matchesCategory && matchesQuery && matchesFavorites;
  });

  grid.innerHTML = visible.map(tool => `
    <article class="tool-card">
      <div class="tool-card-top">
        <span class="tool-icon icon-${tool.color}"><img src="${iconImageSource(tool.icon, tool.color)}" loading="lazy" decoding="async" alt="${escapeHtml(tool.name)} icon" aria-hidden="true"></span>
        <button class="favorite-button ${state.favorites.includes(tool.id) ? 'saved' : ''}" type="button" data-favorite="${tool.id}" aria-label="${state.favorites.includes(tool.id) ? 'Remove' : 'Save'} ${tool.name}" aria-pressed="${state.favorites.includes(tool.id)}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
        </button>
      </div>
      <h3>${tool.name}</h3>
      <p>${tool.desc}</p>
      <div class="tool-card-bottom"><span class="tool-category-label">${tool.category}</span><button class="open-tool" type="button" data-open="${tool.id}">Open tool <span>↗</span></button></div>
    </article>`).join('');

  resultsLabel.textContent = `${visible.length} ${visible.length === 1 ? 'tool' : 'tools'}`;
  emptyState.hidden = visible.length !== 0;
  grid.hidden = visible.length === 0;
  document.getElementById('savedCount').textContent = state.favorites.length;
  document.getElementById('toolCount').textContent = String(tools.length).padStart(2, '0');
  document.getElementById('favoritesFilter').classList.toggle('active', state.favoritesOnly);
  document.querySelectorAll('#categories button[data-category]').forEach(button => {
    const active = button.dataset.category === state.category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function renderConverters() {
  converterGrid.innerHTML = tools.filter(tool => tool.converter).map(tool => `
    <article class="converter-card">
      <span class="converter-icon icon-${tool.color}">      <img src="${iconImageSource(tool.icon, tool.color)}" loading="lazy" decoding="async" alt="${escapeHtml(tool.name)} icon" aria-hidden="true"></span>
      <h3>${tool.name}</h3>
      <p>${tool.desc}</p>
      <button class="open-tool" type="button" data-open="${tool.id}">Open converter <span>↗</span></button>
    </article>`).join('');
}

function renderMoreTools() {
  moreToolsGrid.innerHTML = moreTools.map(tool => `
    <article class="more-tool-card">
      <div class="more-tool-art" aria-hidden="true"><span class="more-tool-symbol">${tool.emoji}</span></div>
      <div class="more-tool-body">
        <span class="more-tool-status">Available now</span>
        <h3>${tool.name}</h3>
        <p>${tool.desc}</p>
        <button class="more-tool-button" type="button" data-open="${tool.id}">Open tool</button>
      </div>
    </article>`).join('');
}

function renderServices() {
  const query = serviceState.query.trim().toLocaleLowerCase();
  const visible = cscServices.filter(service => {
    const matchesCategory = serviceState.category === 'All' || service.category === serviceState.category;
    const matchesQuery = !query || `${service.name} ${service.desc} ${service.category}`.toLocaleLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });
  serviceGrid.innerHTML = visible.map(service => `
    <article class="service-card">
      <div class="service-card-top">
        <span class="service-symbol service-symbol-${service.category.toLocaleLowerCase().replace(/\s+/g, '-')}" aria-hidden="true"><img src="${iconImageSource(serviceIcons[service.icon], ({ Government: 'purple', Finance: 'green', 'Bill payment': 'yellow', Education: 'blue', Other: 'pink' })[service.category])}" loading="lazy" decoding="async" alt="${escapeHtml(service.name)} service icon"></span>
        <span class="service-type">${service.category}</span>
      </div>
      <h3>${service.name}</h3>
      <p>${service.desc}</p>
      <a href="${service.url}" target="_blank" rel="noopener noreferrer">${service.linkLabel || 'Open official link'} <span aria-hidden="true">↗</span></a>
    </article>`).join('');
  document.getElementById('serviceCount').textContent = `${visible.length} services`;
  document.querySelectorAll('[data-service-category]').forEach(button => {
    const active = button.dataset.serviceCategory === serviceState.category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  serviceGrid.hidden = visible.length === 0;
  document.getElementById('serviceEmptyState').hidden = visible.length !== 0;
}

function setResult(value, note = '') {
  modalResult.innerHTML = `${value}${note ? `<span class="result-note">${note}</span>` : ''}`;
  modalResult.hidden = false;
}

function formattedCurrency(value) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(value);
}

function setDocumentResult(title, text) {
  generatedDocument = { title, text };
  modalResult.innerHTML = `<span>${escapeHtml(title)}</span>
    <textarea class="generated-document" aria-label="${escapeHtml(title)}" readonly>${escapeHtml(text)}</textarea>
    <div class="action-row">
      <button class="secondary-action" type="button" data-copy>Copy</button>
      <button class="secondary-action" type="button" data-download-document>Download .txt</button>
      <button class="secondary-action" type="button" data-print-document>Print / Save PDF</button>
    </div>`;
  modalResult.hidden = false;
}

function downloadGeneratedDocument() {
  if (!generatedDocument) return;
  const blob = new Blob([generatedDocument.text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${generatedDocument.title.toLocaleLowerCase().replace(/[^a-z0-9]+/g, '-')}-draft.txt`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function printGeneratedDocument() {
  if (!generatedDocument) return;
  const printWindow = window.open('', '_blank');
  if (!printWindow) throw new Error('Print window block ho gaya. Browser mein pop-ups allow karke dobara try karein.');
  printWindow.document.open();
  printWindow.document.write(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escapeHtml(generatedDocument.title)}</title><style>body{max-width:760px;margin:40px auto;padding:0 24px;color:#17233c;font:14px/1.7 Arial,sans-serif}h1{font-size:20px;white-space:pre-wrap}pre{white-space:pre-wrap;font:14px/1.7 Arial,sans-serif}</style></head><body><h1>${escapeHtml(generatedDocument.title)}</h1><pre>${escapeHtml(generatedDocument.text)}</pre><script>window.onload=()=>window.print()</script></body></html>`);
  printWindow.document.close();
}

async function generateWhatsAppQr(form) {
  const data = new FormData(form);
  const phone = String(data.get('phone')).replace(/\D/g, '');
  const message = String(data.get('message') || '').trim();
  if (phone.length < 8 || phone.length > 15) throw new Error('Country code ke saath 8 se 15 digit ka valid number enter karein.');
  const link = `https://wa.me/${phone}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
  const qrCode = await loadQrCodeLibrary();
  modalResult.innerHTML = `<div class="qr-result"><div id="whatsappQrCanvas" role="img" aria-label="WhatsApp chat QR code"></div><p>Scan karke WhatsApp chat kholein. QR image aapke browser mein bani hai.</p><button class="primary-action" type="button" data-download-qr>Download QR image</button></div>`;
  modalResult.hidden = false;
  new qrCode(modalResult.querySelector('#whatsappQrCanvas'), {
    text: link,
    width: 240,
    height: 240,
    correctLevel: qrCode.CorrectLevel.M
  });
}

async function showTool(toolId) {
  const tool = tools.find(item => item.id === toolId) || moreTools.find(item => item.id === toolId);
  if (!tool) return;
  const auth = window.CSCToolkitAuth;
  let authenticated = false;
  try {
    authenticated = Boolean(auth && await auth.isAuthenticated());
  } catch (error) {
    console.error('Could not verify the login before opening a tool.', error);
    if (auth?.openLogin) auth.openLogin();
    const message = document.getElementById('authMessage');
    message.textContent = `Login status check nahi ho saka: ${error.message || 'Dobara try karein.'}`;
    message.hidden = false;
    message.classList.add('error');
    return;
  }
  if (!authenticated) {
    auth?.openLogin();
    const message = document.getElementById('authMessage');
    message.textContent = 'Tool use karne ke liye pehle login ya account create karein.';
    message.hidden = false;
    message.classList.remove('error');
    return;
  }
  const expiredScreen = document.getElementById('trialExpiredScreen');
  if (expiredScreen && !expiredScreen.hidden) return;
  if (window.CSCToolkitAuth) {
    window.CSCToolkitAuth.trackToolUsage(tool.id, tool.name).catch(error => {
      console.error('Tool activity could not be sent.', error);
      const status = document.getElementById('activityStatus');
      status.textContent = `${error.message || 'Activity update nahi bheja ja saka.'} Tool phir bhi kaam karega.`;
      status.hidden = false;
      status.classList.add('error');
    });
  }
  lastFocusedElement = document.activeElement;
  document.getElementById('modalIcon').className = `modal-icon icon-${tool.color}`;
  document.getElementById('modalIcon').innerHTML = tool.icon
    ? `<img src="${iconImageSource(tool.icon, tool.color)}" loading="lazy" decoding="async" alt="${escapeHtml(tool.name)} icon" aria-hidden="true">`
    : escapeHtml(tool.emoji);
  document.getElementById('modalCategory').textContent = `${tool.category} tool`;
  document.getElementById('modalTitle').textContent = tool.name;
  document.getElementById('modalDescription').textContent = tool.desc;
  modalResult.hidden = true;
  modalResult.innerHTML = '';
  generatedDocument = null;
  modalBody.innerHTML = getToolForm(tool.id);
  modalBody.insertAdjacentHTML('afterbegin', getToolGuide(tool.id));
  if (tool.id === 'smart-ai') setupAiVoiceAndImageControls();
  modal.classList.toggle('ai-modal-active', tool.id === 'smart-ai');
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  const firstInput = modalBody.querySelector('input, textarea, select, button');
  if (firstInput) firstInput.focus();
}

function getMoreToolForm(id) {
  if (id === 'whatsapp-qr') return `<form class="tool-form" data-action="whatsapp-qr">
    <p class="privacy-note">QR yahin browser mein banega. Apne number ke saath country code likhein, jaise 919876543210.</p>
    <div class="field"><label for="whatsappNumber">WhatsApp number</label><input id="whatsappNumber" name="phone" type="tel" inputmode="tel" maxlength="20" placeholder="919876543210" required></div>
    <div class="field"><label for="whatsappMessage">Pre-filled message (optional)</label><textarea id="whatsappMessage" name="message" maxlength="500" placeholder="Namaste, mujhe aapki service ke baare mein jaankari chahiye."></textarea></div>
    <button class="primary-action" type="submit">Generate QR code</button></form>`;
  if (id === 'csc-billing') return `<form class="tool-form" data-action="csc-billing">
    <p class="privacy-note">Yeh self-prepared receipt hai, official CSC ya government invoice nahi. Koi CSC login ya OTP yahan enter na karein.</p>
    <div class="field"><label for="billBusiness">Shop / service name</label><input id="billBusiness" name="business" maxlength="70" placeholder="Your service centre" required></div>
    <div class="form-row"><div class="field"><label for="billCustomer">Customer</label><input id="billCustomer" name="customer" maxlength="70" placeholder="Customer name"></div><div class="field"><label for="billReference">Reference (optional)</label><input id="billReference" name="reference" maxlength="40" placeholder="Your own reference"></div></div>
    <div class="field"><label for="billService">Service / item</label><input id="billService" name="service" maxlength="90" placeholder="Service description" required></div>
    <div class="form-row"><div class="field"><label for="billQuantity">Quantity</label><input id="billQuantity" name="quantity" type="number" min="1" max="999" step="1" value="1" required></div><div class="field"><label for="billRate">Rate (₹)</label><input id="billRate" name="rate" type="number" min="0" max="10000000" step="0.01" placeholder="0.00" required></div></div>
    <div class="field"><label for="billTax">Tax rate (if applicable)</label><select id="billTax" name="tax"><option value="0">No tax</option><option value="5">5%</option><option value="12">12%</option><option value="18">18%</option><option value="28">28%</option></select></div>
    <button class="primary-action" type="submit">Prepare receipt</button></form>`;
  if (id === 'affidavit-maker') return `<form class="tool-form" data-action="affidavit-maker">
    <p class="privacy-note">Draft only. Verify the wording with a qualified legal professional before signing or notarizing.</p>
    <div class="field"><label for="affidavitName">Full name</label><input id="affidavitName" name="name" maxlength="100" required></div>
    <div class="field"><label for="affidavitAddress">Address</label><textarea id="affidavitAddress" name="address" maxlength="250" required></textarea></div>
    <div class="field"><label for="affidavitSubject">Declaration subject</label><input id="affidavitSubject" name="subject" maxlength="100" placeholder="e.g. Name correction" required></div>
    <div class="field"><label for="affidavitStatement">Your statement</label><textarea id="affidavitStatement" name="statement" maxlength="1200" required></textarea></div>
    <div class="form-row"><div class="field"><label for="affidavitPlace">Place</label><input id="affidavitPlace" name="place" maxlength="70" required></div><div class="field"><label for="affidavitDate">Date</label><input id="affidavitDate" name="date" type="date" required></div></div>
    <button class="primary-action" type="submit">Create editable draft</button></form>`;
  if (id === 'agreement-maker') return `<form class="tool-form" data-action="agreement-maker">
    <p class="privacy-note">Editable draft only. It is not legal advice or a substitute for a reviewed, signed agreement.</p>
    <div class="field"><label for="agreementTitle">Agreement title</label><input id="agreementTitle" name="title" maxlength="100" placeholder="e.g. Rental Agreement" required></div>
    <div class="form-row"><div class="field"><label for="agreementPartyOne">First party</label><input id="agreementPartyOne" name="partyOne" maxlength="100" required></div><div class="field"><label for="agreementPartyTwo">Second party</label><input id="agreementPartyTwo" name="partyTwo" maxlength="100" required></div></div>
    <div class="field"><label for="agreementTerms">Terms / conditions</label><textarea id="agreementTerms" name="terms" maxlength="1800" required></textarea></div>
    <div class="form-row"><div class="field"><label for="agreementPlace">Place</label><input id="agreementPlace" name="place" maxlength="70" required></div><div class="field"><label for="agreementDate">Start date</label><input id="agreementDate" name="date" type="date" required></div></div>
    <button class="primary-action" type="submit">Create editable draft</button></form>`;
  if (id === 'bank-application') return `<form class="tool-form" data-action="bank-application">
    <p class="privacy-note">Creates a letter draft only. Submit it directly to your bank after checking its requirements.</p>
    <div class="field"><label for="bankApplicationRequest">Request type</label><select id="bankApplicationRequest" name="request"><option>Cheque book request</option><option>Passbook request</option><option>Update contact details</option><option>Address update request</option><option>Other bank service</option></select></div>
    <div class="form-row"><div class="field"><label for="bankApplicationName">Your name</label><input id="bankApplicationName" name="name" maxlength="100" required></div><div class="field"><label for="bankApplicationLastFour">Account last 4 digits (optional)</label><input id="bankApplicationLastFour" name="lastFour" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" placeholder="1234"></div></div>
    <div class="form-row"><div class="field"><label for="bankApplicationBank">Bank name</label><input id="bankApplicationBank" name="bank" maxlength="100" required></div><div class="field"><label for="bankApplicationBranch">Branch</label><input id="bankApplicationBranch" name="branch" maxlength="100" required></div></div>
    <div class="field"><label for="bankApplicationDetails">Request details</label><textarea id="bankApplicationDetails" name="details" maxlength="800" required></textarea></div>
    <div class="field"><label for="bankApplicationDate">Date</label><input id="bankApplicationDate" name="date" type="date" required></div>
    <button class="primary-action" type="submit">Prepare bank application</button></form>`;
  if (id === 'bank-statement-request') return `<form class="tool-form" data-action="bank-statement-request">
    <p class="privacy-note">This only creates a request letter. Only your bank can issue an authentic account statement. Do not enter your full account number, password, PIN or OTP.</p>
    <div class="form-row"><div class="field"><label for="statementName">Your name</label><input id="statementName" name="name" maxlength="100" required></div><div class="field"><label for="statementLastFour">Account last 4 digits (optional)</label><input id="statementLastFour" name="lastFour" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" placeholder="1234"></div></div>
    <div class="form-row"><div class="field"><label for="statementBank">Bank name</label><input id="statementBank" name="bank" maxlength="100" required></div><div class="field"><label for="statementBranch">Branch</label><input id="statementBranch" name="branch" maxlength="100" required></div></div>
    <div class="form-row"><div class="field"><label for="statementFrom">From</label><input id="statementFrom" name="from" type="date" required></div><div class="field"><label for="statementTo">To</label><input id="statementTo" name="to" type="date" required></div></div>
    <div class="field"><label for="statementDate">Request date</label><input id="statementDate" name="date" type="date" required></div>
    <button class="primary-action" type="submit">Prepare request letter</button></form>`;
  if (id === 'application-maker') return `<form class="tool-form" data-action="application-maker">
    <p class="privacy-note">Creates an editable application draft. Check the recipient's official requirements before submitting it.</p>
    <div class="field"><label for="applicationRecipient">To / office</label><input id="applicationRecipient" name="recipient" maxlength="120" required></div>
    <div class="field"><label for="applicationSubject">Subject</label><input id="applicationSubject" name="subject" maxlength="140" required></div>
    <div class="field"><label for="applicationName">Your name</label><input id="applicationName" name="name" maxlength="100" required></div>
    <div class="field"><label for="applicationDetails">Application details</label><textarea id="applicationDetails" name="details" maxlength="1400" required></textarea></div>
    <div class="form-row"><div class="field"><label for="applicationPlace">Place</label><input id="applicationPlace" name="place" maxlength="70" required></div><div class="field"><label for="applicationDate">Date</label><input id="applicationDate" name="date" type="date" required></div></div>
    <button class="primary-action" type="submit">Create application draft</button></form>`;
  if (id === 'biodata-maker') return `<form class="tool-form" data-action="biodata-maker">
    <p class="privacy-note">This browser-only template does not upload your personal details or use an AI service.</p>
    <div class="field"><label for="biodataName">Full name</label><input id="biodataName" name="name" maxlength="100" required></div>
    <div class="form-row"><div class="field"><label for="biodataBirth">Date of birth (optional)</label><input id="biodataBirth" name="birth" type="date"></div><div class="field"><label for="biodataEducation">Education</label><input id="biodataEducation" name="education" maxlength="140"></div></div>
    <div class="field"><label for="biodataOccupation">Occupation / skills</label><input id="biodataOccupation" name="occupation" maxlength="140"></div>
    <div class="field"><label for="biodataAbout">About / family details (optional)</label><textarea id="biodataAbout" name="about" maxlength="700"></textarea></div>
    <div class="field"><label for="biodataContact">Contact details</label><input id="biodataContact" name="contact" maxlength="140" required></div>
    <button class="primary-action" type="submit">Create biodata draft</button></form>`;
  return '';
}

function getToolForm(id) {
  const moreToolForm = getMoreToolForm(id);
  if (moreToolForm) return moreToolForm;
  if (id === 'smart-ai') return `<form class="tool-form" data-action="ai-assistant">
    <p class="privacy-note ai-privacy-note" ${currentAccountIsOwner ? 'hidden' : ''}>Aapka sawal aur chuni hui image AI provider ko Supabase ke zariye bheje jaate hain; image save nahi hoti. Voice typing browser ke speech service par depend karti hai. ChatGPT app subscription se API access nahi milta. Password, OTP, PIN ya bank/card details na bhejein; jawab verify karein.</p>
    <div class="field"><label for="aiPrompt">Aap kya poochna chahte hain?</label><textarea id="aiPrompt" name="prompt" rows="5" maxlength="2000" placeholder="Jaise: Is document ko samjhao ya Hindi mein application draft karo."></textarea><div class="ai-input-actions"><button class="secondary-action" type="button" id="aiVoiceButton">🎙️ Speak</button><span class="result-note" id="aiVoiceStatus" aria-live="polite">Bolkar sawal likhwa sakte hain.</span></div></div>
    <div class="field"><label for="aiImage">Image upload (optional)</label><input id="aiImage" name="image" type="file" accept="image/jpeg,image/png,image/webp"><p class="result-note">JPG, PNG ya WebP · max 4 MB. AI image ko dekhkar jawab de sakta hai.</p><div id="aiImagePreview" class="ai-image-preview" hidden></div></div>
    <div class="field"><label for="aiLanguage">Jawab ki bhasha</label><select id="aiLanguage" name="language">
      <option value="auto" selected>Sawal ki bhasha</option><option value="hi">Hindi</option><option value="en">English</option>
      <option value="bn">বাংলা</option><option value="gu">ગુજરાતી</option><option value="mr">मराठी</option>
      <option value="pa">ਪੰਜਾਬੀ</option><option value="ta">தமிழ்</option><option value="te">తెలుగు</option>
    </select></div>
    <button class="primary-action" type="submit">AI se poochhein</button></form>`;
  if (previewOnlyToolIds.has(id)) {
    const tool = moreTools.find(item => item.id === id);
    const heading = tool ? tool.name : 'Smart AI Tools';
    return `<form class="tool-form" data-action="upcoming-preview">
      <p class="privacy-note">Browser-only workspace: entered details aapke device par rahengi aur copy/download/print ki ja sakengi.</p>
      <div class="field"><label for="previewTitle">Title / Name</label><input id="previewTitle" name="title" maxlength="120" placeholder="${escapeHtml(heading)}" required></div>
      <div class="field"><label for="previewDetails">Details / Text</label><textarea id="previewDetails" name="details" maxlength="1400" placeholder="Name, mobile number, address, date ya design details likhein." required></textarea></div>
      <div class="form-row">
        <div class="field"><label for="previewDate">Date (optional)</label><input id="previewDate" name="date" type="date"></div>
        <div class="field"><label for="previewPlace">Place (optional)</label><input id="previewPlace" name="place" maxlength="80"></div>
      </div>
      <button class="primary-action" type="submit">Create printable output</button></form>`;
  }
  if (id === 'emi') return `<form class="tool-form" data-action="emi">
    <div class="field"><label for="loanAmount">Loan amount (₹)</label><input id="loanAmount" name="amount" type="number" min="1" step="any" placeholder="e.g. 500000" required></div>
    <div class="form-row"><div class="field"><label for="interestRate">Annual interest (%)</label><input id="interestRate" name="rate" type="number" min="0" step="any" placeholder="e.g. 8.5" required></div><div class="field"><label for="loanYears">Loan period (years)</label><input id="loanYears" name="years" type="number" min="0.1" step="any" placeholder="e.g. 5" required></div></div>
    <button class="primary-action" type="submit">Calculate EMI</button></form>`;
  if (id === 'gst') return `<form class="tool-form" data-action="gst">
    <div class="form-row"><div class="field"><label for="gstAmount">Amount (₹)</label><input id="gstAmount" name="amount" type="number" min="0" step="any" placeholder="e.g. 1000" required></div><div class="field"><label for="gstRate">GST rate (%)</label><select id="gstRate" name="rate"><option value="5">5%</option><option value="12">12%</option><option value="18" selected>18%</option><option value="28">28%</option></select></div></div>
    <div class="field"><label for="gstMode">Calculation</label><select id="gstMode" name="mode"><option value="add">Add GST to amount</option><option value="remove">Remove GST from inclusive amount</option></select></div>
    <button class="primary-action" type="submit">Calculate GST</button></form>`;
  if (id === 'age') return `<form class="tool-form" data-action="age">
    <div class="field"><label for="birthDate">Date of birth</label><input id="birthDate" name="birthDate" type="date" required></div>
    <button class="primary-action" type="submit">Calculate age</button></form>`;
  if (id === 'image') return `<form class="tool-form" data-action="image">
    <div class="upload-area"><p>Choose a photo (JPG, PNG or WebP, up to 25 MB). It stays on this device.</p><input id="imageFile" name="image" type="file" accept="image/jpeg,image/png,image/webp" required><img class="image-preview" id="imagePreview" alt="Selected image preview" hidden></div>
    <div class="form-row"><div class="field"><label for="imageQuality">Quality: <span id="qualityValue">80%</span></label><input id="imageQuality" name="quality" type="range" min="20" max="95" value="80"></div><div class="field"><label for="imageFormat">Output format</label><select id="imageFormat" name="format"><option value="image/jpeg">JPG</option><option value="image/webp">WebP</option><option value="image/png">PNG</option></select></div></div>
    <div class="form-row"><div class="field"><label for="imageMaxSize">Target size (KB)</label><input id="imageMaxSize" name="maxSize" type="number" min="10" max="10240" value="200" required></div><div class="field"><label for="imageMaxDimension">Max dimension (px)</label><input id="imageMaxDimension" name="maxDimension" type="number" min="100" max="8192" value="2400" required></div></div>
    <button class="primary-action" type="submit">Compress image</button></form>`;
  if (id === 'svg-to-png') return `<form class="tool-form" data-action="svg-to-png">
    <div class="upload-area"><p>SVG upload karein (10 MB tak). File sanitize hokar browser mein convert hogi.</p><input name="svg" type="file" accept=".svg,image/svg+xml" required></div>
    <div class="form-row"><div class="field"><label for="svgScale">Output scale</label><select id="svgScale" name="scale"><option value="1">1×</option><option value="2" selected>2×</option><option value="3">3×</option><option value="4">4×</option></select></div><div class="field"><label for="svgBackground">Background</label><select id="svgBackground" name="background"><option value="transparent">Transparent</option><option value="#ffffff">White</option></select></div></div>
    <button class="primary-action" type="submit">Convert to PNG</button></form>`;
  if (id === 'jpg-to-svg') return `<form class="tool-form" data-action="jpg-to-svg">
    <div class="upload-area"><p>JPG/JPEG photo upload karein (25 MB tak).</p><input name="image" type="file" accept="image/jpeg,.jpg,.jpeg" required></div>
    <p class="tool-hint">Yeh photo ko SVG file ke andar embed karta hai. Yeh vector-path tracing nahi hai; photo raster hi rahegi.</p>
    <button class="primary-action" type="submit">Create SVG file</button></form>`;
  if (id === 'photo-maker') return `<form class="tool-form" data-action="photo-maker">
    <div class="upload-area"><p>Choose a clear portrait photo (JPG, PNG or WebP, up to 25 MB). Processing stays on this device.</p><input id="photoFile" name="photo" type="file" accept="image/jpeg,image/png,image/webp" required><canvas class="photo-preview" id="photoPreview" aria-label="Passport photo crop preview" hidden></canvas></div>
    <div class="form-row"><div class="field"><label for="photoPreset">Photo size</label><select id="photoPreset" name="preset"><option value="passport">Passport · 35 × 45 mm</option><option value="square">Square · 2 × 2 in</option></select></div><div class="field"><label for="photoBackground">Sheet background</label><select id="photoBackground" name="background"><option value="#ffffff">White</option><option value="#eaf4ff">Light blue</option><option value="#f0f0f0">Light grey</option></select></div></div>
    <div class="field"><label for="photoZoom">Zoom: <span id="photoZoomValue">100%</span></label><input id="photoZoom" name="zoom" type="range" min="100" max="200" value="100"></div>
    <div class="form-row"><div class="field"><label for="photoHorizontalPosition">Horizontal framing: <span id="photoHorizontalPositionValue">50%</span></label><input id="photoHorizontalPosition" name="horizontalPosition" type="range" min="0" max="100" value="50"></div><div class="field"><label for="photoPosition">Vertical framing: <span id="photoPositionValue">50%</span></label><input id="photoPosition" name="position" type="range" min="0" max="100" value="50"></div></div>
    <button class="primary-action" type="submit">Make 4×6 photo sheet</button><p class="tool-hint">Before printing, check the photo dimensions required by the receiving authority. Print at actual size / 100%.</p></form>`;
  if (id === 'aadhaar-print') return `<form class="tool-form" data-action="aadhaar-print">
    <p class="privacy-note">Select your own front and back images. This tool only arranges them for printing; it does not edit Aadhaar details. Files stay on this device.</p>
    <div class="field"><label for="aadhaarFront">Front side image</label><input id="aadhaarFront" name="front" type="file" accept="image/jpeg,image/png,image/webp" required></div>
    <div class="field"><label for="aadhaarBack">Back side image</label><input id="aadhaarBack" name="back" type="file" accept="image/jpeg,image/png,image/webp" required></div>
    <canvas class="print-preview" id="aadhaarPreview" aria-label="4 by 6 Aadhaar print sheet preview" hidden></canvas>
    <button class="primary-action" type="submit">Create 4×6 print sheet</button></form>`;
  if (id === 'aadhaar-pdf') return `<form class="tool-form" data-action="aadhaar-pdf">
    <p class="privacy-note">PDF aur Aadhaar details browser mein hi process hote hain. PDF renderer/libraries internet se load hoti hain. Output mein document content edit nahi hota.</p>
    <div class="upload-area"><p>Choose an Aadhaar PDF (maximum 25 MB).</p><input id="aadhaarPdfFile" name="file" type="file" accept="application/pdf,.pdf" required></div>
    <div class="field"><label for="aadhaarPdfPassword">PDF password (if required)</label><input id="aadhaarPdfPassword" name="password" type="password" autocomplete="off" spellcheck="false" placeholder="Enter PDF password"></div>
    <p class="privacy-note">Password sirf is PDF ko kholne ke liye use hoga; save nahi hoga. Generated print PDF password-protected nahi hogi.</p>
    <div class="form-row"><div class="field"><label for="aadhaarPdfPaper">Paper size</label><select id="aadhaarPdfPaper" name="paper"><option value="4x6">4×6 inch</option><option value="a4">A4</option></select></div><div class="field"><label for="aadhaarPdfLayout">Layout</label><select id="aadhaarPdfLayout" name="layout"><option value="card">Standard Aadhaar card size</option><option value="reference">Pre-arranged page (like sample)</option><option value="full-page">Fit full PDF page</option></select></div></div>
    <p class="privacy-note">Card-size: alag front/back ke 1–2 PDF pages ek 4×6 sheet par stack honge. Pre-arranged page: front/back ek hi PDF page mein ho to us page ko ek 4×6 sheet par fit karein. Full-page: har PDF page apni selected-size sheet par.</p>
    <button class="primary-action" type="submit">Create print-ready PDF</button></form>`;
  if (id === 'pdf-to-jpg') return `<form class="tool-form" data-action="pdf-to-jpg">
    <p class="privacy-note">PDF renderer internet se load hota hai; aapki file browser mein hi process hoti hai. Ek baar mein zyada se zyada 20 pages convert karein.</p>
    <div class="upload-area"><p>Choose a PDF file.</p><input id="pdfToJpgFile" name="file" type="file" accept="application/pdf,.pdf" required></div>
    <div class="form-row"><div class="field"><label for="pdfJpgStart">First page</label><input id="pdfJpgStart" name="start" type="number" min="1" value="1" required></div><div class="field"><label for="pdfJpgEnd">Last page</label><input id="pdfJpgEnd" name="end" type="number" min="1" value="1" required></div></div>
    <div class="field"><label for="pdfJpgScale">Image resolution</label><select id="pdfJpgScale" name="scale"><option value="1">Standard</option><option value="1.5" selected>High</option><option value="2">Print quality</option></select></div>
    <button class="primary-action" type="submit">Convert pages to JPG</button></form>`;
  if (id === 'image-to-pdf') return `<form class="tool-form" data-action="image-to-pdf">
    <p class="privacy-note">PDF library internet se load hoti hai, lekin images browser mein hi process hoti hain. 20 tak JPG, PNG ya WebP images select karein; har image apne A4 page par hogi.</p>
    <div class="upload-area"><p>Choose one or more images.</p><input id="imageToPdfFiles" name="images" type="file" accept="image/jpeg,image/png,image/webp" multiple required></div>
    <button class="primary-action" type="submit">Create PDF</button></form>`;
  if (id === 'pdf-merge') return `<form class="tool-form" data-action="pdf-merge">
    <p class="privacy-note">Select 2–10 PDFs. Files merge in the order shown by your file picker; maximum combined size is 50 MB.</p>
    <div class="upload-area"><p>Choose PDF files to merge.</p><input id="pdfMergeFiles" name="files" type="file" accept="application/pdf,.pdf" multiple required></div>
    <button class="primary-action" type="submit">Merge PDFs</button></form>`;
  if (id === 'pdf-split') return `<form class="tool-form" data-action="pdf-split">
    <p class="privacy-note">PDF library internet se load hoti hai; document browser mein hi process hota hai. Ek baar mein zyada se zyada 30 pages export karein.</p>
    <div class="upload-area"><p>Choose a PDF file.</p><input id="pdfSplitFile" name="file" type="file" accept="application/pdf,.pdf" required></div>
    <div class="form-row"><div class="field"><label for="pdfSplitStart">First page</label><input id="pdfSplitStart" name="start" type="number" min="1" value="1" required></div><div class="field"><label for="pdfSplitEnd">Last page</label><input id="pdfSplitEnd" name="end" type="number" min="1" value="1" required></div></div>
    <div class="field"><label for="pdfSplitMode">Output</label><select id="pdfSplitMode" name="mode"><option value="range">One PDF for selected range</option><option value="each">Separate PDF for each page</option></select></div>
    <button class="primary-action" type="submit">Split PDF</button></form>`;
  if (id === 'image-cropper') return `<form class="tool-form" data-action="image-cropper">
    <div class="upload-area"><p>Choose a JPG, PNG or WebP image (up to 25 MB). The darkened area outside the crop box will be excluded.</p><input id="cropFile" name="image" type="file" accept="image/jpeg,image/png,image/webp" required><canvas class="photo-preview crop-preview" id="cropPreview" aria-label="Full image with selected crop area" hidden></canvas></div>
    <div class="form-row"><div class="field"><label for="cropLeft">Left: <span id="cropLeftValue">15%</span></label><input id="cropLeft" name="left" type="range" min="0" max="90" value="15"></div><div class="field"><label for="cropTop">Top: <span id="cropTopValue">15%</span></label><input id="cropTop" name="top" type="range" min="0" max="90" value="15"></div></div>
    <div class="form-row"><div class="field"><label for="cropWidth">Width: <span id="cropWidthValue">70%</span></label><input id="cropWidth" name="width" type="range" min="10" max="100" value="70"></div><div class="field"><label for="cropHeight">Height: <span id="cropHeightValue">70%</span></label><input id="cropHeight" name="height" type="range" min="10" max="100" value="70"></div></div>
    <button class="primary-action" type="submit">Crop and download JPG</button><p class="tool-hint">Move Left/Top to reposition the crop; adjust Width/Height to resize it. The shaded part is excluded. Transparent pixels become white in the JPG.</p></form>`;
  if (id === 'photo-name-date') return `<form class="tool-form" data-action="photo-name-date">
    <div class="upload-area"><p>Choose a photo (JPG, PNG or WebP, up to 25 MB). Text will be added in a clear strip at the bottom.</p><input id="photoTextFile" name="photo" type="file" accept="image/jpeg,image/png,image/webp" required></div>
    <div class="field"><label for="photoTextName">Name</label><input id="photoTextName" name="name" type="text" maxlength="60" placeholder="Enter name" required></div>
    <div class="field"><label for="photoTextDate">Date (optional)</label><input id="photoTextDate" name="date" type="date"></div>
    <button class="primary-action" type="submit">Add name and date</button></form>`;
  if (id === 'photo-signature') return `<form class="tool-form" data-action="photo-signature">
    <p class="privacy-note">JPG, PNG or WebP images up to 25 MB each; processing stays on this device.</p>
    <div class="field"><label for="signaturePhoto">Photo</label><input id="signaturePhoto" name="photo" type="file" accept="image/jpeg,image/png,image/webp" required></div>
    <div class="field"><label for="signatureFile">Signature</label><input id="signatureFile" name="signature" type="file" accept="image/jpeg,image/png,image/webp" required></div>
    <div class="field"><label for="signatureLayout">Arrangement</label><select id="signatureLayout" name="layout"><option value="horizontal">Side by side</option><option value="vertical">Photo above signature</option></select></div>
    <button class="primary-action" type="submit">Combine photo and signature</button></form>`;
  if (id === 'word') return `<form class="tool-form" data-action="word">
    <div class="field"><label for="wordText">Your text</label><textarea id="wordText" name="text" placeholder="Yahan apna text type ya paste karein..."></textarea></div>
    <button class="primary-action" type="submit">Count words</button></form>`;
  if (id === 'text') return `<form class="tool-form" data-action="text">
    <div class="field"><label for="convertText">Your text</label><textarea id="convertText" name="text" placeholder="Yahan apna text type ya paste karein..." required></textarea></div>
    <div class="field"><label for="convertMode">Convert to</label><select id="convertMode" name="mode"><option value="upper">UPPERCASE</option><option value="lower">lowercase</option><option value="title">Title Case</option><option value="sentence">Sentence case</option></select></div>
    <div class="action-row"><button class="primary-action" type="submit">Convert text</button><button class="secondary-action" type="button" data-copy>Copy result</button></div></form>`;
  if (id === 'calc') return `<form class="tool-form" data-action="calc">
    <div class="field"><label for="expression">Expression</label><input id="expression" name="expression" type="text" inputmode="decimal" placeholder="e.g. (250 + 150) / 2" required></div>
    <button class="primary-action" type="submit">Calculate</button></form>`;
  return `<form class="tool-form" data-action="date">
    <div class="form-row"><div class="field"><label for="startDate">Start date</label><input id="startDate" name="start" type="date" required></div><div class="field"><label for="endDate">End date</label><input id="endDate" name="end" type="date" required></div></div>
    <button class="primary-action" type="submit">Count days</button></form>`;
}

const toolUsageGuides = new Map([
  ['smart-ai', ['Apna sawal likhein.', 'Jawab ki bhasha chunein ya sawal wali bhasha rehne dein.', 'AI se poochhein; jawab ko verify karein, aur password/OTP/PIN share na karein.']],
  ['emi', ['Loan amount, annual interest rate aur loan period bharein.', 'Calculate EMI dabayein.', 'Monthly EMI, total payment aur interest ko result mein dekhein.']],
  ['gst', ['Amount aur GST rate bharein.', 'GST add karna hai ya included amount se nikalna hai, chunein.', 'Calculate GST dabakar breakdown dekhein.']],
  ['age', ['Date of birth select karein.', 'Calculate age dabayein.', 'Umar years, months aur days mein dekhein.']],
  ['image', ['JPG, PNG ya WebP photo (25 MB tak) choose karein.', 'Target KB, maximum dimensions, quality aur output format set karein.', 'Compress image dabayein; target na mile to result ki note padhein.']],
  ['photo-maker', ['Saaf portrait photo choose karein; preview mein framing check karein.', 'Photo size/background chunein, phir zoom aur horizontal/vertical framing adjust karein.', '4×6 sheet banayein; single photo ya sheet download karein aur print par actual size / 100% select karein.']],
  ['aadhaar-print', ['Front aur back ki alag images choose karein.', '4×6 print sheet banayein.', 'Preview check karke download karein; printer mein 4×6 paper aur actual size select karein.']],
  ['aadhaar-pdf', ['Aadhaar PDF choose karein; zaroorat ho to PDF password enter karein.', 'Paper size aur layout select karein; layout note padhkar sahi option chunein.', 'Print-ready PDF banayein aur download karein. Output PDF password-protected nahi hogi.']],
  ['word', ['Text box mein text type ya paste karein.', 'Count words dabayein.', 'Words, characters aur estimated reading time dekhein.']],
  ['text', ['Text paste karein aur conversion style chunein.', 'Convert text dabayein.', 'Result ko copy karein.']],
  ['pdf-to-jpg', ['PDF choose karein aur first/last page number bharein.', 'Resolution chunein; page range 20 pages tak rakhein.', 'Convert pages to JPG dabayein aur images download karein.']],
  ['image-to-pdf', ['Ek ya kai JPG, PNG ya WebP images choose karein (20 tak).', 'Create PDF dabayein.', 'PDF download karein; har image apne A4 page par aayegi.']],
  ['pdf-merge', ['2–10 PDF files choose karein (total size 50 MB tak).', 'File picker mein desired order set karein.', 'Merge PDFs dabayein aur combined file download karein.']],
  ['pdf-split', ['PDF choose karein aur first/last page number bharein.', 'Ek range PDF ya har page ki alag file chunein; maximum 30 pages.', 'Split PDF dabakar bani file(s) download karein.']],
  ['image-cropper', ['JPG, PNG ya WebP image choose karein; poori photo par crop box dekhein.', 'Left/Top se box move karein; Width/Height se size set karein.', 'Crop and download JPG dabayein. Box ke bahar ka dark hissa output mein nahi aayega.']],
  ['photo-name-date', ['Photo choose karein aur naam type karein.', 'Date optional hai; zaroorat ho to select karein.', 'Add name and date dabayein aur result download karein.']],
  ['photo-signature', ['Photo aur signature ki image choose karein.', 'Side-by-side ya vertical arrangement chunein.', 'Combine photo and signature dabayein; preview check karke download karein.']],
  ['calc', ['Numbers aur +, −, ×, ÷, %, parentheses wale expression type karein.', 'Calculate dabayein.', 'Result dekhein; invalid expression ho to message ke hisaab se sudharein.']],
  ['date', ['Start date aur end date select karein.', 'Count days dabayein.', 'Dono dates ke beech ke din result mein dekhein.']],
  ['whatsapp-qr', ['WhatsApp number country code ke saath, bina + ke likhein (jaise 919876543210).', 'Chahein to pre-filled message add karein.', 'QR banayein, download karein aur share karne se pehle scan karke test karein.']],
  ['csc-billing', ['Service centre, service/item, quantity aur rate bharein.', 'Customer/reference optional hain; applicable tax select karein.', 'Receipt taiyar karke details check karein. Yeh self-prepared receipt hai, official CSC invoice nahi.']],
  ['affidavit-maker', ['Naam, address, subject, statement, place aur date bharein.', 'Editable draft banayein; poora text aur facts review karein.', 'Copy/print/download karein. Sign/notarize karne se pehle legal professional se verify karein.']],
  ['agreement-maker', ['Title, dono parties, terms, place aur date bharein.', 'Editable draft banayein aur har term verify karein.', 'Copy/print/download karein; zaroorat par legal advice lein.']],
  ['bank-application', ['Request type, naam, bank/branch aur details bharein.', 'Date aur optional account ke last 4 digits add karein.', 'Draft banakar review karein; bank ke official process mein submit karein.']],
  ['bank-statement-request', ['Naam, bank/branch aur statement period ki dates bharein.', 'Optional taur par sirf account ke last 4 digits dein; start date end se pehle ho.', 'Request letter banayein. Asli statement sirf bank issue kar sakta hai.']],
  ['application-maker', ['Office/recipient, subject, naam aur application details bharein.', 'Place aur date add karein.', 'Draft banayein, review karein aur copy/print/download karein.']],
  ['biodata-maker', ['Naam aur contact details bharein; baaki profile fields optional hain.', 'Biodata draft banayein.', 'Details check karke copy/print/download karein.']],
]);

function getToolGuide(toolId) {
  const steps = toolUsageGuides.get(toolId) || (previewOnlyToolIds.has(toolId)
    ? ['Title/naam aur details bharein; date/place optional hain.', 'Printable preview banayein, phir text review karke copy/print/download karein.', 'Note: yeh abhi simple text preview hai—full design, scanner ya AI image generation nahi.']
    : ['Zaroori fields bharein aur options chunein.', 'Tool ka button dabakar result banayein.', 'Result check karke copy ya download karein.']);
  return `<details class="tool-guide" open><summary>Kaise use karein?</summary><ol>${steps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol></details>`;
}

function closeModal() {
  releaseDownloadUrls();
  if (imagePreviewUrl) {
    URL.revokeObjectURL(imagePreviewUrl);
    imagePreviewUrl = null;
  }
  if (photoMakerUrl) {
    URL.revokeObjectURL(photoMakerUrl);
    photoMakerUrl = null;
    photoMakerImage = null;
  }
  if (cropperImageUrl) {
    URL.revokeObjectURL(cropperImageUrl);
    cropperImageUrl = null;
    cropperImage = null;
    cropperImageFile = null;
  }
  modal.hidden = true;
  modal.classList.remove('ai-modal-active');
  document.body.style.overflow = '';
  if (lastFocusedElement) lastFocusedElement.focus();
}

function daysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function calculateAge(birthDate, today) {
  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();
  if (days < 0) {
    months -= 1;
    const previousMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    days += daysInMonth(previousMonth.getFullYear(), previousMonth.getMonth());
  }
  if (months < 0) { years -= 1; months += 12; }
  return { years, months, days };
}

function evaluateExpression(expression) {
  const source = expression.replace(/\s+/g, '');
  if (!source || !/^[\d.+\-*/()%]+$/.test(source)) throw new Error('Sirf numbers aur + − × ÷ ( ) operators use karein.');
  const tokens = source.match(/\d*\.?\d+|[()+\-*/%]/g);
  if (!tokens || tokens.join('') !== source) throw new Error('Expression check karke dobara try karein.');
  let position = 0;
  function parseExpression() {
    let value = parseTerm();
    while (tokens[position] === '+' || tokens[position] === '-') {
      const operator = tokens[position++];
      const next = parseTerm();
      value = operator === '+' ? value + next : value - next;
    }
    return value;
  }
  function parseTerm() {
    let value = parseFactor();
    while (['*', '/', '%'].includes(tokens[position])) {
      const operator = tokens[position++];
      const next = parseFactor();
      if ((operator === '/' || operator === '%') && next === 0) throw new Error('Zero se divide nahi kar sakte.');
      value = operator === '*' ? value * next : operator === '/' ? value / next : value % next;
    }
    return value;
  }
  function parseFactor() {
    if (tokens[position] === '+' || tokens[position] === '-') {
      const sign = tokens[position++] === '-' ? -1 : 1;
      return sign * parseFactor();
    }
    if (tokens[position] === '(') {
      position++;
      const value = parseExpression();
      if (tokens[position++] !== ')') throw new Error('Parentheses check karke dobara try karein.');
      return value;
    }
    const token = tokens[position++];
    if (!token || !/^\d*\.?\d+$/.test(token)) throw new Error('Expression check karke dobara try karein.');
    return Number(token);
  }
  const result = parseExpression();
  if (position !== tokens.length || !Number.isFinite(result)) throw new Error('Expression check karke dobara try karein.');
  return result;
}

function titleCase(text) {
  return text.toLocaleLowerCase().replace(/(^|[\s'-])([a-z])/g, (match, separator, letter) => separator + letter.toLocaleUpperCase());
}

async function convertSvgToPng(form) {
  const file = form.elements.svg.files[0];
  if (!file) throw new Error('Pehle SVG file select karein.');
  if (file.size > 10 * 1024 * 1024) throw new Error('SVG file 10 MB se chhoti honi chahiye.');
  const parsed = new DOMParser().parseFromString(await file.text(), 'image/svg+xml');
  if (parsed.querySelector('parsererror') || parsed.documentElement?.localName.toLowerCase() !== 'svg') throw new Error('Valid SVG file select karein.');
  const root = parsed.documentElement;
  root.querySelectorAll('script, foreignObject, iframe, object, embed, audio, video, style').forEach(node => node.remove());
  for (const element of [root, ...root.querySelectorAll('*')]) {
    for (const attribute of [...element.attributes]) {
      const name = attribute.name.toLowerCase(), value = attribute.value.trim();
      if (name.startsWith('on')) element.removeAttribute(attribute.name);
      else if (['href', 'xlink:href'].includes(name) && value && !value.startsWith('#')) element.removeAttribute(attribute.name);
      else if (name === 'style' && /(url\s*\(|expression\s*\(|@import)/i.test(value)) element.removeAttribute(attribute.name);
    }
  }
  let width = Number.parseFloat(root.getAttribute('width')), height = Number.parseFloat(root.getAttribute('height'));
  const viewBox = (root.getAttribute('viewBox') || '').trim().split(/[ ,]+/).map(Number);
  if ((!Number.isFinite(width) || width <= 0) && viewBox.length === 4 && viewBox[2] > 0) width = viewBox[2];
  if ((!Number.isFinite(height) || height <= 0) && viewBox.length === 4 && viewBox[3] > 0) height = viewBox[3];
  width = Math.ceil(width || 512); height = Math.ceil(height || 512);
  const scale = Number(form.elements.scale.value), outWidth = Math.round(width * scale), outHeight = Math.round(height * scale);
  if (outWidth < 1 || outHeight < 1 || outWidth > 8192 || outHeight > 8192) throw new Error('Output dimensions 1 se 8192 px ke beech honi chahiye.');
  root.setAttribute('width', String(width)); root.setAttribute('height', String(height));
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(parsed)], { type: 'image/svg+xml' }));
  try {
    const image = new Image();
    await new Promise((resolve, reject) => { image.onload = resolve; image.onerror = () => reject(new Error('SVG render nahi ho paya.')); image.src = url; });
    const canvas = document.createElement('canvas'); canvas.width = outWidth; canvas.height = outHeight;
    const context = canvas.getContext('2d'); if (!context) throw new Error('Canvas is not available.');
    if (form.elements.background.value !== 'transparent') { context.fillStyle = form.elements.background.value; context.fillRect(0, 0, outWidth, outHeight); }
    context.drawImage(image, 0, 0, outWidth, outHeight);
    const blob = await canvasToBlob(canvas, 'image/png');
    showFormDownloads(form, 'SVG converted to PNG', `${outWidth} × ${outHeight} px · locally processed.`, [{ blob, name: `${file.name.replace(/\.svg$/i, '') || 'converted'}.png`, label: `Download PNG · ${formatBytes(blob.size)}` }]);
  } finally { URL.revokeObjectURL(url); }
}

async function convertJpgToSvg(form) {
  const file = form.elements.image.files[0];
  if (!file || file.type !== 'image/jpeg') throw new Error('JPG/JPEG image select karein.');
  if (file.size > 25 * 1024 * 1024) throw new Error('Image 25 MB se chhoti honi chahiye.');
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader(); reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('JPG file read nahi ho payi.')); reader.readAsDataURL(file);
  });
  const loaded = await loadImage(file);
  try {
    const width = loaded.image.naturalWidth, height = loaded.image.naturalHeight;
    if (!width || !height || width > 20000 || height > 20000) throw new Error('JPG dimensions supported range mein nahi hain.');
    const safeData = String(dataUrl).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    const svg = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><image width="${width}" height="${height}" href="${safeData}" xlink:href="${safeData}" preserveAspectRatio="none"/></svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    showFormDownloads(form, 'JPG wrapped as SVG', `Original photo embedded at ${width} × ${height} px. No vector tracing is performed.`, [{ blob, name: `${file.name.replace(/\.(jpe?g)$/i, '') || 'photo'}.svg`, label: `Download SVG · ${formatBytes(blob.size)}` }]);
  } finally { URL.revokeObjectURL(loaded.url); }
}

async function compressImage(form) {
  const file = form.elements.image.files[0];
  if (!file) throw new Error('Pehle ek image select karein.');
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw new Error('JPG, PNG ya WebP image select karein.');
  const requestedQuality = Number(form.elements.quality.value) / 100;
  const format = form.elements.format.value;
  const targetBytes = Number(form.elements.maxSize.value) * 1024;
  const maxDimension = Number(form.elements.maxDimension.value);
  if (!Number.isFinite(targetBytes) || targetBytes < 10240 || !Number.isFinite(maxDimension) || maxDimension < 100 || maxDimension > 8192) {
    throw new Error('Target size 10–10240 KB aur max dimension 100–8192 px ke beech rakhein.');
  }
  const loaded = await loadImage(file);
  try {
    const image = loaded.image;
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Is browser mein image compression support nahi hai.');
    let scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
    let quality = requestedQuality;
    let blob = null;
    let width = 0;
    let height = 0;
    for (let attempt = 0; attempt < 48; attempt++) {
      width = Math.max(1, Math.round(image.naturalWidth * scale));
      height = Math.max(1, Math.round(image.naturalHeight * scale));
      canvas.width = width;
      canvas.height = height;
      if (format === 'image/jpeg') {
        context.fillStyle = '#fff';
        context.fillRect(0, 0, width, height);
      }
      context.drawImage(image, 0, 0, width, height);
      blob = await canvasToBlob(canvas, format, quality);
      if (blob.size <= targetBytes || (width === 1 && height === 1)) break;
      if (format !== 'image/png' && quality > 0.3) {
        quality = Math.max(0.3, quality - 0.08);
      } else {
        scale *= 0.88;
        quality = requestedQuality;
      }
    }
    if (!blob) throw new Error('Image compress nahi ho payi. Doosra format try karein.');
    const extension = blob.type === 'image/jpeg' ? 'jpg' : blob.type === 'image/webp' ? 'webp' : 'png';
    const savedPercent = file.size > 0 ? Math.max(0, Math.round((1 - blob.size / file.size) * 100)) : 0;
    const sizeMessage = savedPercent >= 0 ? `${savedPercent}% smaller` : `${Math.abs(savedPercent)}% larger`;
    const targetMessage = blob.size <= targetBytes ? `Target met (${form.elements.maxSize.value} KB).` : 'Target could not be reached at the minimum output size.';
    showDownloads('Compressed photo', `${width} × ${height} px · Original ${formatBytes(file.size)} · ${sizeMessage} · ${targetMessage}`, [
      { blob, name: `compressed-photo.${extension}`, label: `Download ${extension.toUpperCase()} · ${formatBytes(blob.size)}` }
    ]);
  } finally {
    URL.revokeObjectURL(loaded.url);
  }
}

function loadImage(file) {
  if (!file || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    return Promise.reject(new Error('JPG, PNG ya WebP image select karein.'));
  }
  if (file.size > 25 * 1024 * 1024) {
    return Promise.reject(new Error('Image 25 MB se chhoti honi chahiye.'));
  }
  const url = URL.createObjectURL(file);
  const image = new Image();
  return new Promise((resolve, reject) => {
    image.onload = () => resolve({ image, url });
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Image load nahi ho payi. Doosri image try karein.'));
    };
    image.src = url;
  });
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (blob) resolve(blob);
      else reject(new Error('Image export nahi ho payi. Doosra format try karein.'));
    }, type, quality);
  });
}

async function addJpegResolution(blob, dpi) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) throw new Error('JPEG print file could not be prepared.');
  if (bytes[2] === 0xff && bytes[3] === 0xe0 && bytes[6] === 0x4a && bytes[7] === 0x46 && bytes[8] === 0x49 && bytes[9] === 0x46) {
    const view = new DataView(bytes.buffer);
    bytes[13] = 1;
    view.setUint16(14, dpi);
    view.setUint16(16, dpi);
    return new Blob([bytes], { type: 'image/jpeg' });
  }
  const app0 = new Uint8Array([0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01, 0x01, 0x01, dpi >> 8, dpi & 0xff, dpi >> 8, dpi & 0xff, 0x00, 0x00]);
  const output = new Uint8Array(bytes.length + app0.length);
  output.set(bytes.subarray(0, 2), 0);
  output.set(app0, 2);
  output.set(bytes.subarray(2), 2 + app0.length);
  return new Blob([output], { type: 'image/jpeg' });
}

function releaseDownloadUrls() {
  modalResult.querySelectorAll('[data-download-url]').forEach(link => URL.revokeObjectURL(link.dataset.downloadUrl));
}

function showDownloads(title, note, files) {
  releaseDownloadUrls();
  modalResult.replaceChildren();
  const heading = document.createElement('span');
  heading.textContent = title;
  const detail = document.createElement('span');
  detail.className = 'result-note';
  detail.textContent = note;
  modalResult.append(heading, detail);
  files.forEach(file => {
    const url = URL.createObjectURL(file.blob);
    const link = document.createElement('a');
    link.className = 'primary-action download-link';
    link.href = url;
    link.download = file.name;
    link.dataset.downloadUrl = url;
    link.textContent = file.label;
    modalResult.append(link);
  });
  modalResult.hidden = false;
}

function showFormDownloads(form, title, note, files) {
  if (!modal.hidden && modalBody.contains(form)) showDownloads(title, note, files);
}

function reportToolError(form, error) {
  if (!modal.hidden && modalBody.contains(form)) {
    setResult(escapeHtml(error instanceof Error ? error.message : String(error)));
  }
}

function runAsyncTool(form, operation) {
  if (form.dataset.processing === 'true') return;
  const button = form.querySelector('button[type="submit"]');
  if (!button) throw new Error('Tool submit button available nahi hai.');
  const label = button.textContent;
  form.dataset.processing = 'true';
  button.disabled = true;
  button.textContent = 'Processing…';
  Promise.resolve().then(operation).catch(error => reportToolError(form, error)).finally(() => {
    form.dataset.processing = 'false';
    if (button.isConnected) {
      button.disabled = false;
      button.textContent = label;
    }
  });
}

function setupAiVoiceAndImageControls() {
  const form = modalBody.querySelector('[data-action="ai-assistant"]');
  if (!form || form.dataset.aiControlsReady === 'true') return;
  form.dataset.aiControlsReady = 'true';
  const prompt = form.querySelector('#aiPrompt');
  const voiceButton = form.querySelector('#aiVoiceButton');
  const voiceStatus = form.querySelector('#aiVoiceStatus');
  const imageInput = form.querySelector('#aiImage');
  const preview = form.querySelector('#aiImagePreview');
  let recognition = null;
  const SpeechApi = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechApi) {
    voiceButton.disabled = true;
    voiceStatus.textContent = 'Is browser mein voice typing supported nahi hai. Chrome ya Edge use karein.';
  } else {
    voiceButton.addEventListener('click', () => {
      if (recognition) { recognition.stop(); return; }
      recognition = new SpeechApi();
      recognition.continuous = false;
      recognition.interimResults = true;
      const lang = form.elements.language.value;
      recognition.lang = ({hi:'hi-IN',en:'en-IN',bn:'bn-IN',gu:'gu-IN',mr:'mr-IN',pa:'pa-IN',ta:'ta-IN',te:'te-IN'})[lang] || 'hi-IN';
      let finalText = '';
      const startingText = prompt.value.trim();
      recognition.onstart = () => { voiceButton.textContent = '⏹ Stop listening'; voiceStatus.textContent = 'Sun raha hoon… ab boliye.'; };
      recognition.onresult = event => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) finalText += transcript;
          else interim += transcript;
        }
        prompt.value = [startingText, finalText, interim].filter(Boolean).join(' ').slice(0, 2000);
      };
      recognition.onerror = event => { voiceStatus.textContent = event.error === 'not-allowed' ? 'Microphone permission allow karein.' : 'Voice typing error: ' + event.error; };
      recognition.onend = () => { recognition = null; voiceButton.textContent = '🎙️ Speak'; if (!voiceStatus.textContent.startsWith('Voice typing error') && !voiceStatus.textContent.startsWith('Microphone')) voiceStatus.textContent = 'Voice input complete. Text check karke AI se poochhein.'; };
      recognition.start();
    });
  }
  imageInput.addEventListener('change', () => {
    const file = imageInput.files && imageInput.files[0];
    preview.replaceChildren();
    if (!file) { preview.hidden = true; return; }
    if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size > 4 * 1024 * 1024) {
      imageInput.value = '';
      preview.hidden = true;
      modalResult.textContent = 'JPG, PNG ya WebP image 4 MB tak upload karein.';
      modalResult.hidden = false;
      return;
    }
    const image = document.createElement('img');
    image.alt = 'Selected image preview';
    image.src = URL.createObjectURL(file);
    image.onload = () => URL.revokeObjectURL(image.src);
    const remove = document.createElement('button');
    remove.type = 'button'; remove.className = 'secondary-action'; remove.textContent = 'Remove image';
    remove.addEventListener('click', () => { imageInput.value = ''; preview.hidden = true; preview.replaceChildren(); });
    preview.append(image, remove);
    preview.hidden = false;
  });
}

async function requestAiAssistant(form) {
  const formData = new FormData(form);
  let prompt = String(formData.get('prompt') || '').trim();
  const language = String(formData.get('language') || 'auto');
  const selectedImage = formData.get('image');
  let imageDataUrl = '';
  if (selectedImage instanceof File && selectedImage.size) {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(selectedImage.type)) throw new Error('Sirf JPG, PNG ya WebP image upload karein.');
    if (selectedImage.size > 4 * 1024 * 1024) throw new Error('Image 4 MB se chhoti honi chahiye.');
    imageDataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Image read nahi ho payi.'));
      reader.readAsDataURL(selectedImage);
    });
  }
  if (!prompt && imageDataUrl) prompt = 'Please analyze this image and explain its contents in the selected language.';
  if (!prompt) throw new Error('Apna sawal likhein ya image upload karein.');

  const auth = window.CSCToolkitAuth;
  const config = window.CSC_TOOLKIT_CONFIG || {};
  if (!auth || typeof auth.getAccessToken !== 'function' || !config.supabaseUrl) {
    throw new Error('AI service abhi configure nahi hai. Site owner ko Supabase function deploy karna hoga.');
  }
  const token = await auth.getAccessToken();
  const endpoint = `${config.supabaseUrl.replace(/\/+$/, '')}/functions/v1/ai-assistant`;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      apikey: config.supabaseAnonKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ prompt, language, image: imageDataUrl || undefined })
  });
  const responseText = await response.text();
  let result;
  try {
    result = responseText ? JSON.parse(responseText) : {};
  } catch {
    throw new Error(`AI service returned an invalid response (${response.status}).`);
  }
  if (!result || typeof result !== 'object' || Array.isArray(result)) {
    throw new Error(`AI service returned an invalid response (${response.status}).`);
  }
  if (!response.ok) {
    throw new Error(typeof result.error === 'string' ? result.error : `AI request failed (${response.status}).`);
  }
  if (typeof result.answer !== 'string' || !result.answer.trim()) {
    throw new Error('AI service did not return an answer. Please try again.');
  }
  const answer = result.answer.trim();
  setDocumentResult('CSC AI Assistant response', answer);
  const note = document.createElement('p');
  note.className = 'result-note';
  note.textContent = 'AI can make mistakes. Check important or official information before using it.';
  modalResult.append(note);

  const saveStatus = document.createElement('p');
  saveStatus.className = 'result-note ai-save-status';
  saveStatus.textContent = 'Chat ko aapke account mein automatically save kiya ja raha hai...';
  modalResult.append(saveStatus);
  try {
    if (typeof auth.saveAiMessage !== 'function') {
      throw new Error('Auto-save feature update nahi hua. Page ko hard refresh karke dobara try karein.');
    }
    await auth.saveAiMessage({ prompt, answer, language });
    saveStatus.textContent = '✓ Chat automatically aapke account mein save ho gayi.';
    saveStatus.classList.add('success');
  } catch (saveError) {
    console.error('AI chat auto-save failed.', saveError);
    saveStatus.textContent = `Chat ka jawab mil gaya, lekin save nahi hua: ${saveError.message || 'Dobara login karke try karein.'}`;
    saveStatus.classList.add('error');
  }
}

function photoDimensions(preset) {
  return preset === 'square'
    ? { width: 600, height: 600 }
    : { width: Math.round(35 * 300 / 25.4), height: Math.round(45 * 300 / 25.4) };
}

function drawPortraitCrop(context, image, x, y, width, height, zoom, horizontalPosition, verticalPosition, background) {
  context.fillStyle = background;
  context.fillRect(x, y, width, height);
  const targetRatio = width / height;
  let cropWidth = image.naturalWidth;
  let cropHeight = image.naturalHeight;
  if (cropWidth / cropHeight > targetRatio) cropWidth = cropHeight * targetRatio;
  else cropHeight = cropWidth / targetRatio;
  cropWidth /= zoom;
  cropHeight /= zoom;
  const cropX = (image.naturalWidth - cropWidth) * horizontalPosition;
  const cropY = (image.naturalHeight - cropHeight) * verticalPosition;
  context.drawImage(image, cropX, cropY, cropWidth, cropHeight, x, y, width, height);
}

function updatePhotoPreview() {
  if (!photoMakerImage) return;
  const form = modalBody.querySelector('[data-action="photo-maker"]');
  if (!form) return;
  const dimensions = photoDimensions(form.elements.preset.value);
  const preview = form.querySelector('#photoPreview');
  preview.width = dimensions.width;
  preview.height = dimensions.height;
  const context = preview.getContext('2d');
  if (!context) return;
  drawPortraitCrop(context, photoMakerImage, 0, 0, dimensions.width, dimensions.height,
    Number(form.elements.zoom.value) / 100,
    Number(form.elements.horizontalPosition.value) / 100,
    Number(form.elements.position.value) / 100,
    form.elements.background.value);
  preview.hidden = false;
}

async function makePhotoSheet(form) {
  if (!photoMakerImage) throw new Error('Pehle portrait photo select karein.');
  const dimensions = photoDimensions(form.elements.preset.value);
  const background = form.elements.background.value;
  const zoom = Number(form.elements.zoom.value) / 100;
  const horizontalPosition = Number(form.elements.horizontalPosition.value) / 100;
  const verticalPosition = Number(form.elements.position.value) / 100;
  const singleCanvas = document.createElement('canvas');
  singleCanvas.width = dimensions.width;
  singleCanvas.height = dimensions.height;
  const singleContext = singleCanvas.getContext('2d');
  if (!singleContext) throw new Error('Photo canvas browser mein available nahi hai.');
  drawPortraitCrop(singleContext, photoMakerImage, 0, 0, dimensions.width, dimensions.height, zoom, horizontalPosition, verticalPosition, background);

  const sheet = document.createElement('canvas');
  sheet.width = 1200;
  sheet.height = 1800;
  const context = sheet.getContext('2d');
  if (!context) throw new Error('Print sheet canvas browser mein available nahi hai.');
  context.fillStyle = background;
  context.fillRect(0, 0, sheet.width, sheet.height);
  const columns = 2;
  const rows = 3;
  const gap = dimensions.width * 2 + 24 <= sheet.width ? 24 : 0;
  const totalWidth = columns * dimensions.width + (columns - 1) * gap;
  const totalHeight = rows * dimensions.height + (rows - 1) * gap;
  const startX = Math.floor((sheet.width - totalWidth) / 2);
  const startY = Math.floor((sheet.height - totalHeight) / 2);
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const x = startX + column * (dimensions.width + gap);
      const y = startY + row * (dimensions.height + gap);
      drawPortraitCrop(context, photoMakerImage, x, y, dimensions.width, dimensions.height, zoom, horizontalPosition, verticalPosition, background);
    }
  }
  const photoBlob = await addJpegResolution(await canvasToBlob(singleCanvas, 'image/jpeg', 0.94), 300);
  const sheetBlob = await addJpegResolution(await canvasToBlob(sheet, 'image/jpeg', 0.94), 300);
  showDownloads('Photo sheet ready', `4 × 6 in · 300 DPI · 6 copies · ${dimensions.width} × ${dimensions.height} px each. Choose 4×6 paper and actual size / 100%.`, [
    { blob: photoBlob, name: 'passport-photo.jpg', label: `Download single photo · ${formatBytes(photoBlob.size)}` },
    { blob: sheetBlob, name: '4x6-photo-sheet.jpg', label: `Download 4×6 sheet · ${formatBytes(sheetBlob.size)}` }
  ]);
}

function drawImageContain(context, image, x, y, width, height) {
  const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  context.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
}

async function makeAadhaarPrintSheet(form) {
  const frontFile = form.elements.front.files[0];
  const backFile = form.elements.back.files[0];
  if (!frontFile || !backFile) throw new Error('Front aur back dono images select karein.');
  const front = await loadImage(frontFile);
  let back = null;
  try {
    back = await loadImage(backFile);
    const sheet = document.createElement('canvas');
    sheet.width = 1200;
    sheet.height = 1800;
    const context = sheet.getContext('2d');
    if (!context) throw new Error('Print sheet canvas browser mein available nahi hai.');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, sheet.width, sheet.height);
    const cardWidth = Math.round(85.6 * 300 / 25.4);
    const cardHeight = Math.round(54 * 300 / 25.4);
    const x = Math.floor((sheet.width - cardWidth) / 2);
    const gap = 90;
    const startY = Math.floor((sheet.height - 2 * cardHeight - gap) / 2);
    [
      { image: front.image, label: 'FRONT SIDE' },
      { image: back.image, label: 'BACK SIDE' }
    ].forEach((side, index) => {
      const y = startY + index * (cardHeight + gap);
      context.fillStyle = '#58647a';
      context.font = 'bold 22px Arial, sans-serif';
      context.textAlign = 'left';
      context.fillText(side.label, x, y - 14);
      context.fillStyle = '#fff';
      context.fillRect(x, y, cardWidth, cardHeight);
      drawImageContain(context, side.image, x + 3, y + 3, cardWidth - 6, cardHeight - 6);
      context.strokeStyle = '#cbd2de';
      context.lineWidth = 2;
      context.strokeRect(x, y, cardWidth, cardHeight);
    });
    const preview = form.querySelector('#aadhaarPreview');
    preview.width = sheet.width;
    preview.height = sheet.height;
    const previewContext = preview.getContext('2d');
    if (!previewContext) throw new Error('Preview canvas browser mein available nahi hai.');
    previewContext.drawImage(sheet, 0, 0);
    preview.hidden = false;
    const blob = await addJpegResolution(await canvasToBlob(sheet, 'image/jpeg', 0.96), 300);
    showDownloads('Aadhaar print sheet ready', '4 × 6 in · 300 DPI · Card images fit to standard card size without changing their content. Choose 4×6 paper and actual size / 100%.', [
      { blob, name: 'aadhaar-front-back-4x6.jpg', label: `Download print sheet · ${formatBytes(blob.size)}` }
    ]);
  } finally {
    URL.revokeObjectURL(front.url);
    if (back) URL.revokeObjectURL(back.url);
  }
}

function getAadhaarPaperSettings(paper) {
  if (paper === 'a4') return { name: 'A4', widthPoints: 595.28, heightPoints: 841.89, widthPixels: 2480, heightPixels: 3508 };
  if (paper === '4x6') return { name: '4x6', widthPoints: 288, heightPoints: 432, widthPixels: 1200, heightPixels: 1800 };
  throw new Error('4×6 ya A4 paper size select karein.');
}

async function renderPdfPageForPrint(pdfPage, maxWidth, maxHeight) {
  const baseViewport = pdfPage.getViewport({ scale: 1 });
  const scale = Math.min(maxWidth / baseViewport.width, maxHeight / baseViewport.height);
  const viewport = pdfPage.getViewport({ scale });
  const width = Math.ceil(viewport.width);
  const height = Math.ceil(viewport.height);
  if (!width || !height || width * height > 9000000) throw new Error('PDF page print ke liye bahut bada hai.');
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  try {
    const context = canvas.getContext('2d');
    if (!context) throw new Error('PDF render karne ke liye canvas available nahi hai.');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, width, height);
    await pdfPage.render({ canvasContext: context, viewport }).promise;
    return { blob: await canvasToBlob(canvas, 'image/jpeg', 0.96), width, height };
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

async function makeAadhaarPdfPrintLayout(form) {
  const file = form.elements.file.files[0];
  validatePdfFile(file);
  const paper = getAadhaarPaperSettings(form.elements.paper.value);
  const layout = form.elements.layout.value;
  if (!['card', 'reference', 'full-page'].includes(layout)) throw new Error('Print layout select karein.');
  if (layout === 'reference' && paper.name !== '4x6') {
    throw new Error('Pre-arranged sample layout ke liye 4×6 paper select karein.');
  }
  const maxPages = layout === 'card' ? 2 : layout === 'reference' ? 1 : 5;
  const [pdfjs, PDFLib] = await Promise.all([loadPdfJs(), loadPdfLib()]);
  const passwordInput = form.elements.namedItem('password');
  const pdfOptions = { data: new Uint8Array(await file.arrayBuffer()) };
  if (passwordInput.value) pdfOptions.password = passwordInput.value;
  const task = pdfjs.getDocument(pdfOptions);
  let sourceDocument = null;
  try {
    try {
      sourceDocument = await task.promise;
    } catch (error) {
      if (error && error.name === 'PasswordException') {
        const passwordRequired = !passwordInput.value
          || (pdfjs.PasswordResponses && error.code === pdfjs.PasswordResponses.NEED_PASSWORD);
        throw new Error(passwordRequired
          ? 'Yeh PDF password-protected hai. Password field mein password enter karke dobara try karein.'
          : 'PDF password galat hai. Sahi password enter karke dobara try karein.');
      }
      throw error;
    }
    if (sourceDocument.numPages > maxPages) {
      const message = layout === 'card'
        ? 'Card-size layout mein front/back ke liye 1 ya 2 PDF pages select karein.'
        : layout === 'reference'
          ? 'Pre-arranged layout ke liye front/back wala ek hi PDF page select karein.'
          : 'Full-page layout mein maximum 5 PDF pages process ho sakte hain.';
      throw new Error(message);
    }
    const cardWidthPixels = Math.round(85.6 / 25.4 * 300);
    const cardHeightPixels = Math.round(54 / 25.4 * 300);
    const renderWidth = layout === 'card' ? cardWidthPixels : paper.widthPixels;
    const renderHeight = layout === 'card' ? cardHeightPixels : paper.heightPixels;
    const renderedPages = [];
    for (let pageNumber = 1; pageNumber <= sourceDocument.numPages; pageNumber++) {
      const pdfPage = await sourceDocument.getPage(pageNumber);
      try {
        renderedPages.push(await renderPdfPageForPrint(pdfPage, renderWidth, renderHeight));
      } finally {
        pdfPage.cleanup();
      }
    }

    const outputDocument = await PDFLib.PDFDocument.create();
    const cardWidthPoints = 85.6 / 25.4 * 72;
    const cardHeightPoints = 54 / 25.4 * 72;
    const gapPoints = 10;
    const outputPageCount = layout === 'card' || layout === 'reference' ? 1 : renderedPages.length;
    for (let pageIndex = 0; pageIndex < outputPageCount; pageIndex++) {
      const page = outputDocument.addPage([paper.widthPoints, paper.heightPoints]);
      const firstSourcePage = layout === 'card' || layout === 'reference' ? 0 : pageIndex;
      const lastSourcePage = layout === 'card' ? renderedPages.length : firstSourcePage + 1;
      for (let index = firstSourcePage; index < lastSourcePage; index++) {
        const rendered = renderedPages[index];
        const image = await outputDocument.embedJpg(await rendered.blob.arrayBuffer());
        const frame = layout === 'card'
          ? { width: cardWidthPoints, height: cardHeightPoints }
          : { width: paper.widthPoints - 24, height: paper.heightPoints - 24 };
        const scale = Math.min(frame.width / image.width, frame.height / image.height);
        const width = image.width * scale;
        const height = image.height * scale;
        const cardY = (paper.heightPoints - (renderedPages.length * cardHeightPoints + (renderedPages.length - 1) * gapPoints)) / 2
          + (renderedPages.length - index - 1) * (cardHeightPoints + gapPoints);
        const y = layout === 'card'
          ? cardY + (cardHeightPoints - height) / 2
          : (paper.heightPoints - height) / 2;
        page.drawImage(image, {
          x: (paper.widthPoints - width) / 2,
          y,
          width,
          height
        });
        if (layout === 'card') {
          page.drawRectangle({
            x: (paper.widthPoints - cardWidthPoints) / 2,
            y: cardY,
            width: cardWidthPoints,
            height: cardHeightPoints,
            borderColor: PDFLib.rgb(0.78, 0.81, 0.86),
            borderWidth: 0.5
          });
        }
      }
    }

    const bytes = await outputDocument.save();
    const output = new Blob([bytes], { type: 'application/pdf' });
    const baseName = file.name.replace(/\.pdf$/i, '').replace(/[^a-z0-9_-]+/gi, '-') || 'aadhaar';
    const suffix = paper.name.toLocaleLowerCase().replace(/[^a-z0-9]+/g, '-');
    const note = layout === 'card'
      ? `${paper.name} paper · standard 85.6 × 54 mm card size · up to 2 sides on one sheet. Print at actual size / 100%.`
      : layout === 'reference'
        ? '4×6 paper · the pre-arranged front/back page is fitted to one sheet without cropping. Print at actual size / 100%.'
        : `${renderedPages.length} page(s) · each source page on a separate ${paper.name} sheet · content fitted without cropping. Print at actual size / 100%.`;
    showDownloads('Aadhaar PDF layout ready', `${note} PDF content is rendered as images; source PDF remains unchanged.`, [
      { blob: output, name: `${baseName}-${suffix}-print.pdf`, label: `Download ${paper.name} print PDF · ${formatBytes(output.size)}` }
    ]);
  } finally {
    passwordInput.value = '';
    await task.destroy();
  }
}

function validatePdfFile(file) {
  if (!file || (file.type !== 'application/pdf' && !/\.pdf$/i.test(file.name))) {
    throw new Error('Valid PDF file select karein.');
  }
  if (file.size > 25 * 1024 * 1024) throw new Error('PDF file 25 MB se chhoti honi chahiye.');
}

function validatePdfFiles(files, minimum, maximum) {
  if (files.length < minimum || files.length > maximum) {
    throw new Error(`${minimum} se ${maximum} PDF files select karein.`);
  }
  files.forEach(validatePdfFile);
  if (files.reduce((total, file) => total + file.size, 0) > 50 * 1024 * 1024) {
    throw new Error('Selected PDFs ka combined size 50 MB se zyada hai.');
  }
}

function pdfBlob(bytes) {
  return new Blob([bytes], { type: 'application/pdf' });
}

async function convertPdfToJpg(form) {
  const file = form.elements.file.files[0];
  validatePdfFile(file);
  const start = Number(form.elements.start.value);
  const end = Number(form.elements.end.value);
  const scale = Number(form.elements.scale.value);
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end < start || end - start >= 20) {
    throw new Error('Page range sahi enter karein. Ek baar mein zyada se zyada 20 pages convert ho sakte hain.');
  }
  const pdfjs = await loadPdfJs();
  const task = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) });
  let documentProxy = null;
  try {
    documentProxy = await task.promise;
    if (end > documentProxy.numPages) throw new Error(`PDF mein sirf ${documentProxy.numPages} ${documentProxy.numPages === 1 ? 'page' : 'pages'} hain.`);
    const baseName = file.name.replace(/\.pdf$/i, '').replace(/[^a-z0-9_-]+/gi, '-') || 'document';
    const downloads = [];
    for (let pageNumber = start; pageNumber <= end; pageNumber++) {
      const page = await documentProxy.getPage(pageNumber);
      const viewport = page.getViewport({ scale });
      if (viewport.width * viewport.height > 16000000) {
        throw new Error('Page bahut bada hai. Kam resolution select karke dobara try karein.');
      }
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      const context = canvas.getContext('2d');
      if (!context) throw new Error('JPG conversion ke liye canvas available nahi hai.');
      context.fillStyle = '#fff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: context, viewport }).promise;
      const blob = await canvasToBlob(canvas, 'image/jpeg', 0.92);
      downloads.push({
        blob,
        name: `${baseName}-page-${String(pageNumber).padStart(3, '0')}.jpg`,
        label: `Download page ${pageNumber} · ${formatBytes(blob.size)}`
      });
      page.cleanup();
      canvas.width = 0;
      canvas.height = 0;
    }
    showFormDownloads(form, 'JPG images ready', `${downloads.length} page${downloads.length === 1 ? '' : 's'} converted from ${file.name}.`, downloads);
  } finally {
    await task.destroy();
  }
}

async function embedImageInPdf(pdfDocument, file) {
  const loaded = await loadImage(file);
  try {
    const scale = Math.min(1, 3500 / Math.max(loaded.image.naturalWidth, loaded.image.naturalHeight));
    if (scale === 1 && file.type === 'image/jpeg') {
      return pdfDocument.embedJpg(new Uint8Array(await file.arrayBuffer()));
    }
    if (scale === 1 && file.type === 'image/png') {
      return pdfDocument.embedPng(new Uint8Array(await file.arrayBuffer()));
    }
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(loaded.image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(loaded.image.naturalHeight * scale));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Image conversion ke liye canvas available nahi hai.');
    if (file.type !== 'image/png') {
      context.fillStyle = '#fff';
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    context.drawImage(loaded.image, 0, 0, canvas.width, canvas.height);
    const format = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
    const imageBlob = await canvasToBlob(canvas, format, 0.92);
    const bytes = new Uint8Array(await imageBlob.arrayBuffer());
    return format === 'image/png' ? pdfDocument.embedPng(bytes) : pdfDocument.embedJpg(bytes);
  } finally {
    URL.revokeObjectURL(loaded.url);
  }
}

async function convertImagesToPdf(form) {
  const files = Array.from(form.elements.images.files);
  if (files.length < 1 || files.length > 20) throw new Error('1 se 20 images select karein.');
  if (files.some(file => !['image/jpeg', 'image/png', 'image/webp'].includes(file.type))) {
    throw new Error('JPG, PNG ya WebP images hi select karein.');
  }
  if (files.some(file => file.size > 25 * 1024 * 1024) || files.reduce((total, file) => total + file.size, 0) > 50 * 1024 * 1024) {
    throw new Error('Har image 25 MB se chhoti aur total selection 50 MB se kam honi chahiye.');
  }
  const { PDFDocument } = await loadPdfLib();
  const pdf = await PDFDocument.create();
  const margin = 28;
  for (const file of files) {
    const image = await embedImageInPdf(pdf, file);
    const landscape = image.width > image.height;
    const pageWidth = landscape ? 841.89 : 595.28;
    const pageHeight = landscape ? 595.28 : 841.89;
    const scale = Math.min((pageWidth - margin * 2) / image.width, (pageHeight - margin * 2) / image.height);
    const width = image.width * scale;
    const height = image.height * scale;
    const page = pdf.addPage([pageWidth, pageHeight]);
    page.drawImage(image, { x: (pageWidth - width) / 2, y: (pageHeight - height) / 2, width, height });
  }
  const bytes = await pdf.save();
  showFormDownloads(form, 'PDF created', `${files.length} image${files.length === 1 ? '' : 's'} placed on A4 pages.`, [
    { blob: pdfBlob(bytes), name: 'images-to-pdf.pdf', label: `Download PDF · ${formatBytes(bytes.length)}` }
  ]);
}

async function mergePdfs(form) {
  const files = Array.from(form.elements.files.files);
  validatePdfFiles(files, 2, 10);
  const { PDFDocument } = await loadPdfLib();
  const merged = await PDFDocument.create();
  let pageCount = 0;
  for (const file of files) {
    const source = await PDFDocument.load(await file.arrayBuffer());
    const pages = await merged.copyPages(source, source.getPageIndices());
    pages.forEach(page => merged.addPage(page));
    pageCount += pages.length;
  }
  const bytes = await merged.save();
  showFormDownloads(form, 'PDFs merged', `${files.length} files · ${pageCount} pages · original file order preserved.`, [
    { blob: pdfBlob(bytes), name: 'merged-document.pdf', label: `Download merged PDF · ${formatBytes(bytes.length)}` }
  ]);
}

async function splitPdf(form) {
  const file = form.elements.file.files[0];
  validatePdfFile(file);
  const start = Number(form.elements.start.value);
  const end = Number(form.elements.end.value);
  const mode = form.elements.mode.value;
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end < start || end - start >= 30) {
    throw new Error('Page range sahi enter karein. Ek baar mein zyada se zyada 30 pages export ho sakte hain.');
  }
  const { PDFDocument } = await loadPdfLib();
  const source = await PDFDocument.load(await file.arrayBuffer());
  if (end > source.getPageCount()) throw new Error(`PDF mein sirf ${source.getPageCount()} ${source.getPageCount() === 1 ? 'page' : 'pages'} hain.`);
  const baseName = file.name.replace(/\.pdf$/i, '').replace(/[^a-z0-9_-]+/gi, '-') || 'document';
  const downloads = [];
  if (mode === 'each') {
    for (let pageNumber = start; pageNumber <= end; pageNumber++) {
      const output = await PDFDocument.create();
      const pages = await output.copyPages(source, [pageNumber - 1]);
      output.addPage(pages[0]);
      const bytes = await output.save();
      downloads.push({
        blob: pdfBlob(bytes),
        name: `${baseName}-page-${String(pageNumber).padStart(3, '0')}.pdf`,
        label: `Download page ${pageNumber} · ${formatBytes(bytes.length)}`
      });
    }
  } else {
    const output = await PDFDocument.create();
    const pages = await output.copyPages(source, Array.from({ length: end - start + 1 }, (_, index) => start - 1 + index));
    pages.forEach(page => output.addPage(page));
    const bytes = await output.save();
    downloads.push({
      blob: pdfBlob(bytes),
      name: `${baseName}-pages-${start}-${end}.pdf`,
      label: `Download pages ${start}–${end} · ${formatBytes(bytes.length)}`
    });
  }
  showFormDownloads(form, 'PDF split complete', `${downloads.length} file${downloads.length === 1 ? '' : 's'} created from pages ${start}–${end}.`, downloads);
}

function cropSelection(image, form) {
  const left = Number(form.elements.left.value);
  const top = Number(form.elements.top.value);
  const width = Math.min(Number(form.elements.width.value), 100 - left);
  const height = Math.min(Number(form.elements.height.value), 100 - top);
  return {
    x: image.naturalWidth * left / 100,
    y: image.naturalHeight * top / 100,
    width: image.naturalWidth * width / 100,
    height: image.naturalHeight * height / 100,
    widthPercent: width,
    heightPercent: height
  };
}

function updateCropperPreview() {
  const form = modalBody.querySelector('[data-action="image-cropper"]');
  if (!form) return;
  const maxWidth = 100 - Number(form.elements.left.value);
  const maxHeight = 100 - Number(form.elements.top.value);
  form.elements.width.max = String(maxWidth);
  form.elements.height.max = String(maxHeight);
  if (Number(form.elements.width.value) > maxWidth) form.elements.width.value = String(maxWidth);
  if (Number(form.elements.height.value) > maxHeight) form.elements.height.value = String(maxHeight);
  ['left', 'top', 'width', 'height'].forEach(name => {
    const label = form.querySelector(`#crop${name[0].toUpperCase()}${name.slice(1)}Value`);
    if (label) label.textContent = `${form.elements[name].value}%`;
  });
  if (!cropperImage) return;
  const crop = cropSelection(cropperImage, form);
  const preview = form.querySelector('#cropPreview');
  const scale = Math.min(1, 640 / cropperImage.naturalWidth, 420 / cropperImage.naturalHeight);
  preview.width = Math.max(1, Math.round(cropperImage.naturalWidth * scale));
  preview.height = Math.max(1, Math.round(cropperImage.naturalHeight * scale));
  const context = preview.getContext('2d');
  if (!context) return;
  context.drawImage(cropperImage, 0, 0, preview.width, preview.height);
  const left = crop.x * scale;
  const top = crop.y * scale;
  const width = crop.width * scale;
  const height = crop.height * scale;
  context.fillStyle = 'rgba(12, 18, 32, .56)';
  context.fillRect(0, 0, preview.width, top);
  context.fillRect(0, top, left, height);
  context.fillRect(left + width, top, preview.width - left - width, height);
  context.fillRect(0, top + height, preview.width, preview.height - top - height);
  context.save();
  context.strokeStyle = '#fff';
  context.lineWidth = Math.max(2, 2 / scale);
  context.strokeRect(left, top, width, height);
  context.restore();
  preview.hidden = false;
}

async function cropImage(form) {
  const file = form.elements.image.files[0];
  if (!file) throw new Error('Pehle image select karein.');
  if (file.size > 25 * 1024 * 1024) throw new Error('Image 25 MB se chhoti honi chahiye.');
  const loaded = cropperImageFile === file && cropperImage
    ? null
    : await loadImage(file);
  const image = loaded ? loaded.image : cropperImage;
  try {
    const crop = cropSelection(image, form);
    const scale = Math.min(1, 4096 / Math.max(crop.width, crop.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(crop.width * scale));
    canvas.height = Math.max(1, Math.round(crop.height * scale));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Image crop karne ke liye canvas available nahi hai.');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, canvas.width, canvas.height);
    const blob = await canvasToBlob(canvas, 'image/jpeg', 0.94);
    showFormDownloads(form, 'Crop ready', `${canvas.width} × ${canvas.height} px · JPG`, [
      { blob, name: 'cropped-image.jpg', label: `Download cropped JPG · ${formatBytes(blob.size)}` }
    ]);
  } finally {
    if (loaded) URL.revokeObjectURL(loaded.url);
  }
}

async function addNameDateToPhoto(form) {
  const file = form.elements.photo.files[0];
  const name = form.elements.name.value.trim();
  if (!file || !name) throw new Error('Photo aur naam dono select/enter karein.');
  if (file.size > 25 * 1024 * 1024) throw new Error('Photo 25 MB se chhoti honi chahiye.');
  const loaded = await loadImage(file);
  try {
    const scale = Math.min(1, 4096 / Math.max(loaded.image.naturalWidth, loaded.image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(loaded.image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(loaded.image.naturalHeight * scale));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Photo par text lagane ke liye canvas available nahi hai.');
    context.drawImage(loaded.image, 0, 0, canvas.width, canvas.height);
    const stripHeight = Math.max(44, Math.round(canvas.height * 0.14));
    context.fillStyle = 'rgba(20, 27, 45, .78)';
    context.fillRect(0, canvas.height - stripHeight, canvas.width, stripHeight);
    const dateValue = form.elements.date.value;
    const dateText = dateValue ? new Date(`${dateValue}T00:00:00`).toLocaleDateString('en-IN') : '';
    const fontSize = Math.max(14, Math.round(stripHeight * (dateText ? 0.29 : 0.42)));
    context.fillStyle = '#fff';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.font = `600 ${fontSize}px Arial, sans-serif`;
    let displayName = name;
    while (displayName.length > 1 && context.measureText(displayName).width > canvas.width - 24) {
      displayName = `${displayName.slice(0, -2)}…`;
    }
    context.fillText(displayName, canvas.width / 2, canvas.height - stripHeight * (dateText ? 0.66 : 0.5));
    if (dateText) {
      context.font = `400 ${Math.max(12, Math.round(fontSize * 0.72))}px Arial, sans-serif`;
      context.fillText(dateText, canvas.width / 2, canvas.height - stripHeight * 0.25);
    }
    const blob = await canvasToBlob(canvas, 'image/jpeg', 0.94);
    showFormDownloads(form, 'Photo ready', `${canvas.width} × ${canvas.height} px · name${dateText ? ' and date' : ''} added at bottom.`, [
      { blob, name: 'photo-with-name-date.jpg', label: `Download photo · ${formatBytes(blob.size)}` }
    ]);
  } finally {
    URL.revokeObjectURL(loaded.url);
  }
}

async function combinePhotoAndSignature(form) {
  const photoFile = form.elements.photo.files[0];
  const signatureFile = form.elements.signature.files[0];
  if (!photoFile || !signatureFile) throw new Error('Photo aur signature dono select karein.');
  if (photoFile.size > 25 * 1024 * 1024 || signatureFile.size > 25 * 1024 * 1024) {
    throw new Error('Har image 25 MB se chhoti honi chahiye.');
  }
  const photo = await loadImage(photoFile);
  let signature = null;
  try {
    signature = await loadImage(signatureFile);
    const canvas = document.createElement('canvas');
    const horizontal = form.elements.layout.value === 'horizontal';
    canvas.width = horizontal ? 1200 : 900;
    canvas.height = horizontal ? 600 : 1350;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Photo aur signature jodne ke liye canvas available nahi hai.');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    if (horizontal) {
      drawImageContain(context, photo.image, 30, 30, 480, 540);
      drawImageContain(context, signature.image, 550, 170, 620, 260);
    } else {
      drawImageContain(context, photo.image, 80, 40, 740, 900);
      drawImageContain(context, signature.image, 100, 1010, 700, 270);
    }
    const blob = await canvasToBlob(canvas, 'image/jpeg', 0.94);
    showFormDownloads(form, 'Photo and signature combined', `${horizontal ? 'Side by side' : 'Photo above signature'} · ${canvas.width} × ${canvas.height} px.`, [
      { blob, name: 'photo-signature.jpg', label: `Download combined JPG · ${formatBytes(blob.size)}` }
    ]);
  } finally {
    URL.revokeObjectURL(photo.url);
    if (signature) URL.revokeObjectURL(signature.url);
  }
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} bytes`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function handleToolSubmit(event) {
  const form = event.target.closest('.tool-form');
  if (!form) return;
  event.preventDefault();
  const data = new FormData(form);
  const action = form.dataset.action;
  try {
    if (action === 'whatsapp-qr') {
      runAsyncTool(form, () => generateWhatsAppQr(form));
    } else if (action === 'csc-billing') {
      const read = key => String(data.get(key) || '').trim();
      const quantity = Number(data.get('quantity'));
      const rate = Number(data.get('rate'));
      const taxRate = Number(data.get('tax')) / 100;
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 999 || !Number.isFinite(rate) || rate < 0) throw new Error('Quantity aur rate sahi enter karein.');
      const subtotal = quantity * rate;
      const tax = subtotal * taxRate;
      const total = subtotal + tax;
      const date = new Date().toLocaleDateString('en-IN');
      const text = `${read('business')}\nSELF-PREPARED SERVICE RECEIPT — NOT AN OFFICIAL CSC/GOVERNMENT INVOICE\n\nDate: ${date}${read('reference') ? `\nReference: ${read('reference')}` : ''}\nCustomer: ${read('customer') || 'Walk-in customer'}\n\nService: ${read('service')}\nQuantity: ${quantity}\nRate: ${formattedCurrency(rate)}\nSubtotal: ${formattedCurrency(subtotal)}\nTax (${Number(data.get('tax'))}%): ${formattedCurrency(tax)}\nTOTAL: ${formattedCurrency(total)}\n\nThis receipt is prepared by the service provider and is not an official CSC or government document.`;
      setDocumentResult('Service receipt draft', text);
    } else if (action === 'affidavit-maker') {
      const read = key => String(data.get(key) || '').trim();
      const text = `AFFIDAVIT / DECLARATION — EDITABLE DRAFT ONLY\n\nI, ${read('name')}, residing at ${read('address')}, provide the following declaration for review:\n\nSubject: ${read('subject')}\n\n${read('statement')}\n\nI confirm that I will review this draft and verify the information before using it. This template is not legal advice and has not been notarized.\n\nPlace: ${read('place')}\nDate: ${read('date')}\n\nSignature / thumb impression: ____________________\nNotary / authorized official (if required): ____________________`;
      setDocumentResult('Affidavit draft', text);
    } else if (action === 'agreement-maker') {
      const read = key => String(data.get(key) || '').trim();
      const text = `${read('title').toLocaleUpperCase()} — EDITABLE DRAFT ONLY\n\nThis draft is between:\n\nFirst party: ${read('partyOne')}\nSecond party: ${read('partyTwo')}\n\nTerms and conditions:\n${read('terms')}\n\nEffective date: ${read('date')}\nPlace: ${read('place')}\n\nBoth parties should review the terms and seek qualified legal advice where needed. This draft is not legal advice and does not by itself verify either party's identity.\n\nFirst party signature: ____________________\nSecond party signature: ____________________`;
      setDocumentResult('Agreement draft', text);
    } else if (action === 'bank-application') {
      const read = key => String(data.get(key) || '').trim();
      const lastFour = read('lastFour');
      const text = `To,\nThe Branch Manager\n${read('bank')}\n${read('branch')}\n\nSubject: ${read('request')}\n\nRespected Sir/Madam,\n\nI, ${read('name')}, request your assistance with the above-mentioned banking service. ${read('details')}${lastFour ? `\n\nAccount ending in: ${lastFour}` : ''}\n\nPlease let me know if any additional documents or verification are required. I will complete the bank's official process as instructed.\n\nThank you.\n\nYours faithfully,\n${read('name')}\nDate: ${read('date')}`;
      setDocumentResult('Bank application draft', text);
    } else if (action === 'bank-statement-request') {
      const read = key => String(data.get(key) || '').trim();
      if (read('from') > read('to')) throw new Error('Statement period ki start date, end date se pehle honi chahiye.');
      const lastFour = read('lastFour');
      const text = `To,\nThe Branch Manager\n${read('bank')}\n${read('branch')}\n\nSubject: Request for an official bank account statement\n\nRespected Sir/Madam,\n\nI, ${read('name')}, request an official account statement for the period ${read('from')} to ${read('to')}.${lastFour ? ` My account ends in ${lastFour}.` : ''}\n\nPlease provide the statement through your approved channel after completing any identity checks required by the bank. This letter is only a request; the bank must issue the authentic statement.\n\nThank you.\n\nYours faithfully,\n${read('name')}\nDate: ${read('date')}`;
      setDocumentResult('Bank statement request letter', text);
    } else if (action === 'application-maker') {
      const read = key => String(data.get(key) || '').trim();
      const text = `To,\n${read('recipient')}\n\nSubject: ${read('subject')}\n\nRespected Sir/Madam,\n\nI, ${read('name')}, would like to submit the following application:\n\n${read('details')}\n\nI request you to kindly review my application and guide me regarding any further requirements.\n\nThank you.\n\nYours faithfully,\n${read('name')}\nPlace: ${read('place')}\nDate: ${read('date')}`;
      setDocumentResult('Application letter draft', text);
    } else if (action === 'biodata-maker') {
      const read = key => String(data.get(key) || '').trim();
      const text = `BIODATA\n\nName: ${read('name')}${read('birth') ? `\nDate of birth: ${read('birth')}` : ''}${read('education') ? `\nEducation: ${read('education')}` : ''}${read('occupation') ? `\nOccupation / skills: ${read('occupation')}` : ''}${read('about') ? `\n\nAbout / family details:\n${read('about')}` : ''}\n\nContact: ${read('contact')}\n\nPlease review all details before sharing this biodata.`;
      setDocumentResult('Biodata draft', text);
    } else if (action === 'ai-assistant') {
      runAsyncTool(form, () => requestAiAssistant(form));
      } else if (action === 'upcoming-preview') {
        const title = String(data.get('title') || '').trim();
        const details = String(data.get('details') || '').trim();
        const date = String(data.get('date') || '').trim();
        const place = String(data.get('place') || '').trim();
        const text = `${title}\n\n${details}${date ? `\n\nDate: ${date}` : ''}${place ? `\nPlace: ${place}` : ''}\n\nCreated with CSC Toolkit`;
        setDocumentResult(title, text);
    } else if (action === 'emi') {
      const principal = Number(data.get('amount'));
      const rate = Number(data.get('rate')) / 1200;
      const months = Number(data.get('years')) * 12;
      const emi = rate === 0 ? principal / months : principal * rate * (1 + rate) ** months / ((1 + rate) ** months - 1);
      if (![principal, rate, months, emi].every(Number.isFinite) || principal <= 0 || months <= 0 || rate < 0) throw new Error('Amount, interest aur loan period sahi enter karein.');
      setResult(`<span>Aapki monthly EMI</span><span class="result-value">${formattedCurrency(emi)}</span><span class="result-note">Total payment: ${formattedCurrency(emi * months)} · Total interest: ${formattedCurrency(emi * months - principal)}</span>`);
    } else if (action === 'gst') {
      const amount = Number(data.get('amount'));
      const rate = Number(data.get('rate')) / 100;
      if (!Number.isFinite(amount) || amount < 0) throw new Error('Valid amount enter karein.');
      if (data.get('mode') === 'add') {
        const tax = amount * rate;
        setResult(`<span>GST amount</span><span class="result-value">${formattedCurrency(tax)}</span><span class="result-note">Amount: ${formattedCurrency(amount)} · Total with GST: ${formattedCurrency(amount + tax)}</span>`);
      } else {
        const base = amount / (1 + rate);
        setResult(`<span>GST included in amount</span><span class="result-value">${formattedCurrency(amount - base)}</span><span class="result-note">Original amount before GST: ${formattedCurrency(base)}</span>`);
      }
    } else if (action === 'age') {
      const birth = new Date(`${data.get('birthDate')}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (Number.isNaN(birth.getTime()) || birth > today) throw new Error('Aaj ki date ya usse pehle ki valid date select karein.');
      const age = calculateAge(birth, today);
      setResult(`<span>Aapki umar</span><span class="result-value">${age.years} years</span><span class="result-note">${age.months} months aur ${age.days} days</span>`);
    } else if (action === 'image') {
      runAsyncTool(form, () => compressImage(form));
    } else if (action === 'svg-to-png') {
      runAsyncTool(form, () => convertSvgToPng(form));
    } else if (action === 'jpg-to-svg') {
      runAsyncTool(form, () => convertJpgToSvg(form));
    } else if (action === 'photo-maker') {
      runAsyncTool(form, () => makePhotoSheet(form));
    } else if (action === 'aadhaar-print') {
      runAsyncTool(form, () => makeAadhaarPrintSheet(form));
    } else if (action === 'aadhaar-pdf') {
      runAsyncTool(form, () => makeAadhaarPdfPrintLayout(form));
    } else if (action === 'pdf-to-jpg') {
      runAsyncTool(form, () => convertPdfToJpg(form));
    } else if (action === 'image-to-pdf') {
      runAsyncTool(form, () => convertImagesToPdf(form));
    } else if (action === 'pdf-merge') {
      runAsyncTool(form, () => mergePdfs(form));
    } else if (action === 'pdf-split') {
      runAsyncTool(form, () => splitPdf(form));
    } else if (action === 'image-cropper') {
      runAsyncTool(form, () => cropImage(form));
    } else if (action === 'photo-name-date') {
      runAsyncTool(form, () => addNameDateToPhoto(form));
    } else if (action === 'photo-signature') {
      runAsyncTool(form, () => combinePhotoAndSignature(form));
    } else if (action === 'word') {
      const text = data.get('text').trim();
      const words = text ? text.split(/\s+/u).length : 0;
      const chars = data.get('text').length;
      const readingTime = words === 0 ? 0 : Math.max(1, Math.ceil(words / 200));
      setResult(`<span>Text summary</span><span class="result-value">${words} words</span><span class="result-note">${chars} characters · ~${readingTime} min read</span>`);
    } else if (action === 'text') {
      const text = data.get('text');
      const mode = data.get('mode');
      let output = text;
      if (mode === 'upper') output = text.toLocaleUpperCase();
      if (mode === 'lower') output = text.toLocaleLowerCase();
      if (mode === 'title') output = titleCase(text);
      if (mode === 'sentence') output = text.toLocaleLowerCase().replace(/(^\s*[a-z]|[.!?]\s+[a-z])/g, match => match.toLocaleUpperCase());
      modalResult.innerHTML = `<span>Converted text</span><textarea class="field-output" aria-label="Converted text" readonly style="width:100%;min-height:84px;margin-top:8px;padding:9px;border:1px solid #e7e2ff;border-radius:7px;background:#fff;color:#44358f;font:12px/1.5 'DM Sans',sans-serif">${escapeHtml(output)}</textarea>`;
      modalResult.hidden = false;
    } else if (action === 'calc') {
      const result = evaluateExpression(data.get('expression'));
      setResult(`<span>Result</span><span class="result-value">${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 8 }).format(result)}</span>`);
    } else if (action === 'date') {
      const start = new Date(`${data.get('start')}T00:00:00`);
      const end = new Date(`${data.get('end')}T00:00:00`);
      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) throw new Error('Dono dates sahi select karein.');
      const days = Math.round(Math.abs(end - start) / 86400000);
      setResult(`<span>Dates ke beech</span><span class="result-value">${days} ${days === 1 ? 'day' : 'days'}</span><span class="result-note">Date range inclusive count karne ke liye 1 din jodein.</span>`);
    }
  } catch (error) {
    setResult(escapeHtml(error.message));
  }
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

grid.addEventListener('click', event => {
  const favoriteButton = event.target.closest('[data-favorite]');
  const openButton = event.target.closest('[data-open]');
  if (favoriteButton) {
    const id = favoriteButton.dataset.favorite;
    state.favorites = state.favorites.includes(id) ? state.favorites.filter(item => item !== id) : [...state.favorites, id];
    saveFavorites();
    renderTools();
  } else if (openButton) {
    showTool(openButton.dataset.open);
  }
});

converterGrid.addEventListener('click', event => {
  const openButton = event.target.closest('[data-open]');
  if (openButton) showTool(openButton.dataset.open);
});

moreToolsGrid.addEventListener('click', event => {
  const openButton = event.target.closest('[data-open]');
  if (openButton) showTool(openButton.dataset.open);
});
document.querySelectorAll('#categories button[data-category]').forEach(button => button.addEventListener('click', () => {
  state.category = button.dataset.category;
  renderTools();
}));
document.querySelectorAll('[data-service-category]').forEach(button => button.addEventListener('click', () => {
  serviceState.category = button.dataset.serviceCategory;
  renderServices();
}));

searchInput.addEventListener('input', () => {
  state.query = searchInput.value;
  renderTools();
});
serviceSearch.addEventListener('input', () => {
  serviceState.query = serviceSearch.value;
  renderServices();
});
document.getElementById('searchForm').addEventListener('submit', event => event.preventDefault());
document.querySelectorAll('[data-search]').forEach(button => button.addEventListener('click', () => {
  searchInput.value = button.dataset.search;
  state.query = button.dataset.search;
  renderTools();
  document.getElementById('tools').scrollIntoView({ behavior: 'smooth' });
}));
document.getElementById('favoritesFilter').addEventListener('click', () => {
  state.favoritesOnly = !state.favoritesOnly;
  renderTools();
});
document.getElementById('savedButton').addEventListener('click', () => {
  state.favoritesOnly = !state.favoritesOnly;
  renderTools();
  document.getElementById('tools').scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('clearFilters').addEventListener('click', () => {
  state.category = 'All';
  state.query = '';
  state.favoritesOnly = false;
  searchInput.value = '';
  renderTools();
});
document.getElementById('clearServiceFilters').addEventListener('click', () => {
  serviceState.category = 'All';
  serviceState.query = '';
  serviceSearch.value = '';
  renderServices();
});
document.getElementById('modalClose').addEventListener('click', closeModal);
const aiFooterButton = document.getElementById('aiFooterButton');
let aiButtonShowsTop = false;
const aiAssistantIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a4 4 0 0 0-4 4v1H7a4 4 0 0 0 0 8h1v1a4 4 0 0 0 8 0v-1h1a4 4 0 0 0 0-8h-1V7a4 4 0 0 0-4-4Z"></path><circle cx="10" cy="11" r=".7"></circle><circle cx="14" cy="11" r=".7"></circle><path d="M9.5 14.5c1.5 1 3.5 1 5 0"></path></svg>';
const scrollTopIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5"></path><path d="m5 12 7-7 7 7"></path></svg>';
function updateAiFooterButton() {
  const shouldShowTop = window.scrollY > 220;
  if (shouldShowTop === aiButtonShowsTop) return;
  aiButtonShowsTop = shouldShowTop;
  aiFooterButton.classList.toggle('is-scroll-top', shouldShowTop);
  aiFooterButton.setAttribute('aria-label', shouldShowTop ? 'Scroll to top' : 'Open CSC AI Assistant');
  aiFooterButton.title = shouldShowTop ? 'Back to top' : 'CSC AI Assistant';
  aiFooterButton.innerHTML = (shouldShowTop ? scrollTopIcon : aiAssistantIcon) + '<span class="sr-only">' + (shouldShowTop ? 'Back to top' : 'CSC AI Assistant') + '</span>';
}
window.addEventListener('scroll', updateAiFooterButton, { passive: true });
updateAiFooterButton();
aiFooterButton.addEventListener('click', () => {
  if (aiButtonShowsTop) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  showTool('smart-ai');
});
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
modal.addEventListener('submit', handleToolSubmit);
modal.addEventListener('click', async event => {
  if (event.target.matches('[data-copy]')) {
    const output = modalResult.querySelector('textarea');
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output.value);
      event.target.textContent = 'Copied!';
    } catch (error) {
      output.focus();
      output.select();
      try {
        if (document.execCommand('copy')) event.target.textContent = 'Copied!';
        else event.target.textContent = 'Select and copy';
      } catch {
        event.target.textContent = 'Select and copy';
      }
    }
  } else if (event.target.matches('[data-download-document]')) {
    downloadGeneratedDocument();
  } else if (event.target.matches('[data-print-document]')) {
    try {
      printGeneratedDocument();
    } catch (error) {
      setResult(escapeHtml(error instanceof Error ? error.message : String(error)));
    }
  } else if (event.target.matches('[data-download-qr]')) {
    const qrContainer = modalResult.querySelector('#whatsappQrCanvas');
    const canvas = qrContainer && qrContainer.querySelector('canvas');
    const image = qrContainer && qrContainer.querySelector('img');
    const imageUrl = canvas ? canvas.toDataURL('image/png') : image && image.src;
    if (!imageUrl || !imageUrl.startsWith('data:image/')) {
      setResult('QR image abhi ready nahi hai. Dobara generate karke try karein.');
      return;
    }
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = 'whatsapp-chat-qr.png';
    link.click();
  }
});
modal.addEventListener('input', event => {
  if (event.target.id === 'imageQuality') document.getElementById('qualityValue').textContent = `${event.target.value}%`;
  const photoForm = event.target.closest('[data-action="photo-maker"]');
  if (photoForm && ['photoZoom', 'photoHorizontalPosition', 'photoPosition'].includes(event.target.id)) {
    const valueLabel = photoForm.querySelector(`#${event.target.id}Value`);
    if (valueLabel) valueLabel.textContent = `${event.target.value}%`;
    updatePhotoPreview();
  }
  if (event.target.closest('[data-action="image-cropper"]')) updateCropperPreview();
});
modal.addEventListener('change', event => {
  if (event.target.id === 'imageFile') {
    const file = event.target.files[0];
    if (!file) return;
    const preview = document.getElementById('imagePreview');
    if (imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl);
    imagePreviewUrl = URL.createObjectURL(file);
    preview.src = imagePreviewUrl;
    preview.hidden = false;
  }
  if (event.target.id === 'photoFile') {
    const form = event.target.closest('[data-action="photo-maker"]');
    if (photoMakerUrl) URL.revokeObjectURL(photoMakerUrl);
    photoMakerUrl = null;
    photoMakerImage = null;
    if (form) form.querySelector('#photoPreview').hidden = true;
    const file = event.target.files[0];
    if (!file) return;
    loadImage(file).then(loaded => {
      if (modal.hidden || !form || form.elements.photo.files[0] !== file) {
        URL.revokeObjectURL(loaded.url);
        return;
      }
      photoMakerImage = loaded.image;
      photoMakerUrl = loaded.url;
      updatePhotoPreview();
    }).catch(error => {
      if (!modal.hidden && form && form.elements.photo.files[0] === file) reportToolError(form, error);
    });
  }
  if (event.target.id === 'cropFile') {
    const form = event.target.closest('.tool-form');
    if (cropperImageUrl) URL.revokeObjectURL(cropperImageUrl);
    cropperImage = null;
    cropperImageUrl = null;
    cropperImageFile = null;
    if (form) form.querySelector('#cropPreview').hidden = true;
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) {
      reportToolError(form, new Error('Image 25 MB se chhoti honi chahiye.'));
      return;
    }
    loadImage(file).then(loaded => {
      if (modal.hidden || !form || form.elements.image.files[0] !== file) {
        URL.revokeObjectURL(loaded.url);
        return;
      }
      if (cropperImageUrl) URL.revokeObjectURL(cropperImageUrl);
      cropperImage = loaded.image;
      cropperImageUrl = loaded.url;
      cropperImageFile = file;
      updateCropperPreview();
    }).catch(error => {
      if (!modal.hidden && form && form.elements.image.files[0] === file) reportToolError(form, error);
    });
  }
  if (['photoPreset', 'photoBackground'].includes(event.target.id)) updatePhotoPreview();
});
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLocaleLowerCase() === 'k') {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === 'Escape' && !modal.hidden) closeModal();
  if (event.key === 'Tab' && !modal.hidden) {
    const focusable = [...modal.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]')].filter(item => item.offsetParent !== null);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

document.getElementById('copyrightYear').textContent = new Date().getFullYear();

const activityToast = document.getElementById('activityToast');
let activityCursor = 0;
let activityToastTimeout = 0;

function showActivityUpdate(update) {
  const ageSeconds = Math.max(0, Math.floor((Date.now() - Date.parse(update.created_at)) / 1000));
  const timeLabel = ageSeconds < 60
    ? 'Just now'
    : ageSeconds < 3600 ? `${Math.floor(ageSeconds / 60)} min ago` : 'Recently';
  document.getElementById('activityToastTime').textContent = timeLabel;
  document.getElementById('activityToastName').textContent = update.display_name;
  document.getElementById('activityToastTool').textContent = update.tool_name;
  activityToast.hidden = false;
  window.clearTimeout(activityToastTimeout);
  activityToastTimeout = window.setTimeout(() => { activityToast.hidden = true; }, 7000);
}

async function refreshActivityFeed() {
  const supabaseUrl = window.CSC_TOOLKIT_CONFIG?.supabaseUrl;
  if (!supabaseUrl) return;
  const query = activityCursor ? `?after=${activityCursor}` : '?initial=1';
  const response = await fetch(`${supabaseUrl}/functions/v1/site-activity${query}`);
  if (!response.ok) throw new Error(`Activity feed request failed (${response.status}).`);
  const result = await response.json();
  const updates = Array.isArray(result.events) ? result.events : [];
  activityCursor = Number(result.cursor) || activityCursor;
  updates.forEach(showActivityUpdate);
}

document.getElementById('activityToastClose').addEventListener('click', () => {
  window.clearTimeout(activityToastTimeout);
  activityToast.hidden = true;
});

let activityFeedStopped = false;
function pollActivityFeed() {
  if (activityFeedStopped) return;
  refreshActivityFeed().catch(error => {
    activityFeedStopped = true;
    console.error('Live activity feed is unavailable.', error);
  });
}
if (window.CSC_TOOLKIT_CONFIG?.siteActivityEnabled === true) {
  pollActivityFeed();
  window.setInterval(pollActivityFeed, 20000);
}

renderTools();
renderServices();
renderConverters();
renderMoreTools();

function initializeFreeAccessPeriod() {
  const duration = 30 * 24 * 60 * 60 * 1000;
  const bannerTitle = document.getElementById('trialBannerTitle');
  const bannerDescription = document.getElementById('trialBannerDescription');
  const bannerAction = document.getElementById('trialBannerAction');
  const timer = document.getElementById('Timer');
  const timerCountdown = document.getElementById('timerCountdown');
  const expiredScreen = document.getElementById('trialExpiredScreen');
  const expiredTitle = document.getElementById('trialExpiredTitle');
  const expiredMessage = document.getElementById('trialExpiredMessage');
  const expiredStatus = document.getElementById('trialExpiredStatus');
  const loginButton = document.getElementById('trialExpiredLogin');
  const accessCheckButton = document.getElementById('checkSubscriptionAccess');
  let activeUserId = null;
  let startedAt = null;
  let trialLoadPendingUserId = null;
  let freeAccessGranted = false;
  let expiryCheckStarted = false;
  let accessCheckInProgress = false;
  let freeAccessTimerInterval = null;

  function unlockWebsite() {
    expiredScreen.hidden = true;
    document.body.style.overflow = '';
    document.querySelectorAll('[data-trial-blocked="true"]').forEach(element => {
      element.inert = false;
      element.removeAttribute('aria-hidden');
      delete element.dataset.trialBlocked;
    });
  }

  function closeWebsite(title, message) {
    const wasHidden = expiredScreen.hidden;
    expiredTitle.textContent = title;
    expiredMessage.textContent = message;
    expiredScreen.hidden = false;
    document.body.style.overflow = 'hidden';
    Array.from(document.body.children).forEach(element => {
      if (element === expiredScreen || element.id === 'authModal' || element.dataset.trialBlocked === 'true') return;
      element.dataset.trialBlocked = 'true';
      element.inert = true;
      element.setAttribute('aria-hidden', 'true');
    });
    if (wasHidden) expiredTitle.focus();
  }

  function reopenWebsite() {
    freeAccessGranted = true;
    if (freeAccessTimerInterval !== null) { window.clearInterval(freeAccessTimerInterval); freeAccessTimerInterval = null; }
    unlockWebsite();
    timer.hidden = true;
    bannerTitle.textContent = 'Premium access active';
    bannerDescription.textContent = 'Aapka active subscription hai. Premium tools use karein.';
    expiredStatus.hidden = true;
  }

  async function checkSubscriptionAccess() {
    if (accessCheckInProgress || freeAccessGranted) return;
    accessCheckInProgress = true;
    accessCheckButton.disabled = true;
    expiredStatus.hidden = false;
    expiredStatus.classList.remove('error');
    expiredStatus.textContent = 'Subscription status check ho raha hai...';
    try {
      if (!window.CSCToolkitAuth?.hasActiveSubscription) {
        throw new Error('Subscription status service abhi available nahi hai.');
      }
      const active = await window.CSCToolkitAuth.hasActiveSubscription();
      if (active) {
        reopenWebsite();
        return;
      }
      expiredStatus.textContent = 'Is account par active paid subscription nahi mili. Login karke plan choose karein.';
    } catch (error) {
      console.error('Could not check subscription access.', error);
      expiredStatus.textContent = `Subscription status check nahi ho saka: ${error.message || 'Dobara try karein.'}`;
      expiredStatus.classList.add('error');
    } finally {
      accessCheckInProgress = false;
      accessCheckButton.disabled = false;
    }
  }

  loginButton.addEventListener('click', () => {
    if (window.CSCToolkitAuth?.openLogin) {
      window.CSCToolkitAuth.openLogin();
      return;
    }
    expiredStatus.hidden = false;
    expiredStatus.textContent = 'Login abhi configure nahi hai.';
    expiredStatus.classList.add('error');
  });
  accessCheckButton.addEventListener('click', checkSubscriptionAccess);
  window.addEventListener('csc-subscription-updated', checkSubscriptionAccess);
  async function handleAuthUpdate(userId, isOwner = false) {
    if (!userId) {
      if (freeAccessTimerInterval !== null) { window.clearInterval(freeAccessTimerInterval); freeAccessTimerInterval = null; }
      activeUserId = null;
      startedAt = null;
      trialLoadPendingUserId = null;
      freeAccessGranted = false;
      timer.hidden = true;
      bannerAction.hidden = false;
      bannerTitle.textContent = '30 din free tools';
      bannerDescription.textContent = 'Login karein; aapka 30-day timer shuru ho jayega.';
      return;
    }

    if (isOwner) {
      if (freeAccessTimerInterval !== null) { window.clearInterval(freeAccessTimerInterval); freeAccessTimerInterval = null; }
      activeUserId = userId;
      startedAt = null;
      trialLoadPendingUserId = null;
      freeAccessGranted = true;
      timer.hidden = true;
      bannerAction.hidden = true;
      bannerTitle.textContent = 'Owner access active';
      bannerDescription.textContent = 'Owner account par 30-day limit lagu nahi hoti.';
      unlockWebsite();
      return;
    }

    if (activeUserId === userId && (startedAt !== null || trialLoadPendingUserId === userId)) return;
    activeUserId = userId;
    bannerAction.hidden = false;
    startedAt = null;
    trialLoadPendingUserId = userId;
    freeAccessGranted = false;
    expiryCheckStarted = false;
    const storageKey = `csc-toolkit-trial-${userId}`;
    let localStartedAt = null;
    try {
      const savedStart = Number(window.localStorage.getItem(storageKey));
      if (Number.isFinite(savedStart) && savedStart > 0 && savedStart <= Date.now()) {
        localStartedAt = savedStart;
      }
    } catch (error) {
      console.warn('Could not read the previous local free access timer.', error);
    }

    try {
      if (!window.CSCToolkitAuth?.getOrCreateTrialStart) {
        throw new Error('Account trial timer service is unavailable.');
      }
      const accountStartedAt = await window.CSCToolkitAuth.getOrCreateTrialStart(localStartedAt);
      if (activeUserId !== userId) return;
      startedAt = accountStartedAt;
      try {
        window.localStorage.setItem(storageKey, String(startedAt));
      } catch (error) {
        console.warn('Could not cache the account free access timer locally.', error);
      }
      timer.hidden = false;
      updateFreeAccess();
      if (freeAccessTimerInterval === null && !freeAccessGranted) freeAccessTimerInterval = window.setInterval(updateFreeAccess, 1000);
      if (!expiredScreen.hidden && startedAt + duration > Date.now()) unlockWebsite();
      if (!expiredScreen.hidden) checkSubscriptionAccess();
    } catch (error) {
      if (activeUserId !== userId) return;
      console.error('Could not start the free access timer.', error);
      timer.hidden = false;
      timerCountdown.textContent = 'Unavailable';
      closeWebsite(
        'Account timer setup nahi ho saka',
        `Account-wide timer database se load nahi hua: ${error.message || 'Dobara try karein.'} Supabase me updated supabase.sql chalakar page refresh karein.`
      );
      checkSubscriptionAccess();
    } finally {
      if (trialLoadPendingUserId === userId) trialLoadPendingUserId = null;
    }
  }

  let authEventVersion = 0;
  window.addEventListener('csc-auth-updated', event => {
    authEventVersion += 1;
    currentAccountIsOwner = event.detail?.isOwner === true;
    document.querySelectorAll('.ai-privacy-note').forEach(note => {
      note.hidden = currentAccountIsOwner;
    });
    handleAuthUpdate(event.detail?.userId || null, event.detail?.isOwner === true);
  });
  const initialAuthEventVersion = authEventVersion;
  if (window.CSCToolkitAuth?.getCurrentUserAccess) {
    window.CSCToolkitAuth.getCurrentUserAccess()
      .then(access => {
        currentAccountIsOwner = access.isOwner === true;
        document.querySelectorAll('.ai-privacy-note').forEach(note => {
          note.hidden = currentAccountIsOwner;
        });
        if (authEventVersion === initialAuthEventVersion) {
          handleAuthUpdate(access.userId, access.isOwner);
        }
      })
      .catch(error => console.error('Could not restore the free access timer session.', error));
  }

  function updateFreeAccess() {
    if (freeAccessGranted || !activeUserId || startedAt === null) return;
    const endsAt = startedAt + duration;
    const remaining = endsAt - Date.now();
    if (remaining <= 0) {
      timerCountdown.textContent = 'Expired';
      closeWebsite(
        '30 din ka free access khatam ho gaya',
        'Tools continue karne ke liye login karke subscription activate karein. Active subscribers apna access check kar sakte hain.'
      );
      if (!expiryCheckStarted) {
        expiryCheckStarted = true;
        checkSubscriptionAccess();
      }
      return;
    }
    const daysLeft = Math.floor(remaining / (24 * 60 * 60 * 1000));
    const hoursLeft = Math.floor((remaining % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
    const minutesLeft = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));
    const secondsLeft = Math.floor((remaining % (60 * 1000)) / 1000);
    timerCountdown.textContent = `${daysLeft}d ${String(hoursLeft).padStart(2, '0')}:${String(minutesLeft).padStart(2, '0')}:${String(secondsLeft).padStart(2, '0')}`;
    bannerTitle.textContent = `30 din free tools — ${daysLeft} din baaki`;
    bannerDescription.textContent = 'Aapke pehle login se 30 din ka free access.';
  }

  window.addEventListener('focus', updateFreeAccess);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateFreeAccess();
  });
}

initializeFreeAccessPeriod();
