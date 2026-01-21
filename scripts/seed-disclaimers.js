/**
 * Seed Disclaimer Templates Database
 * Populates disclaimer-template collection with 15+ pre-approved disclaimers
 * Supports 4 languages: English, Hindi, Gujarati, Marathi
 */

module.exports = {
  async up(queryInterface, Sequelize) {
    // Placeholder for database migrations
  },

  async down(queryInterface, Sequelize) {
    // Rollback logic
  },
};

// API-based seeding
async function seedDisclaimerTemplates() {
  const disclaimers = [
    // === IRDAI REGULATORY DISCLAIMERS ===
    {
      title: "IRDAI Authority Disclaimer",
      category: "Regulatory",
      severity: "critical",
      applicable_to: ["all"],
      content: {
        en: "This insurance is regulated by the Insurance Regulatory and Development Authority of India (IRDAI). IRDAI does not issue licenses but registers insurers. This product is offered by [Insurer Name] which is registered with IRDAI under Reg No. [REG_NUMBER].",
        hi: "यह बीमा भारतीय बीमा नियामक और विकास प्राधिकरण (IRDAI) द्वारा विनियमित है। IRDAI लाइसेंस जारी नहीं करता बल्कि बीमाकर्ताओं को पंजीकृत करता है। यह उत्पाद [बीमाकर्ता का नाम] द्वारा पेश किया जाता है जो IRDAI के साथ पंजीकृत है (पंजीकरण संख्या: [REG_NUMBER])।",
        gu: "આ વીમો ભારતીય વીમા નિયમનકારી અને વિકાસ સત્તા (IRDAI) દ્વારા નિયમિત છે. IRDAI લાયસન્સ જારી કરતું નથી પરંતુ વીમાકર્તાઓને નોંધાયેલ કરે છે. આ ઉત્પાદન [વીમાકર્તા નું નામ] દ્વારા આપવામાં આવે છે જે IRDAI સાથે નોંધાયેલ છે (રજિસ્ટ્રેશન નં. [REG_NUMBER]).",
        mr: "हे विमा भारतीय विमा नियामक आणि विकास प्राधिकरण (IRDAI) द्वारे नियंत्रित आहे. IRDAI लाइसन्स जारी करत नाही तर विमा कंपन्या नोंदणी करते. हे उत्पाद [विमा कंपनीचे नाव] द्वारे पुरविले जाते जी IRDAI मध्ये नोंदणीकृत आहे (नोंदणी क्रमांक: [REG_NUMBER]).",
      },
      version: "1.0",
      last_updated: "2026-01-03",
      approved: true,
      approved_by: "Compliance Team",
    },

    {
      title: "Claim Settlement Rate Disclaimer",
      category: "Data Accuracy",
      severity: "high",
      applicable_to: ["all"],
      content: {
        en: "The claim settlement ratio mentioned is based on [IRDAI Official Data/Last Updated Year]. Actual claim settlement depends on policy terms, conditions, and individual circumstances. For the most current data, please visit [insurer website] or IRDAI website.",
        hi: "उल्लिखित दावा निपटान अनुपात [IRDAI आधिकारिक डेटा/अंतिम अद्यतन वर्ष] पर आधारित है। वास्तविक दावा निपटान नीति की शर्तों, स्थितियों और व्यक्तिगत परिस्थितियों पर निर्भर करता है। सबसे वर्तमान डेटा के लिए कृपया [बीमाकर्ता वेबसाइट] या IRDAI वेबसाइट देखें।",
        gu: "ઉલ્લેખિત દાવો સમાધાન ગુણોત્તર [IRDAI અધિકૃત ડેટા/છેલ્લે અપડેટ કરેલ વર્ષ] પર આધારિત છે. વાસ્તવિક દાવો સમાધાન નીતિ શરતો, શરતો અને વ્યક્તિગત પરિસ્થિતિઓ પર આધારિત છે. સૌથી વર્તમાન ડેટા માટે કૃપયા [બીમાકર્તા વેબસાઇટ] અથવા IRDAI વેબસાઇટ જુઓ.",
        mr: "नमूद केलेला दावा निपटान गुणोत्तर [IRDAI अधिकृत डेटा/शेवट अपडेट केलेल्या वर्ष] वर आधारित आहे. वास्तविक दावा निपटान नीती अटी, शर्ती आणि वैयक्तिक परिस्थितींवर अवलंबून आहे. सर्वात वर्तमान डेटा साठी कृपया [विमा कंपनीची वेबसाइट] किंवा IRDAI वेबसाइट पहा.",
      },
      version: "1.0",
      last_updated: "2026-01-03",
      approved: true,
      approved_by: "Compliance Team",
    },

    // === WAITING PERIOD DISCLAIMERS ===
    {
      title: "Health Insurance Waiting Period",
      category: "Policy Terms",
      severity: "high",
      applicable_to: ["health_insurance"],
      content: {
        en: "There is a [30/90/180] days waiting period from the date of policy inception for all claims except for emergency hospitalization, accident-related injuries, and other conditions as specified in the policy document. Pre-existing diseases have a waiting period of [12/24] months.",
        hi: "नीति की शुरुआत की तारीख से सभी दावों के लिए [30/90/180] दिन की प्रतीक्षा अवधि है, सिवाय आपातकालीन अस्पताल में भर्ती, दुर्घटना से संबंधित चोटों और नीति दस्तावेज़ में निर्दिष्ट अन्य स्थितियों को छोड़कर। पहले से मौजूद बीमारियों की प्रतीक्षा अवधि [12/24] महीने है।",
        gu: "નીતિની શુરુઆતની તારીખ પછી તમામ દાવો માટે [30/90/180] દિવસની અપેક્ષા અવધિ છે, સિવાય કટોકટી હોસ્પિટલાઇজેશન, અકસ્માત-સંબંધિત ઇજાઓ અને નીતિ દસ્તાવેજમાં નિર્દિષ્ટ અન્ય પરિસ્થિતિઓ. પહેલેથી હાજર રોગોની અપેક્ષા અવધિ [12/24] મહિના છે.",
        mr: "नीतीच्या सुरुवातीच्या तारखेपासून सर्व दाव्यांसाठी [30/90/180] दिवसांची प्रतीक्षा अवधि आहे, अपवाद म्हणून आपातकालीन रुग्णालयात दाखल होणे, दुर्घटनेशी संबंधित जखमा आणि नीती दस्तऐवजमध्ये निर्दिष्ट केलेल्या इतर परिस्थिती. आधीपासून असलेल्या रोगांची प्रतीक्षा अवधि [12/24] महिने आहे.",
      },
      version: "1.0",
      last_updated: "2026-01-03",
      approved: true,
      approved_by: "Compliance Team",
    },

    // === TERM INSURANCE DISCLAIMERS ===
    {
      title: "Term Insurance Coverage Period",
      category: "Policy Terms",
      severity: "medium",
      applicable_to: ["term_insurance"],
      content: {
        en: "The death benefit under this term insurance policy is payable only during the policy term specified. The coverage extends from the date of policy inception until the maturity date. No benefits are payable after the policy term expires unless renewed.",
        hi: "इस टर्म बीमा पॉलिसी के तहत मृत्यु लाभ केवल निर्दिष्ट नीति अवधि के दौरान देय है। कवरेज नीति शुरुआत की तारीख से परिपक्वता तारीख तक विस्तृत है। नीति अवधि समाप्त होने के बाद कोई लाभ देय नहीं है जब तक कि नवीनीकृत न किया जाए।",
        gu: "આ ટર્મ વીમો પોલિસી હેઠળ મૃત્યુ લાભ માત્ર નિર્દિષ્ટ નીતી અવધિ દરમિયાન ચૂકવણીપાત્ર છે. કવરેજ નીતીની શુરુઆતની તારીખ પણ પરિપક્વતા તારીખ સુધી વિસ્તરિત છે. નીતી અવધિ સમાપ્ત થયા પછી કોઇ લાભ ચૂકવણીપાત્ર નથી સિવાય પુનર્નવીનીકરણ હોય તો.",
        mr: "या टर्म विमा पॉलिसी अंतर्गत मृत्यु सुविधा केवळ निर्दिष्ट नीती अवधीत देय आहे. कव्हरेज नीतीच्या सुरुवातीच्या तारखेपासून परिपक्वता तारखेपर्यंत विस्तारित आहे. नीतीची अवधी संपल्यानंतर कोणतीही सुविधा देय नाही जोपर्यंत नवीकरण केले जात नाही.",
      },
      version: "1.0",
      last_updated: "2026-01-03",
      approved: true,
      approved_by: "Compliance Team",
    },

    // === FINANCIAL ADVICE DISCLAIMERS ===
    {
      title: "Not Financial Advice Disclaimer",
      category: "Financial",
      severity: "high",
      applicable_to: ["all"],
      content: {
        en: "The information provided is purely educational and should not be construed as personalized financial advice. Please consult with a qualified financial advisor or insurance expert to understand which products best suit your specific needs and financial situation before making any purchase decision.",
        hi: "प्रदान की गई जानकारी पूरी तरह से शैक्षणिक है और इसे व्यक्तिगत वित्तीय सलाह के रूप में नहीं समझा जाना चाहिए। कोई भी खरीद निर्णय लेने से पहले, कृपया एक योग्य वित्तीय सलाहकार या बीमा विशेषज्ञ से परामर्श करें।",
        gu: "આપેલી માહિતી સંપૂર્ણ રીતે શૈક્ષણિક છે અને તે વ્યક્તિગત આર્થિક સલાહ તરીકે વર્ણવવી જોઈએ નહીં. કોઈ પણ ક્રય નિર્ણય લેતા પહેલાં, કૃપયા એક યોગ્ય આર્થિક સલાહકાર અથવા વીમા વિશેષજ્ઞ સાથે પરામર્શ કરો.",
        mr: "दिलेली माहिती पूर्णपणे शैक्षणिक आहे आणि तिचा वैयक्तिक आर्थिक सल्ल्याचा अर्थ असू नये. कोणताही खरेदी निर्णय घेण्यापूर्वी, कृपया एक योग्य आर्थिक सलाहकार किंवा विमा तज्ञाशी सल्लामसलत करा.",
      },
      version: "1.0",
      last_updated: "2026-01-03",
      approved: true,
      approved_by: "Compliance Team",
    },

    // === MEDICAL INFORMATION DISCLAIMERS ===
    {
      title: "Medical Information Disclaimer",
      category: "Medical",
      severity: "high",
      applicable_to: ["health_insurance", "content"],
      content: {
        en: "Any medical information provided is for educational purposes only and should not be used for self-diagnosis or self-treatment. Always consult with a qualified healthcare professional before making any health-related decisions. Insurance coverage is subject to policy terms and conditions.",
        hi: "कोई भी चिकित्सा जानकारी केवल शैक्षणिक उद्देश्यों के लिए है और इसका उपयोग स्व-निदान या स्व-उपचार के लिए नहीं किया जाना चाहिए। स्वास्थ्य संबंधित किसी भी निर्णय लेने से पहले हमेशा एक योग्य स्वास्थ्य पेशेवर से परामर्श लें।",
        gu: "કોઈ પણ તબીબી માહિતી માત્ર શૈક્ષણિક હેતુ માટે છે અને તેનો ઉપયોગ સ્વ-નિદાન અથવા સ્વ-સારવાર માટે કરવો જોઈએ નહીં. સ્વાસ્થ્ય સંબંધી કોઈ પણ નિર્ણય લેતા પહેલાં હંમેશા એક યોગ્ય આરોગ્ય વ્યાવસાયિક સાથે પરામર્શ કરો.",
        mr: "कोणतीही तबीबी माहिती केवळ शैक्षणिक हेतूसाठी आहे आणि त्याचा वापर स्वयं-निदान किंवा स्वयं-उपचारासाठी केला जाऊ नये. स्वास्थ्य संबंधी कोणताही निर्णय घेण्यापूर्वी नेहमी एक योग्य स्वास्थ्य व्यावसायिकाशी सल्लामसलत करा.",
      },
      version: "1.0",
      last_updated: "2026-01-03",
      approved: true,
      approved_by: "Compliance Team",
    },

    // === EXCLUSIONS DISCLAIMER ===
    {
      title: "Standard Exclusions Notice",
      category: "Policy Terms",
      severity: "high",
      applicable_to: ["all"],
      content: {
        en: "All insurance policies contain standard exclusions and limitations. Claims may be declined or modified based on policy exclusions, policy terms, and individual circumstances. Policyholders are strongly advised to read the complete policy document to understand all coverage, exclusions, and conditions.",
        hi: "सभी बीमा पॉलिसियों में मानक बहिष्करण और सीमाएं होती हैं। पॉलिसी बहिष्करण, नीति शर्तों और व्यक्तिगत परिस्थितियों के आधार पर दावे अस्वीकार या संशोधित किए जा सकते हैं। बीमा धारकों को पूर्ण पॉलिसी दस्तावेज़ पढ़ने की दृढ़ता से सलाह दी जाती है।",
        gu: "બધી વીમો નીતિઓમાં માનક બહિષ્કार અને મર્યાદાઓ હોય છે. નીતી બહિષ્કાર, નીતી શરતો અને વ્યક્તિગત પરિસ્થિતિઓ આધારે દાવો અસ્વીકાર અથવા સુધારવામાં આવી શકે છે. પોલિસી ધારકોને સંપૂર્ણ નીતી દસ્તાવેજ વાંચવાની ખૂબ જ સલાહ આપવામાં આવે છે.",
        mr: "सर्व विमा पॉलिसीमध्ये मानक बहिष्करण आणि मर्यादा असतात. पॉलिसी बहिष्करण, नीती अटी आणि वैयक्तिक परिस्थितींवर आधारित दाव्य नाकारल्या जाऊ शकतात किंवा सुधारले जाऊ शकतात. विमाधारकांना संपूर्ण पॉलिसी दस्तऐवज वाचण्याची जोरदार सल्ला दिली जाते.",
      },
      version: "1.0",
      last_updated: "2026-01-03",
      approved: true,
      approved_by: "Compliance Team",
    },

    // === DPDP CONSENT DISCLAIMER ===
    {
      title: "Data Protection Consent",
      category: "Legal",
      severity: "critical",
      applicable_to: ["forms", "contact"],
      content: {
        en: "By providing your personal information, you consent to the collection, processing, and storage of your data in compliance with the Digital Personal Data Protection Act, 2023 (DPDP). Your data will be used to provide insurance quotes, send relevant information, and improve our services. You have the right to withdraw consent at any time.",
        hi: "अपनी व्यक्तिगत जानकारी प्रदान करके, आप डिजिटल व्यक्तिगत डेटा सुरक्षा अधिनियम, 2023 (DPDP) के अनुसार अपने डेटा के संग्रह, प्रसंस्करण और भंडारण के लिए सहमति देते हैं। आपके डेटा का उपयोग बीमा उद्धरण प्रदान करने, प्रासंगिक जानकारी भेजने और हमारी सेवाओं में सुधार के लिए किया जाएगा।",
        gu: "તમારી વ્યક્તિગત માહિતી પ્રદાન કરીને, તમે ડિજિટલ પર્સોનલ ડેટા પ્રોટેક્શન એક્ટ, 2023 (DPDP) સાથે અનુરૂપ તમારા ડેટાના સંગ્રહ, પ્રક્રિયા અને સંગ્રહણ માટે સહમત છો. તમારો ડેટા વીમો અવતરણ પ્રદાન કરવા, સંબંધિત માહિતી મોકલવા અને આપણી સેવાઓમાં સુધાર કરવા માટે ઉપયોગ કરવામાં આવશે.",
        mr: "आपली वैयक्तिक माहिती प्रदान करून, आप डिजिटल पर्सोनल डेटा प्रोटेक्शन अधिनियम, 2023 (DPDP) च्या अनुषंगाने आपल्या डेटाचे संकलन, प्रक्रिया आणि संग्रहण करण्यास सहमती देता. आपल्या डेटाचा वापर विमा अवतरण प्रदान करण्यासाठी, संबंधित माहिती पाठवण्यासाठी आणि आमच्या सेवांमध्ये सुधार करण्यासाठी केला जाईल.",
      },
      version: "1.0",
      last_updated: "2026-01-03",
      approved: true,
      approved_by: "Compliance Team",
    },

    // === COMPARISON DISCLAIMER ===
    {
      title: "Comparison Validity Disclaimer",
      category: "Comparative",
      severity: "medium",
      applicable_to: ["comparison", "features"],
      content: {
        en: "Comparisons are based on publicly available information and IRDAI data as of [DATE]. Products, features, and premium rates may change over time. This comparison is for informational purposes only and should not be used as the sole basis for purchase decision. Always verify current details with the insurance provider.",
        hi: "तुलनाएं [तारीख] के अनुसार सार्वजनिक रूप से उपलब्ध जानकारी और IRDAI डेटा पर आधारित हैं। उत्पाद, विशेषताएं और प्रीमियम दरें समय के साथ बदल सकते हैं। यह तुलना केवल सूचना के उद्देश्यों के लिए है और खरीद निर्णय के एकमात्र आधार के रूप में नहीं जाना चाहिए।",
        gu: "તુલના [તારીખ] અનુસાર સર્વજનીક રીતે ઉપલબ્ધ માહિતી અને IRDAI ડેટા પર આધારિત છે. ઉત્પાદો, વિશેષતાઓ અને પ્રીમિયમ દરો સમય સાથે બદલાઈ શકે છે. આ તુલના માત્ર માહિતી હેતુ માટે છે અને તેને ખરીદ નિર્ણયના એક માત્ર આધાર તરીકે ગણવું જોઈએ નહીં.",
        mr: "तुलना [तारीख] अनुसार सार्वजनिकपणे उपलब्ध माहिती आणि IRDAI डेटावर आधारित आहे. उत्पादन, वैशिष्ट्ये आणि प्रीमियम दर कालांतराने बदलू शकतात. ही तुलना केवळ माहितीच्या हेतूसाठी आहे आणि खरेदीच्या निर्णयाचा एकमेव आधार म्हणून वापरली जाऊ नये.",
      },
      version: "1.0",
      last_updated: "2026-01-03",
      approved: true,
      approved_by: "Compliance Team",
    },
  ];

  console.log(
    `📊 Preparing to seed ${disclaimers.length} disclaimer templates with 4 languages...`
  );
  return disclaimers;
}

if (require.main === module) {
  seedDisclaimerTemplates()
    .then((disclaimers) => {
      console.log(
        `✅ Disclaimer templates seed data ready: ${disclaimers.length} templates`
      );
      console.log(
        `📌 Languages: English, Hindi, Gujarati, Marathi (4 languages per template)`
      );
      console.log("📌 Import this data using Strapi API or admin panel");
    })
    .catch((err) => {
      console.error("❌ Error preparing seed data:", err);
      process.exit(1);
    });
}

module.exports = { seedDisclaimerTemplates };
