(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const languageSelector = document.getElementById('languageSelector');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const locales = ['en', 'hi', 'bn', 'gu', 'mr', 'pa', 'ta', 'te'];
  const copy = {
    en: {
      Language: 'Language', 'Select language': 'Select language',
      Tools: 'Tools', Categories: 'Categories', 'CSC Services': 'CSC Services', Premium: 'Premium', About: 'About',
      Saved: 'Saved', Login: 'Login', 'Free trial': 'Free trial', 'Dark mode': 'Dark mode', 'Light mode': 'Light mode',
      'Switch to dark mode': 'Switch to dark mode', 'Switch to light mode': 'Switch to light mode',
      'Open navigation menu': 'Open navigation menu', 'Close navigation menu': 'Close navigation menu',
      '30 din free tools': '30 days of free tools', 'Login karein; aapka 30-day timer shuru ho jayega.': 'Log in to start your 30-day timer.',
      'Explore tools': 'Explore tools', 'Aapke digital kaam ka saathi': 'Your everyday digital work companion',
      'Kaam ho aasaan,': 'Make work easier,', 'roz ke har din.': 'every day.',
      'CSC operators aur sabhi ke liye useful online tools — ek hi jagah, bilkul simple.': 'Useful online tools for CSC operators and everyone, all in one simple place.',
      'Popular:': 'Popular:', 'YOUR WORKSPACE': 'YOUR WORKSPACE', 'Kaam ke tools,': 'Useful tools,', 'ek jagah.': 'all in one place.',
      Favorites: 'Favorites', 'All Tools': 'All tools', 'Document Tools': 'Document tools', Converters: 'Converters',
      Calculators: 'Calculators', Utilities: 'Utilities', 'CSC Vle Tools': 'CSC VLE tools', 'Smart Ai Tools': 'Smart AI tools',
      'Coming soon': 'Coming soon', 'Koi tool nahi mila': 'No tools found', 'Search ya category badal kar dekhein.': 'Try another search or category.',
      'Saare tools dekhein': 'Show all tools', 'CSC SERVICE DIRECTORY': 'CSC SERVICE DIRECTORY',
      'CSC services,': 'CSC services,', 'seedhe official links.': 'official links in one place.',
      'Official Digital Seva': 'Official Digital Seva', 'All services': 'All services', Government: 'Government',
      Finance: 'Finance', 'Bill payment': 'Bill payment', Education: 'Education', Other: 'Other',
      'Koi CSC service nahi mila': 'No CSC services found', 'Saari services dekhein': 'Show all services',
      'Chhote kaam, bada aaraam.': 'Small tasks, made easier.', 'Explore all tools': 'Explore all tools',
      'CSC TOOL CONVERTERS': 'CSC TOOL CONVERTERS', 'Converter tools,': 'Converter tools,', 'ek hi jagah.': 'all in one place.',
      'All tools': 'All tools', 'MORE FOR YOUR WORKSPACE': 'MORE FOR YOUR WORKSPACE',
      'More tools,': 'More tools,', 'made for everyday work.': 'made for everyday work.',
      'QUICK HELP': 'QUICK HELP', 'Shuru karne se pehle,': 'Before you begin,', 'kuch zaroori baatein.': 'a few important things.',
      'YOUR FEEDBACK': 'YOUR FEEDBACK', 'Aapka feedback,': 'Your feedback,', 'hamari madad.': 'helps us improve.',
      'Feedback type': 'Feedback type', 'Aapka message': 'Your message', 'Feedback bhejein': 'Send feedback',
      'Live activity sharing': 'Live activity sharing', 'Save public-sharing choice': 'Save sharing choice',
      'CSC TOOLKIT PREMIUM': 'CSC TOOLKIT PREMIUM', 'Apna subscription': 'Choose your subscription', 'chunein.': '',
      'Login / create account': 'Log in / create account', 'Check subscription access': 'Check subscription access',
      'Confirmation email resend karein': 'Resend confirmation email', 'Continue with Google': 'Continue with Google'
    },
    hi: {
      Language: 'भाषा', 'Select language': 'भाषा चुनें',
      Tools: 'टूल', Categories: 'श्रेणियाँ', 'CSC Services': 'CSC सेवाएँ', Premium: 'प्रीमियम', About: 'परिचय',
      Saved: 'सहेजे गए', Login: 'लॉगिन', 'Free trial': 'मुफ़्त अवधि', 'Dark mode': 'डार्क मोड', 'Light mode': 'लाइट मोड',
      'Switch to dark mode': 'डार्क मोड चालू करें', 'Switch to light mode': 'लाइट मोड चालू करें',
      'Open navigation menu': 'नेविगेशन मेनू खोलें', 'Close navigation menu': 'नेविगेशन मेनू बंद करें',
      '30 din free tools': '30 दिन मुफ़्त टूल', 'Login karein; aapka 30-day timer shuru ho jayega.': 'लॉगिन करें; आपका 30-दिन का समय शुरू होगा।',
      'Explore tools': 'टूल देखें', 'Aapke digital kaam ka saathi': 'आपके डिजिटल काम का साथी',
      'Kaam ho aasaan,': 'काम हो आसान,', 'roz ke har din.': 'हर दिन।',
      'CSC operators aur sabhi ke liye useful online tools — ek hi jagah, bilkul simple.': 'CSC ऑपरेटरों और सभी के लिए उपयोगी ऑनलाइन टूल — एक ही जगह, बिल्कुल आसान।',
      'Popular:': 'लोकप्रिय:', 'YOUR WORKSPACE': 'आपका कार्यक्षेत्र', 'Kaam ke tools,': 'काम के टूल,', 'ek jagah.': 'एक जगह।',
      Favorites: 'पसंदीदा', 'All Tools': 'सभी टूल', 'Document Tools': 'दस्तावेज़ टूल', Converters: 'कन्वर्टर',
      Calculators: 'कैलकुलेटर', Utilities: 'उपयोगी टूल', 'CSC Vle Tools': 'CSC VLE टूल', 'Smart Ai Tools': 'स्मार्ट AI टूल',
      'Coming soon': 'जल्द आ रहा है', 'Koi tool nahi mila': 'कोई टूल नहीं मिला', 'Search ya category badal kar dekhein.': 'खोज या श्रेणी बदलकर देखें।',
      'Saare tools dekhein': 'सभी टूल देखें', 'CSC SERVICE DIRECTORY': 'CSC सेवा सूची',
      'CSC services,': 'CSC सेवाएँ,', 'seedhe official links.': 'सीधे आधिकारिक लिंक।',
      'Official Digital Seva': 'आधिकारिक डिजिटल सेवा', 'All services': 'सभी सेवाएँ', Government: 'सरकारी',
      Finance: 'वित्त', 'Bill payment': 'बिल भुगतान', Education: 'शिक्षा', Other: 'अन्य',
      'Koi CSC service nahi mila': 'कोई CSC सेवा नहीं मिली', 'Saari services dekhein': 'सभी सेवाएँ देखें',
      'Chhote kaam, bada aaraam.': 'छोटे काम, बड़ी राहत।', 'Explore all tools': 'सभी टूल देखें',
      'CSC TOOL CONVERTERS': 'CSC टूल कन्वर्टर', 'Converter tools,': 'कन्वर्टर टूल,', 'ek hi jagah.': 'एक ही जगह।',
      'All tools': 'सभी टूल', 'MORE FOR YOUR WORKSPACE': 'आपके कार्यक्षेत्र के लिए और',
      'More tools,': 'और टूल,', 'made for everyday work.': 'रोज़मर्रा के काम के लिए।',
      'QUICK HELP': 'त्वरित सहायता', 'Shuru karne se pehle,': 'शुरू करने से पहले,', 'kuch zaroori baatein.': 'कुछ ज़रूरी बातें।',
      'YOUR FEEDBACK': 'आपकी राय', 'Aapka feedback,': 'आपकी राय,', 'hamari madad.': 'हमारी मदद।',
      'Feedback type': 'राय का प्रकार', 'Aapka message': 'आपका संदेश', 'Feedback bhejein': 'राय भेजें',
      'Live activity sharing': 'लाइव गतिविधि साझा करना', 'Save public-sharing choice': 'साझा करने की पसंद सहेजें',
      'CSC TOOLKIT PREMIUM': 'CSC TOOLKIT प्रीमियम', 'Apna subscription': 'अपनी सदस्यता', 'chunein.': 'चुनें।',
      'Login / create account': 'लॉगिन / खाता बनाएँ', 'Check subscription access': 'सदस्यता जाँचें',
      'Confirmation email resend karein': 'पुष्टि ईमेल दोबारा भेजें', 'Continue with Google': 'Google से जारी रखें'
    },
    bn: {
      Language: 'ভাষা', 'Select language': 'ভাষা নির্বাচন করুন',
      Tools: 'টুল', Categories: 'বিভাগ', 'CSC Services': 'CSC পরিষেবা', Premium: 'প্রিমিয়াম', About: 'পরিচিতি',
      Saved: 'সংরক্ষিত', Login: 'লগইন', 'Free trial': 'বিনামূল্যের মেয়াদ', 'Dark mode': 'ডার্ক মোড', 'Light mode': 'লাইট মোড',
      'Switch to dark mode': 'ডার্ক মোড চালু করুন', 'Switch to light mode': 'লাইট মোড চালু করুন',
      'Open navigation menu': 'নেভিগেশন মেনু খুলুন', 'Close navigation menu': 'নেভিগেশন মেনু বন্ধ করুন',
      '30 din free tools': '৩০ দিন বিনামূল্যে টুল', 'Login karein; aapka 30-day timer shuru ho jayega.': 'লগইন করুন; আপনার ৩০ দিনের সময় শুরু হবে।',
      'Explore tools': 'টুল দেখুন', 'Aapke digital kaam ka saathi': 'আপনার দৈনন্দিন ডিজিটাল কাজের সঙ্গী',
      'Kaam ho aasaan,': 'কাজ হোক সহজ,', 'roz ke har din.': 'প্রতিদিন।',
      'Popular:': 'জনপ্রিয়:', 'YOUR WORKSPACE': 'আপনার কাজের জায়গা', 'Kaam ke tools,': 'কাজের টুল,', 'ek jagah.': 'এক জায়গায়।',
      Favorites: 'পছন্দের', 'All Tools': 'সব টুল', 'Document Tools': 'নথির টুল', Converters: 'কনভার্টার',
      Calculators: 'ক্যালকুলেটর', Utilities: 'উপযোগী টুল', 'Coming soon': 'শীঘ্রই আসছে',
      'Koi tool nahi mila': 'কোনো টুল পাওয়া যায়নি', 'Saare tools dekhein': 'সব টুল দেখুন',
      'CSC SERVICE DIRECTORY': 'CSC পরিষেবা তালিকা', 'CSC services,': 'CSC পরিষেবা,', 'seedhe official links.': 'সরাসরি সরকারি লিঙ্ক।',
      'Official Digital Seva': 'অফিশিয়াল ডিজিটাল সেবা', 'All services': 'সব পরিষেবা', Government: 'সরকারি',
      Finance: 'অর্থ', 'Bill payment': 'বিল পেমেন্ট', Education: 'শিক্ষা', Other: 'অন্যান্য',
      'Koi CSC service nahi mila': 'কোনো CSC পরিষেবা পাওয়া যায়নি', 'Saari services dekhein': 'সব পরিষেবা দেখুন',
      'Chhote kaam, bada aaraam.': 'ছোট কাজ, বড় স্বস্তি।', 'Explore all tools': 'সব টুল দেখুন',
      'CSC TOOL CONVERTERS': 'CSC টুল কনভার্টার', 'Converter tools,': 'কনভার্টার টুল,', 'MORE FOR YOUR WORKSPACE': 'আপনার কাজের জন্য আরও',
      'More tools,': 'আরও টুল,', 'made for everyday work.': 'প্রতিদিনের কাজের জন্য।', 'QUICK HELP': 'দ্রুত সহায়তা',
      'Shuru karne se pehle,': 'শুরু করার আগে,', 'kuch zaroori baatein.': 'কিছু জরুরি কথা।',
      'YOUR FEEDBACK': 'আপনার মতামত', 'Aapka feedback,': 'আপনার মতামত,', 'hamari madad.': 'আমাদের সাহায্য করে।',
      'Feedback type': 'মতামতের ধরন', 'Aapka message': 'আপনার বার্তা', 'Feedback bhejein': 'মতামত পাঠান',
      'Live activity sharing': 'লাইভ কার্যকলাপ শেয়ার', 'Save public-sharing choice': 'শেয়ার পছন্দ সংরক্ষণ',
      'CSC TOOLKIT PREMIUM': 'CSC TOOLKIT প্রিমিয়াম', 'Apna subscription': 'আপনার সাবস্ক্রিপশন', 'chunein.': 'বেছে নিন।',
      'Login / create account': 'লগইন / অ্যাকাউন্ট তৈরি', 'Check subscription access': 'সাবস্ক্রিপশন যাচাই'
    },
    gu: {
      Language: 'ભાષા', 'Select language': 'ભાષા પસંદ કરો',
      Tools: 'ટૂલ્સ', Categories: 'શ્રેણીઓ', 'CSC Services': 'CSC સેવાઓ', Premium: 'પ્રીમિયમ', About: 'વિશે',
      Saved: 'સાચવેલ', Login: 'લૉગિન', 'Free trial': 'મફત સમયગાળો', 'Dark mode': 'ડાર્ક મોડ', 'Light mode': 'લાઇટ મોડ',
      'Switch to dark mode': 'ડાર્ક મોડ ચાલુ કરો', 'Switch to light mode': 'લાઇટ મોડ ચાલુ કરો',
      'Open navigation menu': 'નેવિગેશન મેનુ ખોલો', 'Close navigation menu': 'નેવિગેશન મેનુ બંધ કરો',
      '30 din free tools': '30 દિવસ મફત ટૂલ્સ', 'Login karein; aapka 30-day timer shuru ho jayega.': 'લૉગિન કરો; તમારો 30 દિવસનો સમય શરૂ થશે.',
      'Explore tools': 'ટૂલ્સ જુઓ', 'Aapke digital kaam ka saathi': 'તમારા ડિજિટલ કામનો સાથી',
      'Kaam ho aasaan,': 'કામ સરળ બને,', 'roz ke har din.': 'દરરોજ.',
      'Popular:': 'લોકપ્રિય:', 'YOUR WORKSPACE': 'તમારું કાર્યસ્થળ', 'Kaam ke tools,': 'કામનાં ટૂલ્સ,', 'ek jagah.': 'એક જ જગ્યાએ.',
      Favorites: 'મનપસંદ', 'All Tools': 'બધાં ટૂલ્સ', 'Document Tools': 'દસ્તાવેજ ટૂલ્સ', Converters: 'કન્વર્ટર',
      Calculators: 'કેલ્ક્યુલેટર', Utilities: 'ઉપયોગી ટૂલ્સ', 'Coming soon': 'ટૂંક સમયમાં',
      'Koi tool nahi mila': 'કોઈ ટૂલ મળ્યું નથી', 'Saare tools dekhein': 'બધાં ટૂલ્સ જુઓ',
      'CSC SERVICE DIRECTORY': 'CSC સેવા સૂચિ', 'CSC services,': 'CSC સેવાઓ,', 'seedhe official links.': 'સીધી સત્તાવાર લિંક્સ.',
      'Official Digital Seva': 'સત્તાવાર ડિજિટલ સેવા', 'All services': 'બધી સેવાઓ', Government: 'સરકારી',
      Finance: 'નાણાં', 'Bill payment': 'બિલ ચુકવણી', Education: 'શિક્ષણ', Other: 'અન્ય',
      'Koi CSC service nahi mila': 'કોઈ CSC સેવા મળી નથી', 'Saari services dekhein': 'બધી સેવાઓ જુઓ',
      'Chhote kaam, bada aaraam.': 'નાનું કામ, મોટી રાહત.', 'Explore all tools': 'બધાં ટૂલ્સ જુઓ',
      'CSC TOOL CONVERTERS': 'CSC ટૂલ કન્વર્ટર', 'Converter tools,': 'કન્વર્ટર ટૂલ્સ,', 'MORE FOR YOUR WORKSPACE': 'તમારા કાર્યસ્થળ માટે વધુ',
      'More tools,': 'વધુ ટૂલ્સ,', 'made for everyday work.': 'રોજિંદા કામ માટે.', 'QUICK HELP': 'ઝડપી મદદ',
      'Shuru karne se pehle,': 'શરૂ કરતા પહેલાં,', 'kuch zaroori baatein.': 'કેટલીક જરૂરી વાતો.',
      'YOUR FEEDBACK': 'તમારો પ્રતિસાદ', 'Aapka feedback,': 'તમારો પ્રતિસાદ,', 'hamari madad.': 'અમને મદદ કરે છે.',
      'Feedback type': 'પ્રતિસાદનો પ્રકાર', 'Aapka message': 'તમારો સંદેશ', 'Feedback bhejein': 'પ્રતિસાદ મોકલો',
      'Live activity sharing': 'લાઇવ પ્રવૃત્તિ શેરિંગ', 'Save public-sharing choice': 'શેરિંગ પસંદગી સાચવો',
      'CSC TOOLKIT PREMIUM': 'CSC TOOLKIT પ્રીમિયમ', 'Apna subscription': 'તમારું સબ્સ્ક્રિપ્શન', 'chunein.': 'પસંદ કરો.',
      'Login / create account': 'લૉગિન / ખાતું બનાવો', 'Check subscription access': 'સબ્સ્ક્રિપ્શન તપાસો'
    },
    mr: {
      Language: 'भाषा', 'Select language': 'भाषा निवडा',
      Tools: 'साधने', Categories: 'श्रेणी', 'CSC Services': 'CSC सेवा', Premium: 'प्रीमियम', About: 'माहिती',
      Saved: 'जतन केलेले', Login: 'लॉगिन', 'Free trial': 'मोफत कालावधी', 'Dark mode': 'डार्क मोड', 'Light mode': 'लाइट मोड',
      'Switch to dark mode': 'डार्क मोड सुरू करा', 'Switch to light mode': 'लाइट मोड सुरू करा',
      'Open navigation menu': 'नेव्हिगेशन मेनू उघडा', 'Close navigation menu': 'नेव्हिगेशन मेनू बंद करा',
      '30 din free tools': '30 दिवस मोफत साधने', 'Login karein; aapka 30-day timer shuru ho jayega.': 'लॉगिन करा; तुमचा 30 दिवसांचा कालावधी सुरू होईल.',
      'Explore tools': 'साधने पाहा', 'Aapke digital kaam ka saathi': 'तुमच्या डिजिटल कामाचा साथीदार',
      'Kaam ho aasaan,': 'काम होवो सोपे,', 'roz ke har din.': 'दररोज.',
      'Popular:': 'लोकप्रिय:', 'YOUR WORKSPACE': 'तुमचे कार्यक्षेत्र', 'Kaam ke tools,': 'कामाची साधने,', 'ek jagah.': 'एकाच ठिकाणी.',
      Favorites: 'आवडते', 'All Tools': 'सर्व साधने', 'Document Tools': 'दस्तऐवज साधने', Converters: 'कन्व्हर्टर',
      Calculators: 'कॅल्क्युलेटर', Utilities: 'उपयुक्त साधने', 'Coming soon': 'लवकरच येत आहे',
      'Koi tool nahi mila': 'कोणतेही साधन सापडले नाही', 'Saare tools dekhein': 'सर्व साधने पाहा',
      'CSC SERVICE DIRECTORY': 'CSC सेवा निर्देशिका', 'CSC services,': 'CSC सेवा,', 'seedhe official links.': 'थेट अधिकृत दुवे.',
      'Official Digital Seva': 'अधिकृत डिजिटल सेवा', 'All services': 'सर्व सेवा', Government: 'सरकारी',
      Finance: 'वित्त', 'Bill payment': 'बिल भरणा', Education: 'शिक्षण', Other: 'इतर',
      'Koi CSC service nahi mila': 'कोणतीही CSC सेवा सापडली नाही', 'Saari services dekhein': 'सर्व सेवा पाहा',
      'Chhote kaam, bada aaraam.': 'छोटी कामे, मोठा आराम.', 'Explore all tools': 'सर्व साधने पाहा',
      'CSC TOOL CONVERTERS': 'CSC टूल कन्व्हर्टर', 'Converter tools,': 'कन्व्हर्टर साधने,', 'MORE FOR YOUR WORKSPACE': 'तुमच्या कार्यक्षेत्रासाठी आणखी',
      'More tools,': 'अधिक साधने,', 'made for everyday work.': 'रोजच्या कामासाठी.', 'QUICK HELP': 'त्वरित मदत',
      'Shuru karne se pehle,': 'सुरू करण्यापूर्वी,', 'kuch zaroori baatein.': 'काही महत्त्वाच्या गोष्टी.',
      'YOUR FEEDBACK': 'तुमचा अभिप्राय', 'Aapka feedback,': 'तुमचा अभिप्राय,', 'hamari madad.': 'आम्हाला मदत करतो.',
      'Feedback type': 'अभिप्रायाचा प्रकार', 'Aapka message': 'तुमचा संदेश', 'Feedback bhejein': 'अभिप्राय पाठवा',
      'Live activity sharing': 'लाइव्ह कृती शेअरिंग', 'Save public-sharing choice': 'शेअरिंगची निवड जतन करा',
      'CSC TOOLKIT PREMIUM': 'CSC TOOLKIT प्रीमियम', 'Apna subscription': 'तुमची सदस्यता', 'chunein.': 'निवडा.',
      'Login / create account': 'लॉगिन / खाते तयार करा', 'Check subscription access': 'सदस्यता तपासा'
    },
    pa: {
      Language: 'ਭਾਸ਼ਾ', 'Select language': 'ਭਾਸ਼ਾ ਚੁਣੋ',
      Tools: 'ਟੂਲ', Categories: 'ਸ਼੍ਰੇਣੀਆਂ', 'CSC Services': 'CSC ਸੇਵਾਵਾਂ', Premium: 'ਪ੍ਰੀਮੀਅਮ', About: 'ਜਾਣਕਾਰੀ',
      Saved: 'ਸੰਭਾਲੇ ਹੋਏ', Login: 'ਲੌਗਇਨ', 'Free trial': 'ਮੁਫ਼ਤ ਮਿਆਦ', 'Dark mode': 'ਡਾਰਕ ਮੋਡ', 'Light mode': 'ਲਾਈਟ ਮੋਡ',
      'Switch to dark mode': 'ਡਾਰਕ ਮੋਡ ਚਾਲੂ ਕਰੋ', 'Switch to light mode': 'ਲਾਈਟ ਮੋਡ ਚਾਲੂ ਕਰੋ',
      'Open navigation menu': 'ਨੇਵੀਗੇਸ਼ਨ ਮੀਨੂ ਖੋਲ੍ਹੋ', 'Close navigation menu': 'ਨੇਵੀਗੇਸ਼ਨ ਮੀਨੂ ਬੰਦ ਕਰੋ',
      '30 din free tools': '30 ਦਿਨ ਮੁਫ਼ਤ ਟੂਲ', 'Login karein; aapka 30-day timer shuru ho jayega.': 'ਲੌਗਇਨ ਕਰੋ; ਤੁਹਾਡਾ 30 ਦਿਨਾਂ ਦਾ ਸਮਾਂ ਸ਼ੁਰੂ ਹੋਵੇਗਾ।',
      'Explore tools': 'ਟੂਲ ਵੇਖੋ', 'Aapke digital kaam ka saathi': 'ਤੁਹਾਡੇ ਡਿਜ਼ਿਟਲ ਕੰਮ ਦਾ ਸਾਥੀ',
      'Kaam ho aasaan,': 'ਕੰਮ ਹੋਵੇ ਆਸਾਨ,', 'roz ke har din.': 'ਹਰ ਰੋਜ਼।',
      'Popular:': 'ਪ੍ਰਸਿੱਧ:', 'YOUR WORKSPACE': 'ਤੁਹਾਡਾ ਕੰਮਕਾਜ ਖੇਤਰ', 'Kaam ke tools,': 'ਕੰਮ ਦੇ ਟੂਲ,', 'ek jagah.': 'ਇੱਕ ਥਾਂ।',
      Favorites: 'ਮਨਪਸੰਦ', 'All Tools': 'ਸਾਰੇ ਟੂਲ', 'Document Tools': 'ਦਸਤਾਵੇਜ਼ ਟੂਲ', Converters: 'ਕਨਵਰਟਰ',
      Calculators: 'ਕੈਲਕੁਲੇਟਰ', Utilities: 'ਉਪਯੋਗੀ ਟੂਲ', 'Coming soon': 'ਜਲਦੀ ਆ ਰਿਹਾ ਹੈ',
      'Koi tool nahi mila': 'ਕੋਈ ਟੂਲ ਨਹੀਂ ਮਿਲਿਆ', 'Saare tools dekhein': 'ਸਾਰੇ ਟੂਲ ਵੇਖੋ',
      'CSC SERVICE DIRECTORY': 'CSC ਸੇਵਾ ਸੂਚੀ', 'CSC services,': 'CSC ਸੇਵਾਵਾਂ,', 'seedhe official links.': 'ਸਿੱਧੇ ਅਧਿਕਾਰਤ ਲਿੰਕ।',
      'Official Digital Seva': 'ਅਧਿਕਾਰਤ ਡਿਜ਼ਿਟਲ ਸੇਵਾ', 'All services': 'ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ', Government: 'ਸਰਕਾਰੀ',
      Finance: 'ਵਿੱਤ', 'Bill payment': 'ਬਿੱਲ ਭੁਗਤਾਨ', Education: 'ਸਿੱਖਿਆ', Other: 'ਹੋਰ',
      'Koi CSC service nahi mila': 'ਕੋਈ CSC ਸੇਵਾ ਨਹੀਂ ਮਿਲੀ', 'Saari services dekhein': 'ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ ਵੇਖੋ',
      'Chhote kaam, bada aaraam.': 'ਛੋਟੇ ਕੰਮ, ਵੱਡੀ ਰਾਹਤ।', 'Explore all tools': 'ਸਾਰੇ ਟੂਲ ਵੇਖੋ',
      'CSC TOOL CONVERTERS': 'CSC ਟੂਲ ਕਨਵਰਟਰ', 'Converter tools,': 'ਕਨਵਰਟਰ ਟੂਲ,', 'MORE FOR YOUR WORKSPACE': 'ਤੁਹਾਡੇ ਕੰਮ ਲਈ ਹੋਰ',
      'More tools,': 'ਹੋਰ ਟੂਲ,', 'made for everyday work.': 'ਰੋਜ਼ਾਨਾ ਕੰਮ ਲਈ।', 'QUICK HELP': 'ਤੁਰੰਤ ਮਦਦ',
      'Shuru karne se pehle,': 'ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ,', 'kuch zaroori baatein.': 'ਕੁਝ ਜ਼ਰੂਰੀ ਗੱਲਾਂ।',
      'YOUR FEEDBACK': 'ਤੁਹਾਡੀ ਰਾਏ', 'Aapka feedback,': 'ਤੁਹਾਡੀ ਰਾਏ,', 'hamari madad.': 'ਸਾਡੀ ਮਦਦ ਕਰਦੀ ਹੈ।',
      'Feedback type': 'ਰਾਏ ਦੀ ਕਿਸਮ', 'Aapka message': 'ਤੁਹਾਡਾ ਸੁਨੇਹਾ', 'Feedback bhejein': 'ਰਾਏ ਭੇਜੋ',
      'Live activity sharing': 'ਲਾਈਵ ਸਰਗਰਮੀ ਸਾਂਝੀ ਕਰਨਾ', 'Save public-sharing choice': 'ਸਾਂਝੀ ਕਰਨ ਦੀ ਚੋਣ ਸੰਭਾਲੋ',
      'CSC TOOLKIT PREMIUM': 'CSC TOOLKIT ਪ੍ਰੀਮੀਅਮ', 'Apna subscription': 'ਆਪਣੀ ਗਾਹਕੀ', 'chunein.': 'ਚੁਣੋ।',
      'Login / create account': 'ਲੌਗਇਨ / ਖਾਤਾ ਬਣਾਓ', 'Check subscription access': 'ਗਾਹਕੀ ਦੀ ਜਾਂਚ ਕਰੋ'
    },
    ta: {
      Language: 'மொழி', 'Select language': 'மொழியைத் தேர்ந்தெடுக்கவும்',
      Tools: 'கருவிகள்', Categories: 'வகைகள்', 'CSC Services': 'CSC சேவைகள்', Premium: 'பிரீமியம்', About: 'பற்றி',
      Saved: 'சேமித்தவை', Login: 'உள்நுழை', 'Free trial': 'இலவச காலம்', 'Dark mode': 'இருண்ட பயன்முறை', 'Light mode': 'ஒளி பயன்முறை',
      'Switch to dark mode': 'இருண்ட பயன்முறைக்கு மாறவும்', 'Switch to light mode': 'ஒளி பயன்முறைக்கு மாறவும்',
      'Open navigation menu': 'வழிசெலுத்தல் பட்டியைத் திறக்கவும்', 'Close navigation menu': 'வழிசெலுத்தல் பட்டியை மூடவும்',
      '30 din free tools': '30 நாட்கள் இலவச கருவிகள்', 'Login karein; aapka 30-day timer shuru ho jayega.': 'உள்நுழையுங்கள்; உங்கள் 30 நாள் காலம் தொடங்கும்.',
      'Explore tools': 'கருவிகளைப் பார்க்கவும்', 'Aapke digital kaam ka saathi': 'உங்கள் அன்றாட டிஜிட்டல் பணிகளுக்குத் துணை',
      'Kaam ho aasaan,': 'வேலை எளிதாகட்டும்,', 'roz ke har din.': 'ஒவ்வொரு நாளும்.',
      'Popular:': 'பிரபலமானவை:', 'YOUR WORKSPACE': 'உங்கள் பணியிடம்', 'Kaam ke tools,': 'பயனுள்ள கருவிகள்,', 'ek jagah.': 'ஒரே இடத்தில்.',
      Favorites: 'விருப்பமானவை', 'All Tools': 'அனைத்து கருவிகள்', 'Document Tools': 'ஆவணக் கருவிகள்', Converters: 'மாற்றிகள்',
      Calculators: 'கணிப்பான்கள்', Utilities: 'பயன்பாட்டு கருவிகள்', 'Coming soon': 'விரைவில்',
      'Koi tool nahi mila': 'கருவி எதுவும் கிடைக்கவில்லை', 'Saare tools dekhein': 'அனைத்து கருவிகளையும் பார்க்கவும்',
      'CSC SERVICE DIRECTORY': 'CSC சேவைப் பட்டியல்', 'CSC services,': 'CSC சேவைகள்,', 'seedhe official links.': 'அதிகாரப்பூர்வ இணைப்புகள்.',
      'Official Digital Seva': 'அதிகாரப்பூர்வ டிஜிட்டல் சேவா', 'All services': 'அனைத்து சேவைகள்', Government: 'அரசு',
      Finance: 'நிதி', 'Bill payment': 'கட்டணச் செலுத்தல்', Education: 'கல்வி', Other: 'மற்றவை',
      'Koi CSC service nahi mila': 'CSC சேவை எதுவும் கிடைக்கவில்லை', 'Saari services dekhein': 'அனைத்து சேவைகளையும் பார்க்கவும்',
      'Chhote kaam, bada aaraam.': 'சிறிய வேலைகள், பெரிய நிம்மதி.', 'Explore all tools': 'அனைத்து கருவிகளையும் பார்க்கவும்',
      'CSC TOOL CONVERTERS': 'CSC கருவி மாற்றிகள்', 'Converter tools,': 'மாற்றி கருவிகள்,', 'MORE FOR YOUR WORKSPACE': 'உங்கள் பணியிடத்திற்குக் கூடுதல்',
      'More tools,': 'மேலும் கருவிகள்,', 'made for everyday work.': 'அன்றாடப் பணிகளுக்காக.', 'QUICK HELP': 'விரைவு உதவி',
      'Shuru karne se pehle,': 'தொடங்குவதற்கு முன்,', 'kuch zaroori baatein.': 'சில முக்கிய தகவல்கள்.',
      'YOUR FEEDBACK': 'உங்கள் கருத்து', 'Aapka feedback,': 'உங்கள் கருத்து,', 'hamari madad.': 'எங்களுக்கு உதவுகிறது.',
      'Feedback type': 'கருத்து வகை', 'Aapka message': 'உங்கள் செய்தி', 'Feedback bhejein': 'கருத்தை அனுப்பவும்',
      'Live activity sharing': 'நேரடி செயல்பாட்டைப் பகிர்தல்', 'Save public-sharing choice': 'பகிர்வு விருப்பத்தைச் சேமிக்கவும்',
      'CSC TOOLKIT PREMIUM': 'CSC TOOLKIT பிரீமியம்', 'Apna subscription': 'உங்கள் சந்தாவை', 'chunein.': 'தேர்ந்தெடுக்கவும்.',
      'Login / create account': 'உள்நுழை / கணக்கை உருவாக்கு', 'Check subscription access': 'சந்தா அணுகலைச் சரிபார்க்கவும்'
    },
    te: {
      Language: 'భాష', 'Select language': 'భాషను ఎంచుకోండి',
      Tools: 'సాధనాలు', Categories: 'వర్గాలు', 'CSC Services': 'CSC సేవలు', Premium: 'ప్రీమియం', About: 'గురించి',
      Saved: 'సేవ్ చేసినవి', Login: 'లాగిన్', 'Free trial': 'ఉచిత గడువు', 'Dark mode': 'డార్క్ మోడ్', 'Light mode': 'లైట్ మోడ్',
      'Switch to dark mode': 'డార్క్ మోడ్‌కు మారండి', 'Switch to light mode': 'లైట్ మోడ్‌కు మారండి',
      'Open navigation menu': 'నావిగేషన్ మెనూను తెరవండి', 'Close navigation menu': 'నావిగేషన్ మెనూను మూసివేయండి',
      '30 din free tools': '30 రోజులు ఉచిత సాధనాలు', 'Login karein; aapka 30-day timer shuru ho jayega.': 'లాగిన్ చేయండి; మీ 30 రోజుల సమయం ప్రారంభమవుతుంది.',
      'Explore tools': 'సాధనాలను చూడండి', 'Aapke digital kaam ka saathi': 'మీ రోజువారీ డిజిటల్ పనులకు తోడు',
      'Kaam ho aasaan,': 'పని సులభం కావాలి,', 'roz ke har din.': 'ప్రతి రోజూ.',
      'Popular:': 'ప్రాచుర్యంలో:', 'YOUR WORKSPACE': 'మీ కార్యస్థలం', 'Kaam ke tools,': 'పనికొచ్చే సాధనాలు,', 'ek jagah.': 'ఒకే చోట.',
      Favorites: 'ఇష్టమైనవి', 'All Tools': 'అన్ని సాధనాలు', 'Document Tools': 'పత్ర సాధనాలు', Converters: 'కన్వర్టర్లు',
      Calculators: 'కాలిక్యులేటర్లు', Utilities: 'ఉపయోగకరమైనవి', 'Coming soon': 'త్వరలో వస్తుంది',
      'Koi tool nahi mila': 'సాధనాలు కనబడలేదు', 'Saare tools dekhein': 'అన్ని సాధనాలను చూడండి',
      'CSC SERVICE DIRECTORY': 'CSC సేవల జాబితా', 'CSC services,': 'CSC సేవలు,', 'seedhe official links.': 'అధికారిక లింకులు.',
      'Official Digital Seva': 'అధికారిక డిజిటల్ సేవ', 'All services': 'అన్ని సేవలు', Government: 'ప్రభుత్వం',
      Finance: 'ఆర్థికం', 'Bill payment': 'బిల్లు చెల్లింపు', Education: 'విద్య', Other: 'ఇతర',
      'Koi CSC service nahi mila': 'CSC సేవలు కనబడలేదు', 'Saari services dekhein': 'అన్ని సేవలను చూడండి',
      'Chhote kaam, bada aaraam.': 'చిన్న పనులు, పెద్ద సౌలభ్యం.', 'Explore all tools': 'అన్ని సాధనాలను చూడండి',
      'CSC TOOL CONVERTERS': 'CSC టూల్ కన్వర్టర్లు', 'Converter tools,': 'కన్వర్టర్ సాధనాలు,', 'MORE FOR YOUR WORKSPACE': 'మీ కార్యస్థలానికి మరిన్ని',
      'More tools,': 'మరిన్ని సాధనాలు,', 'made for everyday work.': 'రోజువారీ పనుల కోసం.', 'QUICK HELP': 'త్వరిత సహాయం',
      'Shuru karne se pehle,': 'ప్రారంభించే ముందు,', 'kuch zaroori baatein.': 'కొన్ని ముఖ్యమైన విషయాలు.',
      'YOUR FEEDBACK': 'మీ అభిప్రాయం', 'Aapka feedback,': 'మీ అభిప్రాయం,', 'hamari madad.': 'మాకు సహాయపడుతుంది.',
      'Feedback type': 'అభిప్రాయ రకం', 'Aapka message': 'మీ సందేశం', 'Feedback bhejein': 'అభిప్రాయాన్ని పంపండి',
      'Live activity sharing': 'లైవ్ కార్యకలాపాల భాగస్వామ్యం', 'Save public-sharing choice': 'భాగస్వామ్య ఎంపికను సేవ్ చేయండి',
      'CSC TOOLKIT PREMIUM': 'CSC TOOLKIT ప్రీమియం', 'Apna subscription': 'మీ సబ్‌స్క్రిప్షన్‌ను', 'chunein.': 'ఎంచుకోండి.',
      'Login / create account': 'లాగిన్ / ఖాతా సృష్టించండి', 'Check subscription access': 'సబ్‌స్క్రిప్షన్‌ను తనిఖీ చేయండి'
    }
  };

  const staticSectionCopy = {
    en: {
      'Search tools': 'Search tools', Search: 'Search', 'Koi tool dhoondhein...': 'Find a tool...',
      'CSC service dhoondhein...': 'Find a CSC service...',
      'Digital Seva ki service list se chuninda links — VLE login ya eligibility kuch services ke liye zaroori ho sakti hai.': 'Selected links from the Digital Seva directory — some services may require VLE login or eligibility.',
      'Safety note:': 'Safety note:',
      'CSC login credentials ya OTP is website par kabhi enter na karein. VLE-only transactions ke liye official Digital Seva portal hi use karein.': 'Never enter CSC login credentials or OTPs here. Use the official Digital Seva portal for VLE-only transactions.',
      'Hum aapke daily digital kaam ko thoda aur aasaan banane ke liye yahan hain.': 'We are here to make your everyday digital tasks a little easier.',
      'PDF, photo, print sheet aur text tools. PDF libraries internet se load hoti hain; aapki files device par hi process hoti hain.': 'PDF, photo, print-sheet, and text tools. PDF libraries load from the internet; your files are processed on your device.',
      'Useful drafts and print helpers, created in a fresh design. Your entered details stay in this browser.': 'Useful drafts and print helpers in a fresh design. Your entered details stay in this browser.',
      'Please note:': 'Please note:',
      'Affidavit and agreement outputs are editable drafts, not legal advice or notarized documents. Bank statement tool creates a request letter only; authentic statements must come from your bank. CSC bills are self-prepared receipts, not official CSC or government invoices.': 'Affidavits and agreements are editable drafts, not legal advice or notarized documents. The bank statement tool creates a request letter only; obtain authentic statements from your bank. CSC bills are self-prepared receipts, not official CSC or government invoices.',
      'CSC Toolkit kya official CSC website hai?': 'Is CSC Toolkit an official CSC website?',
      'Nahi. CSC Toolkit ek independent tools website hai. CSC ID, password ya OTP yahan kabhi na daalein; VLE services ke liye official Digital Seva portal hi use karein.': 'No. CSC Toolkit is an independent tools website. Never enter your CSC ID, password, or OTP here; use the official Digital Seva portal for VLE services.',
      'Tools use karne ke liye account kyun chahiye?': 'Why do I need an account to use the tools?',
      'Tool kholne se pehle login zaroori hai. Aapka 30-day free timer account ke pehle login par shuru hota hai aur usi account ke saath rehta hai.': 'You need to log in before opening a tool. Your 30-day free timer starts at your account’s first login and stays tied to that account.',
      'Kya meri PDF ya photo website par upload hoti hai?': 'Are my PDFs or photos uploaded to the website?',
      'Is website ke photo aur PDF converters file ko aapke browser mein process karte hain; files CSC Toolkit server par upload nahi hoti. Documents handle karte waqt apne device aur browser ko secure rakhein.': 'The photo and PDF converters process files in your browser; files are not uploaded to CSC Toolkit servers. Keep your device and browser secure when handling documents.',
      'Email confirmation na aaye to kya karein?': 'What should I do if the confirmation email does not arrive?',
      'Inbox ke saath spam/junk folder check karein aur signup form ka resend option use karein. Email phir bhi na aaye to account ki email delivery setting website owner ko check karni hogi.': 'Check your inbox and spam/junk folder, then use the resend option in the signup form. If it still does not arrive, the website owner needs to check the account email-delivery settings.',
      'Suggestion ya problem bhejein. Feedback dene ke liye login zaroori hai.': 'Send a suggestion or report a problem. You need to log in to submit feedback.',
      'Owner ko mera account email bhejein taaki woh mujhse reply kar sake.': 'Share my account email with the site owner so they can reply to me.',
      'Yeh optional setting sirf public popup mein naam aur tool dikhati hai. Private email alerts, location ya IP collect nahi hote. Mana karne par bhi tools use kar sakte hain.': 'This optional setting shows your name and tool in a public popup only. No private email alerts, location, or IP address are collected. You can still use the tools if you opt out.',
      'Public popup mein mera naam aur khola gaya tool dikhaya ja sakta hai.': 'My name and the tool I open may be shown in a public popup.',
      'Made with care for everyday work': 'Made with care for everyday work'
    },
    hi: {
      'Search tools': 'टूल खोजें', Search: 'खोजें', 'Koi tool dhoondhein...': 'कोई टूल खोजें...',
      'CSC service dhoondhein...': 'CSC सेवा खोजें...',
      'Digital Seva ki service list se chuninda links — VLE login ya eligibility kuch services ke liye zaroori ho sakti hai.': 'डिजिटल सेवा सूची से चुने हुए लिंक — कुछ सेवाओं के लिए VLE लॉगिन या पात्रता ज़रूरी हो सकती है।',
      'Safety note:': 'सुरक्षा सूचना:',
      'CSC login credentials ya OTP is website par kabhi enter na karein. VLE-only transactions ke liye official Digital Seva portal hi use karein.': 'इस वेबसाइट पर CSC लॉगिन जानकारी या OTP कभी न डालें। VLE सेवाओं के लिए केवल आधिकारिक डिजिटल सेवा पोर्टल का उपयोग करें।',
      'Hum aapke daily digital kaam ko thoda aur aasaan banane ke liye yahan hain.': 'हम आपके रोज़मर्रा के डिजिटल काम को थोड़ा आसान बनाने के लिए यहाँ हैं।',
      'PDF, photo, print sheet aur text tools. PDF libraries internet se load hoti hain; aapki files device par hi process hoti hain.': 'PDF, फोटो, प्रिंट शीट और टेक्स्ट टूल। PDF लाइब्रेरी इंटरनेट से लोड होती हैं; आपकी फ़ाइलें आपके डिवाइस पर ही प्रोसेस होती हैं।',
      'Useful drafts and print helpers, created in a fresh design. Your entered details stay in this browser.': 'रोज़मर्रा के काम के लिए उपयोगी ड्राफ्ट और प्रिंट सहायक। आपकी दर्ज की गई जानकारी इसी ब्राउज़र में रहती है।',
      'Please note:': 'कृपया ध्यान दें:',
      'Affidavit and agreement outputs are editable drafts, not legal advice or notarized documents. The bank statement tool creates a request letter only; obtain authentic statements from your bank. CSC bills are self-prepared receipts, not official CSC or government invoices.': 'हलफनामा और समझौता संपादन योग्य ड्राफ्ट हैं, कानूनी सलाह या नोटरीकृत दस्तावेज़ नहीं। बैंक स्टेटमेंट टूल केवल अनुरोध पत्र बनाता है; असली स्टेटमेंट अपने बैंक से लें। CSC बिल स्वयं बनाए गए रसीद हैं, आधिकारिक CSC या सरकारी चालान नहीं।',
      'CSC Toolkit kya official CSC website hai?': 'क्या CSC Toolkit आधिकारिक CSC वेबसाइट है?',
      'Nahi. CSC Toolkit ek independent tools website hai. CSC ID, password ya OTP yahan kabhi na daalein; VLE services ke liye official Digital Seva portal hi use karein.': 'नहीं। CSC Toolkit एक स्वतंत्र टूल वेबसाइट है। यहाँ CSC ID, पासवर्ड या OTP कभी न डालें; VLE सेवाओं के लिए आधिकारिक डिजिटल सेवा पोर्टल का ही उपयोग करें।',
      'Tools use karne ke liye account kyun chahiye?': 'टूल इस्तेमाल करने के लिए खाता क्यों चाहिए?',
      'Tool kholne se pehle login zaroori hai. Aapka 30-day free timer account ke pehle login par shuru hota hai aur usi account ke saath rehta hai.': 'टूल खोलने से पहले लॉगिन ज़रूरी है। आपका 30-दिन का मुफ़्त समय खाते के पहले लॉगिन पर शुरू होता है और उसी खाते से जुड़ा रहता है।',
      'Kya meri PDF ya photo website par upload hoti hai?': 'क्या मेरी PDF या फोटो वेबसाइट पर अपलोड होती है?',
      'Is website ke photo aur PDF converters file ko aapke browser mein process karte hain; files CSC Toolkit server par upload nahi hoti. Documents handle karte waqt apne device aur browser ko secure rakhein.': 'इस वेबसाइट के फोटो और PDF कन्वर्टर फ़ाइलों को आपके ब्राउज़र में प्रोसेस करते हैं; फ़ाइलें CSC Toolkit सर्वर पर अपलोड नहीं होतीं। दस्तावेज़ संभालते समय अपने डिवाइस और ब्राउज़र को सुरक्षित रखें।',
      'Email confirmation na aaye to kya karein?': 'पुष्टि ईमेल न आए तो क्या करें?',
      'Inbox ke saath spam/junk folder check karein aur signup form ka resend option use karein. Email phir bhi na aaye to account ki email delivery setting website owner ko check karni hogi.': 'इनबॉक्स के साथ स्पैम/जंक फ़ोल्डर देखें और साइनअप फ़ॉर्म में दोबारा भेजने का विकल्प चुनें। फिर भी ईमेल न आए तो वेबसाइट मालिक को ईमेल डिलीवरी सेटिंग जाँचनी होगी।',
      'Suggestion ya problem bhejein. Feedback dene ke liye login zaroori hai.': 'सुझाव भेजें या समस्या बताएँ। प्रतिक्रिया देने के लिए लॉगिन ज़रूरी है।',
      'Owner ko mera account email bhejein taaki woh mujhse reply kar sake.': 'वेबसाइट मालिक को मेरा खाता ईमेल भेजें ताकि वे जवाब दे सकें।',
      'Yeh optional setting sirf public popup mein naam aur tool dikhati hai. Private email alerts, location ya IP collect nahi hote. Mana karne par bhi tools use kar sakte hain.': 'यह वैकल्पिक सेटिंग केवल सार्वजनिक पॉपअप में नाम और टूल दिखाती है। निजी ईमेल अलर्ट, लोकेशन या IP एकत्र नहीं किए जाते। मना करने पर भी आप टूल इस्तेमाल कर सकते हैं।',
      'Public popup mein mera naam aur khola gaya tool dikhaya ja sakta hai.': 'सार्वजनिक पॉपअप में मेरा नाम और खोला गया टूल दिखाया जा सकता है।',
      'Made with care for everyday work': 'रोज़मर्रा के काम के लिए स्नेह से बनाया गया'
    },
    bn: {
      'Search tools': 'টুল খুঁজুন', Search: 'খুঁজুন', 'Koi tool dhoondhein...': 'টুল খুঁজুন...',
      'CSC service dhoondhein...': 'CSC পরিষেবা খুঁজুন...',
      'Digital Seva ki service list se chuninda links — VLE login ya eligibility kuch services ke liye zaroori ho sakti hai.': 'ডিজিটাল সেবা তালিকা থেকে নির্বাচিত লিঙ্ক — কিছু পরিষেবার জন্য VLE লগইন বা যোগ্যতা লাগতে পারে।',
      'Safety note:': 'নিরাপত্তা নোট:',
      'CSC login credentials ya OTP is website par kabhi enter na karein. VLE-only transactions ke liye official Digital Seva portal hi use karein.': 'এই ওয়েবসাইটে কখনও CSC লগইন তথ্য বা OTP দেবেন না। VLE পরিষেবার জন্য অফিসিয়াল ডিজিটাল সেবা পোর্টাল ব্যবহার করুন।',
      'Hum aapke daily digital kaam ko thoda aur aasaan banane ke liye yahan hain.': 'আপনার দৈনন্দিন ডিজিটাল কাজ আরও সহজ করতে আমরা এখানে আছি।',
      'PDF, photo, print sheet aur text tools. PDF libraries internet se load hoti hain; aapki files device par hi process hoti hain.': 'PDF, ছবি, প্রিন্ট শিট ও টেক্সট টুল। PDF লাইব্রেরি ইন্টারনেট থেকে আসে; আপনার ফাইল ডিভাইসেই প্রক্রিয়াকৃত হয়।',
      'Useful drafts and print helpers, created in a fresh design. Your entered details stay in this browser.': 'দৈনন্দিন কাজের জন্য দরকারি খসড়া ও প্রিন্ট সহায়ক। আপনার দেওয়া তথ্য এই ব্রাউজারেই থাকে।',
      'Please note:': 'দয়া করে মনে রাখুন:',
      'Affidavit and agreement outputs are editable drafts, not legal advice or notarized documents. The bank statement tool creates a request letter only; obtain authentic statements from your bank. CSC bills are self-prepared receipts, not official CSC or government invoices.': 'হলফনামা ও চুক্তি সম্পাদনযোগ্য খসড়া, আইনি পরামর্শ বা নোটারাইজড নথি নয়। ব্যাঙ্ক স্টেটমেন্ট টুল শুধু অনুরোধপত্র তৈরি করে; আসল স্টেটমেন্ট ব্যাঙ্ক থেকে নিন। CSC বিল স্ব-প্রস্তুত রসিদ, সরকারি বা CSC চালান নয়।',
      'CSC Toolkit kya official CSC website hai?': 'CSC Toolkit কি অফিসিয়াল CSC ওয়েবসাইট?',
      'Nahi. CSC Toolkit ek independent tools website hai. CSC ID, password ya OTP yahan kabhi na daalein; VLE services ke liye official Digital Seva portal hi use karein.': 'না। CSC Toolkit একটি স্বতন্ত্র টুল ওয়েবসাইট। এখানে CSC ID, পাসওয়ার্ড বা OTP দেবেন না; VLE পরিষেবার জন্য অফিসিয়াল ডিজিটাল সেবা পোর্টাল ব্যবহার করুন।',
      'Tools use karne ke liye account kyun chahiye?': 'টুল ব্যবহার করতে অ্যাকাউন্ট কেন দরকার?',
      'Tool kholne se pehle login zaroori hai. Aapka 30-day free timer account ke pehle login par shuru hota hai aur usi account ke saath rehta hai.': 'টুল খোলার আগে লগইন করতে হবে। অ্যাকাউন্টে প্রথম লগইনের সময় ৩০ দিনের বিনামূল্যের সময় শুরু হয় এবং অ্যাকাউন্টের সঙ্গেই থাকে।',
      'Kya meri PDF ya photo website par upload hoti hai?': 'আমার PDF বা ছবি কি ওয়েবসাইটে আপলোড হয়?',
      'Is website ke photo aur PDF converters file ko aapke browser mein process karte hain; files CSC Toolkit server par upload nahi hoti. Documents handle karte waqt apne device aur browser ko secure rakhein.': 'ছবি ও PDF কনভার্টার আপনার ব্রাউজারেই ফাইল প্রক্রিয়া করে; ফাইল CSC Toolkit সার্ভারে আপলোড হয় না। নথি ব্যবহারের সময় ডিভাইস ও ব্রাউজার নিরাপদ রাখুন।',
      'Email confirmation na aaye to kya karein?': 'নিশ্চিতকরণ ইমেল না এলে কী করবেন?',
      'Inbox ke saath spam/junk folder check karein aur signup form ka resend option use karein. Email phir bhi na aaye to account ki email delivery setting website owner ko check karni hogi.': 'ইনবক্সের সঙ্গে স্প্যাম/জাঙ্ক ফোল্ডার দেখুন এবং সাইনআপ ফর্মের পুনরায় পাঠানোর বিকল্প ব্যবহার করুন। তবুও না এলে সাইটের মালিককে ইমেল সেটিং পরীক্ষা করতে হবে।',
      'Suggestion ya problem bhejein. Feedback dene ke liye login zaroori hai.': 'পরামর্শ বা সমস্যা জানান। মতামত পাঠাতে লগইন করতে হবে।',
      'Owner ko mera account email bhejein taaki woh mujhse reply kar sake.': 'সাইটের মালিককে আমার অ্যাকাউন্ট ইমেল দিন, যাতে তিনি উত্তর দিতে পারেন।',
      'Yeh optional setting sirf public popup mein naam aur tool dikhati hai. Private email alerts, location ya IP collect nahi hote. Mana karne par bhi tools use kar sakte hain.': 'এই ঐচ্ছিক সেটিং শুধু পাবলিক পপআপে নাম ও টুল দেখায়। ব্যক্তিগত ইমেল সতর্কতা, অবস্থান বা IP সংগ্রহ করা হয় না। সম্মতি না দিলেও টুল ব্যবহার করতে পারবেন।',
      'Public popup mein mera naam aur khola gaya tool dikhaya ja sakta hai.': 'পাবলিক পপআপে আমার নাম ও খোলা টুল দেখানো যেতে পারে।',
      'Made with care for everyday work': 'দৈনন্দিন কাজের জন্য যত্নসহ তৈরি'
    },
    gu: {
      'Search tools': 'ટૂલ શોધો', Search: 'શોધો', 'Koi tool dhoondhein...': 'ટૂલ શોધો...',
      'CSC service dhoondhein...': 'CSC સેવા શોધો...',
      'Digital Seva ki service list se chuninda links — VLE login ya eligibility kuch services ke liye zaroori ho sakti hai.': 'ડિજિટલ સેવા સૂચિમાંથી પસંદ કરેલી લિંક્સ — કેટલીક સેવાઓ માટે VLE લૉગિન અથવા પાત્રતા જરૂરી હોઈ શકે છે.',
      'Safety note:': 'સુરક્ષા નોંધ:',
      'CSC login credentials ya OTP is website par kabhi enter na karein. VLE-only transactions ke liye official Digital Seva portal hi use karein.': 'આ વેબસાઇટ પર CSC લૉગિન માહિતી અથવા OTP ક્યારેય દાખલ ન કરો. VLE સેવાઓ માટે સત્તાવાર ડિજિટલ સેવા પોર્ટલનો ઉપયોગ કરો.',
      'Hum aapke daily digital kaam ko thoda aur aasaan banane ke liye yahan hain.': 'તમારા રોજિંદા ડિજિટલ કામને થોડું સરળ બનાવવા માટે અમે અહીં છીએ.',
      'PDF, photo, print sheet aur text tools. PDF libraries internet se load hoti hain; aapki files device par hi process hoti hain.': 'PDF, ફોટો, પ્રિન્ટ શીટ અને ટેક્સ્ટ ટૂલ્સ. PDF લાઇબ્રેરી ઇન્ટરનેટથી લોડ થાય છે; તમારી ફાઇલો તમારા ડિવાઇસ પર જ પ્રક્રિયા થાય છે.',
      'Useful drafts and print helpers, created in a fresh design. Your entered details stay in this browser.': 'રોજિંદા કામ માટે ઉપયોગી ડ્રાફ્ટ અને પ્રિન્ટ સહાયકો. તમે દાખલ કરેલી વિગતો આ બ્રાઉઝરમાં જ રહે છે.',
      'Please note:': 'કૃપા કરીને નોંધો:',
      'Affidavit and agreement outputs are editable drafts, not legal advice or notarized documents. The bank statement tool creates a request letter only; obtain authentic statements from your bank. CSC bills are self-prepared receipts, not official CSC or government invoices.': 'સોગંદનામા અને કરાર સંપાદન કરી શકાય એવા ડ્રાફ્ટ છે, કાનૂની સલાહ કે નોટરાઇઝ્ડ દસ્તાવેજ નથી. બેંક સ્ટેટમેન્ટ ટૂલ ફક્ત વિનંતી પત્ર બનાવે છે; અસલ સ્ટેટમેન્ટ બેંકમાંથી મેળવો. CSC બિલ સ્વ-તૈયાર રસીદ છે, સત્તાવાર CSC કે સરકારી ઇન્વોઇસ નથી.',
      'CSC Toolkit kya official CSC website hai?': 'શું CSC Toolkit સત્તાવાર CSC વેબસાઇટ છે?',
      'Nahi. CSC Toolkit ek independent tools website hai. CSC ID, password ya OTP yahan kabhi na daalein; VLE services ke liye official Digital Seva portal hi use karein.': 'ના. CSC Toolkit સ્વતંત્ર ટૂલ વેબસાઇટ છે. અહીં CSC ID, પાસવર્ડ કે OTP ક્યારેય દાખલ ન કરો; VLE સેવાઓ માટે સત્તાવાર ડિજિટલ સેવા પોર્ટલ વાપરો.',
      'Tools use karne ke liye account kyun chahiye?': 'ટૂલ વાપરવા માટે ખાતું કેમ જોઈએ?',
      'Tool kholne se pehle login zaroori hai. Aapka 30-day free timer account ke pehle login par shuru hota hai aur usi account ke saath rehta hai.': 'ટૂલ ખોલતા પહેલાં લૉગિન જરૂરી છે. 30 દિવસનો મફત સમય ખાતાના પ્રથમ લૉગિનથી શરૂ થાય છે અને એ જ ખાતા સાથે જોડાયેલો રહે છે.',
      'Kya meri PDF ya photo website par upload hoti hai?': 'શું મારી PDF કે ફોટો વેબસાઇટ પર અપલોડ થાય છે?',
      'Is website ke photo aur PDF converters file ko aapke browser mein process karte hain; files CSC Toolkit server par upload nahi hoti. Documents handle karte waqt apne device aur browser ko secure rakhein.': 'ફોટો અને PDF કન્વર્ટર ફાઇલને તમારા બ્રાઉઝરમાં પ્રક્રિયા કરે છે; ફાઇલો CSC Toolkit સર્વર પર અપલોડ થતી નથી. દસ્તાવેજો વાપરતી વખતે તમારું ડિવાઇસ અને બ્રાઉઝર સુરક્ષિત રાખો.',
      'Email confirmation na aaye to kya karein?': 'પુષ્ટિ ઈમેલ ન આવે તો શું કરવું?',
      'Inbox ke saath spam/junk folder check karein aur signup form ka resend option use karein. Email phir bhi na aaye to account ki email delivery setting website owner ko check karni hogi.': 'ઇનબૉક્સ સાથે સ્પામ/જંક ફોલ્ડર તપાસો અને સાઇનઅપ ફોર્મમાં ફરી મોકલવાનો વિકલ્પ વાપરો. છતાં ઈમેલ ન આવે તો વેબસાઇટ માલિકે ઈમેલ સેટિંગ તપાસવી પડશે.',
      'Suggestion ya problem bhejein. Feedback dene ke liye login zaroori hai.': 'સૂચન અથવા સમસ્યા મોકલો. પ્રતિસાદ આપવા લૉગિન જરૂરી છે.',
      'Owner ko mera account email bhejein taaki woh mujhse reply kar sake.': 'મારો જવાબ આપવા માટે વેબસાઇટ માલિક સાથે મારું ખાતાનું ઈમેલ શેર કરો.',
      'Yeh optional setting sirf public popup mein naam aur tool dikhati hai. Private email alerts, location ya IP collect nahi hote. Mana karne par bhi tools use kar sakte hain.': 'આ વૈકલ્પિક સેટિંગ ફક્ત જાહેર પૉપઅપમાં નામ અને ટૂલ બતાવે છે. ખાનગી ઈમેલ સૂચનાઓ, સ્થાન કે IP એકત્ર થતું નથી. સંમતિ ન આપો તો પણ ટૂલ્સ વાપરી શકો છો.',
      'Public popup mein mera naam aur khola gaya tool dikhaya ja sakta hai.': 'જાહેર પૉપઅપમાં મારું નામ અને ખોલેલું ટૂલ બતાવી શકાય છે.',
      'Made with care for everyday work': 'રોજિંદા કામ માટે કાળજીપૂર્વક બનાવ્યું'
    },
    mr: {
      'Search tools': 'साधने शोधा', Search: 'शोधा', 'Koi tool dhoondhein...': 'साधन शोधा...',
      'CSC service dhoondhein...': 'CSC सेवा शोधा...',
      'Digital Seva ki service list se chuninda links — VLE login ya eligibility kuch services ke liye zaroori ho sakti hai.': 'डिजिटल सेवा यादीतील निवडक दुवे — काही सेवांसाठी VLE लॉगिन किंवा पात्रता आवश्यक असू शकते.',
      'Safety note:': 'सुरक्षा सूचना:',
      'CSC login credentials ya OTP is website par kabhi enter na karein. VLE-only transactions ke liye official Digital Seva portal hi use karein.': 'या वेबसाइटवर CSC लॉगिन माहिती किंवा OTP कधीही टाकू नका. VLE सेवांसाठी अधिकृत डिजिटल सेवा पोर्टलच वापरा.',
      'Hum aapke daily digital kaam ko thoda aur aasaan banane ke liye yahan hain.': 'तुमची रोजची डिजिटल कामे थोडी सोपी करण्यासाठी आम्ही येथे आहोत.',
      'PDF, photo, print sheet aur text tools. PDF libraries internet se load hoti hain; aapki files device par hi process hoti hain.': 'PDF, फोटो, प्रिंट शीट आणि मजकूर साधने. PDF लायब्ररी इंटरनेटवरून लोड होतात; तुमच्या फाइल्स डिव्हाइसवरच प्रक्रिया होतात.',
      'Useful drafts and print helpers, created in a fresh design. Your entered details stay in this browser.': 'रोजच्या कामासाठी उपयुक्त मसुदे आणि प्रिंट सहाय्यक. तुम्ही भरलेली माहिती याच ब्राउझरमध्ये राहते.',
      'Please note:': 'कृपया लक्षात घ्या:',
      'Affidavit and agreement outputs are editable drafts, not legal advice or notarized documents. The bank statement tool creates a request letter only; obtain authentic statements from your bank. CSC bills are self-prepared receipts, not official CSC or government invoices.': 'प्रतिज्ञापत्र आणि करार हे संपादनयोग्य मसुदे आहेत; कायदेशीर सल्ला किंवा नोटरीकृत दस्तऐवज नाहीत. बँक स्टेटमेंट साधन फक्त विनंतीपत्र तयार करते; अधिकृत स्टेटमेंट बँकेकडून घ्या. CSC बिले स्वतः तयार केलेल्या पावत्या आहेत, अधिकृत CSC किंवा सरकारी चलन नाहीत.',
      'CSC Toolkit kya official CSC website hai?': 'CSC Toolkit ही अधिकृत CSC वेबसाइट आहे का?',
      'Nahi. CSC Toolkit ek independent tools website hai. CSC ID, password ya OTP yahan kabhi na daalein; VLE services ke liye official Digital Seva portal hi use karein.': 'नाही. CSC Toolkit ही स्वतंत्र साधनांची वेबसाइट आहे. येथे CSC ID, पासवर्ड किंवा OTP टाकू नका; VLE सेवांसाठी अधिकृत डिजिटल सेवा पोर्टल वापरा.',
      'Tools use karne ke liye account kyun chahiye?': 'साधने वापरण्यासाठी खाते का आवश्यक आहे?',
      'Tool kholne se pehle login zaroori hai. Aapka 30-day free timer account ke pehle login par shuru hota hai aur usi account ke saath rehta hai.': 'साधन उघडण्यापूर्वी लॉगिन आवश्यक आहे. 30 दिवसांचा मोफत कालावधी खात्याच्या पहिल्या लॉगिनपासून सुरू होतो आणि त्याच खात्याशी जोडलेला राहतो.',
      'Kya meri PDF ya photo website par upload hoti hai?': 'माझी PDF किंवा फोटो वेबसाइटवर अपलोड होते का?',
      'Is website ke photo aur PDF converters file ko aapke browser mein process karte hain; files CSC Toolkit server par upload nahi hoti. Documents handle karte waqt apne device aur browser ko secure rakhein.': 'फोटो आणि PDF कन्व्हर्टर फाइल तुमच्या ब्राउझरमध्ये प्रक्रिया करतात; फाइल्स CSC Toolkit सर्व्हरवर अपलोड होत नाहीत. दस्तऐवज हाताळताना डिव्हाइस आणि ब्राउझर सुरक्षित ठेवा.',
      'Email confirmation na aaye to kya karein?': 'पुष्टीचा ईमेल न आल्यास काय करावे?',
      'Inbox ke saath spam/junk folder check karein aur signup form ka resend option use karein. Email phir bhi na aaye to account ki email delivery setting website owner ko check karni hogi.': 'इनबॉक्ससोबत स्पॅम/जंक फोल्डर तपासा आणि साइनअप फॉर्ममधील पुन्हा पाठवण्याचा पर्याय वापरा. तरीही ईमेल न आल्यास वेबसाइट मालकाने ईमेल सेटिंग तपासावी.',
      'Suggestion ya problem bhejein. Feedback dene ke liye login zaroori hai.': 'सूचना किंवा समस्या पाठवा. अभिप्राय देण्यासाठी लॉगिन आवश्यक आहे.',
      'Owner ko mera account email bhejein taaki woh mujhse reply kar sake.': 'वेबसाइट मालकाला माझ्या खात्याचा ईमेल पाठवा, म्हणजे ते मला उत्तर देऊ शकतील.',
      'Yeh optional setting sirf public popup mein naam aur tool dikhati hai. Private email alerts, location ya IP collect nahi hote. Mana karne par bhi tools use kar sakte hain.': 'ही ऐच्छिक सेटिंग फक्त सार्वजनिक पॉपअपमध्ये नाव आणि साधन दाखवते. खाजगी ईमेल सूचना, स्थान किंवा IP गोळा होत नाही. नकार दिला तरी साधने वापरता येतील.',
      'Public popup mein mera naam aur khola gaya tool dikhaya ja sakta hai.': 'सार्वजनिक पॉपअपमध्ये माझे नाव आणि उघडलेले साधन दाखवले जाऊ शकते.',
      'Made with care for everyday work': 'रोजच्या कामासाठी जिव्हाळ्याने बनवले'
    },
    pa: {
      'Search tools': 'ਟੂਲ ਖੋਜੋ', Search: 'ਖੋਜੋ', 'Koi tool dhoondhein...': 'ਟੂਲ ਖੋਜੋ...',
      'CSC service dhoondhein...': 'CSC ਸੇਵਾ ਖੋਜੋ...',
      'Digital Seva ki service list se chuninda links — VLE login ya eligibility kuch services ke liye zaroori ho sakti hai.': 'ਡਿਜੀਟਲ ਸੇਵਾ ਸੂਚੀ ਤੋਂ ਚੁਣੇ ਲਿੰਕ — ਕੁਝ ਸੇਵਾਵਾਂ ਲਈ VLE ਲੌਗਇਨ ਜਾਂ ਯੋਗਤਾ ਲੋੜੀਂਦੀ ਹੋ ਸਕਦੀ ਹੈ।',
      'Safety note:': 'ਸੁਰੱਖਿਆ ਨੋਟ:',
      'CSC login credentials ya OTP is website par kabhi enter na karein. VLE-only transactions ke liye official Digital Seva portal hi use karein.': 'ਇਸ ਵੈੱਬਸਾਈਟ ਉੱਤੇ CSC ਲੌਗਇਨ ਜਾਣਕਾਰੀ ਜਾਂ OTP ਕਦੇ ਨਾ ਪਾਓ। VLE ਸੇਵਾਵਾਂ ਲਈ ਅਧਿਕਾਰਤ ਡਿਜੀਟਲ ਸੇਵਾ ਪੋਰਟਲ ਵਰਤੋ।',
      'Hum aapke daily digital kaam ko thoda aur aasaan banane ke liye yahan hain.': 'ਤੁਹਾਡੇ ਰੋਜ਼ਾਨਾ ਡਿਜੀਟਲ ਕੰਮ ਸੌਖੇ ਕਰਨ ਲਈ ਅਸੀਂ ਇੱਥੇ ਹਾਂ।',
      'PDF, photo, print sheet aur text tools. PDF libraries internet se load hoti hain; aapki files device par hi process hoti hain.': 'PDF, ਫੋਟੋ, ਪ੍ਰਿੰਟ ਸ਼ੀਟ ਅਤੇ ਟੈਕਸਟ ਟੂਲ। PDF ਲਾਇਬ੍ਰੇਰੀਆਂ ਇੰਟਰਨੈੱਟ ਤੋਂ ਲੋਡ ਹੁੰਦੀਆਂ ਹਨ; ਤੁਹਾਡੀਆਂ ਫਾਈਲਾਂ ਡਿਵਾਈਸ ਉੱਤੇ ਹੀ ਪ੍ਰੋਸੈਸ ਹੁੰਦੀਆਂ ਹਨ।',
      'Useful drafts and print helpers, created in a fresh design. Your entered details stay in this browser.': 'ਰੋਜ਼ਾਨਾ ਕੰਮ ਲਈ ਲਾਭਦਾਇਕ ਡਰਾਫਟ ਅਤੇ ਪ੍ਰਿੰਟ ਸਹਾਇਕ। ਤੁਹਾਡੇ ਭਰੇ ਵੇਰਵੇ ਇਸੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ।',
      'Please note:': 'ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਦਿਓ:',
      'Affidavit and agreement outputs are editable drafts, not legal advice or notarized documents. The bank statement tool creates a request letter only; obtain authentic statements from your bank. CSC bills are self-prepared receipts, not official CSC or government invoices.': 'ਹਲਫ਼ਨਾਮੇ ਅਤੇ ਸਮਝੌਤੇ ਸੋਧਣਯੋਗ ਡਰਾਫਟ ਹਨ, ਕਾਨੂੰਨੀ ਸਲਾਹ ਜਾਂ ਨੋਟਰੀ ਕੀਤੇ ਦਸਤਾਵੇਜ਼ ਨਹੀਂ। ਬੈਂਕ ਸਟੇਟਮੈਂਟ ਟੂਲ ਸਿਰਫ਼ ਬੇਨਤੀ ਪੱਤਰ ਬਣਾਉਂਦਾ ਹੈ; ਅਸਲੀ ਸਟੇਟਮੈਂਟ ਬੈਂਕ ਤੋਂ ਲਵੋ। CSC ਬਿੱਲ ਆਪਣੇ ਬਣਾਏ ਰਸੀਦ ਹਨ, ਅਧਿਕਾਰਤ CSC ਜਾਂ ਸਰਕਾਰੀ ਚਲਾਨ ਨਹੀਂ।',
      'CSC Toolkit kya official CSC website hai?': 'ਕੀ CSC Toolkit ਅਧਿਕਾਰਤ CSC ਵੈੱਬਸਾਈਟ ਹੈ?',
      'Nahi. CSC Toolkit ek independent tools website hai. CSC ID, password ya OTP yahan kabhi na daalein; VLE services ke liye official Digital Seva portal hi use karein.': 'ਨਹੀਂ। CSC Toolkit ਇੱਕ ਸੁਤੰਤਰ ਟੂਲ ਵੈੱਬਸਾਈਟ ਹੈ। ਇੱਥੇ CSC ID, ਪਾਸਵਰਡ ਜਾਂ OTP ਨਾ ਪਾਓ; VLE ਸੇਵਾਵਾਂ ਲਈ ਅਧਿਕਾਰਤ ਡਿਜੀਟਲ ਸੇਵਾ ਪੋਰਟਲ ਵਰਤੋ।',
      'Tools use karne ke liye account kyun chahiye?': 'ਟੂਲ ਵਰਤਣ ਲਈ ਖਾਤਾ ਕਿਉਂ ਚਾਹੀਦਾ ਹੈ?',
      'Tool kholne se pehle login zaroori hai. Aapka 30-day free timer account ke pehle login par shuru hota hai aur usi account ke saath rehta hai.': 'ਟੂਲ ਖੋਲ੍ਹਣ ਤੋਂ ਪਹਿਲਾਂ ਲੌਗਇਨ ਲਾਜ਼ਮੀ ਹੈ। 30 ਦਿਨਾਂ ਦਾ ਮੁਫ਼ਤ ਸਮਾਂ ਪਹਿਲੇ ਲੌਗਇਨ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ ਅਤੇ ਉਸੇ ਖਾਤੇ ਨਾਲ ਜੁੜਿਆ ਰਹਿੰਦਾ ਹੈ।',
      'Kya meri PDF ya photo website par upload hoti hai?': 'ਕੀ ਮੇਰੀ PDF ਜਾਂ ਫੋਟੋ ਵੈੱਬਸਾਈਟ ਉੱਤੇ ਅੱਪਲੋਡ ਹੁੰਦੀ ਹੈ?',
      'Is website ke photo aur PDF converters file ko aapke browser mein process karte hain; files CSC Toolkit server par upload nahi hoti. Documents handle karte waqt apne device aur browser ko secure rakhein.': 'ਫੋਟੋ ਅਤੇ PDF ਕਨਵਰਟਰ ਫਾਈਲਾਂ ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਪ੍ਰੋਸੈਸ ਕਰਦੇ ਹਨ; ਫਾਈਲਾਂ CSC Toolkit ਸਰਵਰ ਉੱਤੇ ਅੱਪਲੋਡ ਨਹੀਂ ਹੁੰਦੀਆਂ। ਦਸਤਾਵੇਜ਼ ਵਰਤਦਿਆਂ ਡਿਵਾਈਸ ਅਤੇ ਬ੍ਰਾਊਜ਼ਰ ਸੁਰੱਖਿਅਤ ਰੱਖੋ।',
      'Email confirmation na aaye to kya karein?': 'ਪੁਸ਼ਟੀ ਈਮੇਲ ਨਾ ਆਵੇ ਤਾਂ ਕੀ ਕਰੀਏ?',
      'Inbox ke saath spam/junk folder check karein aur signup form ka resend option use karein. Email phir bhi na aaye to account ki email delivery setting website owner ko check karni hogi.': 'ਇਨਬਾਕਸ ਨਾਲ ਸਪੈਮ/ਜੰਕ ਫੋਲਡਰ ਵੀ ਵੇਖੋ ਅਤੇ ਸਾਈਨਅੱਪ ਫਾਰਮ ਦਾ ਮੁੜ ਭੇਜਣ ਵਾਲਾ ਵਿਕਲਪ ਵਰਤੋ। ਫਿਰ ਵੀ ਈਮੇਲ ਨਾ ਆਵੇ ਤਾਂ ਵੈੱਬਸਾਈਟ ਮਾਲਕ ਨੂੰ ਈਮੇਲ ਸੈਟਿੰਗ ਜਾਂਚਣੀ ਪਵੇਗੀ।',
      'Suggestion ya problem bhejein. Feedback dene ke liye login zaroori hai.': 'ਸੁਝਾਅ ਜਾਂ ਸਮੱਸਿਆ ਭੇਜੋ। ਫੀਡਬੈਕ ਲਈ ਲੌਗਇਨ ਲਾਜ਼ਮੀ ਹੈ।',
      'Owner ko mera account email bhejein taaki woh mujhse reply kar sake.': 'ਮੇਰੇ ਖਾਤੇ ਦੀ ਈਮੇਲ ਮਾਲਕ ਨਾਲ ਸਾਂਝੀ ਕਰੋ ਤਾਂ ਜੋ ਉਹ ਜਵਾਬ ਦੇ ਸਕਣ।',
      'Yeh optional setting sirf public popup mein naam aur tool dikhati hai. Private email alerts, location ya IP collect nahi hote. Mana karne par bhi tools use kar sakte hain.': 'ਇਹ ਚੋਣਵੀਂ ਸੈਟਿੰਗ ਸਿਰਫ਼ ਜਨਤਕ ਪੌਪਅੱਪ ਵਿੱਚ ਨਾਮ ਅਤੇ ਟੂਲ ਦਿਖਾਉਂਦੀ ਹੈ। ਨਿੱਜੀ ਈਮੇਲ ਸੁਨੇਹੇ, ਟਿਕਾਣਾ ਜਾਂ IP ਇਕੱਠੇ ਨਹੀਂ ਹੁੰਦੇ। ਇਨਕਾਰ ਕਰਨ ਉੱਤੇ ਵੀ ਟੂਲ ਵਰਤ ਸਕਦੇ ਹੋ।',
      'Public popup mein mera naam aur khola gaya tool dikhaya ja sakta hai.': 'ਜਨਤਕ ਪੌਪਅੱਪ ਵਿੱਚ ਮੇਰਾ ਨਾਮ ਅਤੇ ਖੋਲ੍ਹਿਆ ਟੂਲ ਦਿਖਾਇਆ ਜਾ ਸਕਦਾ ਹੈ।',
      'Made with care for everyday work': 'ਰੋਜ਼ਾਨਾ ਕੰਮ ਲਈ ਪਿਆਰ ਨਾਲ ਬਣਾਇਆ'
    },
    ta: {
      'Search tools': 'கருவிகளைத் தேடுங்கள்', Search: 'தேடு', 'Koi tool dhoondhein...': 'கருவியைத் தேடுங்கள்...',
      'CSC service dhoondhein...': 'CSC சேவையைத் தேடுங்கள்...',
      'Digital Seva ki service list se chuninda links — VLE login ya eligibility kuch services ke liye zaroori ho sakti hai.': 'டிஜிட்டல் சேவைப் பட்டியலில் தேர்ந்தெடுத்த இணைப்புகள் — சில சேவைகளுக்கு VLE உள்நுழைவு அல்லது தகுதி தேவைப்படலாம்.',
      'Safety note:': 'பாதுகாப்புக் குறிப்பு:',
      'CSC login credentials ya OTP is website par kabhi enter na karein. VLE-only transactions ke liye official Digital Seva portal hi use karein.': 'இந்த இணையதளத்தில் CSC உள்நுழைவு விவரங்கள் அல்லது OTP-ஐ ஒருபோதும் உள்ளிட வேண்டாம். VLE சேவைகளுக்கு அதிகாரப்பூர்வ டிஜிட்டல் சேவை தளத்தைப் பயன்படுத்தவும்.',
      'Hum aapke daily digital kaam ko thoda aur aasaan banane ke liye yahan hain.': 'உங்கள் அன்றாட டிஜிட்டல் பணிகளை எளிதாக்க நாங்கள் இங்கே இருக்கிறோம்.',
      'PDF, photo, print sheet aur text tools. PDF libraries internet se load hoti hain; aapki files device par hi process hoti hain.': 'PDF, புகைப்படம், அச்சுத் தாள் மற்றும் உரைக் கருவிகள். PDF நூலகங்கள் இணையத்திலிருந்து ஏற்றப்படும்; கோப்புகள் உங்கள் சாதனத்திலேயே செயலாக்கப்படும்.',
      'Useful drafts and print helpers, created in a fresh design. Your entered details stay in this browser.': 'அன்றாடப் பணிகளுக்கான பயனுள்ள வரைவு மற்றும் அச்சு உதவிகள். நீங்கள் உள்ளிட்ட விவரங்கள் இந்த உலாவியிலேயே இருக்கும்.',
      'Please note:': 'கவனிக்கவும்:',
      'Affidavit and agreement outputs are editable drafts, not legal advice or notarized documents. The bank statement tool creates a request letter only; obtain authentic statements from your bank. CSC bills are self-prepared receipts, not official CSC or government invoices.': 'உறுதிமொழி மற்றும் ஒப்பந்தங்கள் திருத்தக்கூடிய வரைவுகள்; சட்ட ஆலோசனையோ நோட்டரி ஆவணங்களோ அல்ல. வங்கி அறிக்கை கருவி கோரிக்கைக் கடிதத்தை மட்டுமே உருவாக்கும்; உண்மையான அறிக்கையை வங்கியிலிருந்து பெறுங்கள். CSC ரசீதுகள் அதிகாரப்பூர்வ CSC அல்லது அரசு விலைப்பட்டியல் அல்ல.',
      'CSC Toolkit kya official CSC website hai?': 'CSC Toolkit அதிகாரப்பூர்வ CSC இணையதளமா?',
      'Nahi. CSC Toolkit ek independent tools website hai. CSC ID, password ya OTP yahan kabhi na daalein; VLE services ke liye official Digital Seva portal hi use karein.': 'இல்லை. CSC Toolkit ஒரு தனித்துவமான கருவி இணையதளம். இங்கே CSC ID, கடவுச்சொல் அல்லது OTP-ஐ உள்ளிட வேண்டாம்; VLE சேவைகளுக்கு அதிகாரப்பூர்வ டிஜிட்டல் சேவை தளத்தைப் பயன்படுத்தவும்.',
      'Tools use karne ke liye account kyun chahiye?': 'கருவிகளைப் பயன்படுத்த கணக்கு ஏன் தேவை?',
      'Tool kholne se pehle login zaroori hai. Aapka 30-day free timer account ke pehle login par shuru hota hai aur usi account ke saath rehta hai.': 'கருவியைத் திறக்கும் முன் உள்நுழைய வேண்டும். கணக்கின் முதல் உள்நுழைவில் 30 நாள் இலவச காலம் தொடங்கி அதே கணக்குடன் இணைந்திருக்கும்.',
      'Kya meri PDF ya photo website par upload hoti hai?': 'எனது PDF அல்லது புகைப்படம் இணையதளத்தில் பதிவேற்றப்படுமா?',
      'Is website ke photo aur PDF converters file ko aapke browser mein process karte hain; files CSC Toolkit server par upload nahi hoti. Documents handle karte waqt apne device aur browser ko secure rakhein.': 'புகைப்படம் மற்றும் PDF மாற்றிகள் கோப்புகளை உங்கள் உலாவியில் செயலாக்கும்; CSC Toolkit சேவையகத்தில் பதிவேற்றாது. ஆவணங்களைக் கையாளும்போது சாதனத்தையும் உலாவியையும் பாதுகாப்பாக வைத்திருங்கள்.',
      'Email confirmation na aaye to kya karein?': 'உறுதிப்படுத்தல் மின்னஞ்சல் வராவிட்டால் என்ன செய்வது?',
      'Inbox ke saath spam/junk folder check karein aur signup form ka resend option use karein. Email phir bhi na aaye to account ki email delivery setting website owner ko check karni hogi.': 'இன்பாக்ஸ் மற்றும் ஸ்பாம்/ஜங்க் கோப்புறையைச் சரிபார்த்து, மீண்டும் அனுப்பும் விருப்பத்தைப் பயன்படுத்தவும். இன்னும் வராவிட்டால் இணையதள உரிமையாளர் மின்னஞ்சல் அமைப்பைச் சரிபார்க்க வேண்டும்.',
      'Suggestion ya problem bhejein. Feedback dene ke liye login zaroori hai.': 'பரிந்துரை அல்லது சிக்கலை அனுப்புங்கள். கருத்து தெரிவிக்க உள்நுழைய வேண்டும்.',
      'Owner ko mera account email bhejein taaki woh mujhse reply kar sake.': 'எனக்குப் பதிலளிக்க தள உரிமையாளருடன் எனது கணக்கு மின்னஞ்சலைப் பகிரவும்.',
      'Yeh optional setting sirf public popup mein naam aur tool dikhati hai. Private email alerts, location ya IP collect nahi hote. Mana karne par bhi tools use kar sakte hain.': 'இந்த விருப்ப அமைப்பு பொது பாப்அப்பில் பெயரையும் கருவியையும் மட்டுமே காட்டும். தனிப்பட்ட மின்னஞ்சல் எச்சரிக்கை, இருப்பிடம் அல்லது IP சேகரிக்கப்படாது. மறுத்தாலும் கருவிகளைப் பயன்படுத்தலாம்.',
      'Public popup mein mera naam aur khola gaya tool dikhaya ja sakta hai.': 'பொது பாப்அப்பில் எனது பெயரும் திறந்த கருவியும் காட்டப்படலாம்.',
      'Made with care for everyday work': 'அன்றாடப் பணிக்காக அக்கறையுடன் உருவாக்கப்பட்டது'
    },
    te: {
      'Search tools': 'సాధనాలను వెతకండి', Search: 'వెతకండి', 'Koi tool dhoondhein...': 'సాధనాన్ని వెతకండి...',
      'CSC service dhoondhein...': 'CSC సేవను వెతకండి...',
      'Digital Seva ki service list se chuninda links — VLE login ya eligibility kuch services ke liye zaroori ho sakti hai.': 'డిజిటల్ సేవా జాబితాలోని ఎంపిక చేసిన లింకులు — కొన్ని సేవలకు VLE లాగిన్ లేదా అర్హత అవసరం కావచ్చు.',
      'Safety note:': 'భద్రతా సూచన:',
      'CSC login credentials ya OTP is website par kabhi enter na karein. VLE-only transactions ke liye official Digital Seva portal hi use karein.': 'ఈ వెబ్‌సైట్‌లో CSC లాగిన్ వివరాలు లేదా OTP ఎప్పుడూ నమోదు చేయవద్దు. VLE సేవల కోసం అధికారిక డిజిటల్ సేవా పోర్టల్‌ను ఉపయోగించండి.',
      'Hum aapke daily digital kaam ko thoda aur aasaan banane ke liye yahan hain.': 'మీ రోజువారీ డిజిటల్ పనులను సులభతరం చేయడానికి మేము ఇక్కడ ఉన్నాము.',
      'PDF, photo, print sheet aur text tools. PDF libraries internet se load hoti hain; aapki files device par hi process hoti hain.': 'PDF, ఫోటో, ప్రింట్ షీట్ మరియు టెక్స్ట్ సాధనాలు. PDF లైబ్రరీలు ఇంటర్నెట్ నుండి లోడ్ అవుతాయి; మీ ఫైళ్లు మీ పరికరంలోనే ప్రాసెస్ అవుతాయి.',
      'Useful drafts and print helpers, created in a fresh design. Your entered details stay in this browser.': 'రోజువారీ పనుల కోసం ఉపయోగకరమైన డ్రాఫ్ట్‌లు, ప్రింట్ సహాయకాలు. మీరు నమోదు చేసిన వివరాలు ఈ బ్రౌజర్‌లోనే ఉంటాయి.',
      'Please note:': 'దయచేసి గమనించండి:',
      'Affidavit and agreement outputs are editable drafts, not legal advice or notarized documents. The bank statement tool creates a request letter only; obtain authentic statements from your bank. CSC bills are self-prepared receipts, not official CSC or government invoices.': 'అఫిడవిట్, ఒప్పందాలు సవరించగల డ్రాఫ్ట్‌లు మాత్రమే; న్యాయ సలహా లేదా నోటరీ పత్రాలు కావు. బ్యాంక్ స్టేట్‌మెంట్ సాధనం అభ్యర్థన లేఖను మాత్రమే తయారు చేస్తుంది; అసలు స్టేట్‌మెంట్‌ను బ్యాంక్ నుండి పొందండి. CSC బిల్లులు అధికారిక CSC లేదా ప్రభుత్వ ఇన్‌వాయిస్‌లు కావు.',
      'CSC Toolkit kya official CSC website hai?': 'CSC Toolkit అధికారిక CSC వెబ్‌సైటా?',
      'Nahi. CSC Toolkit ek independent tools website hai. CSC ID, password ya OTP yahan kabhi na daalein; VLE services ke liye official Digital Seva portal hi use karein.': 'కాదు. CSC Toolkit స్వతంత్ర సాధనాల వెబ్‌సైట్. ఇక్కడ CSC ID, పాస్‌వర్డ్ లేదా OTP నమోదు చేయవద్దు; VLE సేవలకు అధికారిక డిజిటల్ సేవా పోర్టల్‌ను ఉపయోగించండి.',
      'Tools use karne ke liye account kyun chahiye?': 'సాధనాలను ఉపయోగించడానికి ఖాతా ఎందుకు అవసరం?',
      'Tool kholne se pehle login zaroori hai. Aapka 30-day free timer account ke pehle login par shuru hota hai aur usi account ke saath rehta hai.': 'సాధనాన్ని తెరవడానికి ముందు లాగిన్ అవసరం. ఖాతాలో మొదటి లాగిన్‌తో 30 రోజుల ఉచిత గడువు ప్రారంభమై అదే ఖాతాకు అనుసంధానమై ఉంటుంది.',
      'Kya meri PDF ya photo website par upload hoti hai?': 'నా PDF లేదా ఫోటో వెబ్‌సైట్‌కు అప్‌లోడ్ అవుతుందా?',
      'Is website ke photo aur PDF converters file ko aapke browser mein process karte hain; files CSC Toolkit server par upload nahi hoti. Documents handle karte waqt apne device aur browser ko secure rakhein.': 'ఫోటో, PDF కన్వర్టర్లు ఫైళ్లను మీ బ్రౌజర్‌లోనే ప్రాసెస్ చేస్తాయి; CSC Toolkit సర్వర్‌కు అప్‌లోడ్ చేయవు. పత్రాలను నిర్వహించేటప్పుడు మీ పరికరం, బ్రౌజర్‌ను సురక్షితంగా ఉంచండి.',
      'Email confirmation na aaye to kya karein?': 'నిర్ధారణ ఇమెయిల్ రాకపోతే ఏమి చేయాలి?',
      'Inbox ke saath spam/junk folder check karein aur signup form ka resend option use karein. Email phir bhi na aaye to account ki email delivery setting website owner ko check karni hogi.': 'ఇన్‌బాక్స్‌తో పాటు స్పామ్/జంక్ ఫోల్డర్‌ను చూడండి, సైన్‌అప్‌లో మళ్లీ పంపే ఎంపికను ఉపయోగించండి. అయినా రాకపోతే వెబ్‌సైట్ యజమాని ఇమెయిల్ సెట్టింగ్‌ను తనిఖీ చేయాలి.',
      'Suggestion ya problem bhejein. Feedback dene ke liye login zaroori hai.': 'సూచన లేదా సమస్యను పంపండి. అభిప్రాయం పంపడానికి లాగిన్ అవసరం.',
      'Owner ko mera account email bhejein taaki woh mujhse reply kar sake.': 'నాకు సమాధానం ఇవ్వడానికి నా ఖాతా ఇమెయిల్‌ను సైట్ యజమానితో పంచుకోండి.',
      'Yeh optional setting sirf public popup mein naam aur tool dikhati hai. Private email alerts, location ya IP collect nahi hote. Mana karne par bhi tools use kar sakte hain.': 'ఈ ఐచ్ఛిక సెట్టింగ్ పబ్లిక్ పాప్‌అప్‌లో పేరు, సాధనాన్ని మాత్రమే చూపుతుంది. ప్రైవేట్ ఇమెయిల్ హెచ్చరికలు, స్థానం లేదా IP సేకరించబడవు. అంగీకరించకపోయినా సాధనాలను ఉపయోగించవచ్చు.',
      'Public popup mein mera naam aur khola gaya tool dikhaya ja sakta hai.': 'పబ్లిక్ పాప్‌అప్‌లో నా పేరు, తెరిచిన సాధనం చూపబడవచ్చు.',
      'Made with care for everyday work': 'రోజువారీ పనుల కోసం శ్రద్ధతో రూపొందించబడింది'
    }
  };

  const pricingCopy = {
    en: {
      'Login ke baad 30 din tak tools use karein.': 'Use the tools for 30 days after logging in.',
      'All available tools': 'All available tools', 'Tools use karne ke liye login required': 'Login required to use tools',
      'Payment details abhi nahi': 'No payment details required yet', 'Monthly subscription': 'Monthly subscription',
      'Heavy daily use ke liye. ₹99 har mahine auto-renew hoga.': 'For heavy daily use. ₹99 auto-renews every month.',
      'All available tools after free trial': 'All available tools after the free trial',
      'Monthly auto-renewal': 'Monthly auto-renewal', 'Cancel through Razorpay': 'Cancel through Razorpay',
      'Get Premium': 'Get Premium', 'Yearly subscription': 'Yearly subscription',
      '₹3,999 har saal auto-renew hoga.': '₹3,999 auto-renews every year.',
      'Yearly auto-renewal': 'Yearly auto-renewal', 'Choose Yearly': 'Choose yearly',
      'Dono plans 100 billing cycles tak auto-renew hote hain. Renewal se pehle Razorpay par cancellation ki ja sakti hai.': 'Both plans auto-renew for up to 100 billing cycles. You can cancel through Razorpay before renewal.',
      'Premium checkout abhi active nahi hai. Payment setup complete hone tak aap is page se subscription purchase nahi kar sakte.': 'Premium checkout is not active yet. You cannot purchase a subscription here until payment setup is complete.',
      Subscription: 'Subscription', Converter: 'Converter', Help: 'Help', Feedback: 'Feedback'
    },
    hi: {
      'Login ke baad 30 din tak tools use karein.': 'लॉगिन के बाद 30 दिन तक टूल इस्तेमाल करें।',
      'All available tools': 'सभी उपलब्ध टूल', 'Tools use karne ke liye login required': 'टूल इस्तेमाल करने के लिए लॉगिन ज़रूरी',
      'Payment details abhi nahi': 'अभी भुगतान की जानकारी नहीं चाहिए', 'Monthly subscription': 'मासिक सदस्यता',
      'Heavy daily use ke liye. ₹99 har mahine auto-renew hoga.': 'रोज़ाना अधिक उपयोग के लिए। ₹99 हर महीने अपने-आप नवीनीकृत होगा।',
      'All available tools after free trial': 'मुफ़्त अवधि के बाद सभी उपलब्ध टूल',
      'Monthly auto-renewal': 'हर महीने स्वतः नवीनीकरण', 'Cancel through Razorpay': 'Razorpay से रद्द करें',
      'Get Premium': 'प्रीमियम लें', 'Yearly subscription': 'वार्षिक सदस्यता',
      '₹3,999 har saal auto-renew hoga.': '₹3,999 हर साल अपने-आप नवीनीकृत होगा।',
      'Yearly auto-renewal': 'हर साल स्वतः नवीनीकरण', 'Choose Yearly': 'वार्षिक चुनें',
      'Dono plans 100 billing cycles tak auto-renew hote hain. Renewal se pehle Razorpay par cancellation ki ja sakti hai.': 'दोनों प्लान अधिकतम 100 बिलिंग चक्रों तक अपने-आप नवीनीकृत होते हैं। नवीनीकरण से पहले Razorpay पर रद्द कर सकते हैं।',
      'Premium checkout abhi active nahi hai. Payment setup complete hone tak aap is page se subscription purchase nahi kar sakte.': 'प्रीमियम भुगतान अभी चालू नहीं है। भुगतान सेटअप पूरा होने तक इस पेज से सदस्यता नहीं खरीदी जा सकती।',
      Subscription: 'सदस्यता', Converter: 'कन्वर्टर', Help: 'सहायता', Feedback: 'प्रतिक्रिया'
    },
    bn: {
      'Login ke baad 30 din tak tools use karein.': 'লগইনের পর ৩০ দিন টুল ব্যবহার করুন।',
      'All available tools': 'সব উপলভ্য টুল', 'Tools use karne ke liye login required': 'টুল ব্যবহারে লগইন দরকার',
      'Payment details abhi nahi': 'এখনই পেমেন্টের তথ্য লাগবে না', 'Monthly subscription': 'মাসিক সাবস্ক্রিপশন',
      'Heavy daily use ke liye. ₹99 har mahine auto-renew hoga.': 'প্রতিদিন বেশি ব্যবহারের জন্য। ₹৯৯ প্রতি মাসে স্বয়ংক্রিয়ভাবে নবায়ন হবে।',
      'All available tools after free trial': 'বিনামূল্যের মেয়াদের পর সব টুল',
      'Monthly auto-renewal': 'মাসিক স্বয়ংক্রিয় নবায়ন', 'Cancel through Razorpay': 'Razorpay দিয়ে বাতিল করুন',
      'Get Premium': 'প্রিমিয়াম নিন', 'Yearly subscription': 'বার্ষিক সাবস্ক্রিপশন',
      '₹3,999 har saal auto-renew hoga.': '₹৩,৯৯৯ প্রতি বছর স্বয়ংক্রিয়ভাবে নবায়ন হবে।',
      'Yearly auto-renewal': 'বার্ষিক স্বয়ংক্রিয় নবায়ন', 'Choose Yearly': 'বার্ষিক বেছে নিন',
      'Dono plans 100 billing cycles tak auto-renew hote hain. Renewal se pehle Razorpay par cancellation ki ja sakti hai.': 'দুটি প্ল্যানই সর্বোচ্চ ১০০টি বিলিং চক্র পর্যন্ত স্বয়ংক্রিয়ভাবে নবায়ন হবে। নবায়নের আগে Razorpay দিয়ে বাতিল করা যাবে।',
      'Premium checkout abhi active nahi hai. Payment setup complete hone tak aap is page se subscription purchase nahi kar sakte.': 'প্রিমিয়াম চেকআউট এখনো চালু নয়। পেমেন্ট সেটআপ সম্পূর্ণ না হওয়া পর্যন্ত এখানে সাবস্ক্রিপশন কেনা যাবে না।',
      Subscription: 'সাবস্ক্রিপশন', Converter: 'কনভার্টার', Help: 'সহায়তা', Feedback: 'মতামত'
    },
    gu: {
      'Login ke baad 30 din tak tools use karein.': 'લૉગિન પછી 30 દિવસ સુધી ટૂલ્સ વાપરો.',
      'All available tools': 'બધાં ઉપલબ્ધ ટૂલ્સ', 'Tools use karne ke liye login required': 'ટૂલ્સ વાપરવા લૉગિન જરૂરી',
      'Payment details abhi nahi': 'હમણાં ચુકવણીની વિગતો જરૂરી નથી', 'Monthly subscription': 'માસિક સબ્સ્ક્રિપ્શન',
      'Heavy daily use ke liye. ₹99 har mahine auto-renew hoga.': 'રોજિંદા વધુ ઉપયોગ માટે. ₹99 દર મહિને આપમેળે રિન્યૂ થશે.',
      'All available tools after free trial': 'મફત સમયગાળા પછી બધાં ટૂલ્સ',
      'Monthly auto-renewal': 'માસિક આપમેળે રિન્યૂ', 'Cancel through Razorpay': 'Razorpay દ્વારા રદ કરો',
      'Get Premium': 'પ્રીમિયમ મેળવો', 'Yearly subscription': 'વાર્ષિક સબ્સ્ક્રિપ્શન',
      '₹3,999 har saal auto-renew hoga.': '₹3,999 દર વર્ષે આપમેળે રિન્યૂ થશે.',
      'Yearly auto-renewal': 'વાર્ષિક આપમેળે રિન્યૂ', 'Choose Yearly': 'વાર્ષિક પસંદ કરો',
      'Dono plans 100 billing cycles tak auto-renew hote hain. Renewal se pehle Razorpay par cancellation ki ja sakti hai.': 'બંને પ્લાન વધુમાં વધુ 100 બિલિંગ ચક્ર સુધી આપમેળે રિન્યૂ થાય છે. રિન્યૂઅલ પહેલાં Razorpay દ્વારા રદ કરી શકાય છે.',
      'Premium checkout abhi active nahi hai. Payment setup complete hone tak aap is page se subscription purchase nahi kar sakte.': 'પ્રીમિયમ ચુકવણી હજી ચાલુ નથી. ચુકવણી સેટઅપ પૂર્ણ થાય ત્યાં સુધી અહીંથી સબ્સ્ક્રિપ્શન ખરીદી શકાતું નથી.',
      Subscription: 'સબ્સ્ક્રિપ્શન', Converter: 'કન્વર્ટર', Help: 'મદદ', Feedback: 'પ્રતિસાદ'
    },
    mr: {
      'Login ke baad 30 din tak tools use karein.': 'लॉगिननंतर 30 दिवस साधने वापरा.',
      'All available tools': 'सर्व उपलब्ध साधने', 'Tools use karne ke liye login required': 'साधने वापरण्यासाठी लॉगिन आवश्यक',
      'Payment details abhi nahi': 'आत्ता पेमेंट तपशील आवश्यक नाहीत', 'Monthly subscription': 'मासिक सदस्यता',
      'Heavy daily use ke liye. ₹99 har mahine auto-renew hoga.': 'दररोज जास्त वापरासाठी. ₹99 दर महिन्याला आपोआप नूतनीकरण होईल.',
      'All available tools after free trial': 'मोफत कालावधीनंतर सर्व उपलब्ध साधने',
      'Monthly auto-renewal': 'मासिक आपोआप नूतनीकरण', 'Cancel through Razorpay': 'Razorpay द्वारे रद्द करा',
      'Get Premium': 'प्रीमियम मिळवा', 'Yearly subscription': 'वार्षिक सदस्यता',
      '₹3,999 har saal auto-renew hoga.': '₹3,999 दरवर्षी आपोआप नूतनीकरण होईल.',
      'Yearly auto-renewal': 'वार्षिक आपोआप नूतनीकरण', 'Choose Yearly': 'वार्षिक निवडा',
      'Dono plans 100 billing cycles tak auto-renew hote hain. Renewal se pehle Razorpay par cancellation ki ja sakti hai.': 'दोन्ही योजना कमाल 100 बिलिंग चक्रांपर्यंत आपोआप नूतनीकरण होतात. नूतनीकरणापूर्वी Razorpay द्वारे रद्द करू शकता.',
      'Premium checkout abhi active nahi hai. Payment setup complete hone tak aap is page se subscription purchase nahi kar sakte.': 'प्रीमियम पेमेंट अद्याप सुरू नाही. पेमेंट सेटअप पूर्ण होईपर्यंत येथे सदस्यता खरेदी करता येणार नाही.',
      Subscription: 'सदस्यता', Converter: 'कन्व्हर्टर', Help: 'मदत', Feedback: 'अभिप्राय'
    },
    pa: {
      'Login ke baad 30 din tak tools use karein.': 'ਲੌਗਇਨ ਤੋਂ ਬਾਅਦ 30 ਦਿਨ ਟੂਲ ਵਰਤੋ।',
      'All available tools': 'ਸਾਰੇ ਉਪਲਬਧ ਟੂਲ', 'Tools use karne ke liye login required': 'ਟੂਲ ਵਰਤਣ ਲਈ ਲੌਗਇਨ ਲਾਜ਼ਮੀ',
      'Payment details abhi nahi': 'ਹੁਣੇ ਭੁਗਤਾਨ ਵੇਰਵਿਆਂ ਦੀ ਲੋੜ ਨਹੀਂ', 'Monthly subscription': 'ਮਹੀਨਾਵਾਰ ਗਾਹਕੀ',
      'Heavy daily use ke liye. ₹99 har mahine auto-renew hoga.': 'ਰੋਜ਼ਾਨਾ ਵੱਧ ਵਰਤੋਂ ਲਈ। ₹99 ਹਰ ਮਹੀਨੇ ਆਪਣੇ-ਆਪ ਨਵਿਆਇਆ ਜਾਵੇਗਾ।',
      'All available tools after free trial': 'ਮੁਫ਼ਤ ਮਿਆਦ ਤੋਂ ਬਾਅਦ ਸਾਰੇ ਟੂਲ',
      'Monthly auto-renewal': 'ਮਹੀਨਾਵਾਰ ਆਪਣੇ-ਆਪ ਨਵੀਨੀਕਰਨ', 'Cancel through Razorpay': 'Razorpay ਰਾਹੀਂ ਰੱਦ ਕਰੋ',
      'Get Premium': 'ਪ੍ਰੀਮੀਅਮ ਲਵੋ', 'Yearly subscription': 'ਸਾਲਾਨਾ ਗਾਹਕੀ',
      '₹3,999 har saal auto-renew hoga.': '₹3,999 ਹਰ ਸਾਲ ਆਪਣੇ-ਆਪ ਨਵਿਆਇਆ ਜਾਵੇਗਾ।',
      'Yearly auto-renewal': 'ਸਾਲਾਨਾ ਆਪਣੇ-ਆਪ ਨਵੀਨੀਕਰਨ', 'Choose Yearly': 'ਸਾਲਾਨਾ ਚੁਣੋ',
      'Dono plans 100 billing cycles tak auto-renew hote hain. Renewal se pehle Razorpay par cancellation ki ja sakti hai.': 'ਦੋਵੇਂ ਯੋਜਨਾਵਾਂ ਵੱਧ ਤੋਂ ਵੱਧ 100 ਬਿਲਿੰਗ ਚੱਕਰਾਂ ਤੱਕ ਆਪਣੇ-ਆਪ ਨਵਿਆਉਂਦੀਆਂ ਹਨ। ਨਵੀਨੀਕਰਨ ਤੋਂ ਪਹਿਲਾਂ Razorpay ਰਾਹੀਂ ਰੱਦ ਕਰ ਸਕਦੇ ਹੋ।',
      'Premium checkout abhi active nahi hai. Payment setup complete hone tak aap is page se subscription purchase nahi kar sakte.': 'ਪ੍ਰੀਮੀਅਮ ਚੈੱਕਆਉਟ ਹਾਲੇ ਚਾਲੂ ਨਹੀਂ ਹੈ। ਭੁਗਤਾਨ ਸੈੱਟਅੱਪ ਪੂਰਾ ਹੋਣ ਤੱਕ ਇੱਥੋਂ ਗਾਹਕੀ ਨਹੀਂ ਖਰੀਦੀ ਜਾ ਸਕਦੀ।',
      Subscription: 'ਗਾਹਕੀ', Converter: 'ਕਨਵਰਟਰ', Help: 'ਮਦਦ', Feedback: 'ਫੀਡਬੈਕ'
    },
    ta: {
      'Login ke baad 30 din tak tools use karein.': 'உள்நுழைந்த பின் 30 நாட்களுக்கு கருவிகளைப் பயன்படுத்துங்கள்.',
      'All available tools': 'கிடைக்கும் அனைத்து கருவிகளும்', 'Tools use karne ke liye login required': 'கருவிகளைப் பயன்படுத்த உள்நுழைய வேண்டும்',
      'Payment details abhi nahi': 'இப்போது கட்டண விவரங்கள் தேவையில்லை', 'Monthly subscription': 'மாதாந்திர சந்தா',
      'Heavy daily use ke liye. ₹99 har mahine auto-renew hoga.': 'அதிக தினசரி பயன்பாட்டிற்கு. ₹99 ஒவ்வொரு மாதமும் தானாகப் புதுப்பிக்கப்படும்.',
      'All available tools after free trial': 'இலவச காலத்திற்குப் பிறகு அனைத்து கருவிகளும்',
      'Monthly auto-renewal': 'மாதந்தோறும் தானியங்கி புதுப்பிப்பு', 'Cancel through Razorpay': 'Razorpay மூலம் ரத்துசெய்யவும்',
      'Get Premium': 'பிரீமியம் பெறுங்கள்', 'Yearly subscription': 'ஆண்டு சந்தா',
      '₹3,999 har saal auto-renew hoga.': '₹3,999 ஒவ்வொரு ஆண்டும் தானாகப் புதுப்பிக்கப்படும்.',
      'Yearly auto-renewal': 'ஆண்டுதோறும் தானியங்கி புதுப்பிப்பு', 'Choose Yearly': 'ஆண்டுத் திட்டத்தைத் தேர்ந்தெடுக்கவும்',
      'Dono plans 100 billing cycles tak auto-renew hote hain. Renewal se pehle Razorpay par cancellation ki ja sakti hai.': 'இரு திட்டங்களும் அதிகபட்சம் 100 கட்டணச் சுழற்சிகள் வரை தானாகப் புதுப்பிக்கப்படும். புதுப்பிப்பதற்கு முன் Razorpay மூலம் ரத்துசெய்யலாம்.',
      'Premium checkout abhi active nahi hai. Payment setup complete hone tak aap is page se subscription purchase nahi kar sakte.': 'பிரீமியம் கட்டணம் இன்னும் செயல்படவில்லை. கட்டண அமைப்பு முடியும் வரை இங்கே சந்தா வாங்க முடியாது.',
      Subscription: 'சந்தா', Converter: 'மாற்றி', Help: 'உதவி', Feedback: 'கருத்து'
    },
    te: {
      'Login ke baad 30 din tak tools use karein.': 'లాగిన్ తర్వాత 30 రోజుల పాటు సాధనాలను ఉపయోగించండి.',
      'All available tools': 'అందుబాటులో ఉన్న అన్ని సాధనాలు', 'Tools use karne ke liye login required': 'సాధనాల కోసం లాగిన్ అవసరం',
      'Payment details abhi nahi': 'ప్రస్తుతం చెల్లింపు వివరాలు అవసరం లేదు', 'Monthly subscription': 'నెలవారీ సబ్‌స్క్రిప్షన్',
      'Heavy daily use ke liye. ₹99 har mahine auto-renew hoga.': 'రోజువారీ అధిక వినియోగానికి. ₹99 ప్రతి నెల ఆటో-రిన్యూ అవుతుంది.',
      'All available tools after free trial': 'ఉచిత గడువు తర్వాత అందుబాటులో ఉన్న అన్ని సాధనాలు',
      'Monthly auto-renewal': 'నెలవారీ ఆటో-రిన్యువల్', 'Cancel through Razorpay': 'Razorpay ద్వారా రద్దు చేయండి',
      'Get Premium': 'ప్రీమియం పొందండి', 'Yearly subscription': 'వార్షిక సబ్‌స్క్రిప్షన్',
      '₹3,999 har saal auto-renew hoga.': '₹3,999 ప్రతి సంవత్సరం ఆటో-రిన్యూ అవుతుంది.',
      'Yearly auto-renewal': 'వార్షిక ఆటో-రిన్యువల్', 'Choose Yearly': 'వార్షికాన్ని ఎంచుకోండి',
      'Dono plans 100 billing cycles tak auto-renew hote hain. Renewal se pehle Razorpay par cancellation ki ja sakti hai.': 'రెండు ప్లాన్‌లు గరిష్ఠంగా 100 బిల్లింగ్ చక్రాల వరకు ఆటో-రిన్యూ అవుతాయి. రిన్యువల్‌కు ముందు Razorpay ద్వారా రద్దు చేయవచ్చు.',
      'Premium checkout abhi active nahi hai. Payment setup complete hone tak aap is page se subscription purchase nahi kar sakte.': 'ప్రీమియం చెక్అవుట్ ఇంకా ప్రారంభం కాలేదు. చెల్లింపు సెటప్ పూర్తయ్యే వరకు ఇక్కడ సబ్‌స్క్రిప్షన్ కొనలేరు.',
      Subscription: 'సబ్‌స్క్రిప్షన్', Converter: 'కన్వర్టర్', Help: 'సహాయం', Feedback: 'అభిప్రాయం'
    }
  };

  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  let language = 'hi';

  function getCopy(value) {
    const translated = pricingCopy[language]?.[value] ?? staticSectionCopy[language]?.[value] ?? copy[language]?.[value];
    return typeof translated === 'string' ? translated : value;
  }

  function applyLanguage(nextLanguage) {
    language = locales.includes(nextLanguage) ? nextLanguage : 'hi';
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const source = originalText.has(node) ? originalText.get(node) : node.nodeValue;
      originalText.set(node, source);
      const trimmed = source.trim();
      if (trimmed) node.nodeValue = source.replace(trimmed, getCopy(trimmed));
    }

    document.querySelectorAll('[aria-label], [placeholder], [title]').forEach(element => {
      let attributes = originalAttributes.get(element);
      if (!attributes) {
        attributes = {};
        ['aria-label', 'placeholder', 'title'].forEach(name => {
          if (element.hasAttribute(name)) attributes[name] = element.getAttribute(name);
        });
        originalAttributes.set(element, attributes);
      }
      Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, getCopy(value)));
    });

    root.lang = language;
    languageSelector.value = language;
    themeLabel.textContent = getCopy(root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode');
    themeToggle.setAttribute('aria-label', getCopy(root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'));
    menuToggle.setAttribute('aria-label', getCopy(mainNav.dataset.open === 'true' ? 'Close navigation menu' : 'Open navigation menu'));
    try {
      localStorage.setItem('csc-toolkit-language', language);
    } catch (error) {
      console.warn('Could not save the selected language.', error);
    }
  }

  function applyTheme(theme, save = true) {
    root.dataset.theme = theme === 'dark' ? 'dark' : 'light';
    themeToggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
    themeColorMeta.content = root.dataset.theme === 'dark' ? '#101725' : '#f5f7fb';
    if (save) {
      try {
        localStorage.setItem('csc-toolkit-theme', root.dataset.theme);
      } catch (error) {
        console.warn('Could not save the selected theme.', error);
      }
    }
    if (languageSelector) applyLanguage(language);
  }

  function setMenuOpen(open) {
    mainNav.dataset.open = String(open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', getCopy(open ? 'Close navigation menu' : 'Open navigation menu'));
  }

  try {
    const savedLanguage = localStorage.getItem('csc-toolkit-language');
    if (locales.includes(savedLanguage)) language = savedLanguage;
  } catch (error) {
    console.warn('Could not read the saved language.', error);
  }
  applyLanguage(language);
  themeToggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  setMenuOpen(false);
  languageSelector.addEventListener('change', () => applyLanguage(languageSelector.value));
  themeToggle.addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  menuToggle.addEventListener('click', () => setMenuOpen(mainNav.dataset.open !== 'true'));
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenuOpen(false)));
  document.addEventListener('pointerdown', event => {
    if (mainNav.dataset.open === 'true' && !mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
      setMenuOpen(false);
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mainNav.dataset.open === 'true') {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
  const closeMenuOnDesktop = () => {
    if (window.matchMedia('(min-width: 1101px)').matches) setMenuOpen(false);
  };
  window.addEventListener('resize', closeMenuOnDesktop);
  window.matchMedia('(min-width: 1101px)').addEventListener('change', closeMenuOnDesktop);
})();
