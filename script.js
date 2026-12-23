/**
 * UdyamMitra - Core JavaScript Architecture
 * Hyper-Local Business Decision Support Platform
 * Includes: RBVS Calculation Engine, Distance-Weighted Competition Engine, and Dynamic Funding Scheme Matcher
 */

// ==========================================================================
// 1. STATE MANAGEMENT
// ==========================================================================
const UdyamState = {
    language: localStorage.getItem('udyam_language') || 'en',
    currentStep: 1,
    totalSteps: 5,
    currentView: 'landing',
    
    user: {
        isLoggedIn: false,
        name: 'Navjot Singh',
        mobile: '9876543210'
    },

    userData: {
        profile: 'Student / Young Entrepreneur',
        experience: 'No, this is my first business',
        goal: 'Start a new business',
        location: {
            state: 'Punjab',
            district: 'Ludhiana',
            tehsil: 'Jagraon',
            town: 'Sidwan Bet',
            pincode: '142023'
        },
        radius: '5',
        customers: ['families', 'farmers'],
        priorities: ['high_demand', 'stable_income'],
        timeAvailability: 'full_time',
        hasIdea: 'yes',
        businessIdea: 'Dairy farming & milk home delivery',
        inquiries: ['demand', 'competition', 'funding'],
        investmentRange: '1_3_lakh',
        needsFunding: 'yes',
        fundingRequirement: 450000 // Numeric representation: ₹4.5 Lakhs
    },
    
    activeOpportunity: 'dairy_delivery',
    activeSchemeFilter: 'all',
    schemeSearchQuery: '',
    analysisResults: null
};

// ==========================================================================
// 1.1 GLOBAL TRANSLATION SYSTEM (i18n Architecture - English & Hindi)
// ==========================================================================
const TRANSLATIONS = {
    en: {
        navHome: "Home",
        navAnalysis: "My Analysis",
        navOpportunities: "Opportunities",
        navFunding: "Funding",
        navReports: "Reports",
        navSignIn: "Sign In",

        tabOverview: "📊 Overview",
        tabCustomers: "👥 Customers & Market",
        tabOpportunities: "💡 Opportunities",
        tabFinancials: "💰 Financials",
        tabSchemes: "🏛️ Schemes & Loans",
        tabRisk: "⚠️ Risk Matrix",
        tabFinalReport: "📄 Final Report",

        heroTagline: "Your Hyper-Local Business Decision Guide",
        heroTitleStart: "Don’t Start With a Business.",
        heroTitleEnd: "Start With Your Customer.",
        heroSubheading: "Understand your local customers, demand, market gaps, competition, financial feasibility and funding options before you invest with UdyamMitra.",
        btnStartAnalysis: "Start My Business Analysis →",
        btnHowItWorks: "How It Works",
        trustLocalData: "🟢 Verified Local Data",
        trustGovtSchemes: "🏛️ Matched Govt Schemes",
        trustFinancialFit: "📊 Simple Financial Fit",
        radiusAnalysisTitle: "Ludhiana District Radius Analysis",
        statHouseholds: "Households",
        statLocalDemand: "Demand",

        howItWorksTitle: "How UdyamMitra Works",
        howItWorksSubtitle: "Four simple steps to validate your business idea before putting in hard-earned money.",
        step1Title: "Tell us about yourself",
        step1Desc: "Share your background, location, skills and how much capital you are comfortable investing.",
        step2Title: "Understand your local market",
        step2Desc: "Our hyper-local data estimates household demand, local customer needs, and current competition.",
        step3Title: "Find the right business opportunity",
        step3Desc: "Get data-backed business suggestions ranked by opportunity score and market gap.",
        step4Title: "Check money and funding",
        step4Desc: "Calculate break-even timelines and match directly with eligible government loan subsidies.",

        stepIndicator: "Step",
        stepOf: "of",
        guidedAnalysis: "Guided Business Analysis",
        step1Node: "About You",
        step2Node: "Location",
        step3Node: "Customers",
        step4Node: "Business",
        step5Node: "Investment",
        btnBack: "← Back",
        btnContinue: "Continue →",
        btnRunAnalysis: "Run Market Analysis 🚀",

        step1Header: "Step 1 — Tell Us About Yourself",
        step1SubHeader: "This helps us tailor market opportunities to your background and experience.",
        qProfileLabel: "What best describes you?",
        profileStudent: "Student / Young Entrepreneur",
        profileStudentDesc: "Looking for first business venture",
        profileFarmer: "Farmer / Agriculturalist",
        profileFarmerDesc: "Seeking allied agri-business opportunities",
        profilePro: "Working Professional",
        profileProDesc: "Looking to start own enterprise",
        profileOwner: "Existing Small Business Owner",
        profileOwnerDesc: "Expanding existing operations",

        qExpLabel: "Have you started a business before?",
        expNo: "No, first time",
        expYes: "Yes, previously",
        expRunning: "Currently running",

        qGoalLabel: "What is your main goal?",
        goalNewBiz: "Start a new profitable business",
        goalFunding: "Find government loan & funding",

        step2Header: "Step 2 — Where is Your Business Location?",
        step2SubHeader: "We analyze hyper-local demand based on your town and service radius.",
        labelState: "State",
        labelDistrict: "District",
        labelTehsil: "Block / Tehsil",
        labelTown: "Village / Town",
        qRadiusLabel: "How far are you willing to serve customers?",
        radius2km: "2 km Radius",
        radius5km: "5 km Radius",
        radius10km: "10 km Radius",
        serviceZoneText: "Service Zone",

        step3Header: "Step 3 — Who Do You Want To Serve?",
        step3SubHeader: "Select your target customer segments (select all that apply).",
        qCustomersLabel: "Target Customer Segments",
        custFamilies: "🏡 Local Families & Households",
        custFarmers: "🌾 Farmers & Livestock Owners",
        custStudents: "🎓 Students & Hostels",
        custShops: "🏪 Local Shops & Retailers",
        custRestaurants: "🍽️ Dhabas & Restaurants",
        custHealthcare: "🏥 Clinics & Healthcare",

        qTimeLabel: "How much time can you give?",
        timeFull: "Full-time",
        timePart: "Part-time",
        timeFamily: "Family-managed",

        step4Header: "Step 4 — Business Idea Preference",
        step4SubHeader: "Do you already have a specific business in mind?",
        ideaYesTitle: "💡 Yes, I have an idea",
        ideaYesDesc: "I want to evaluate a specific business idea in my area.",
        ideaNoTitle: "🔍 No, suggest for me",
        ideaNoDesc: "Find top business opportunities based on market gap analysis.",
        qCustomIdeaLabel: "What business are you thinking about?",
        customIdeaPlaceholder: "e.g. Dairy farming & fresh milk delivery",
        ideaNoNoticeText: "No problem. UdyamMitra will analyze local market gaps and recommend top opportunities for your area.",

        step5Header: "Step 5 — Investment & Financial Needs",
        step5SubHeader: "How much capital can you comfortably invest yourself?",
        qInvestLabel: "How much can you invest yourself?",
        investBelow50k: "Below ₹50,000",
        invest50k_1L: "₹50,000 – ₹1 Lakh",
        invest1_3L: "₹1 – ₹3 Lakh",
        invest3_5L: "₹3 – ₹5 Lakh",
        invest5_10L: "₹5 – ₹10 Lakh",
        investAbove10L: "Above ₹10 Lakh",

        qNeedLoanLabel: "Would you need a government loan or funding?",
        loanYes: "Yes, loan needed",
        loanNo: "No loan needed",
        loanNotSure: "Not sure",

        analyzingBadge: "Analyzing Your Business",
        analyzingTitle: "Understanding Your Local Market…",
        analyzingSub: "UdyamMitra is calculating hyper-local customer demand, competition saturation, and loan subsidies.",
        check1: "Understanding your location",
        check2: "Studying local consumers",
        check3: "Finding customer segments",
        check4: "Estimating demand",
        check5: "Checking market gaps",
        check6: "Studying competition",
        check7: "Finding business opportunities",
        check8: "Checking financial feasibility",
        check9: "Finding suitable funding options",

        resultsTitle: "Your Local Business Opportunity",
        resultsSub: "Based on your location and customer demand analysis.",
        topMatchBadge: "TOP MATCHED OPPORTUNITY",
        oppScoreLabel: "Opportunity Score",
        btnExploreMarket: "Explore My Market →",
        rbvsTitle: "Rural Business Viability Score (RBVS)",
        rbvsEstimateText: "Analytical Estimate: Match score indicates how closely this business fits your location profile and stated requirements.",
        subscoreDemand: "Demand (25%)",
        subscoreComp: "Competition (20%)",
        subscoreAccess: "Access (15%)",
        subscoreFin: "Financials (15%)",
        subscoreInfra: "Infra (10%)",
        subscoreRisk: "Risk (15%)",
        howScoreCalc: "📐 How is this score calculated? (Weighted Formula)",
        contribDemandLabel: "Demand Contribution",
        contribCompLabel: "Distance-Weighted Competition",
        contribAccessLabel: "Accessibility Contribution",
        contribFinLabel: "Financial Fit Contribution",
        contribInfraLabel: "Infrastructure Contribution",
        contribRiskLabel: "Risk Resilience Contribution",
        totalCompositeScore: "Total RBVS Composite Score",

        distCompHeader: "📍 Distance-Weighted Competition Load",
        distCompMathBadge: "🟢 Distance-Weighted Math",
        distCompExplanation: "Competition score is based on nearby competitors, weighted by distance. Competitors closer to your proposed location have a stronger impact.",
        zone0_2: "0–2 km zone",
        zone2_5: "2–5 km zone",
        zone5_10: "5–10 km zone",
        competitorsText: "competitors",
        weightedLoadText: "Weighted Competitor Load",
        yieldScoreText: "Yielding Competition Score of",

        statPotentialCust: "Potential Customers",
        statLocalDemand: "Local Demand",
        statCompetition: "Competition",
        statFinFit: "Financial Fit",
        radius5kmTag: "In 5km radius",
        unmetGapTag: "Unmet Gap",
        roomToGrowTag: "Room to Grow",
        whyOppTitle: "Why this opportunity?",

        oppTitle: "Businesses That Fit Your Market",
        oppSub: "Ranked by hyper-local feasibility score and customer demand.",
        aiRankedBadge: "🔵 AI Ranked",
        btnExploreFin: "Explore Financials →",
        targetCustLabel: "Target Customers:",
        selfInvestLabel: "Self Investment:",
        estProfitLabel: "Est. Monthly Profit:",

        finTitle: "Can You Afford This Business?",
        finSub: "Estimated financial outlay, monthly profitability and break-even calculations.",
        projectCostLabel: "Estimated Project Cost",
        yourInvestLabel: "Your Investment (Self)",
        fundingNeedLabel: "Funding / Loan Needed",
        monthlyRevLabel: "Estimated Monthly Revenue",
        monthlyExpLabel: "Estimated Monthly Expenses",
        monthlyProfitLabel: "Estimated Monthly Profit",
        breakEvenLabel: "Estimated Break-even",
        finFitIndexLabel: "Financial Fit Index",
        goodFinFitBadge: "Good Financial Fit",

        fundingTitle: "Funding Opportunities & Loan Recommendations",
        fundingSub: "Find government schemes and financing options that fit your business.",
        verifiedGovtBadge: "🟢 Verified Govt Guidelines",
        reqFundingNotice: "Estimated Funding Requirement",
        matchingSchemesNotice: "Matching 18 Government Schemes",
        recomForYouHeader: "⭐ Recommended for You",
        recomByProfile: "Prioritized by Your Business Profile",
        bestMatchTag: "🏆 Best Match for Your Business",
        fundingLimitLabel: "Funding Limit",
        keyBenefitLabel: "Key Benefit",
        collateralTermsLabel: "Collateral Terms",
        whyFitsText: "Why this fits: Match score reflects eligibility criteria alignment for your business and capital requirement.",
        btnViewDetails: "View Details 📋",
        btnApply: "Apply 🚀",

        allFundingSchemesHeader: "🏛️ All Funding Schemes",
        exploreSchemesSub: "Explore all 18+ eligible government schemes",
        filterAll: "All Schemes (18+)",
        filterMudra: "PM MUDRA",
        filterSubsidy: "Capital Subsidies",
        filterAgri: "Agri-Business",
        filterArtisan: "Artisans & Crafts",
        filterGuarantee: "Credit Guarantee",
        schemeSearchPlaceholder: "Search 18+ schemes (e.g. Mudra, PMEGP, Subsidy)...",
        noSchemesFoundTitle: "No matching schemes found",
        noSchemesFoundSub: "Try adjusting your search terms or clearing the category filter.",
        fundingDisclaimer: "* Disclaimer: Eligibility, loan terms, subsidy limits, and final approval are subject to latest official guidelines and lender assessment.",

        loanModalSchemeTag: "🏛️ Scheme",
        loanStep1Label: "Documents Checklist",
        loanStep2Label: "Application Process",
        loanStep3Label: "Official Apply",

        docChecklistBannerTitle: "Before You Apply — Document Checklist",
        docChecklistBannerDesc: "Dynamic checklist generated based on loan amount, applicant profile, and business requirements.",
        btnHowToObtain: "❓ How to get this document →",
        btnPrepareDpr: "📄 Prepare Project Report",
        checkReqNotice: "⚠️ Check all 🔴 Required documents to enable the Next button.",
        allVerifiedNotice: "✅ All mandatory documents verified! Click Next to review application process.",
        btnClose: "Close",
        btnNext: "Next →",

        dprModalTitle: "Prepare Detailed Project Report (DPR)",
        dprModalDesc: "Bank loan officers require a Detailed Project Report (DPR) showing capital expenditure, working capital outlay, and monthly profitability estimates.",
        labelBizName: "Proposed Enterprise Name",
        labelPromoterName: "Promoter / Applicant Name",
        labelBizLoc: "Business Location",
        labelTargetScheme: "Target Bank Loan Scheme",
        financialSummaryBreakdownTitle: "Project Financial Summary Breakdown",
        totalProjectCostLabel: "Total Project Cost",
        promoterEquityLabel: "Promoter Equity (15-25%)",
        bankLoanCreditLabel: "Bank Term Loan / Credit",
        btnDownloadDprMark: "📥 Download Official DPR (.txt) & Mark Verified",

        docGuideTitle: "Document Guide",
        whyDocRequiredLabel: "Why this document is required:",
        howToObtainTitle: "How to Obtain (Step-by-Step):",
        btnOpenOfficialPortal: "Open Official Portal ↗",
        btnBackToChecklist: "← Back to Document Checklist",

        howToApplyTitle: "How to Apply for",
        verifiedRoadmapTag: "Verified Roadmap",
        applyStepsDesc: "Follow these step-by-step instructions to prepare and submit your application through official channels.",
        importantLenderNoteLabel: "💡 Important Lender Note:",
        btnDownloadProcess: "📥 Download Process",
        btnProceedToApply: "Apply ↗",

        safetyConfirmTitle: "You are about to continue to the official application website",
        safetyConfirmDesc: "UdyamMitra provides decision support and application guidance. You will now complete your application directly on the official Government of India portal.",
        targetSchemeLabel: "Target Scheme:",
        officialDomainLabel: "Official Domain:",
        verifiedUrlLabel: "Verified URL:",
        safetyNoticeText: "🛡️ Safety Notice: UdyamMitra does not collect or store your sensitive personal identity documents. Your information is secure.",
        btnCancel: "Cancel",
        btnConfirmSafety: "Continue to Official Application ↗",

        badgeRequired: "🔴 Required",
        badgeApplicable: "🟠 If applicable",
        badgeRecommended: "🟢 Recommended",
        badgeLender: "🔵 Lender may require",

        riskTitle: "What Could Go Wrong?",
        riskSub: "Identify potential business risks early and plan mitigation actions.",
        marketRiskTitle: "Market Risk",
        compRiskTitle: "Competition Risk",
        supplyRiskTitle: "Supply Risk",

        reportTitle: "UdyamMitra Business Feasibility Report",
        reportVerifiedBadge: "🟢 Verified Analysis",
        recomBizLabel: "Recommended Business",
        scorecardSummaryTitle: "Scorecard Summary",
        first5StepsTitle: "Your First 5 Steps",
        btnPrintDownloadReport: "🖨️ Download / Print Report",
        btnStartNewAnalysis: "🔄 Start New Analysis",

        authTitleSignIn: "Welcome to UdyamMitra",
        authSubtitleSignIn: "Your Hyper-Local Business Decision Support Platform",
        tabSignIn: "Sign In",
        tabCreateAccount: "Create Account",
        labelMobileEmail: "Mobile Number or Email",
        placeholderMobileEmail: "Enter 10-digit mobile number or email",
        labelPassword: "Password",
        placeholderPassword: "Enter your password",
        linkForgotPass: "Forgot Password?",
        labelKeepSigned: "Keep me signed in on this device",
        btnSubmitSignIn: "Sign In to UdyamMitra →",
        textNoAccount: "Don't have an account?",
        linkSignUpFree: "Sign Up Free",
        labelFullName: "Full Name",
        placeholderFullName: "e.g. Navjot Singh",
        labelMobile: "Mobile Number",
        placeholderMobile: "Enter 10-digit mobile number",
        labelCreatePassword: "Create Password",
        placeholderCreatePassword: "Minimum 6 characters",
        btnSubmitSignUp: "Create Free Entrepreneur Account →",
        textAlreadyRegistered: "Already registered?",

        aiGuideBtnLabel: "AI Business Guide",
        aiDrawerHeaderTitle: "🤖 Your AI Business Guide",
        aiPromptWhy: "💡 Why this business?",
        aiPromptExplain: "📊 Explain my score",
        aiPromptShowAnother: "🔄 Show another option",
        aiPromptVoice: "🎙️ Ask by Voice",
        voiceModalTitle: "Voice Business Guide",
        voiceListeningText: "Listening in Hindi / English...",
        voiceSampleQuestion: "Ask: \"Mera budget ₹2 Lakh hai, kya yeh business sahi hai?\"",

        footerCopyright: "© 2026 UdyamMitra. Hyper-Local Decision Support Platform for Bharat.",
        footerHome: "Home",
        footerGovtSchemes: "Government Schemes",
        footerPortal: "Entrepreneur Portal"
    },

    hi: {
        navHome: "होम",
        navAnalysis: "मेरा विश्लेषण",
        navOpportunities: "अवसर",
        navFunding: "फंडिंग व ऋण",
        navReports: "रिपोर्ट्स",
        navSignIn: "साइन इन",

        tabOverview: "📊 अवलोकन",
        tabCustomers: "👥 ग्राहक व बाजार",
        tabOpportunities: "💡 व्यापारिक अवसर",
        tabFinancials: "💰 वित्तीय विवरण",
        tabSchemes: "🏛️ योजनाएं व ऋण",
        tabRisk: "⚠️ जोखिम विश्लेषण",
        tabFinalReport: "📄 अंतिम रिपोर्ट",

        heroTagline: "आपका हाइपर-लोकल व्यापारिक निर्णय मार्गदर्शक",
        heroTitleStart: "बिना सोचे व्यवसाय शुरू न करें।",
        heroTitleEnd: "पहले अपने ग्राहक को समझें।",
        heroSubheading: "UdyamMitra के साथ पूंजी लगाने से पहले अपने स्थानीय ग्राहकों, मांग, बाजार के अवसरों, प्रतिस्पर्धा और सरकारी लोन योजनाओं को समझें।",
        btnStartAnalysis: "व्यापार विश्लेषण शुरू करें →",
        btnHowItWorks: "यह कैसे काम करता है",
        trustLocalData: "🟢 सत्यापित स्थानीय डेटा",
        trustGovtSchemes: "🏛️ उपयुक्त सरकारी योजनाएं",
        trustFinancialFit: "📊 सरल वित्तीय मूल्यांकन",
        radiusAnalysisTitle: "लुधियाना जिला दायरा विश्लेषण",
        statHouseholds: "घरेलू परिवार",
        statLocalDemand: "स्थानीय मांग",

        howItWorksTitle: "UdyamMitra कैसे काम करता है",
        howItWorksSubtitle: "अपनी मेहनत की कमाई लगाने से पहले व्यावसायिक विचार को जांचने के 4 सरल चरण।",
        step1Title: "अपने बारे में बताएं",
        step1Desc: "अपनी पृष्ठभूमि, स्थान, कौशल और बजट साझा करें।",
        step2Title: "स्थानीय बाजार को समझें",
        step2Desc: "हमारा हाइपर-लोकल डेटा घरेलू मांग और स्थानीय प्रतिस्पर्धा का अनुमान लगाता है।",
        step3Title: "सही व्यापारिक अवसर चुनें",
        step3Desc: "मांग और मार्केट गैप के आधार पर शीर्ष व्यापार सुझाव प्राप्त करें।",
        step4Title: "लागत और सरकारी फंडिंग जांचें",
        step4Desc: "मुनाफे की समयसीमा की गणना करें और सरकारी सब्सिडी लोन से जुड़ें।",

        stepIndicator: "चरण",
        stepOf: "का",
        guidedAnalysis: "मार्गदर्शित व्यापार विश्लेषण",
        step1Node: "आपके बारे में",
        step2Node: "स्थान",
        step3Node: "ग्राहक",
        step4Node: "व्यवसाय",
        step5Node: "निवेश",
        btnBack: "← पीछे",
        btnContinue: "आगे बढ़ें →",
        btnRunAnalysis: "बाजार विश्लेषण चलाएं 🚀",

        step1Header: "चरण 1 — अपने बारे में बताएं",
        step1SubHeader: "यह आपकी पृष्ठभूमि के अनुसार सही व्यापारिक अवसर ढूंढने में मदद करता है।",
        qProfileLabel: "आपका प्राथमिक परिचय क्या है?",
        profileStudent: "छात्र / युवा उद्यमी",
        profileStudentDesc: "पहला व्यापार शुरू करने की योजना",
        profileFarmer: "किसान / कृषक",
        profileFarmerDesc: "कृषि से जुड़े व्यापारिक अवसर की तलाश",
        profilePro: "नौकरीपेशा पेशेवर",
        profileProDesc: "अपना खुद का उद्यम शुरू करना चाहते हैं",
        profileOwner: "मौजूदा छोटे व्यवसायी",
        profileOwnerDesc: "मौजूदा कारोबार का विस्तार",

        qExpLabel: "क्या आपने पहले कभी व्यापार किया है?",
        expNo: "नहीं, यह पहली बार है",
        expYes: "हां, पहले अनुभव है",
        expRunning: "वर्तमान में व्यवसाय चला रहे हैं",

        qGoalLabel: "आपका मुख्य उद्देश्य क्या है?",
        goalNewBiz: "नया लाभदायक व्यवसाय शुरू करना",
        goalFunding: "सरकारी लोन और सब्सिडी प्राप्त करना",

        step2Header: "चरण 2 — आपका व्यवसाय किस स्थान पर होगा?",
        step2SubHeader: "हम आपके कस्बे और सेवा दायरे के आधार पर हाइपर-लोकल मांग का विश्लेषण करते हैं।",
        labelState: "राज्य",
        labelDistrict: "जिला",
        labelTehsil: "ब्लॉक / तहसील",
        labelTown: "गांव / शहर",
        qRadiusLabel: "आप ग्राहकों को कितनी दूरी तक सेवा देना चाहते हैं?",
        radius2km: "2 किमी दायरा",
        radius5km: "5 किमी दायरा",
        radius10km: "10 किमी दायरा",
        serviceZoneText: "सेवा क्षेत्र",

        step3Header: "चरण 3 — आपके लक्षित ग्राहक कौन हैं?",
        step3SubHeader: "अपने लक्षित ग्राहक वर्गों का चयन करें (सभी लागू विकल्प चुनें)।",
        qCustomersLabel: "लक्षित ग्राहक वर्ग",
        custFamilies: "🏡 स्थानीय परिवार व घरेलू उपभोक्ता",
        custFarmers: "🌾 किसान व पशुपालक",
        custStudents: "🎓 विद्यार्थी व हॉस्टल",
        custShops: "🏪 स्थानीय दुकानें व खुदरा विक्रेता",
        custRestaurants: "🍽️ ढाबे व रेस्तरां",
        custHealthcare: "🏥 क्लिनिक व स्वास्थ्य केंद्र",

        qTimeLabel: "आप प्रतिदिन कितना समय दे सकते हैं?",
        timeFull: "पूर्णकालिक (Full-time)",
        timePart: "अंशकालिक (Part-time)",
        timeFamily: "पारिवारिक प्रबंधन (Family-managed)",

        step4Header: "चरण 4 — व्यावसायिक विचार वरीयता",
        step4SubHeader: "क्या आपके मन में पहले से कोई विशिष्ट व्यवसाय है?",
        ideaYesTitle: "💡 हां, मेरे पास विचार है",
        ideaYesDesc: "मैं अपने क्षेत्र के लिए विशिष्ट व्यवसाय का मूल्यांकन करना चाहता हूं।",
        ideaNoTitle: "🔍 नहीं, आप सुझाइए",
        ideaNoDesc: "स्थानीय बाजार विश्लेषण के आधार पर शीर्ष व्यावसायिक अवसर खोजें।",
        qCustomIdeaLabel: "आप किस व्यवसाय के बारे में सोच रहे हैं?",
        customIdeaPlaceholder: "उदा. डेयरी फार्मिंग और ताजा दूध डिलीवरी",
        ideaNoNoticeText: "कोई बात नहीं। UdyamMitra आपके क्षेत्र के लिए सर्वोत्तम व्यापारिक अवसरों की सिफारिश करेगा।",

        step5Header: "चरण 5 — निवेश और वित्तीय आवश्यकताएं",
        step5SubHeader: "आप स्वयं कितनी पूंजी लगा सकते हैं?",
        qInvestLabel: "आप स्वयं कितना निवेश कर सकते हैं?",
        investBelow50k: "₹50,000 से कम",
        invest50k_1L: "₹50,000 – ₹1 लाख",
        invest1_3L: "₹1 – ₹3 लाख",
        invest3_5L: "₹3 – ₹5 लाख",
        invest5_10L: "₹5 – ₹10 लाख",
        investAbove10L: "₹10 लाख से अधिक",

        qNeedLoanLabel: "क्या आपको सरकारी लोन या फंडिंग की आवश्यकता है?",
        loanYes: "हां, लोन की आवश्यकता है",
        loanNo: "लोन की आवश्यकता नहीं है",
        loanNotSure: "निश्चित नहीं",

        analyzingBadge: "आपके व्यवसाय का विश्लेषण",
        analyzingTitle: "आपके स्थानीय बाजार का विश्लेषण हो रहा है…",
        analyzingSub: "UdyamMitra हाइपर-लोकल ग्राहक मांग, प्रतिस्पर्धा और सरकारी लोन सब्सिडी की गणना कर रहा है।",
        check1: "स्थान की स्थिति समझ रहे हैं",
        check2: "स्थानीय उपभोक्ताओं का अध्ययन",
        check3: "ग्राहक वर्गों की पहचान",
        check4: "मांग का अनुमान लगाना",
        check5: "बाजार के अवसरों की जांच",
        check6: "प्रतिस्पर्धा का विश्लेषण",
        check7: "व्यापारिक अवसर ढूंढना",
        check8: "वित्तीय व्यावहारिकता की जांच",
        check9: "उपयुक्त सरकारी योजनाओं का मिलान",

        resultsTitle: "आपका स्थानीय व्यापारिक अवसर",
        resultsSub: "आपके स्थान और ग्राहक मांग विश्लेषण पर आधारित।",
        topMatchBadge: "सर्वश्रेष्ठ मिलान अवसर",
        oppScoreLabel: "अवसर स्कोर",
        btnExploreMarket: "बाजार विश्लेषण देखें →",
        rbvsTitle: "ग्रामीण व्यवसाय व्यवहार्यता स्कोर (RBVS)",
        rbvsEstimateText: "विश्लेषणात्मक मूल्यांकन: स्कोर दर्शाता है कि यह व्यवसाय आपकी स्थिति और बजट से कितना मेल खाता है।",
        subscoreDemand: "मांग (25%)",
        subscoreComp: "प्रतिस्पर्धा (20%)",
        subscoreAccess: "पहुंच (15%)",
        subscoreFin: "वित्तीय स्थिति (15%)",
        subscoreInfra: "बुनियादी ढांचा (10%)",
        subscoreRisk: "जोखिम सहनशीलता (15%)",
        howScoreCalc: "📐 यह स्कोर कैसे निकाला जाता है? (भारित सूत्र)",
        contribDemandLabel: "मांग योगदान",
        contribCompLabel: "दूरी-भारित प्रतिस्पर्धा भार",
        contribAccessLabel: "पहुंच योगदान",
        contribFinLabel: "वित्तीय उपयुक्तता योगदान",
        contribInfraLabel: "ढांचागत योगदान",
        contribRiskLabel: "जोखिम सहनशीलता योगदान",
        totalCompositeScore: "कुल RBVS समग्र स्कोर",

        distCompHeader: "📍 दूरी-भारित प्रतिस्पर्धा भार",
        distCompMathBadge: "🟢 दूरी-आधारित गणना",
        distCompExplanation: "प्रतिस्पर्धा स्कोर निकटतम प्रतिस्पर्धियों पर आधारित है। आपके प्रस्तावित स्थान के जितने पास प्रतिस्पर्धी होंगे, प्रभाव उतना ही अधिक होगा।",
        zone0_2: "0–2 किमी क्षेत्र",
        zone2_5: "2–5 किमी क्षेत्र",
        zone5_10: "5–10 किमी क्षेत्र",
        competitorsText: "प्रतिस्पर्धी",
        weightedLoadText: "भारित प्रतिस्पर्धा भार",
        yieldScoreText: "प्राप्त प्रतिस्पर्धा स्कोर",

        statPotentialCust: "संभावित ग्राहक",
        statLocalDemand: "स्थानीय मांग",
        statCompetition: "प्रतिस्पर्धा",
        statFinFit: "वित्तीय उपयुक्तता",
        radius5kmTag: "5 किमी दायरे में",
        unmetGapTag: "उपलब्ध अवसर",
        roomToGrowTag: "विकास की संभावना",
        whyOppTitle: "यह अवसर क्यों चुनें?",

        oppTitle: "आपके बाजार के अनुकूल व्यवसाय",
        oppSub: "हाइपर-लोकल व्यावहारिकता और मांग के आधार पर श्रेणीबद्ध।",
        aiRankedBadge: "🔵 एआई रैंकिंग",
        btnExploreFin: "वित्तीय जानकारी देखें →",
        targetCustLabel: "लक्षित ग्राहक:",
        selfInvestLabel: "स्वयं का निवेश:",
        estProfitLabel: "अनुमानित मासिक लाभ:",

        finTitle: "क्या यह व्यवसाय आपके बजट में है?",
        finSub: "अनुमानित लागत, मासिक लाभ और ब्रेक-इवन की गणना।",
        projectCostLabel: "अनुमानित कुल परियोजना लागत",
        yourInvestLabel: "आपका निवेश (स्वयं)",
        fundingNeedLabel: "आवश्यक लोन / फंडिंग",
        monthlyRevLabel: "अनुमानित मासिक आय",
        monthlyExpLabel: "अनुमानित मासिक खर्च",
        monthlyProfitLabel: "अनुमानित शुद्ध मासिक लाभ",
        breakEvenLabel: "अनुमानित ब्रेक-इवन अवधि",
        finFitIndexLabel: "वित्तीय उपयुक्तता सूचकांक",
        goodFinFitBadge: "उत्कृष्ट वित्तीय स्थिति",

        fundingTitle: "सरकारी योजनाएं और लोन सिफारिशें",
        fundingSub: "अपने व्यवसाय के लिए उपयुक्त सरकारी योजनाओं और ऋण विकल्पों की खोज करें।",
        verifiedGovtBadge: "🟢 सत्यापित सरकारी दिशा-निर्देश",
        reqFundingNotice: "अनुमानित आवश्यक फंडिंग",
        matchingSchemesNotice: "18 उपयुक्त सरकारी योजनाएं उपलब्ध",
        recomForYouHeader: "⭐ आपके लिए अनुशंसित योजनाएं",
        recomByProfile: "आपके व्यापार प्रोफाइल के अनुसार प्राथमिकता",
        bestMatchTag: "🏆 आपके व्यापार के लिए सर्वोत्तम मिलान",
        fundingLimitLabel: "अधिकतम लोन सीमा",
        keyBenefitLabel: "प्रमुख लाभ & सब्सिडी",
        collateralTermsLabel: "गारंटी / गारंटी की शर्तें",
        whyFitsText: "क्यों उपयुक्त है: यह स्कोर आपके व्यवसाय और आवश्यक पूंजी के लिए पात्रता का प्रतिनिधित्व करता है।",
        btnViewDetails: "विवरण देखें 📋",
        btnApply: "आवेदन करें 🚀",

        allFundingSchemesHeader: "🏛️ सभी सरकारी योजनाएं",
        exploreSchemesSub: "सभी 18+ पात्र सरकारी योजनाओं की खोज करें",
        filterAll: "सभी योजनाएं (18+)",
        filterMudra: "पीएम मुद्रा (MUDRA)",
        filterSubsidy: "पूंजीगत सब्सिडी",
        filterAgri: "कृषि व्यवसाय",
        filterArtisan: "कारीगर व हस्तशिल्प",
        filterGuarantee: "क्रेडिट गारंटी",
        schemeSearchPlaceholder: "योजना खोजें (जैसे मुद्रा, PMEGP, सब्सिडी)...",
        noSchemesFoundTitle: "कोई मेल खाती योजना नहीं मिली",
        noSchemesFoundSub: "कृपया अपने खोज शब्दों को बदलकर पुनः प्रयास करें।",
        fundingDisclaimer: "* अस्वीकरण: पात्रता, लोन शर्तें, सब्सिडी सीमा और अंतिम मंजूरी संबंधित बैंक व आधिकारिक दिशानिर्देशों के अधीन हैं।",

        loanModalSchemeTag: "🏛️ सरकारी योजना",
        loanStep1Label: "दस्तावेज़ चेकलिस्ट",
        loanStep2Label: "आवेदन प्रक्रिया",
        loanStep3Label: "आधिकारिक आवेदन",

        docChecklistBannerTitle: "आवेदन से पहले — आवश्यक दस्तावेज़ चेकलिस्ट",
        docChecklistBannerDesc: "आपकी लोन राशि, आवेदक श्रेणी और व्यावसायिक आवश्यकताओं के आधार पर जनरेट की गई डायनामिक चेकलिस्ट।",
        btnHowToObtain: "❓ यह दस्तावेज़ कैसे प्राप्त करें →",
        btnPrepareDpr: "📄 प्रोजेक्ट रिपोर्ट (DPR) तैयार करें",
        checkReqNotice: "⚠️ 'आगे बढ़ें' बटन चालू करने के लिए सभी 🔴 अनिवार्य दस्तावेज़ों पर टिक करें।",
        allVerifiedNotice: "✅ सभी अनिवार्य दस्तावेज़ सत्यापित! प्रक्रिया देखने के लिए 'आगे बढ़ें' पर क्लिक करें।",
        btnClose: "बंद करें",
        btnNext: "आगे बढ़ें →",

        dprModalTitle: "विस्तृत प्रोजेक्ट रिपोर्ट (DPR) तैयार करें",
        dprModalDesc: "बैंक अधिकारियों को पूंजीगत खर्च, कार्यशील पूंजी और मासिक लाभ का विवरण प्रस्तुत करने के लिए प्रोजेक्ट रिपोर्ट आवश्यक है।",
        labelBizName: "प्रस्तावित फर्म / उद्यम का नाम",
        labelPromoterName: "आवेदक / प्रोप्राइटर का नाम",
        labelBizLoc: "व्यवसाय का स्थान",
        labelTargetScheme: "लक्ष्य लोन योजना",
        financialSummaryBreakdownTitle: "परियोजना का वित्तीय सारांश",
        totalProjectCostLabel: "कुल परियोजना लागत",
        promoterEquityLabel: "आवेदक का अंशदान (15-25%)",
        bankLoanCreditLabel: "बैंक टर्म लोन / क्रेडिट",
        btnDownloadDprMark: "📥 आधिकारिक DPR (.txt) डाउनलोड करें व सत्यापित करें",

        docGuideTitle: "दस्तावेज़ मार्गदर्शिका",
        whyDocRequiredLabel: "यह दस्तावेज़ क्यों आवश्यक है:",
        howToObtainTitle: "प्राप्त करने के चरण (क्रमशः):",
        btnOpenOfficialPortal: "आधिकारिक पोर्टल खोलें ↗",
        btnBackToChecklist: "← वापस दस्तावेज़ चेकलिस्ट पर जाएं",

        howToApplyTitle: "आवेदन कैसे करें -",
        verifiedRoadmapTag: "सत्यापित रोडमैप",
        applyStepsDesc: "आधिकारिक माध्यमों से आवेदन तैयार करने और जमा करने के लिए इन चरणों का पालन करें।",
        importantLenderNoteLabel: "💡 बैंक अधिकारी के लिए महत्वपूर्ण नोट:",
        btnDownloadProcess: "📥 प्रक्रिया डाउनलोड करें",
        btnProceedToApply: "आवेदन करें ↗",

        safetyConfirmTitle: "आप आधिकारिक आवेदन वेबसाइट पर जाने वाले हैं",
        safetyConfirmDesc: "UdyamMitra निर्णय सहायता और मार्गदर्शन प्रदान करता है। अब आप भारत सरकार के आधिकारिक पोर्टल पर आवेदन पूरा करेंगे।",
        targetSchemeLabel: "लक्ष्य योजना:",
        officialDomainLabel: "आधिकारिक डोमेन:",
        verifiedUrlLabel: "सत्यापित यूआरएल:",
        safetyNoticeText: "🛡️ सुरक्षा सूचना: UdyamMitra आपके संवेदनशील पहचान दस्तावेज़ों को एकत्र या संग्रहीत नहीं करता है। आपकी जानकारी पूरी तरह सुरक्षित है।",
        btnCancel: "रद्द करें",
        btnConfirmSafety: "आधिकारिक पोर्टल पर जाएं ↗",

        badgeRequired: "🔴 अनिवार्य",
        badgeApplicable: "🟠 यदि लागू हो",
        badgeRecommended: "🟢 अनुशंसित",
        badgeLender: "🔵 बैंक मांग सकता है",

        riskTitle: "संभावित जोखिम और उनका समाधान",
        riskSub: "व्यापारिक जोखिमों की समय रहते पहचान करें और समाधान योजना बनाएं।",
        marketRiskTitle: "बाजार जोखिम",
        compRiskTitle: "प्रतिस्पर्धा जोखिम",
        supplyRiskTitle: "आपूर्ति / कच्चे माल का जोखिम",

        reportTitle: "UdyamMitra व्यवसाय व्यवहार्यता रिपोर्ट",
        reportVerifiedBadge: "🟢 सत्यापित विश्लेषण",
        recomBizLabel: "अनुशंसित व्यवसाय",
        scorecardSummaryTitle: "रिपोर्ट सारांश",
        first5StepsTitle: "आपके पहले 5 चरण",
        btnPrintDownloadReport: "🖨️ रिपोर्ट डाउनलोड / प्रिंट करें",
        btnStartNewAnalysis: "🔄 नया विश्लेषण शुरू करें",

        authTitleSignIn: "UdyamMitra में आपका स्वागत है",
        authSubtitleSignIn: "आपका हाइपर-लोकल व्यापारिक निर्णय सहायता मंच",
        tabSignIn: "साइन इन",
        tabCreateAccount: "खाता बनाएं",
        labelMobileEmail: "मोबाइल नंबर या ईमेल",
        placeholderMobileEmail: "10-अंकों का मोबाइल नंबर या ईमेल दर्ज करें",
        labelPassword: "पासवर्ड",
        placeholderPassword: "अपना पासवर्ड दर्ज करें",
        linkForgotPass: "पासवर्ड भूल गए?",
        labelKeepSigned: "मुझे इस डिवाइस पर साइन इन रखें",
        btnSubmitSignIn: "साइन इन करें →",
        textNoAccount: "खाता नहीं है?",
        linkSignUpFree: "मुफ्त पंजीकरण करें",
        labelFullName: "पूरा नाम",
        placeholderFullName: "उदा. नवजोत सिंह",
        labelMobile: "मोबाइल नंबर",
        placeholderMobile: "10-अंकों का मोबाइल नंबर दर्ज करें",
        labelCreatePassword: "पासवर्ड बनाएं",
        placeholderCreatePassword: "कम से कम 6 अक्षर",
        btnSubmitSignUp: "मुफ्त उद्यमी खाता बनाएं →",
        textAlreadyRegistered: "पहले से पंजीकृत हैं?",

        aiGuideBtnLabel: "एआई व्यापार मार्गदर्शक",
        aiDrawerHeaderTitle: "🤖 आपका एआई व्यापार मार्गदर्शक",
        aiPromptWhy: "💡 यह व्यवसाय क्यों सही है?",
        aiPromptExplain: "📊 मेरा स्कोर समझाएं",
        aiPromptShowAnother: "🔄 दूसरा विकल्प दिखाएं",
        aiPromptVoice: "🎙️ बोलकर पूछें",
        voiceModalTitle: "वॉइस व्यापार मार्गदर्शक",
        voiceListeningText: "हिंदी / अंग्रेजी में सुन रहे हैं...",
        voiceSampleQuestion: "पूछें: \"मेरा बजट ₹2 लाख है, क्या यह बिजनेस सही है?\"",

        footerCopyright: "© 2026 UdyamMitra. भारत के लिए हाइपर-लोकल निर्णय सहायता मंच।",
        footerHome: "होम",
        footerGovtSchemes: "सरकारी योजनाएं",
        footerPortal: "उद्यमी पोर्टल"
    }
};

function t(key, fallback = '') {
    const lang = UdyamState.language || 'en';
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    if (dict && dict[key]) {
        return dict[key];
    }
    const enDict = TRANSLATIONS.en;
    if (enDict && enDict[key]) {
        return enDict[key];
    }
    return fallback || key;
}

// ==========================================================================
// 2. COMPLETE GOVERNMENT FUNDING SCHEMES DATABASE (Source of Truth)
// ==========================================================================
const FULL_SCHEMES_DATABASE = [
    {
        id: 'mudra_shishu',
        name: 'PM MUDRA – Shishu',
        category: 'mudra',
        categoryLabel: 'PM MUDRA',
        purpose: 'First-time micro enterprise setup, equipment purchase, and seed working capital.',
        minAmount: 0,
        maxAmount: 50000,
        amountLabel: 'Up to ₹50,000',
        eligibility: 'Non-farm micro-enterprises, artisans, street vendors, and small shop owners.',
        collateral: 'Nil collateral required (Covered under CGFMU).',
        benefit: '0% processing fee, instant credit disbursement for micro startups.',
        interestRate: 'Subsidized 8.5% – 9.5% p.a.',
        repayment: 'Up to 5 years',
        officialUrl: 'https://www.mudra.org.in',
        tags: ['micro', 'startup', 'agri', 'service', 'retail']
    },
    {
        id: 'mudra_kishor',
        name: 'PM MUDRA – Kishor',
        category: 'mudra',
        categoryLabel: 'PM MUDRA',
        purpose: 'Business growth, equipment acquisition, raw material purchase, and working capital expansion.',
        minAmount: 50000,
        maxAmount: 500000,
        amountLabel: '₹50,000 to ₹5 Lakhs',
        eligibility: 'Established micro businesses, dairy operators, small manufacturers, and traders.',
        collateral: 'Nil collateral required (Covered under CGFMU).',
        benefit: 'Interest subvention available under MSME guidelines; no third-party guarantee.',
        interestRate: '8.5% – 10.5% p.a.',
        repayment: 'Up to 5 years',
        officialUrl: 'https://www.mudra.org.in',
        tags: ['expansion', 'dairy', 'retail', 'agri', 'service']
    },
    {
        id: 'mudra_tarun',
        name: 'PM MUDRA – Tarun',
        category: 'mudra',
        categoryLabel: 'PM MUDRA',
        purpose: 'Scaling business operations, machinery setup, fleet expansion, and commercial credit.',
        minAmount: 500000,
        maxAmount: 1000000,
        amountLabel: '₹5 Lakhs to ₹10 Lakhs',
        eligibility: 'Non-Corporate Small Business Segment (NCSBS) enterprises in active operation.',
        collateral: 'Nil collateral (Covered under CGFMU guarantee).',
        benefit: 'Flexible cash credit limit & term loan combination.',
        interestRate: '9.0% – 11.5% p.a.',
        repayment: '3 to 5 years',
        officialUrl: 'https://www.mudra.org.in',
        tags: ['growth', 'dairy', 'machinery', 'expansion', 'manufacturing']
    },
    {
        id: 'mudra_tarun_plus',
        name: 'PM MUDRA – Tarun Plus',
        category: 'mudra',
        categoryLabel: 'PM MUDRA',
        purpose: 'High-capacity capital expenditure and commercial expansion for proven units.',
        minAmount: 1000000,
        maxAmount: 2000000,
        amountLabel: '₹10 Lakhs to ₹20 Lakhs',
        eligibility: 'Entrepreneurs who have successfully repaid previous Tarun loans and seek higher credit.',
        collateral: 'Nil collateral (Covered under expanded CGFMU coverage).',
        benefit: 'Higher credit ceiling for scaling rural and semi-urban enterprises.',
        interestRate: '9.5% – 11.5% p.a.',
        repayment: 'Up to 7 years',
        officialUrl: 'https://www.mudra.org.in',
        tags: ['scaling', 'dairy', 'manufacturing', 'processing']
    },
    {
        id: 'pmegp',
        name: 'PMEGP — Prime Minister’s Employment Generation Programme',
        category: 'subsidy',
        categoryLabel: 'Capital Subsidy',
        purpose: 'Setting up new micro-enterprises in manufacturing and service sectors in rural/semi-urban areas.',
        minAmount: 100000,
        maxAmount: 5000000,
        amountLabel: 'Up to ₹50 Lakhs (Mfg) / ₹20 Lakhs (Services)',
        eligibility: 'Individuals above 18 years, 8th pass for project cost > ₹10L (Mfg) / > ₹5L (Service).',
        collateral: 'No third-party collateral required up to ₹10 Lakhs under CGTMSE.',
        benefit: '15% to 35% Capital Subsidy (35% Subsidy for Special/Rural categories including Women, SC/ST, OBC).',
        interestRate: 'Standard bank commercial rate (approx. 8.5% – 9.5%)',
        repayment: '3 to 7 years with 6-month moratorium',
        officialUrl: 'https://www.kviconline.gov.in/pmegpeportal',
        tags: ['subsidy', 'rural', 'new_business', 'dairy', 'agri', 'manufacturing', 'service']
    },
    {
        id: 'pm_vishwakarma',
        name: 'PM Vishwakarma Scheme',
        category: 'artisan',
        categoryLabel: 'Artisan & Trade',
        purpose: 'Skill training, modern toolkit purchase, and collateral-free business credit for artisans.',
        minAmount: 10000,
        maxAmount: 300000,
        amountLabel: 'Up to ₹3 Lakhs (₹1L + ₹2L tranches)',
        eligibility: 'Artisans and craftspeople working with hands/tools in 18 traditional trades.',
        collateral: 'Nil collateral required (100% Govt of India credit guarantee).',
        benefit: 'Concessional 5% interest rate + ₹15,000 e-voucher toolkit incentive.',
        interestRate: '5% fixed concessional rate',
        repayment: '18 months (Tranche 1) & 30 months (Tranche 2)',
        officialUrl: 'https://pmvishwakarma.gov.in',
        tags: ['artisan', 'craft', 'micro', 'tooling', 'self_employment']
    },
    {
        id: 'pm_svanidhi',
        name: 'PM SVANidhi Scheme',
        category: 'micro',
        categoryLabel: 'Micro Credit',
        purpose: 'Working capital loan for street vendors, small stalls, and mobile food units.',
        minAmount: 10000,
        maxAmount: 50000,
        amountLabel: 'Up to ₹50,000 (₹10k, ₹20k, ₹50k tranches)',
        eligibility: 'Street vendors and small micro-merchants vending in urban/peri-urban areas.',
        collateral: 'Nil collateral required.',
        benefit: '7% annual interest subsidy on prompt repayment + digital cashback.',
        interestRate: '7% interest subvention',
        repayment: '1 year to 3 years',
        officialUrl: 'https://pmsvanidhi.mohua.gov.in',
        tags: ['vendor', 'street', 'retail', 'working_capital']
    },
    {
        id: 'cgtmse',
        name: 'CGTMSE Credit Guarantee Scheme for MSEs',
        category: 'guarantee',
        categoryLabel: 'Credit Guarantee',
        purpose: 'Term loan and working capital requirement without third-party security.',
        minAmount: 500000,
        maxAmount: 50000000,
        amountLabel: 'Up to ₹5 Crores',
        eligibility: 'New and existing Micro & Small Enterprises in manufacturing and service.',
        collateral: 'Nil collateral required (75% to 85% credit guarantee by CGTMSE Trust).',
        benefit: 'Enables bank loan access without pledge of land or physical assets.',
        interestRate: 'Bank base rate + risk premium (approx. 8.5% – 10.5%)',
        repayment: '5 to 7 years',
        officialUrl: 'https://www.cgtmse.in',
        tags: ['collateral_free', 'msme', 'expansion', 'manufacturing', 'service']
    },
    {
        id: 'acabc',
        name: 'Agri Clinics & Agri Business Centres (ACABC)',
        category: 'agri',
        categoryLabel: 'Agri Business',
        purpose: 'Setting up agricultural clinics, soil testing labs, cattle feed units, and custom hiring hubs.',
        minAmount: 200000,
        maxAmount: 2000000,
        amountLabel: 'Up to ₹20 Lakhs (Individual) / ₹1 Crore (Group)',
        eligibility: 'Agri-graduates, diploma holders in agriculture/allied subjects, or trained farmers.',
        collateral: 'Nil collateral up to ₹10 Lakhs.',
        benefit: '36% Composite Subsidy (44% for SC/ST/Women/North-East region).',
        interestRate: 'Subsidized effective rate',
        repayment: '5 to 10 years with 2-year moratorium',
        officialUrl: 'https://www.agriclinics.net',
        tags: ['agri', 'dairy', 'cattle_feed', 'soil', 'subsidy']
    },
    {
        id: 'aif',
        name: 'Agriculture Infrastructure Fund (AIF)',
        category: 'agri',
        categoryLabel: 'Agri Business',
        purpose: 'Building cold storage, sorting units, milk chilling centers, and primary processing hubs.',
        minAmount: 500000,
        maxAmount: 200000000,
        amountLabel: 'Up to ₹2 Crores per project',
        eligibility: 'Agri-entrepreneurs, FPOs, SHGs, Dairy Cooperatives, and Startups.',
        collateral: 'Credit guarantee coverage available under CGTMSE up to ₹2 Crores.',
        benefit: '3% per annum Interest Subvention for up to 7 years.',
        interestRate: 'Effective rate capped at 6.0% – 7.0%',
        repayment: 'Up to 10 years with moratorium up to 2 years',
        officialUrl: 'https://agriinfra.dac.gov.in',
        tags: ['cold_storage', 'dairy', 'chilling', 'infrastructure', 'agri']
    },
    {
        id: 'weaver_mudra',
        name: 'Weaver MUDRA Scheme',
        category: 'artisan',
        categoryLabel: 'Artisan & Trade',
        purpose: 'Purchase of yarn, raw materials, looms, and working capital for weavers.',
        minAmount: 20000,
        maxAmount: 200000,
        amountLabel: 'Up to ₹2 Lakhs',
        eligibility: 'Individual handloom weavers, master weavers, and self-help groups.',
        collateral: 'Nil collateral required.',
        benefit: '6% Interest Subvention for 3 years + Margin Money Assistance up to ₹10,000.',
        interestRate: 'Effective 6% interest rate',
        repayment: 'Up to 3 years',
        officialUrl: 'https://handlooms.nic.in',
        tags: ['textile', 'weaver', 'handloom', 'artisan']
    },
    {
        id: 'day_nulm_sep',
        name: 'DAY-NULM – Self Employment Programme (SEP)',
        category: 'micro',
        categoryLabel: 'Micro Credit',
        purpose: 'Setting up micro-enterprises by urban poor individuals or groups.',
        minAmount: 50000,
        maxAmount: 200000,
        amountLabel: 'Up to ₹2 Lakhs (Individual) / ₹10 Lakhs (Group)',
        eligibility: 'Urban poor families, Self Help Group members, and micro-entrepreneurs.',
        collateral: 'Nil collateral required.',
        benefit: 'Interest subvention on all interest charged above 7% per annum.',
        interestRate: 'Subsidized to 7% net rate',
        repayment: '5 to 7 years',
        officialUrl: 'https://nulm.gov.in',
        tags: ['urban', 'micro', 'group', 'service', 'retail']
    },
    {
        id: 'cgss_startup',
        name: 'Credit Guarantee Scheme for Startups (CGSS)',
        category: 'guarantee',
        categoryLabel: 'Credit Guarantee',
        purpose: 'Venture debt, commercial expansion credit, and technology scaling for DPIIT startups.',
        minAmount: 1000000,
        maxAmount: 100000000,
        amountLabel: 'Up to ₹10 Crores',
        eligibility: 'DPIIT-recognized startups with proven commercial traction.',
        collateral: 'Nil collateral required (Guaranteed under NCGTC Trust).',
        benefit: 'Institutional credit access for high-growth innovative ventures without land mortgage.',
        interestRate: 'Base bank rate + margin',
        repayment: 'Up to 7 years',
        officialUrl: 'https://www.startupindia.gov.in',
        tags: ['startup', 'tech', 'innovation', 'scaling']
    },
    {
        id: 'nsfdc',
        name: 'NSFDC Self-Employment & Business Finance',
        category: 'social',
        categoryLabel: 'Social Category',
        purpose: 'Setting up small shops, transport, dairy units, and service centers.',
        minAmount: 50000,
        maxAmount: 1500000,
        amountLabel: 'Up to ₹15 Lakhs',
        eligibility: 'Scheduled Caste (SC) entrepreneurs with family income within guidelines.',
        collateral: 'Minimal or state channelizing agency guarantee.',
        benefit: 'Highly concessional interest rates between 6% and 8% per annum.',
        interestRate: '6.0% – 8.0% p.a.',
        repayment: '5 years with 6-month moratorium',
        officialUrl: 'https://nsfdc.nic.in',
        tags: ['social_category', 'sc', 'concessional', 'retail', 'service']
    },
    {
        id: 'nstfdc',
        name: 'NSTFDC Business & Self-Employment Finance',
        category: 'social',
        categoryLabel: 'Social Category',
        purpose: 'Agri-processing, forest produce marketing, shopkeeping, and livestock farming.',
        minAmount: 50000,
        maxAmount: 1000000,
        amountLabel: 'Up to ₹10 Lakhs',
        eligibility: 'Scheduled Tribe (ST) entrepreneurs and tribal self-help groups.',
        collateral: 'Nil collateral up to prescribed limits.',
        benefit: 'Concessional interest rate as low as 4% to 6% per annum.',
        interestRate: '4.0% – 6.0% p.a.',
        repayment: 'Up to 5 years',
        officialUrl: 'https://nstfdc.tribal.gov.in',
        tags: ['tribal', 'st', 'concessional', 'agri', 'livestock']
    },
    {
        id: 'nmdfc',
        name: 'NMDFC Term Loan Scheme',
        category: 'social',
        categoryLabel: 'Social Category',
        purpose: 'Establishing self-employment ventures in trading, manufacturing, and services.',
        minAmount: 50000,
        maxAmount: 2000000,
        amountLabel: 'Up to ₹20 Lakhs',
        eligibility: 'Persons belonging to notified minority communities (Muslim, Christian, Sikh, Buddhist, Jain, Parsi).',
        collateral: 'State channelizing agency terms.',
        benefit: 'Concessional interest rate of 6% per annum for credit up to ₹20L.',
        interestRate: '6.0% p.a.',
        repayment: '5 years',
        officialUrl: 'https://www.nmdfc.org',
        tags: ['minority', 'concessional', 'trade', 'service']
    },
    {
        id: 'ndfdc',
        name: 'NDFDC / NBCFDC Self-Employment Loan',
        category: 'social',
        categoryLabel: 'Social Category',
        purpose: 'Small business setup, vocational trades, and rural transport units.',
        minAmount: 50000,
        maxAmount: 1500000,
        amountLabel: 'Up to ₹15 Lakhs',
        eligibility: 'Entrepreneurs from Backward Classes and Differently-Abled individuals.',
        collateral: 'Channelizing agency guarantee.',
        benefit: 'Concessional interest rate between 5% and 7% per annum.',
        interestRate: '5.0% – 7.0% p.a.',
        repayment: 'Up to 7 years',
        officialUrl: 'https://www.nbcfdc.gov.in',
        tags: ['backward_classes', 'divyang', 'concessional', 'micro']
    }
];

// ==========================================================================
// 2.1 DOCUMENT CATEGORIES & DYNAMIC FRAMEWORK ARCHITECTURE
// ==========================================================================
const DOCUMENT_CATEGORIES = [
    { id: 'personal_kyc', name: '1. Personal KYC' },
    { id: 'bank_financial', name: '2. Bank & Financial Documents' },
    { id: 'business_docs', name: '3. Business Documents' },
    { id: 'project_report', name: '4. Business Proposal / Project Report' },
    { id: 'purchase_quotations', name: '5. Purchase / Asset Quotations' },
    { id: 'premises_address', name: '6. Premises / Address Documents' },
    { id: 'existing_loans', name: '7. Existing Loan / Liability Information' },
    { id: 'category_specific', name: '8. Category-Specific Documents' },
    { id: 'scheme_specific', name: '9. Scheme-Specific Documents' },
    { id: 'additional_lender', name: '10. Additional Lender Documents' }
];

// Verified Official Government Sources Database
const DOCUMENT_GUIDE_DATABASE = {
    aadhaar: {
        name: 'Aadhaar Card (Mobile Linked)',
        why: 'Primary photo identity, age, and e-KYC proof required by all Indian banks and government loan portals.',
        steps: [
            'Visit the official UIDAI myAadhaar Portal (myaadhaar.uidai.gov.in) or your nearest Aadhaar Seva Kendra.',
            'Verify that your active mobile number is linked for OTP authentication.',
            'Download your official e-Aadhaar PDF certificate.'
        ],
        officialUrl: 'https://myaadhaar.uidai.gov.in'
    },
    pan: {
        name: 'PAN Card (Permanent Account Number)',
        why: 'Mandatory tax identification and CIBIL credit score check by financial institutions.',
        steps: [
            'Visit the Income Tax e-Filing portal for Instant e-PAN or NSDL / UTIITSL portal.',
            'Enter your Aadhaar number and complete OTP authentication.',
            'Download Instant e-PAN PDF within minutes (100% free & digitally signed).'
        ],
        officialUrl: 'https://eportal.incometax.gov.in'
    },
    photo: {
        name: 'Passport Size Photographs',
        why: 'Physical and digital identity proof for loan application file.',
        steps: [
            'Obtain recent colored passport size photos (white background).',
            'Keep scanned digital copy (JPEG/PNG, under 2MB) ready for portal upload.'
        ],
        officialUrl: ''
    },
    address_proof: {
        name: 'Address / Domicile Proof',
        why: 'Confirms resident status and eligibility for regional capital subsidies.',
        steps: [
            'Obtain Domicile / Residence Certificate from State e-District portal or Tehsildar office.',
            'Alternatively submit recent electricity bill or voter ID card.'
        ],
        officialUrl: 'https://edistrict.gov.in'
    },
    bank_statement: {
        name: '6-Month Bank Account Statement',
        why: 'Lenders review monthly cash inflow, average account balance, and existing debt obligations.',
        steps: [
            'Log into your NetBanking or Mobile Banking mobile application.',
            'Select your primary savings/current account and download statement for last 180 days.',
            'Alternatively, collect a stamped 6-month statement from your home bank branch.'
        ],
        officialUrl: ''
    },
    itr_financials: {
        name: 'ITR Returns & Audited Balance Sheets',
        why: 'Required for loan amount above ₹5 Lakhs or existing enterprise credit expansion.',
        steps: [
            'Download last 2 years Income Tax Returns (ITR-V) from e-Filing portal.',
            'Obtain CA-attested Profit & Loss Statement and Balance Sheet.'
        ],
        officialUrl: 'https://eportal.incometax.gov.in'
    },
    udyam: {
        name: 'Udyam MSME Registration Certificate',
        why: 'Required to claim government interest subsidies, 35% capital subsidy, and collateral-free credit.',
        steps: [
            'Visit the official Government of India Udyam Registration portal (udyamregistration.gov.in).',
            'Enter your Aadhaar number and PAN details.',
            'Fill enterprise details, business address, and bank account details.',
            'Submit and instantly download your free Udyam Certificate with QR code.'
        ],
        officialUrl: 'https://udyamregistration.gov.in'
    },
    trade_license: {
        name: 'Shop & Establishment / Municipal Trade License',
        why: 'Confirms commercial operating authority from municipal corporation or Gram Panchayat.',
        steps: [
            'Apply online via your local Municipal Corporation portal or Gram Panchayat office.',
            'Submit lease/ownership proof and business details to receive license.'
        ],
        officialUrl: ''
    },
    gst_cert: {
        name: 'GST Registration Certificate (GSTIN)',
        why: 'Mandatory tax registration for turnover exceeding threshold or inter-state operations.',
        steps: [
            'Visit official GST Portal (gst.gov.in) and click New Registration.',
            'Upload PAN, business address proof, and bank details.',
            'Download REG-06 GST Registration Certificate upon approval.'
        ],
        officialUrl: 'https://www.gst.gov.in'
    },
    dpr: {
        name: 'Detailed Project Report (DPR) / Business Plan',
        why: 'Lenders evaluate project outlay, machinery requirement, working capital, and break-even timeline.',
        steps: [
            'Generate your tailored business plan using UdyamMitra’s built-in Project Report generator.',
            'Ensure project cost breakdown, monthly revenue estimates, and cash flow schedule are included.',
            'Print or download the text/PDF report to present to bank loan officers.'
        ],
        officialUrl: ''
    },
    asset_quotation: {
        name: 'Machinery / Equipment Purchase Quotation',
        why: 'Required by bank to release direct payment to equipment supplier/vendor.',
        steps: [
            'Obtain official Proforma Invoice / Quotation from certified equipment seller.',
            'Ensure seller GSTIN, machine serial number, warranty, and pricing breakdown are specified.'
        ],
        officialUrl: ''
    },
    premises_proof: {
        name: 'Business Premises Rent Agreement / Utility Bill',
        why: 'Verifies physical business premises location for bank verification.',
        steps: [
            'Execute notarized Rent Agreement (for rented premises) or property tax receipt (for owned site).',
            'Attach recent electricity or landline bill.'
        ],
        officialUrl: ''
    },
    gram_panchayat_noc: {
        name: 'Gram Panchayat / Municipal NoC',
        why: 'Local body clearance for commercial/agri setup.',
        steps: [
            'Apply to Gram Panchayat Secretary or Municipal Ward Officer.',
            'Collect stamped No Objection Certificate.'
        ],
        officialUrl: ''
    },
    existing_loan_statement: {
        name: 'Existing Credit / Loan Sanction Letter & Statement',
        why: 'Required to evaluate debt service coverage ratio (DSCR).',
        steps: [
            'Request loan statement from existing lender bank.',
            'Attach copy of loan sanction letter showing EMI details.'
        ],
        officialUrl: ''
    },
    no_dues_cert: {
        name: 'No Dues Certificate (NDC)',
        why: 'Confirms applicant has no active default with financial institutions.',
        steps: [
            'Collect No Dues Certificate from local commercial & cooperative banks.'
        ],
        officialUrl: ''
    },
    caste_cert: {
        name: 'Category / Caste Certificate (SC / ST / OBC / Special Category)',
        why: 'Required to claim higher government capital subsidies (e.g. 35% rural subsidy under PMEGP or concessional rates under NSFDC/NSTFDC).',
        steps: [
            'Apply online via your State e-District portal or Tehsildar / Revenue Department office.',
            'Submit identity and domicile proof.',
            'Download verified digitally signed certificate.'
        ],
        officialUrl: 'https://edistrict.gov.in'
    },
    disability_cert: {
        name: 'Disability Certificate (Divyangjan)',
        why: 'Required for special concessional interest rates under NDFDC/NBCFDC schemes.',
        steps: [
            'Visit UDID portal (swavlambancard.gov.in) or district medical board.',
            'Download Unique Disability ID (UDID) card.'
        ],
        officialUrl: 'https://www.swavlambancard.gov.in'
    },
    gram_panchayat_verify: {
        name: 'Gram Panchayat / ULB Level-1 Verification Proof',
        why: 'Mandatory for PM Vishwakarma and rural artisan credit schemes to confirm traditional trade practice.',
        steps: [
            'Register on PM Vishwakarma portal using Aadhaar.',
            'Visit local Gram Pradhan / Panchayat Secretary for Level-1 digital verification.'
        ],
        officialUrl: 'https://pmvishwakarma.gov.in'
    },
    edp_cert: {
        name: 'EDP Training Completion Certificate',
        why: 'Mandatory under PMEGP guidelines before release of government capital subsidy.',
        steps: [
            'Complete 10-day online EDP training on KVIC portal upon loan sanction.',
            'Download verified EDP Certificate.'
        ],
        officialUrl: 'https://www.kviconline.gov.in/pmegpeportal'
    },
    education_cert: {
        name: 'Educational Qualification Certificate (8th Pass / Metric)',
        why: 'Mandatory under PMEGP for projects exceeding ₹10 Lakhs (Manufacturing) or ₹5 Lakhs (Service).',
        steps: [
            'Locate your 8th pass, 10th pass, or highest educational mark sheet/certificate.',
            'Keep self-attested copies ready for application upload.'
        ],
        officialUrl: ''
    },
    agri_degree: {
        name: 'Agri Degree / Diploma Certificate',
        why: 'Mandatory proof of qualification for ACABC agri clinic subsidies.',
        steps: [
            'Obtain degree mark sheets or MANAGE training completion certificate.'
        ],
        officialUrl: 'https://www.agriclinics.net'
    },
    agri_land_proof: {
        name: 'Land Record / Lease Agreement Proof',
        why: 'Required for Agri Infrastructure Fund (AIF) and NABARD infrastructure loans.',
        steps: [
            'Download official Jamabandi / Khasra-Khatouni from State Bhulekh portal.',
            'For leased site, execute a registered lease agreement for minimum 5–10 years.'
        ],
        officialUrl: 'https://dilrmp.gov.in'
    },
    dpiit_cert: {
        name: 'DPIIT Startup Recognition Certificate',
        why: 'Mandatory for Credit Guarantee Scheme for Startups (CGSS).',
        steps: [
            'Register venture on Startup India portal (startupindia.gov.in).',
            'Download DPIIT Recognition Certificate.'
        ],
        officialUrl: 'https://www.startupindia.gov.in'
    },
    networth_cert: {
        name: 'Personal Net Worth Statement & CIBIL Credit Report',
        why: 'Lender evaluation for large commercial credit facilities above ₹10 Lakhs.',
        steps: [
            'Obtain CA-certified Net Worth Statement of promoter.',
            'Download latest CIBIL credit report from official CIBIL portal.'
        ],
        officialUrl: 'https://www.cibil.com'
    }
};

/**
 * Dynamic Document Resolver across 10 Framework Categories
 */
function getDynamicSchemeDocuments(scheme, userData = {}) {
    const amount = userData?.fundingRequirement || scheme?.minAmount || 200000;
    const isNewBusiness = !userData?.experience || userData?.experience.includes('first') || (userData?.goal && userData?.goal.includes('new'));
    const profileStr = (userData?.profile || '').toLowerCase();
    const isSpecialCategory = profileStr.includes('sc') || profileStr.includes('st') || profileStr.includes('women') || profileStr.includes('artisan') || profileStr.includes('student');

    const schemeId = scheme?.id || 'generic';
    let docs = [];

    // Category 1: Personal KYC
    docs.push({
        categoryId: 'personal_kyc',
        id: 'aadhaar',
        name: 'Aadhaar Card (Mobile Linked)',
        desc: 'Primary photo identity, age, and e-KYC proof required by all Indian banks.',
        status: 'required',
        helpKey: 'aadhaar'
    });
    docs.push({
        categoryId: 'personal_kyc',
        id: 'pan',
        name: 'PAN Card (Permanent Account Number)',
        desc: 'Mandatory tax identification and CIBIL credit score check by financial institutions.',
        status: 'required',
        helpKey: 'pan'
    });
    if (amount >= 500000 || schemeId.includes('tarun') || schemeId === 'cgtmse') {
        docs.push({
            categoryId: 'personal_kyc',
            id: 'photo',
            name: 'Passport Size Photographs (2 Copies)',
            desc: 'Physical/digital photo proof for loan application file.',
            status: 'required',
            helpKey: 'photo'
        });
    } else {
        docs.push({
            categoryId: 'personal_kyc',
            id: 'photo',
            name: 'Passport Size Photograph',
            desc: 'Applicant photo for bank verification.',
            status: 'recommended',
            helpKey: 'photo'
        });
    }

    // Category 2: Bank & Financial Documents
    docs.push({
        categoryId: 'bank_financial',
        id: 'bank_statement',
        name: '6-Month Bank Account Statement',
        desc: 'Lenders review monthly cash inflow, average account balance, and banking habits.',
        status: 'required',
        helpKey: 'bank_statement'
    });

    if (amount >= 500000 || !isNewBusiness) {
        docs.push({
            categoryId: 'bank_financial',
            id: 'itr_financials',
            name: 'ITR Returns & Audited Balance Sheets (Last 2 Years)',
            desc: 'Required for loan amount above ₹5 Lakhs or existing business expansion.',
            status: amount > 500000 ? 'required' : 'if_applicable',
            helpKey: 'itr_financials'
        });
    } else {
        docs.push({
            categoryId: 'bank_financial',
            id: 'itr_financials',
            name: 'ITR Returns (If available)',
            desc: 'Helpful for credit assessment but optional for new micro loans under ₹5 Lakhs.',
            status: 'recommended',
            helpKey: 'itr_financials'
        });
    }

    // Category 3: Business Documents
    docs.push({
        categoryId: 'business_docs',
        id: 'udyam',
        name: 'Udyam MSME Registration Certificate',
        desc: 'Required to claim government interest subvention, capital subsidies, and collateral-free credit.',
        status: (schemeId.includes('mudra') || schemeId === 'pmegp' || schemeId === 'cgtmse') ? 'required' : 'recommended',
        helpKey: 'udyam'
    });

    if (amount >= 200000) {
        docs.push({
            categoryId: 'business_docs',
            id: 'trade_license',
            name: 'Shop & Establishment / Municipal Trade License',
            desc: 'Proof of commercial operating permit from local municipal corporation or Gram Panchayat.',
            status: 'if_applicable',
            helpKey: 'trade_license'
        });
    }

    if (amount >= 1000000 || schemeId === 'cgss_startup') {
        docs.push({
            categoryId: 'business_docs',
            id: 'gst_cert',
            name: 'GST Registration Certificate (GSTIN)',
            desc: 'Mandatory for annual business turnover exceeding ₹20/40 Lakhs.',
            status: 'if_applicable',
            helpKey: 'gst_cert'
        });
    }

    // Category 4: Business Proposal / Project Report
    if (amount >= 50000 || schemeId === 'pmegp' || schemeId === 'cgtmse' || schemeId === 'aif') {
        docs.push({
            categoryId: 'project_report',
            id: 'dpr',
            name: 'Detailed Project Report (DPR) / Business Plan',
            desc: 'Lenders evaluate total project outlay, machinery requirement, revenue projections, and break-even timeline.',
            status: 'required',
            helpKey: 'dpr',
            hasReportBuilder: true
        });
    } else {
        docs.push({
            categoryId: 'project_report',
            id: 'dpr',
            name: 'Simple Project Profile / Cost Estimate',
            desc: 'Basic cost estimate for tools/raw material for micro credit up to ₹50,000.',
            status: 'recommended',
            helpKey: 'dpr',
            hasReportBuilder: true
        });
    }

    // Category 5: Purchase / Asset Quotations
    if (amount >= 50000 || schemeId.includes('mudra') || schemeId === 'pmegp') {
        docs.push({
            categoryId: 'purchase_quotations',
            id: 'asset_quotation',
            name: 'Machinery / Equipment Proforma Invoice & Quotation',
            desc: 'Official price quotation from vendor/supplier for machinery, tools, or delivery vehicle.',
            status: amount > 100000 ? 'required' : 'if_applicable',
            helpKey: 'asset_quotation'
        });
    }

    // Category 6: Premises / Address Documents
    docs.push({
        categoryId: 'premises_address',
        id: 'premises_proof',
        name: 'Business Premises Rent Agreement / Electricity Bill / Ownership Proof',
        desc: 'Proof of commercial space or farm premises where business will operate.',
        status: amount > 200000 ? 'required' : 'if_applicable',
        helpKey: 'premises_proof'
    });

    if (schemeId === 'pm_vishwakarma' || schemeId === 'pmegp') {
        docs.push({
            categoryId: 'premises_address',
            id: 'gram_panchayat_noc',
            name: 'Gram Panchayat / Municipal NoC',
            desc: 'No-Objection Certificate from local rural/urban authority.',
            status: 'if_applicable',
            helpKey: 'gram_panchayat_noc'
        });
    }

    // Category 7: Existing Loan / Liability Information
    if (!isNewBusiness || amount >= 500000) {
        docs.push({
            categoryId: 'existing_loans',
            id: 'existing_loan_statement',
            name: 'Existing Credit / Loan Sanction Letter & Statement',
            desc: 'Details of any ongoing business/personal loans for debt service coverage evaluation.',
            status: 'if_applicable',
            helpKey: 'existing_loan_statement'
        });
        docs.push({
            categoryId: 'existing_loans',
            id: 'no_dues_cert',
            name: 'No Dues Certificate (NDC)',
            desc: 'Clearance certificate from bank confirming no outstanding default.',
            status: 'if_applicable',
            helpKey: 'no_dues_cert'
        });
    }

    // Category 8: Category-Specific Documents
    if (schemeId === 'pmegp' || schemeId.includes('nsfdc') || schemeId.includes('nstfdc') || schemeId.includes('nmdfc') || isSpecialCategory) {
        docs.push({
            categoryId: 'category_specific',
            id: 'caste_cert',
            name: 'Category / Caste Certificate (SC / ST / OBC / Special Category)',
            desc: 'Mandatory to claim 35% rural subsidy or special concessional interest subvention rates.',
            status: (schemeId === 'pmegp' || schemeId.includes('nsfdc') || schemeId.includes('nstfdc')) ? 'required' : 'if_applicable',
            helpKey: 'caste_cert'
        });
    }

    if (schemeId === 'pm_vishwakarma') {
        docs.push({
            categoryId: 'category_specific',
            id: 'gram_panchayat_verify',
            name: 'Gram Panchayat / ULB Level-1 Verification Recommendation',
            desc: 'Digital verification by Gram Pradhan / Head to confirm traditional artisan trade.',
            status: 'required',
            helpKey: 'gram_panchayat_verify'
        });
    }

    // Category 9: Scheme-Specific Documents
    if (schemeId === 'pmegp') {
        docs.push({
            categoryId: 'scheme_specific',
            id: 'edp_cert',
            name: 'EDP Training Completion Certificate',
            desc: 'Entrepreneurship Development Training certificate (online or offline) required for subsidy release.',
            status: 'required',
            helpKey: 'edp_cert'
        });
        if (amount > 1000000) {
            docs.push({
                categoryId: 'scheme_specific',
                id: 'education_cert',
                name: 'Educational Qualification Certificate (8th / 10th Pass)',
                desc: 'Mandatory under PMEGP guidelines for manufacturing project cost > ₹10 Lakhs.',
                status: 'required',
                helpKey: 'education_cert'
            });
        }
    } else if (schemeId === 'acabc') {
        docs.push({
            categoryId: 'scheme_specific',
            id: 'agri_degree',
            name: 'Agri Graduate / Diploma Certificate',
            desc: 'Proof of degree in Agriculture or allied subjects for ACABC eligibility.',
            status: 'required',
            helpKey: 'agri_degree'
        });
    } else if (schemeId === 'aif') {
        docs.push({
            categoryId: 'scheme_specific',
            id: 'agri_land_proof',
            name: 'Agri Land Record / Jamabandi / 10-Year Lease Deed',
            desc: 'Proof of land availability for setting up cold storage or chilling unit.',
            status: 'required',
            helpKey: 'agri_land_proof'
        });
    } else if (schemeId === 'cgss_startup') {
        docs.push({
            categoryId: 'scheme_specific',
            id: 'dpiit_cert',
            name: 'DPIIT Startup Recognition Certificate',
            desc: 'Official recognition certificate from Department for Promotion of Industry and Internal Trade.',
            status: 'required',
            helpKey: 'dpiit_cert'
        });
    }

    // Category 10: Additional Lender Documents
    if (amount >= 1000000 || schemeId === 'cgtmse' || schemeId === 'mudra_tarun_plus') {
        docs.push({
            categoryId: 'additional_lender',
            id: 'networth_cert',
            name: 'Personal Net Worth Statement & CIBIL Credit Report',
            desc: 'Detailed asset-liability statement certified by a Chartered Accountant for high-value credit.',
            status: 'lender',
            helpKey: 'networth_cert'
        });
    } else {
        docs.push({
            categoryId: 'additional_lender',
            id: 'networth_cert',
            name: 'CIBIL Credit Score Record',
            desc: 'Bank may check CIBIL score (750+ recommended for faster processing).',
            status: 'lender',
            helpKey: 'networth_cert'
        });
    }

    return docs;
}

// ==========================================================================
// 2.2 REUSABLE SCHEME APPLICATION DATA & WORKFLOW ARCHITECTURE
// ==========================================================================
const SCHEME_APPLICATION_DATA = {
    mudra_shishu: {
        applicationSteps: [
            'Gather all required documents (Aadhaar, PAN, Udyam, Bank Statement, Equipment Quotation).',
            'Visit official JanSamarth portal or nearest public/private bank branch.',
            'Fill MUDRA Shishu application form (Up to ₹50,000 credit requirement).',
            'Submit quotation for tools/equipment to be purchased.',
            'Bank verifies identity and approves loan without collateral or processing fees.',
            'Receive loan disbursement directly in your business account or MUDRA Card.'
        ],
        officialApplicationUrl: 'https://www.jansamarth.in',
        importantNotes: 'Nil collateral required. Covered 100% under CGFMU guarantee scheme.'
    },
    mudra_kishor: {
        applicationSteps: [
            'Gather all required documents (Aadhaar, PAN, Udyam, 6-Month Bank Statement, DPR).',
            'Visit official JanSamarth or MUDRA portal.',
            'Fill MUDRA Kishor application form (₹50,000 to ₹5 Lakhs).',
            'Upload DPR and quotation for machinery/raw materials.',
            'Bank conducts CIBIL & location verification.',
            'Loan sanctioned with flexible cash credit / term loan combination.'
        ],
        officialApplicationUrl: 'https://www.jansamarth.in',
        importantNotes: 'Subsidized interest rate under MSME guidelines. Zero third-party guarantee required.'
    },
    mudra_tarun: {
        applicationSteps: [
            'Gather all required documents (Aadhaar, PAN, Udyam, 6-Month Bank Statement, DPR).',
            'Visit official JanSamarth or MUDRA portal.',
            'Fill MUDRA Tarun application form (₹5 Lakhs to ₹10 Lakhs).',
            'Submit machinery invoices & 1-year sales projection.',
            'Bank conducts credit assessment and issues credit approval.',
            'Loan disbursed to machinery supplier / enterprise credit line.'
        ],
        officialApplicationUrl: 'https://www.jansamarth.in',
        importantNotes: 'Term loan & cash credit facility for scaling operational micro units.'
    },
    pmegp: {
        applicationSteps: [
            'Visit official KVIC PMEGP e-Portal (kviconline.gov.in/pmegpeportal).',
            'Fill online application form with Aadhaar, personal, and project details.',
            'Select Sponsoring Agency (KVIC / KVIB / DIC) and preferred financing bank.',
            'Upload Detailed Project Report (DPR), Caste Certificate, and Qualification proof.',
            'Submit application and note 14-digit Application Reference ID.',
            'Sponsoring agency reviews DPR and forwards application to financing bank.',
            'Upon sanction, complete online EDP training to release 15%–35% Govt capital subsidy.'
        ],
        officialApplicationUrl: 'https://www.kviconline.gov.in/pmegpeportal',
        importantNotes: '35% Capital Subsidy available for Rural units (Women, SC/ST, OBC, General Rural).'
    },
    pm_vishwakarma: {
        applicationSteps: [
            'Visit nearest Common Service Centre (CSC) or PM Vishwakarma portal.',
            'Complete Aadhaar biometric authentication.',
            'Fill Artisan Registration form and select trade.',
            'Gram Panchayat / Urban Local Body conducts digital verification.',
            'Receive PM Vishwakarma Digital ID and e-Voucher for ₹15,000 toolkit.',
            'Apply for Tranche 1 collateral-free loan up to ₹1 Lakh at concessional 5% interest rate.'
        ],
        officialApplicationUrl: 'https://pmvishwakarma.gov.in',
        importantNotes: 'Concessional 5% fixed interest rate with ₹15,000 e-voucher toolkit benefit.'
    },
    cgtmse: {
        applicationSteps: [
            'Prepare Detailed Project Report (DPR) and Udyam Registration Certificate.',
            'Approach any CGTMSE-registered Member Lending Institution (MLI bank).',
            'Request loan under CGTMSE collateral-free guarantee scheme.',
            'Bank evaluates credit risk and applies to CGTMSE Trust for guarantee cover.',
            'Loan sanctioned without third-party land or asset collateral requirement.'
        ],
        officialApplicationUrl: 'https://www.cgtmse.in',
        importantNotes: '75% to 85% credit guarantee provided by GOI Trust for micro & small enterprises.'
    },
    aif: {
        applicationSteps: [
            'Visit official AIF Portal (agriinfra.dac.gov.in).',
            'Register as Agri-Entrepreneur / FPO / Startup.',
            'Upload Project Report and land/chilling unit details.',
            'Select preferred participating financing bank.',
            'Central Nodal Agency approves 3% interest subvention and bank releases loan.'
        ],
        officialApplicationUrl: 'https://agriinfra.dac.gov.in',
        importantNotes: '3% per annum Interest Subvention for up to 7 years on projects up to ₹2 Crores.'
    }
};

function getSchemeAppData(scheme) {
    const dynamicDocs = getDynamicSchemeDocuments(scheme, UdyamState.userData);

    if (SCHEME_APPLICATION_DATA[scheme.id]) {
        const base = SCHEME_APPLICATION_DATA[scheme.id];
        return {
            ...base,
            documents: dynamicDocs
        };
    }

    return {
        documents: dynamicDocs,
        applicationSteps: [
            `Prepare all required documents (Aadhaar, PAN, Udyam Certificate, Bank Statement, DPR).`,
            `Visit the official application portal for ${scheme.name} or your preferred financing bank branch.`,
            `Fill the application form for ${scheme.name} specifying your capital requirement (${scheme.amountLabel}).`,
            `Submit your project report and financial details to the loan officer.`,
            `Complete lender verification and CIBIL credit score check.`,
            `Receive loan sanction and credit disbursement.`
        ],
        officialApplicationUrl: scheme.officialUrl || 'https://www.jansamarth.in',
        importantNotes: scheme.benefit || 'Confirm final eligibility and documentation with the official lender.'
    };
}

// State Management for Loan Workflow
const LoanApplicationState = {
    activeScheme: null,
    checkedDocuments: {},
    currentStep: 1, // 1: Checklist, 1.25: Project Report Generator, 1.5: Missing Help, 2: Process, 3: Safety Apply
    activeMissingDocKey: null
};

// Sample Database for Local Opportunities
const SAMPLE_OPPORTUNITIES = [
    {
        id: 'dairy_delivery',
        name: 'Dairy + Home Delivery',
        score: 85,
        status: 'PROMISING OPPORTUNITY',
        demand: 'High',
        competition: 'Moderate',
        investmentLevel: 'Medium (₹1.5L - ₹3L)',
        summary: 'Strong customer demand with an identifiable local market gap for unadulterated fresh milk delivery.',
        households: 18450,
        potentialCustomers: 11200,
        marketGap: 'High',
        segments: [
            { name: 'Families', pct: 45 },
            { name: 'Farmers', pct: 25 },
            { name: 'Students', pct: 15 },
            { name: 'Shops & Businesses', pct: 15 }
        ],
        financials: {
            projectCost: '₹6,00,000',
            yourInvestment: '₹1,50,000',
            fundingNeeded: '₹4,50,000',
            monthlyRevenue: '₹1,65,000',
            monthlyExpenses: '₹1,23,000',
            monthlyProfit: '₹42,000',
            breakEven: '14–18 months',
            fitScore: '78 / 100 — Good'
        },
        risks: [
            { title: 'Market Risk', level: 'medium', reason: 'Demand estimates should be validated locally.', action: 'Run a small 2-week pilot with 20 households.' },
            { title: 'Competition Risk', level: 'low', reason: 'Existing vendors focus on bulk supply, not pure home delivery.', action: 'Focus on quality purity guarantee.' },
            { title: 'Supply Risk', level: 'medium', reason: 'Fodder prices fluctuate seasonally in winter.', action: 'Lock in cattle feed supply contracts early.' },
            { title: 'Financial Risk', level: 'medium', reason: 'Requires managing daily cash collections.', action: 'Use prepaid weekly/monthly subscriptions.' },
            { title: 'Seasonal Risk', level: 'low', reason: 'Milk consumption remains steady year-round.', action: 'Add curd/paneer in summer months.' }
        ]
    },
    {
        id: 'cattle_feed',
        name: 'Cattle Feed Store',
        score: 81,
        status: 'STABLE OPPORTUNITY',
        demand: 'Stable',
        competition: 'Moderate',
        investmentLevel: 'Medium (₹2L - ₹4L)',
        summary: 'Consistent year-round demand driven by local dairy farmers seeking high-protein compound feeds.',
        households: 14200,
        potentialCustomers: 8500,
        marketGap: 'Medium',
        segments: [
            { name: 'Farmers', pct: 60 },
            { name: 'Commercial Dairies', pct: 25 },
            { name: 'Household Owners', pct: 15 }
        ],
        financials: {
            projectCost: '₹5,00,000',
            yourInvestment: '₹1,50,000',
            fundingNeeded: '₹3,50,000',
            monthlyRevenue: '₹1,40,000',
            monthlyExpenses: '₹1,05,000',
            monthlyProfit: '₹35,000',
            breakEven: '12–15 months',
            fitScore: '82 / 100 — Excellent'
        },
        risks: [
            { title: 'Market Risk', level: 'low', reason: 'Essential input for livestock farming.', action: 'Offer credit terms only to verified repeat farmers.' },
            { title: 'Supply Risk', level: 'high', reason: 'Manufacturer distribution delays during monsoon.', action: 'Maintain 3-week buffer storage.' }
        ]
    },
    {
        id: 'milk_collection',
        name: 'Milk Collection & Chilling Center',
        score: 78,
        status: 'GROWTH OPPORTUNITY',
        demand: 'High',
        competition: 'Moderate',
        investmentLevel: 'High (₹5L - ₹8L)',
        summary: 'Aggregates milk from small rural farmers for supply to urban dairy processors.',
        households: 22000,
        potentialCustomers: 14000,
        marketGap: 'High',
        segments: [
            { name: 'Dairy Cooperatives', pct: 50 },
            { name: 'Private Dairy Brands', pct: 35 },
            { name: 'Local Sweet Shops', pct: 15 }
        ],
        financials: {
            projectCost: '₹8,50,000',
            yourInvestment: '₹2,50,000',
            fundingNeeded: '₹6,00,000',
            monthlyRevenue: '₹2,20,000',
            monthlyExpenses: '₹1,68,000',
            monthlyProfit: '₹52,000',
            breakEven: '18–22 months',
            fitScore: '74 / 100 — Moderate'
        },
        risks: [
            { title: 'Operational Risk', level: 'high', reason: 'Requires uninterrupted power backup for chilling units.', action: 'Install solar power hybrid generator.' }
        ]
    }
];

// ==========================================================================
// 4. MATHEMATICAL ENGINES (RBVS, Competition Weighting & Scheme Matcher)
// ==========================================================================
const Engine = {
    /**
     * Requirement 6: Distance-Weighted Competitor Load & Competition Score
     * Formula:
     * Weighted Load = (Count 0-2km * 1.0) + (Count 2-5km * 0.7) + (Count 5-10km * 0.4)
     * Competition Score = max(10, min(100, Math.round(100 - (Weighted Load * 4.2))))
     */
    calculateDistanceWeightedCompetition(counts) {
        const c0_2 = counts.c0_2 || 2;
        const c2_5 = counts.c2_5 || 3;
        const c5_10 = counts.c5_10 || 5;

        const weightedLoad = (c0_2 * 1.0) + (c2_5 * 0.7) + (c5_10 * 0.4);
        const rawScore = 100 - (weightedLoad * 4.2);
        const compScore = Math.max(10, Math.min(100, Math.round(rawScore)));

        return {
            weightedLoad: Number(weightedLoad.toFixed(1)),
            c0_2,
            c2_5,
            c5_10,
            totalCompetitors: c0_2 + c2_5 + c5_10,
            compScore
        };
    },

    /**
     * Requirement 5: Rural Business Viability Score (RBVS)
     * Formula:
     * RBVS = 0.25 * Demand + 0.20 * Competition + 0.15 * Accessibility + 0.15 * FinancialFit + 0.10 * Infrastructure + 0.15 * RiskResilience
     */
    calculateRBVS(userData) {
        const compData = this.calculateDistanceWeightedCompetition({ c0_2: 2, c2_5: 3, c5_10: 5 });
        
        const demand = 82;
        const competition = compData.compScore; // 74
        const accessibility = 80;
        const financialFit = 76;
        const infrastructure = 72;
        const riskResilience = 81;

        // Weighted contributions
        const contribDemand = Number((demand * 0.25).toFixed(2));
        const contribComp = Number((competition * 0.20).toFixed(2));
        const contribAccess = Number((accessibility * 0.15).toFixed(2));
        const contribFin = Number((financialFit * 0.15).toFixed(2));
        const contribInfra = Number((infrastructure * 0.10).toFixed(2));
        const contribRisk = Number((riskResilience * 0.15).toFixed(2));

        const exactSum = contribDemand + contribComp + contribAccess + contribFin + contribInfra + contribRisk;
        const finalScore = Math.round(exactSum);

        // Requirement 7: Viability Tiers
        let tier = 'Good Viability';
        let badgeClass = 'badge-status high';

        if (finalScore >= 90) {
            tier = 'Very Strong Viability Potential';
        } else if (finalScore >= 75) {
            tier = 'Strong Viability Potential';
        } else if (finalScore >= 60) {
            tier = 'Good Viability Potential';
        } else if (finalScore >= 40) {
            tier = 'Moderate Viability Potential';
        } else {
            tier = 'Low Viability Potential';
            badgeClass = 'badge-status low';
        }

        return {
            finalScore,
            tier,
            badgeClass,
            exactSum: Number(exactSum.toFixed(2)),
            subscores: {
                demand,
                competition,
                accessibility,
                financialFit,
                infrastructure,
                riskResilience
            },
            contributions: {
                contribDemand,
                contribComp,
                contribAccess,
                contribFin,
                contribInfra,
                contribRisk
            },
            compData
        };
    },

    /**
     * Requirement 3: Scheme Match Scoring System (0–100)
     */
    calculateSchemeMatchScore(scheme, userData) {
        let score = 50; // Base score
        const reqFunding = userData.fundingRequirement || 450000;
        const ideaLower = (userData.businessIdea || '').toLowerCase();

        // 1. Funding Amount Compatibility (Up to 35 pts)
        if (reqFunding >= scheme.minAmount && reqFunding <= scheme.maxAmount) {
            score += 35;
        } else if (reqFunding <= scheme.maxAmount * 1.5) {
            score += 20;
        } else if (reqFunding <= scheme.maxAmount * 3) {
            score += 10;
        }

        // 2. Business Type Alignment (Up to 25 pts)
        if (ideaLower.includes('dairy') || ideaLower.includes('milk') || ideaLower.includes('cattle')) {
            if (scheme.tags.includes('dairy') || scheme.tags.includes('agri') || scheme.tags.includes('subsidy')) {
                score += 25;
            }
        } else if (ideaLower.includes('store') || ideaLower.includes('shop') || ideaLower.includes('retail')) {
            if (scheme.tags.includes('retail') || scheme.tags.includes('mudra')) {
                score += 20;
            }
        }

        // 3. Location & Rural Subsidy Fit (Up to 15 pts)
        if (userData.location && userData.location.town) {
            if (scheme.tags.includes('rural') || scheme.tags.includes('subsidy') || scheme.id === 'pmegp') {
                score += 15;
            }
        }

        // 4. Entrepreneur Experience & Stage (Up to 15 pts)
        if (userData.experience === 'No, this is my first business') {
            if (scheme.tags.includes('startup') || scheme.tags.includes('micro') || scheme.id === 'pmegp' || scheme.id === 'mudra_shishu') {
                score += 15;
            }
        } else {
            if (scheme.tags.includes('expansion') || scheme.tags.includes('growth')) {
                score += 15;
            }
        }

        return Math.max(30, Math.min(98, score));
    }
};

// ==========================================================================
// 5. MOCK BACKEND API ADAPTER
// ==========================================================================
const APIAdapter = {
    async analyzeMarket(userData) {
        return new Promise(resolve => {
            setTimeout(() => {
                const primaryOpp = SAMPLE_OPPORTUNITIES[0];
                resolve({
                    status: 'success',
                    data: primaryOpp,
                    allOpportunities: SAMPLE_OPPORTUNITIES
                });
            }, 2500);
        });
    },

    async getFundingSchemes(userData) {
        return new Promise(resolve => {
            setTimeout(() => {
                const matched = FULL_SCHEMES_DATABASE.map(scheme => {
                    const matchScore = Engine.calculateSchemeMatchScore(scheme, userData);
                    return { ...scheme, matchScore };
                }).sort((a, b) => b.matchScore - a.matchScore);

                resolve({ status: 'success', schemes: matched });
            }, 200);
        });
    },

    async generateAIExplanation(queryType, context) {
        return new Promise(resolve => {
            setTimeout(() => {
                let response = "";
                if (queryType === 'why_this_business') {
                    response = `Based on your location (${context.location.town}, ${context.location.district}) and budget, Dairy + Home Delivery scores 85/100 because 62% of households report unsatisfied demand for pure daily milk delivery.`;
                } else if (queryType === 'explain_score') {
                    response = `Your Rural Business Viability Score (78/100) is calculated from: Demand (82 × 25%), Distance-Weighted Competition (74 × 20%), Accessibility (80 × 15%), Financial Fit (76 × 15%), Infrastructure (72 × 10%), and Risk Resilience (81 × 15%).`;
                } else if (queryType === 'show_another') {
                    response = `Another strong alternative is 'Cattle Feed Store' (Score: 81/100), which requires low daily perishability management and yields high repeat orders.`;
                } else {
                    response = `UdyamMitra evaluates real-time hyper-local demographics and loan eligibility to minimize your capital risk. Always test with a small pilot.`;
                }
                resolve({ status: 'success', text: response });
            }, 400);
        });
    }
};

// ==========================================================================
// 6. UI CONTROLLER & RENDER ENGINE
// ==========================================================================
const UI = {
    init() {
        this.bindEvents();
        this.setLanguage(UdyamState.language);
        this.updateRadiusMapPreview();
        this.renderFundingSchemes();
    },

    bindEvents() {
        // Navigation View Switchers
        document.querySelectorAll('[data-view-target]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const targetView = e.currentTarget.getAttribute('data-view-target');
                this.switchView(targetView);
                
                const navLinks = document.querySelector('.nav-links');
                if (navLinks) navLinks.classList.remove('open');
            });
        });

        // Mobile Menu Toggle Button
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navLinks = document.querySelector('.nav-links');
        if (mobileMenuBtn && navLinks) {
            mobileMenuBtn.addEventListener('click', () => {
                navLinks.classList.toggle('open');
            });
        }

        // Language Selector Toggle
        const langBtn = document.getElementById('langBtn');
        const langDropdown = document.getElementById('langDropdown');
        if (langBtn && langDropdown) {
            langBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                langDropdown.classList.toggle('show');
            });
            document.addEventListener('click', () => langDropdown.classList.remove('show'));
        }

        document.querySelectorAll('.lang-option').forEach(opt => {
            opt.addEventListener('click', (e) => {
                const lang = e.currentTarget.getAttribute('data-lang');
                this.setLanguage(lang);
            });
        });

        // AUTHENTICATION Tab Switchers & Submit Handlers
        const tabLoginBtn = document.getElementById('tabLoginBtn');
        const tabSignupBtn = document.getElementById('tabSignupBtn');
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        const authTitle = document.getElementById('authTitle');
        const authSubtitle = document.getElementById('authSubtitle');

        if (tabLoginBtn && tabSignupBtn) {
            tabLoginBtn.addEventListener('click', () => {
                tabLoginBtn.classList.add('active');
                tabSignupBtn.classList.remove('active');
                if (loginForm) loginForm.style.display = 'block';
                if (signupForm) signupForm.style.display = 'none';
                if (authTitle) authTitle.innerText = "Welcome to UdyamMitra";
                if (authSubtitle) authSubtitle.innerText = "Your Hyper-Local Business Decision Support Platform";
            });

            tabSignupBtn.addEventListener('click', () => {
                tabSignupBtn.classList.add('active');
                tabLoginBtn.classList.remove('active');
                if (signupForm) signupForm.style.display = 'block';
                if (loginForm) loginForm.style.display = 'none';
                if (authTitle) authTitle.innerText = "Create Entrepreneur Account";
                if (authSubtitle) authSubtitle.innerText = "Start validating your business opportunities with real market data";
            });
        }

        const linkSwitchSignup = document.getElementById('linkSwitchSignup');
        const linkSwitchLogin = document.getElementById('linkSwitchLogin');
        if (linkSwitchSignup) linkSwitchSignup.addEventListener('click', (e) => { e.preventDefault(); if (tabSignupBtn) tabSignupBtn.click(); });
        if (linkSwitchLogin) linkSwitchLogin.addEventListener('click', (e) => { e.preventDefault(); if (tabLoginBtn) tabLoginBtn.click(); });

        // Show/Hide Password Toggle
        const togglePasswordBtn = document.getElementById('togglePasswordBtn');
        const loginPassword = document.getElementById('loginPassword');
        if (togglePasswordBtn && loginPassword) {
            togglePasswordBtn.addEventListener('click', () => {
                const type = loginPassword.getAttribute('type') === 'password' ? 'text' : 'password';
                loginPassword.setAttribute('type', type);
                togglePasswordBtn.innerText = type === 'password' ? '👁️' : '🔒';
            });
        }

        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const identifier = document.getElementById('loginIdentifier')?.value || 'Entrepreneur';
                UdyamState.user.isLoggedIn = true;
                UdyamState.user.name = identifier.includes('@') ? identifier.split('@')[0] : 'Navjot Singh';

                this.updateAuthHeaderUI();
                alert(`Welcome back, ${UdyamState.user.name}! You are now signed in to UdyamMitra.`);
                this.switchView('results');
            });
        }

        if (signupForm) {
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('signupName')?.value || 'New Entrepreneur';
                UdyamState.user.isLoggedIn = true;
                UdyamState.user.name = name;

                this.updateAuthHeaderUI();
                alert(`Account created successfully! Welcome to UdyamMitra, ${name}.`);
                this.switchView('questionnaire');
            });
        }

        // Scheme Filters & Search Box
        const schemeSearchInput = document.getElementById('schemeSearchInput');
        if (schemeSearchInput) {
            schemeSearchInput.addEventListener('input', (e) => {
                UdyamState.schemeSearchQuery = e.target.value.toLowerCase();
                this.renderFundingSchemes();
            });
        }

        document.querySelectorAll('.filter-chip').forEach(chip => {
            chip.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
                e.currentTarget.classList.add('active');
                UdyamState.activeSchemeFilter = e.currentTarget.getAttribute('data-category');
                this.renderFundingSchemes();
            });
        });

        // Initial render of schemes
        this.renderFundingSchemes();

        // Questionnaire Card Option Selection
        document.querySelectorAll('.option-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const input = card.querySelector('input');
                if (!input) return;

                // Handle Step 4 Has-Idea Toggle
                if (input.name === 'q_has_idea') {
                    const ideaInputBox = document.getElementById('ideaDetailsInput');
                    const ideaNoticeBox = document.getElementById('ideaNoNotice');
                    if (input.value === 'yes') {
                        if (ideaInputBox) ideaInputBox.style.display = 'block';
                        if (ideaNoticeBox) ideaNoticeBox.style.display = 'none';
                        UdyamState.userData.hasIdea = 'yes';
                    } else {
                        if (ideaInputBox) ideaInputBox.style.display = 'none';
                        if (ideaNoticeBox) ideaNoticeBox.style.display = 'block';
                        UdyamState.userData.hasIdea = 'no';
                    }
                }

                if (e.target !== input) {
                    if (input.type === 'radio') {
                        input.checked = true;
                    } else if (input.type === 'checkbox') {
                        input.checked = !input.checked;
                    }
                }

                // Sync card selected classes
                if (input.type === 'radio') {
                    const name = input.name;
                    document.querySelectorAll(`input[name="${name}"]`).forEach(r => {
                        const c = r.closest('.option-card');
                        if (c) c.classList.remove('selected');
                    });
                    if (input.checked) card.classList.add('selected');
                } else if (input.type === 'checkbox') {
                    card.classList.toggle('selected', input.checked);
                }
            });
        });

        // Radius Buttons Handler
        document.querySelectorAll('.radius-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.radius-btn').forEach(b => b.classList.remove('selected'));
                e.currentTarget.classList.add('selected');
                const rad = e.currentTarget.getAttribute('data-radius');
                UdyamState.userData.radius = rad;
                this.updateRadiusMapPreview();
            });
        });

        // Wizard Next / Back Buttons
        const btnNextStep = document.getElementById('btnNextStep');
        const btnPrevStep = document.getElementById('btnPrevStep');

        if (btnNextStep) {
            btnNextStep.addEventListener('click', () => this.handleNextStep());
        }
        if (btnPrevStep) {
            btnPrevStep.addEventListener('click', () => this.handlePrevStep());
        }

        // AI Guide Drawer & Voice Modal
        const aiTriggerBtn = document.getElementById('aiTriggerBtn');
        const aiDrawer = document.getElementById('aiDrawer');
        const aiCloseBtn = document.getElementById('aiCloseBtn');

        if (aiTriggerBtn && aiDrawer) {
            aiTriggerBtn.addEventListener('click', () => aiDrawer.classList.toggle('show'));
        }
        if (aiCloseBtn && aiDrawer) {
            aiCloseBtn.addEventListener('click', () => aiDrawer.classList.remove('show'));
        }

        document.querySelectorAll('.quick-prompt-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const promptType = e.currentTarget.getAttribute('data-prompt');
                const msgBox = document.getElementById('aiMsgBox');
                if (msgBox) {
                    msgBox.innerHTML = `<em>Thinking... UdyamMitra is analyzing your data.</em>`;
                    const res = await APIAdapter.generateAIExplanation(promptType, UdyamState.userData);
                    msgBox.innerHTML = res.text;
                }
            });
        });

        const btnVoiceAsk = document.getElementById('btnVoiceAsk');
        if (btnVoiceAsk) {
            btnVoiceAsk.addEventListener('click', () => this.showVoiceModal());
        }

        const btnPrintReport = document.getElementById('btnPrintReport');
        if (btnPrintReport) {
            btnPrintReport.addEventListener('click', () => window.print());
        }

        const modalOverlay = document.getElementById('modalOverlay');
        const modalCloseBtn = document.getElementById('modalCloseBtn');
        if (modalOverlay && modalCloseBtn) {
            modalCloseBtn.addEventListener('click', () => modalOverlay.classList.remove('show'));
        }
    },

    updateAuthHeaderUI() {
        const headerLoginBtn = document.getElementById('headerLoginBtn');
        const headerProfileBtn = document.getElementById('headerProfileBtn');
        if (UdyamState.user.isLoggedIn) {
            if (headerLoginBtn) headerLoginBtn.style.display = 'none';
            if (headerProfileBtn) {
                headerProfileBtn.style.display = 'flex';
                headerProfileBtn.innerHTML = `<span>👤 ${UdyamState.user.name}</span>`;
            }
        } else {
            if (headerLoginBtn) headerLoginBtn.style.display = 'inline-flex';
            if (headerProfileBtn) headerProfileBtn.style.display = 'none';
        }
    },

    setLanguage(langCode) {
        if (!TRANSLATIONS[langCode]) return;
        UdyamState.language = langCode;
        localStorage.setItem('udyam_language', langCode);
        const currentLangLabel = document.getElementById('currentLangLabel');
        if (currentLangLabel) {
            currentLangLabel.innerText = langCode === 'hi' ? 'हिन्दी' : 'English';
        }
        document.querySelectorAll('.lang-option').forEach(opt => {
            opt.classList.toggle('active', opt.getAttribute('data-lang') === langCode);
        });
        this.renderLanguage();
    },

    renderLanguage() {
        const dict = TRANSLATIONS[UdyamState.language] || TRANSLATIONS.en;
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                el.innerText = dict[key];
            }
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dict[key]) {
                el.placeholder = dict[key];
            }
        });
        const currentLangLabel = document.getElementById('currentLangLabel');
        if (currentLangLabel) {
            currentLangLabel.innerText = UdyamState.language === 'hi' ? 'हिन्दी' : 'English';
        }
        document.querySelectorAll('.lang-option').forEach(opt => {
            opt.classList.toggle('active', opt.getAttribute('data-lang') === UdyamState.language);
        });
        if (typeof this.renderFundingSchemes === 'function') this.renderFundingSchemes();
        if (typeof this.renderRBVSUI === 'function' && UdyamState.analysisResults) this.renderRBVSUI();
        if (typeof this.renderOpportunitiesUI === 'function') this.renderOpportunitiesUI();
        if (typeof this.renderLoanModalStep === 'function' && LoanApplicationState.activeScheme) this.renderLoanModalStep();
        if (typeof this.updateStepUI === 'function') this.updateStepUI();
    },

    switchView(viewName) {
        UdyamState.currentView = viewName;

        document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));

        const resultsNavBar = document.getElementById('resultsNavBar');
        const isResultsScreen = ['results', 'market', 'opportunities', 'financial', 'funding', 'risk', 'report'].includes(viewName);

        if (resultsNavBar) {
            resultsNavBar.classList.toggle('visible', isResultsScreen);
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.toggle('active', btn.getAttribute('data-view-target') === viewName);
            });
        }

        const targetEl = document.getElementById(`view-${viewName}`);
        if (targetEl) {
            targetEl.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        if (viewName === 'funding') {
            this.renderFundingSchemes();
        } else if (viewName === 'opportunities') {
            this.renderOpportunitiesUI();
        } else if (viewName === 'results') {
            if (!UdyamState.analysisResults && typeof SAMPLE_OPPORTUNITIES !== 'undefined' && SAMPLE_OPPORTUNITIES.length > 0) {
                UdyamState.analysisResults = SAMPLE_OPPORTUNITIES[0];
                this.renderResultsData(SAMPLE_OPPORTUNITIES[0]);
            }
            this.renderRBVSUI();
        }
    },

    updateRadiusMapPreview() {
        const radiusVal = UdyamState.userData.radius || '5';
        const circleOverlay = document.getElementById('mapRadiusCircle');
        const radiusDisplay = document.getElementById('radiusDisplayVal');

        if (radiusDisplay) radiusDisplay.innerText = `${radiusVal} km`;
        if (circleOverlay) {
            const pxSize = radiusVal === '2' ? '90px' : radiusVal === '5' ? '140px' : '190px';
            circleOverlay.style.width = pxSize;
            circleOverlay.style.height = pxSize;
        }
    },

    handleNextStep() {
        if (!this.validateStep(UdyamState.currentStep)) return;

        if (UdyamState.currentStep < UdyamState.totalSteps) {
            UdyamState.currentStep++;
            this.updateStepUI();
        } else {
            this.runMarketAnalysis();
        }
    },

    handlePrevStep() {
        if (UdyamState.currentStep > 1) {
            UdyamState.currentStep--;
            this.updateStepUI();
        }
    },

    validateStep(step) {
        if (step === 1) {
            const profileSel = document.querySelector('input[name="q_profile"]:checked');
            const expSel = document.querySelector('input[name="q_exp"]:checked');
            const goalSel = document.querySelector('input[name="q_goal"]:checked');

            if (!profileSel || !expSel || !goalSel) {
                alert('Please answer all 3 questions to proceed.');
                return false;
            }
            UdyamState.userData.profile = profileSel.value;
            UdyamState.userData.experience = expSel.value;
            UdyamState.userData.goal = goalSel.value;
        } else if (step === 2) {
            const stateInput = document.getElementById('locState');
            const distInput = document.getElementById('locDistrict');
            const townInput = document.getElementById('locTown');

            if (stateInput && stateInput.value) UdyamState.userData.location.state = stateInput.value;
            if (distInput && distInput.value) UdyamState.userData.location.district = distInput.value;
            if (townInput && townInput.value) UdyamState.userData.location.town = townInput.value;
        } else if (step === 3) {
            const selectedCust = Array.from(document.querySelectorAll('input[name="q_customers"]:checked')).map(c => c.value);
            if (selectedCust.length === 0) {
                alert('Please select at least one customer group you want to serve.');
                return false;
            }
            UdyamState.userData.customers = selectedCust;
        } else if (step === 5) {
            const investSel = document.querySelector('input[name="q_investment"]:checked');
            if (!investSel) {
                alert('Please select your self-investment range.');
                return false;
            }
            UdyamState.userData.investmentRange = investSel.value;
            
            // Map funding numeric value
            if (investSel.value === 'below_50k') UdyamState.userData.fundingRequirement = 50000;
            else if (investSel.value === '50k_1lakh') UdyamState.userData.fundingRequirement = 100000;
            else if (investSel.value === '1_3_lakh') UdyamState.userData.fundingRequirement = 300000;
            else if (investSel.value === '3_5_lakh') UdyamState.userData.fundingRequirement = 450000;
            else if (investSel.value === '5_10_lakh') UdyamState.userData.fundingRequirement = 800000;
            else UdyamState.userData.fundingRequirement = 1200000;
        }
        return true;
    },

    updateStepUI() {
        const stepNum = UdyamState.currentStep;
        document.querySelectorAll('.q-step').forEach((el, index) => {
            el.classList.toggle('active', (index + 1) === stepNum);
        });

        document.querySelectorAll('.wizard-step-node').forEach((node, index) => {
            const n = index + 1;
            node.classList.toggle('active', n === stepNum);
            node.classList.toggle('completed', n < stepNum);
        });

        const progressFill = document.getElementById('progressFill');
        if (progressFill) {
            progressFill.style.width = `${(stepNum / UdyamState.totalSteps) * 100}%`;
        }

        const stepIndicatorText = document.getElementById('stepIndicatorText');
        if (stepIndicatorText) {
            stepIndicatorText.innerText = `${t('stepIndicator', 'Step')} ${stepNum} ${t('stepOf', 'of')} ${UdyamState.totalSteps}`;
        }

        const btnPrev = document.getElementById('btnPrevStep');
        const btnNext = document.getElementById('btnNextStep');
        if (btnPrev) {
            btnPrev.style.visibility = stepNum === 1 ? 'hidden' : 'visible';
            btnPrev.innerText = t('btnBack', '← Back');
        }
        if (btnNext) btnNext.innerText = stepNum === UdyamState.totalSteps ? t('btnRunAnalysis', 'Run Market Analysis 🚀') : t('btnContinue', 'Continue →');

        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    async runMarketAnalysis() {
        this.switchView('analysis');
        const analysisSection = document.getElementById('view-analysis');

        if (analysisSection) {
            analysisSection.innerHTML = `
                <div class="container container-narrow">
                    <div class="analysis-card">
                        <div class="analysis-spinner-box">
                            <div class="spinner-circle"></div>
                        </div>

                        <span class="analysis-header-badge">${t('analyzingBadge', 'Analyzing Your Business')}</span>
                        <h2 class="analysis-title">${t('analyzingTitle', 'Understanding Your Local Market…')}</h2>
                        <p class="analysis-subtitle">${t('analyzingSub', 'UdyamMitra is calculating hyper-local customer demand, competition saturation, and loan subsidies.')}</p>

                        <div class="analysis-checklist">
                            <div class="analysis-check-item"><span class="check-icon">•</span> ${t('check1', 'Understanding your location')}</div>
                            <div class="analysis-check-item"><span class="check-icon">•</span> ${t('check2', 'Studying local consumers')}</div>
                            <div class="analysis-check-item"><span class="check-icon">•</span> ${t('check3', 'Finding customer segments')}</div>
                            <div class="analysis-check-item"><span class="check-icon">•</span> ${t('check4', 'Estimating demand')}</div>
                            <div class="analysis-check-item"><span class="check-icon">•</span> ${t('check5', 'Checking market gaps')}</div>
                            <div class="analysis-check-item"><span class="check-icon">•</span> ${t('check6', 'Studying competition')}</div>
                            <div class="analysis-check-item"><span class="check-icon">•</span> ${t('check7', 'Finding business opportunities')}</div>
                            <div class="analysis-check-item"><span class="check-icon">•</span> ${t('check8', 'Checking financial feasibility')}</div>
                            <div class="analysis-check-item"><span class="check-icon">•</span> ${t('check9', 'Finding suitable funding options')}</div>
                        </div>

                        <div class="analysis-progress-bar-wrapper">
                            <div class="analysis-progress-bar-fill" id="analysisProgressFill"></div>
                        </div>
                    </div>
                </div>
            `;
        }

        try {
            const checkItems = document.querySelectorAll('.analysis-check-item');
            const progressFill = document.getElementById('analysisProgressFill');
            const total = checkItems.length;

            for (let i = 0; i < total; i++) {
                if (checkItems[i]) {
                    checkItems[i].classList.add('active');
                    const icon = checkItems[i].querySelector('.check-icon');
                    if (icon) icon.innerText = '⚡';
                }
                
                if (progressFill) {
                    progressFill.style.width = `${((i + 1) / total) * 100}%`;
                }

                await new Promise(r => setTimeout(r, 180));

                if (checkItems[i]) {
                    checkItems[i].classList.remove('active');
                    checkItems[i].classList.add('done');
                    const icon = checkItems[i].querySelector('.check-icon');
                    if (icon) icon.innerText = '✓';
                }
            }

            const apiResponse = await APIAdapter.analyzeMarket(UdyamState.userData);
            if (!apiResponse || apiResponse.status !== 'success' || !apiResponse.data) {
                throw new Error('Market analysis returned invalid payload');
            }

            UdyamState.analysisResults = apiResponse.data;

            // Render RBVS calculation UI, dynamic scheme matcher, and opportunities grid
            this.renderRBVSUI();
            this.renderFundingSchemes();
            this.renderOpportunitiesUI();
            this.renderResultsData(apiResponse.data);

            this.switchView('results');
        } catch (err) {
            console.error('Market analysis execution failed:', err);
            if (analysisSection) {
                analysisSection.innerHTML = `
                    <div class="container container-narrow">
                        <div class="analysis-error-card">
                            <div class="error-icon">⚠️</div>
                            <h2 class="error-title">Unable to Complete Your Analysis</h2>
                            <p class="error-desc">We encountered an issue while processing your market data. Please verify your questionnaire choices and try again.</p>
                            <button class="btn btn-primary btn-lg" id="btnRetryAnalysis">
                                Try Again 🔄
                            </button>
                        </div>
                    </div>
                `;
                const retryBtn = document.getElementById('btnRetryAnalysis');
                if (retryBtn) {
                    retryBtn.addEventListener('click', () => this.runMarketAnalysis());
                }
            }
        }
    },

    /**
     * Requirement 5, 6, 7 & 8: Render RBVS & Distance-Weighted Competition Breakdown
     */
    renderRBVSUI() {
        const rbvs = Engine.calculateRBVS(UdyamState.userData);
        const container = document.getElementById('rbvsContainer');

        if (!container) return;

        container.innerHTML = `
            <!-- RBVS Main Score Display Card -->
            <div class="rbvs-card">
                <div class="rbvs-score-display">
                    <div>
                        <div style="font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; opacity: 0.9;">
                            Rural Business Viability Score (RBVS)
                        </div>
                        <h2 style="font-size: 1.75rem; font-weight: 900; margin-top: 0.25rem;">${UdyamState.userData.businessIdea}</h2>
                    </div>
                    <div style="text-align: right;">
                        <div class="rbvs-big-num">${rbvs.finalScore} <span style="font-size: 1.5rem; opacity: 0.8;">/ 100</span></div>
                        <span class="rbvs-tier-pill" style="margin-top: 0.5rem; inline-block;">${rbvs.tier}</span>
                    </div>
                </div>

                <p style="font-size: 0.875rem; opacity: 0.9; line-height: 1.5; border-top: 1px solid rgba(255,255,255,0.2); padding-top: 1rem;">
                    <strong>Analytical Estimate:</strong> Match score indicates how closely this business fits your location profile and stated requirements. Final approval depends on lender assessment and local market execution.
                </p>

                <!-- Subscores Breakdown Grid -->
                <div class="rbvs-subscores-grid">
                    <div class="rbvs-subscore-item"><label>Demand (25%)</label><val>${rbvs.subscores.demand}</val></div>
                    <div class="rbvs-subscore-item"><label>Competition (20%)</label><val>${rbvs.subscores.competition}</val></div>
                    <div class="rbvs-subscore-item"><label>Access (15%)</label><val>${rbvs.subscores.accessibility}</val></div>
                    <div class="rbvs-subscore-item"><label>Financials (15%)</label><val>${rbvs.subscores.financialFit}</val></div>
                    <div class="rbvs-subscore-item"><label>Infra (10%)</label><val>${rbvs.subscores.infrastructure}</val></div>
                    <div class="rbvs-subscore-item"><label>Risk (15%)</label><val>${rbvs.subscores.riskResilience}</val></div>
                </div>

                <!-- Requirement 8: Explainability Accordion -->
                <div class="rbvs-math-accordion">
                    <strong style="font-size: 0.9rem; color: var(--accent-gold-border); display: block; margin-bottom: 0.75rem;">
                        📐 How is this score calculated? (Weighted Formula)
                    </strong>
                    <div class="rbvs-math-row"><span>Demand Contribution (82 × 25%)</span><span>+${rbvs.contributions.contribDemand}</span></div>
                    <div class="rbvs-math-row"><span>Distance-Weighted Competition (74 × 20%)</span><span>+${rbvs.contributions.contribComp}</span></div>
                    <div class="rbvs-math-row"><span>Accessibility Contribution (80 × 15%)</span><span>+${rbvs.contributions.contribAccess}</span></div>
                    <div class="rbvs-math-row"><span>Financial Fit Contribution (76 × 15%)</span><span>+${rbvs.contributions.contribFin}</span></div>
                    <div class="rbvs-math-row"><span>Infrastructure Contribution (72 × 10%)</span><span>+${rbvs.contributions.contribInfra}</span></div>
                    <div class="rbvs-math-row"><span>Risk Resilience Contribution (81 × 15%)</span><span>+${rbvs.contributions.contribRisk}</span></div>
                    <div class="rbvs-math-row total"><span>Total RBVS Composite Score</span><span>${rbvs.exactSum} ≈ ${rbvs.finalScore} / 100</span></div>
                </div>
            </div>

            <!-- Requirement 6: Distance-Weighted Competition Box -->
            <div class="distance-comp-box">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                    <h3 style="font-size: 1.1rem; font-weight: 800; color: var(--text-dark);">📍 Distance-Weighted Competition Load</h3>
                    <span class="trust-badge verified">🟢 Distance-Weighted Math</span>
                </div>
                <p style="font-size: 0.9rem; color: var(--text-body); line-height: 1.5; margin-bottom: 1rem;">
                    Competition score is based on <strong>${rbvs.compData.totalCompetitors} nearby competitors</strong>, weighted by distance. Competitors closer to your proposed location have a stronger impact.
                </p>
                <div style="background-color: var(--bg-subtle); padding: 1rem; border-radius: var(--border-radius-md); font-size: 0.85rem; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.75rem;">
                    <div>0–2 km zone: <strong>${rbvs.compData.c0_2} competitors × 1.0</strong> = ${(rbvs.compData.c0_2 * 1.0).toFixed(1)}</div>
                    <div>2–5 km zone: <strong>${rbvs.compData.c2_5} competitors × 0.7</strong> = ${(rbvs.compData.c2_5 * 0.7).toFixed(1)}</div>
                    <div>5–10 km zone: <strong>${rbvs.compData.c5_10} competitors × 0.4</strong> = ${(rbvs.compData.c5_10 * 0.4).toFixed(1)}</div>
                </div>
                <div style="margin-top: 0.75rem; font-size: 0.85rem; font-weight: 700; color: var(--primary-green);">
                    Weighted Competitor Load: ${rbvs.compData.weightedLoad} → Yielding Competition Score of ${rbvs.compData.compScore}/100.
                </div>
            </div>
        `;
    },

    renderOpportunitiesUI() {
        const container = document.getElementById('opportunitiesGridContainer');
        if (!container) return;

        container.innerHTML = SAMPLE_OPPORTUNITIES.map(opp => `
            <div class="card card-accent" style="display: flex; flex-direction: column; justify-content: space-between; position: relative;">
                <div>
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem; gap: 0.5rem;">
                        <span class="badge-status high" style="font-size: 0.75rem;">${opp.status}</span>
                        <span style="font-size: 1.1rem; font-weight: 900; color: var(--primary-green); background: var(--primary-green-light); padding: 0.25rem 0.75rem; border-radius: 9999px; border: 1px solid var(--primary-green-surface);">${opp.score} / 100</span>
                    </div>

                    <h3 style="font-size: 1.25rem; font-weight: 800; color: var(--text-dark); margin-bottom: 0.5rem;">${opp.name}</h3>
                    <p style="font-size: 0.875rem; color: var(--text-body); line-height: 1.5; margin-bottom: 1.25rem;">${opp.summary}</p>

                    <div style="background-color: var(--bg-main); padding: 0.85rem 1rem; border-radius: var(--border-radius-md); font-size: 0.825rem; display: flex; flex-direction: column; gap: 0.4rem; margin-bottom: 1.25rem;">
                        <div style="display: flex; justify-content: space-between;">
                            <span style="color: var(--text-muted);">Target Customers:</span>
                            <strong>${opp.potentialCustomers.toLocaleString('en-IN')} households</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span style="color: var(--text-muted);">Local Demand:</span>
                            <strong style="color: var(--positive-green);">${opp.demand}</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span style="color: var(--text-muted);">Self Investment:</span>
                            <strong style="color: var(--primary-green);">${opp.financials.yourInvestment}</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span style="color: var(--text-muted);">Est. Monthly Profit:</span>
                            <strong style="color: var(--positive-green);">${opp.financials.monthlyProfit}</strong>
                        </div>
                    </div>
                </div>

                <div style="padding-top: 1rem; border-top: 1px solid var(--border-color);">
                    <button class="btn btn-primary btn-sm btn-block" data-view-target="financial">
                        Explore Financials →
                    </button>
                </div>
            </div>
        `).join('');
    },

    /**
     * Requirement 2, 3 & 4: Render Dynamic Funding & Loan Schemes sorted by Match Score
     */
    async renderFundingSchemes() {
        const response = await APIAdapter.getFundingSchemes(UdyamState.userData);
        let schemes = response.schemes;

        // Ensure schemes are sorted descending by match score
        schemes.sort((a, b) => b.matchScore - a.matchScore);

        const spotlightContainer = document.getElementById('bestMatchSpotlightContainer');
        const listContainer = document.getElementById('schemesListContainer');
        const reqNoticeEl = document.getElementById('fundingReqNoticeText');

        if (reqNoticeEl && UdyamState.userData.fundingRequirement) {
            const formattedAmt = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(UdyamState.userData.fundingRequirement);
            reqNoticeEl.innerText = `${t('reqFundingNotice', 'Estimated Funding Requirement')}: ${formattedAmt}`;
        }

        // SECTION 1: Recommended for You (Top 3 schemes)
        if (spotlightContainer && schemes.length > 0) {
            const topRecommended = schemes.slice(0, 3);
            const primaryBest = topRecommended[0];
            const otherRecs = topRecommended.slice(1);

            let html = `
                <!-- Top #1 Best Match Spotlight Card -->
                <div class="best-match-spotlight" style="margin-bottom: 1.5rem;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">
                        <div>
                            <span class="best-match-tag">${t('bestMatchTag', '🏆 Best Match for Your Business')}</span>
                            <h2 style="font-size: 1.45rem; font-weight: 900; color: var(--text-dark); margin-top: 0.4rem;">${primaryBest.name}</h2>
                            <p style="font-size: 0.9rem; color: var(--text-body); margin-top: 0.25rem; line-height: 1.4;">${primaryBest.purpose}</p>
                        </div>
                        <div style="background-color: var(--positive-bg); color: var(--positive-green); border: 1px solid #BBF7D0; padding: 0.4rem 1.1rem; border-radius: 9999px; font-weight: 900; font-size: 1.1rem; white-space: nowrap;">
                            ${primaryBest.matchScore}% Match
                        </div>
                    </div>

                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; background: white; padding: 1.1rem 1.25rem; border-radius: var(--border-radius-lg); border: 1px solid var(--accent-gold-border); margin-bottom: 1.25rem;">
                        <div><label style="font-size: 0.725rem; color: var(--text-muted); text-transform: uppercase; font-weight: 700; display: block;">${t('fundingLimitLabel', 'Funding Limit')}</label><div style="font-weight: 800; color: var(--primary-green); font-size: 1.05rem;">${primaryBest.amountLabel}</div></div>
                        <div><label style="font-size: 0.725rem; color: var(--text-muted); text-transform: uppercase; font-weight: 700; display: block;">${t('keyBenefitLabel', 'Key Benefit')}</label><div style="font-weight: 700; color: var(--text-dark); font-size: 0.875rem;">${primaryBest.benefit}</div></div>
                        <div><label style="font-size: 0.725rem; color: var(--text-muted); text-transform: uppercase; font-weight: 700; display: block;">${t('collateralTermsLabel', 'Collateral Terms')}</label><div style="font-weight: 700; color: var(--text-dark); font-size: 0.875rem;">${primaryBest.collateral}</div></div>
                    </div>

                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
                        <span style="font-size: 0.825rem; color: #784703; font-weight: 600;">
                            💡 ${t('whyFitsText', 'Why this fits: Match score reflects eligibility criteria alignment for your business and stated capital requirement.')}
                        </span>
                        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                            <button type="button" class="btn btn-outline btn-sm btn-view-scheme-details" data-scheme-id="${primaryBest.id}">
                                ${t('btnViewDetails', 'View Details 📋')}
                            </button>
                            <button type="button" class="btn btn-primary btn-sm btn-apply-loan-flow" data-scheme-id="${primaryBest.id}">
                                ${t('btnApply', 'Apply 🚀')}
                            </button>
                        </div>
                    </div>
                </div>
            `;

            // Top #2 & #3 Recommendations
            if (otherRecs.length > 0) {
                html += `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.25rem;">`;
                otherRecs.forEach((s) => {
                    html += `
                        <div class="card" style="border-top: 3px solid var(--primary-green); background: var(--bg-card); display: flex; flex-direction: column; justify-content: space-between;">
                            <div>
                                <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem; margin-bottom: 0.75rem;">
                                    <span class="trust-badge verified" style="font-size: 0.7rem;">⭐ ${t('badgeRecommended', 'Recommended')}</span>
                                    <span style="font-weight: 800; color: var(--positive-green); font-size: 0.95rem; background: var(--positive-bg); padding: 0.15rem 0.6rem; border-radius: 9999px; border: 1px solid #BBF7D0;">${s.matchScore}% Match</span>
                                </div>
                                <h3 style="font-size: 1.05rem; font-weight: 800; color: var(--text-dark); margin-bottom: 0.5rem;">${s.name}</h3>
                                <p style="font-size: 0.825rem; color: var(--text-muted); line-height: 1.4; margin-bottom: 0.75rem;">${s.purpose}</p>
                                <div style="font-size: 0.8rem; color: var(--text-dark); margin-bottom: 0.35rem;"><strong>${t('fundingLimitLabel', 'Funding Limit')}:</strong> ${s.amountLabel}</div>
                                <div style="font-size: 0.8rem; color: var(--text-dark); margin-bottom: 0.35rem;"><strong>${t('keyBenefitLabel', 'Key Benefit')}:</strong> ${s.benefit}</div>
                                <div style="font-size: 0.8rem; color: var(--text-dark); margin-bottom: 0.75rem;"><strong>${t('collateralTermsLabel', 'Collateral Terms')}:</strong> ${s.collateral}</div>
                            </div>
                            <div style="padding-top: 0.75rem; border-top: 1px solid var(--border-color); display: flex; gap: 0.5rem;">
                                <button type="button" class="btn btn-outline btn-sm btn-block btn-view-scheme-details" data-scheme-id="${s.id}">${t('btnViewDetails', 'View Details 📋')}</button>
                                <button type="button" class="btn btn-primary btn-sm btn-block btn-apply-loan-flow" data-scheme-id="${s.id}">${t('btnApply', 'Apply 🚀')}</button>
                            </div>
                        </div>
                    `;
                });
                html += `</div>`;
            }

            spotlightContainer.innerHTML = html;
        }

        // SECTION 2: All Funding Schemes (Filtered & Sorted)
        let filteredSchemes = [...schemes];
        if (UdyamState.activeSchemeFilter !== 'all') {
            filteredSchemes = filteredSchemes.filter(s => s.category === UdyamState.activeSchemeFilter);
        }
        if (UdyamState.schemeSearchQuery) {
            const q = UdyamState.schemeSearchQuery.toLowerCase();
            filteredSchemes = filteredSchemes.filter(s => 
                s.name.toLowerCase().includes(q) || 
                s.purpose.toLowerCase().includes(q) ||
                s.eligibility.toLowerCase().includes(q) ||
                s.categoryLabel.toLowerCase().includes(q)
            );
        }

        if (listContainer) {
            if (filteredSchemes.length === 0) {
                listContainer.innerHTML = `
                    <div class="card" style="text-align: center; padding: 2.5rem 1.5rem; color: var(--text-muted);">
                        <p style="font-weight: 700; font-size: 1.1rem; color: var(--text-dark); margin-bottom: 0.5rem;">${t('noSchemesFoundTitle', 'No matching schemes found')}</p>
                        <p style="font-size: 0.875rem;">${t('noSchemesFoundSub', 'Try adjusting your search terms or clearing the category filter.')}</p>
                    </div>
                `;
                return;
            }

            listContainer.innerHTML = filteredSchemes.map((s, index) => `
                <div class="scheme-card ${index === 0 && UdyamState.activeSchemeFilter === 'all' && !UdyamState.schemeSearchQuery ? 'highlighted-scheme' : ''}">
                    <div class="scheme-header">
                        <div class="scheme-title-box">
                            <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
                                <h3>${s.name}</h3>
                                ${index === 0 && UdyamState.activeSchemeFilter === 'all' && !UdyamState.schemeSearchQuery ? `<span class="best-match-tag" style="margin-bottom: 0; font-size: 0.68rem; padding: 0.15rem 0.5rem;">${t('bestMatchTag', '🏆 Best Match')}</span>` : ''}
                            </div>
                            <span class="trust-badge verified" style="margin-top: 0.35rem;">🟢 ${s.categoryLabel}</span>
                        </div>
                        <span class="match-badge">${s.matchScore}% Match</span>
                    </div>

                    <div style="font-size: 0.875rem; color: var(--text-body); margin-bottom: 0.85rem; line-height: 1.5;">
                        <strong>Purpose:</strong> ${s.purpose}
                    </div>

                    <div class="match-reasons">
                        <span><strong>${t('fundingLimitLabel', 'Funding Limit')}:</strong> ${s.amountLabel}</span>
                        <span><strong>Interest Rate:</strong> ${s.interestRate}</span>
                        <span><strong>Repayment:</strong> ${s.repayment}</span>
                    </div>

                    <div class="scheme-details-expand" style="margin-top: 0.85rem; font-size: 0.85rem; line-height: 1.5; color: var(--text-body);">
                        <div style="margin-bottom: 0.35rem;"><strong>Eligibility Summary:</strong> ${s.eligibility}</div>
                        <div style="margin-bottom: 0.35rem;"><strong>${t('collateralTermsLabel', 'Collateral Terms')}:</strong> ${s.collateral}</div>
                        <div style="margin-bottom: 0.35rem;"><strong>${t('keyBenefitLabel', 'Key Benefit')}:</strong> ${s.benefit}</div>
                    </div>

                    <div class="scheme-footer" style="margin-top: 1rem; display: flex; justify-content: flex-end; gap: 0.5rem;">
                        <button type="button" class="btn btn-outline btn-sm btn-view-scheme-details" data-scheme-id="${s.id}">${t('btnViewDetails', 'View Details 📋')}</button>
                        <button type="button" class="btn btn-primary btn-sm btn-apply-loan-flow" data-scheme-id="${s.id}">${t('btnApply', 'Apply 🚀')}</button>
                    </div>
                </div>
            `).join('');
        }

        // Attach event listeners to all Apply & Details buttons dynamically
        document.querySelectorAll('.btn-apply-loan-flow').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const schemeId = e.currentTarget.getAttribute('data-scheme-id');
                this.openLoanApplicationFlow(schemeId);
            });
        });

        document.querySelectorAll('.btn-view-scheme-details').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const schemeId = e.currentTarget.getAttribute('data-scheme-id');
                this.showSchemeDetailsModal(schemeId);
            });
        });
    },

    renderResultsData(opp) {
        const recTitle = document.getElementById('recTitle');
        const recScore = document.getElementById('recScore');
        const recDesc = document.getElementById('recDesc');

        if (recTitle) recTitle.innerText = opp.name;
        if (recScore) recScore.innerText = `${opp.score} / 100`;
        if (recDesc) recDesc.innerText = opp.summary;

        const finCost = document.getElementById('finProjectCost');
        const finInv = document.getElementById('finYourInvestment');
        const finNeed = document.getElementById('finFundingNeeded');
        const finRev = document.getElementById('finMonthlyRevenue');
        const finExp = document.getElementById('finMonthlyExpenses');
        const finProfit = document.getElementById('finMonthlyProfit');
        const finBreakEven = document.getElementById('finBreakEven');

        if (finCost) finCost.innerText = opp.financials.projectCost;
        if (finInv) finInv.innerText = opp.financials.yourInvestment;
        if (finNeed) finNeed.innerText = opp.financials.fundingNeeded;
        if (finRev) finRev.innerText = opp.financials.monthlyRevenue;
        if (finExp) finExp.innerText = opp.financials.monthlyExpenses;
        if (finProfit) finProfit.innerText = opp.financials.monthlyProfit;
        if (finBreakEven) finBreakEven.innerText = opp.financials.breakEven;
    },

    /**
     * REUSABLE LOAN APPLICATION WORKFLOW METHODS
     */
    openLoanApplicationFlow(schemeId) {
        let scheme = FULL_SCHEMES_DATABASE.find(s => s.id === schemeId);
        if (!scheme) scheme = FULL_SCHEMES_DATABASE[0];

        LoanApplicationState.activeScheme = scheme;
        LoanApplicationState.checkedDocuments = {};
        LoanApplicationState.currentStep = 1;
        LoanApplicationState.activeMissingDocKey = null;

        const modalOverlay = document.getElementById('loanAppModalOverlay');
        const titleEl = document.getElementById('loanModalSchemeTitle');
        const categoryEl = document.getElementById('loanModalSchemeCategory');

        if (titleEl) titleEl.innerText = scheme.name;
        if (categoryEl) categoryEl.innerText = `🟢 ${scheme.categoryLabel}`;

        if (modalOverlay) {
            modalOverlay.classList.add('show');
            this.renderLoanModalStep();
        }
    },

    renderLoanModalStep() {
        const step = LoanApplicationState.currentStep;
        const scheme = LoanApplicationState.activeScheme;
        if (!scheme) return;

        const appData = getSchemeAppData(scheme);
        const bodyEl = document.getElementById('loanModalBody');

        // Update Stepper Nav
        const stepNode1 = document.getElementById('loanStepNode1');
        const stepNode2 = document.getElementById('loanStepNode2');
        const stepNode3 = document.getElementById('loanStepNode3');
        const line1 = document.getElementById('loanStepLine1');
        const line2 = document.getElementById('loanStepLine2');

        if (stepNode1) {
            stepNode1.classList.toggle('active', step === 1 || step === 1.25 || step === 1.5);
            stepNode1.classList.toggle('completed', step > 1.5);
        }
        if (stepNode2) {
            stepNode2.classList.toggle('active', step === 2);
            stepNode2.classList.toggle('completed', step > 2);
        }
        if (stepNode3) {
            stepNode3.classList.toggle('active', step === 3);
            stepNode3.classList.toggle('completed', step === 3);
        }
        if (line1) line1.classList.toggle('active', step >= 2);
        if (line2) line2.classList.toggle('active', step === 3);

        if (!bodyEl) return;

        if (step === 1) {
            // STEP 1: DYNAMIC DOCUMENT CHECKLIST WITH 10 CATEGORIES
            const docs = appData.documents;
            const requiredDocs = docs.filter(d => d.status === 'required');
            const allRequiredChecked = requiredDocs.length > 0
                ? requiredDocs.every(d => LoanApplicationState.checkedDocuments[d.id] === true)
                : true;

            const CAT_NAMES_HI = {
                personal_kyc: '1. व्यक्तिगत पहचान (Personal KYC)',
                bank_financial: '2. बैंक व वित्तीय दस्तावेज़',
                business_docs: '3. व्यावसायिक दस्तावेज़',
                project_report: '4. व्यवसाय प्रस्ताव / प्रोजेक्ट रिपोर्ट',
                purchase_quotations: '5. खरीद व उपकरण कोटेशन',
                premises_address: '6. व्यावसायिक परिसर व पता दस्तावेज़',
                existing_loans: '7. मौजूदा ऋण व देनदारी जानकारी',
                category_specific: '8. श्रेणी-विशिष्ट दस्तावेज़',
                scheme_specific: '9. योजना-विशिष्ट दस्तावेज़',
                additional_lender: '10. अतिरिक्त बैंक दस्तावेज़'
            };

            // Group documents by category
            const groupedDocs = {};
            DOCUMENT_CATEGORIES.forEach(cat => {
                const catDocs = docs.filter(d => d.categoryId === cat.id);
                if (catDocs.length > 0) {
                    groupedDocs[cat.id] = {
                        categoryName: UdyamState.language === 'hi' ? (CAT_NAMES_HI[cat.id] || cat.name) : cat.name,
                        docs: catDocs
                    };
                }
            });

            bodyEl.innerHTML = `
                <div class="before-apply-banner">
                    <h3>${t('docChecklistBannerTitle', 'Before You Apply — Document Checklist')}</h3>
                    <p>${t('docChecklistBannerDesc', 'Dynamic checklist generated based on loan amount, applicant profile, and business requirements.')} (${scheme.name})</p>
                </div>

                <div class="doc-checklist-container">
                    ${Object.keys(groupedDocs).map(catId => {
                        const group = groupedDocs[catId];
                        return `
                            <div class="doc-category-group">
                                <div class="doc-category-title">
                                    <span>${group.categoryName}</span>
                                    <span style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted);">${group.docs.length} items</span>
                                </div>
                                <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                                    ${group.docs.map(doc => {
                                        const isChecked = LoanApplicationState.checkedDocuments[doc.id] === true;
                                        let badgeHtml = '';
                                        if (doc.status === 'required') {
                                            badgeHtml = `<span class="doc-status-badge status-required">${t('badgeRequired', '🔴 Required')}</span>`;
                                        } else if (doc.status === 'if_applicable') {
                                            badgeHtml = `<span class="doc-status-badge status-applicable">${t('badgeApplicable', '🟠 If applicable')}</span>`;
                                        } else if (doc.status === 'recommended') {
                                            badgeHtml = `<span class="doc-status-badge status-recommended">${t('badgeRecommended', '🟢 Recommended')}</span>`;
                                        } else {
                                            badgeHtml = `<span class="doc-status-badge status-lender">${t('badgeLender', '🔵 Lender may require')}</span>`;
                                        }

                                        return `
                                            <div class="doc-card ${isChecked ? 'checked' : ''}">
                                                <label class="doc-label">
                                                    <input type="checkbox" class="doc-checkbox" data-doc-id="${doc.id}" ${isChecked ? 'checked' : ''}>
                                                    <div class="doc-info">
                                                        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.25rem;">
                                                            <span class="doc-name">${doc.name}</span>
                                                            ${badgeHtml}
                                                        </div>
                                                        <p class="doc-desc">${doc.desc}</p>
                                                    </div>
                                                </label>
                                                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.25rem; flex-wrap: wrap; gap: 0.5rem;">
                                                    <button type="button" class="doc-help-btn" data-help-key="${doc.helpKey}">
                                                        ${t('btnHowToObtain', '❓ How to get this document →')}
                                                    </button>
                                                    ${doc.hasReportBuilder ? `
                                                        <button type="button" class="btn-project-report" id="btnOpenReportBuilder">
                                                            ${t('btnPrepareDpr', '📄 Prepare Project Report')}
                                                        </button>
                                                    ` : ''}
                                                </div>
                                            </div>
                                        `;
                                    }).join('')}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>

                ${!allRequiredChecked ? `<p style="font-size: 0.85rem; color: var(--warning-orange); font-weight: 700; margin-bottom: 1rem;">${t('checkReqNotice', '⚠️ Check all 🔴 Required documents to enable the Next button.')}</p>` : `<p style="font-size: 0.85rem; color: var(--positive-green); font-weight: 700; margin-bottom: 1rem;">${t('allVerifiedNotice', '✅ All mandatory documents verified! Click Next to review application process.')}</p>`}

                <div class="loan-modal-footer">
                    <button class="btn btn-outline" id="btnLoanModalClose">${t('btnClose', 'Close')}</button>
                    <button class="btn btn-primary" id="btnLoanModalNext" ${allRequiredChecked ? '' : 'disabled'}>
                        ${t('btnNext', 'Next →')}
                    </button>
                </div>
            `;

            // Bind Checkbox events
            bodyEl.querySelectorAll('.doc-checkbox').forEach(cb => {
                cb.addEventListener('change', (e) => {
                    const docId = e.target.getAttribute('data-doc-id');
                    LoanApplicationState.checkedDocuments[docId] = e.target.checked;
                    this.renderLoanModalStep();
                });
            });

            // Bind Help button events
            bodyEl.querySelectorAll('.doc-help-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const helpKey = e.currentTarget.getAttribute('data-help-key');
                    LoanApplicationState.activeMissingDocKey = helpKey;
                    LoanApplicationState.currentStep = 1.5;
                    this.renderLoanModalStep();
                });
            });

            // Bind Project Report Builder button
            const reportBtn = document.getElementById('btnOpenReportBuilder');
            if (reportBtn) {
                reportBtn.addEventListener('click', () => {
                    LoanApplicationState.currentStep = 1.25;
                    this.renderLoanModalStep();
                });
            }

            const closeBtn = document.getElementById('btnLoanModalClose');
            if (closeBtn) closeBtn.addEventListener('click', () => this.closeLoanModal());

            const nextBtn = document.getElementById('btnLoanModalNext');
            if (nextBtn) {
                nextBtn.addEventListener('click', () => {
                    LoanApplicationState.currentStep = 2;
                    this.renderLoanModalStep();
                });
            }

        } else if (step === 1.25) {
            // STEP 1.25: PROJECT REPORT GENERATOR BUILDER
            const businessName = UdyamState.userData.businessIdea || 'Dairy Farming Venture';
            const promoterName = UdyamState.user.name || 'Navjot Singh';
            const townStr = UdyamState.userData.location.town || 'Sidwan Bet';
            const districtStr = UdyamState.userData.location.district || 'Ludhiana';
            const stateStr = UdyamState.userData.location.state || 'Punjab';
            const totalProjectCost = UdyamState.userData.fundingRequirement ? Math.round(UdyamState.userData.fundingRequirement * 1.25) : 600000;
            const fundingNeeded = UdyamState.userData.fundingRequirement || 450000;
            const ownInvestment = totalProjectCost - fundingNeeded;

            bodyEl.innerHTML = `
                <div class="project-report-card">
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">
                        <div>
                            <span class="trust-badge verified">Bank DPR Generator</span>
                            <h3 style="font-size: 1.25rem; font-weight: 800; color: var(--text-dark); margin-top: 0.2rem;">${t('dprModalTitle', 'Prepare Detailed Project Report (DPR)')}</h3>
                        </div>
                        <span style="font-size: 0.8rem; color: var(--primary-green); font-weight: 700; background: var(--primary-green-light); padding: 0.25rem 0.65rem; border-radius: 9999px;">
                            ${scheme.name}
                        </span>
                    </div>

                    <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 1.25rem; line-height: 1.5;">
                        ${t('dprModalDesc', 'Bank loan officers require a Detailed Project Report (DPR) showing capital expenditure, working capital outlay, and monthly profitability estimates.')}
                    </p>

                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 1.25rem;">
                        <div>
                            <label style="font-size: 0.8rem; font-weight: 700; color: var(--text-dark); display: block; margin-bottom: 0.35rem;">${t('labelBizName', 'Proposed Enterprise Name')}</label>
                            <input type="text" class="input-control" id="dprBizName" value="${businessName}">
                        </div>
                        <div>
                            <label style="font-size: 0.8rem; font-weight: 700; color: var(--text-dark); display: block; margin-bottom: 0.35rem;">${t('labelPromoterName', 'Promoter / Applicant Name')}</label>
                            <input type="text" class="input-control" id="dprPromoter" value="${promoterName}">
                        </div>
                        <div>
                            <label style="font-size: 0.8rem; font-weight: 700; color: var(--text-dark); display: block; margin-bottom: 0.35rem;">${t('labelBizLoc', 'Business Location')}</label>
                            <input type="text" class="input-control" id="dprLocation" value="${townStr}, Tehsil ${UdyamState.userData.location.tehsil || 'Jagraon'}, ${districtStr}, ${stateStr}">
                        </div>
                        <div>
                            <label style="font-size: 0.8rem; font-weight: 700; color: var(--text-dark); display: block; margin-bottom: 0.35rem;">${t('labelTargetScheme', 'Target Bank Loan Scheme')}</label>
                            <input type="text" class="input-control" id="dprScheme" value="${scheme.name}" readonly style="background-color: var(--bg-main);">
                        </div>
                    </div>

                    <div style="background: white; border: 1px solid var(--border-color); padding: 1.1rem; border-radius: var(--border-radius-md); margin-bottom: 1.25rem;">
                        <h4 style="font-size: 0.925rem; font-weight: 800; color: var(--text-dark); margin-bottom: 0.75rem;">${t('financialSummaryBreakdownTitle', 'Project Financial Summary Breakdown')}</h4>
                        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.85rem; font-size: 0.85rem;">
                            <div>
                                <span style="color: var(--text-muted); font-size: 0.75rem; font-weight: 700; display: block; text-transform: uppercase;">${t('totalProjectCostLabel', 'Total Project Cost')}</span>
                                <strong style="color: var(--text-dark); font-size: 1.05rem;">₹${totalProjectCost.toLocaleString('en-IN')}</strong>
                            </div>
                            <div>
                                <span style="color: var(--text-muted); font-size: 0.75rem; font-weight: 700; display: block; text-transform: uppercase;">${t('promoterEquityLabel', 'Promoter Equity (15-25%)')}</span>
                                <strong style="color: var(--primary-green); font-size: 1.05rem;">₹${ownInvestment.toLocaleString('en-IN')}</strong>
                            </div>
                            <div>
                                <span style="color: var(--text-muted); font-size: 0.75rem; font-weight: 700; display: block; text-transform: uppercase;">${t('bankLoanCreditLabel', 'Bank Term Loan / Credit')}</span>
                                <strong style="color: var(--positive-green); font-size: 1.05rem;">₹${fundingNeeded.toLocaleString('en-IN')}</strong>
                            </div>
                        </div>
                    </div>

                    <div class="loan-modal-footer">
                        <button class="btn btn-outline" id="btnCancelDPR">← ${t('btnBackToChecklist', 'Back to Document Checklist')}</button>
                        <button class="btn btn-primary" id="btnDownloadDPR">
                            ${t('btnDownloadDprMark', '📥 Download Official DPR (.txt) & Mark Verified')}
                        </button>
                    </div>
                </div>
            `;

            const cancelBtn = document.getElementById('btnCancelDPR');
            if (cancelBtn) {
                cancelBtn.addEventListener('click', () => {
                    LoanApplicationState.currentStep = 1;
                    this.renderLoanModalStep();
                });
            }

            const downloadDprBtn = document.getElementById('btnDownloadDPR');
            if (downloadDprBtn) {
                downloadDprBtn.addEventListener('click', () => {
                    const bName = document.getElementById('dprBizName')?.value || businessName;
                    const pName = document.getElementById('dprPromoter')?.value || promoterName;
                    const loc = document.getElementById('dprLocation')?.value || `${townStr}, ${districtStr}`;
                    this.downloadGeneratedProjectReport(scheme, bName, pName, loc, totalProjectCost, ownInvestment, fundingNeeded);

                    // Mark DPR checked
                    LoanApplicationState.checkedDocuments['dpr'] = true;
                    LoanApplicationState.currentStep = 1;
                    this.renderLoanModalStep();
                });
            }

        } else if (step === 1.5) {
            // STEP 1.5: MISSING DOCUMENT GUIDE
            const helpKey = LoanApplicationState.activeMissingDocKey;
            const guide = DOCUMENT_GUIDE_DATABASE[helpKey] || {
                name: 'Document Guidance',
                why: 'Required for verification by the financing bank or government authority.',
                steps: ['Obtain document from official issuing authority.', 'Ensure details match your Aadhaar and PAN.'],
                officialUrl: scheme.officialUrl
            };

            bodyEl.innerHTML = `
                <div class="doc-guide-card">
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem; flex-wrap: wrap;">
                        <span class="trust-badge verified">${t('docGuideTitle', 'Document Guide')}</span>
                        <h3 style="font-size: 1.25rem; font-weight: 800; color: var(--text-dark); margin: 0;">${guide.name}</h3>
                    </div>

                    <div style="background-color: var(--primary-green-light); padding: 0.85rem 1rem; border-radius: var(--border-radius-md); color: var(--primary-green); font-size: 0.875rem; line-height: 1.5;">
                        <strong>${t('whyDocRequiredLabel', 'Why this document is required:')}</strong> ${guide.why}
                    </div>

                    <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); padding: 1.1rem; border-radius: var(--border-radius-md);">
                        <h4 style="font-size: 0.95rem; font-weight: 800; color: var(--text-dark); margin-bottom: 0.65rem;">${t('howToObtainTitle', 'How to Obtain (Step-by-Step):')}</h4>
                        <ol class="guide-steps-list">
                            ${guide.steps.map(s => `<li>${s}</li>`).join('')}
                        </ol>
                    </div>

                    ${guide.officialUrl ? `
                        <div style="margin-top: 0.5rem; display: flex; justify-content: flex-end;">
                            <a href="${guide.officialUrl}" target="_blank" class="btn btn-accent btn-sm">
                                ${t('btnOpenOfficialPortal', 'Open Official Portal ↗')}
                            </a>
                        </div>
                    ` : ''}

                    <div class="loan-modal-footer">
                        <button class="btn btn-primary btn-block" id="btnBackToChecklist">
                            ${t('btnBackToChecklist', '← Back to Document Checklist')}
                        </button>
                    </div>
                </div>
            `;

            const backBtn = document.getElementById('btnBackToChecklist');
            if (backBtn) {
                backBtn.addEventListener('click', () => {
                    LoanApplicationState.currentStep = 1;
                    this.renderLoanModalStep();
                });
            }

        } else if (step === 2) {
            // STEP 2: APPLICATION PROCESS
            bodyEl.innerHTML = `
                <div class="process-card">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem; gap: 0.5rem; flex-wrap: wrap;">
                        <h3 style="font-size: 1.25rem; font-weight: 800; color: var(--text-dark); margin: 0;">${t('howToApplyTitle', 'How to Apply for')} ${scheme.name}</h3>
                        <span class="trust-badge verified">${t('verifiedRoadmapTag', 'Verified Roadmap')}</span>
                    </div>
                    <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 1.25rem; line-height: 1.5;">
                        ${t('applyStepsDesc', 'Follow these step-by-step instructions to prepare and submit your application through official channels.')}
                    </p>

                    <div class="process-steps-list">
                        ${appData.applicationSteps.map((s, idx) => `
                            <div class="process-step-item">
                                <div class="step-badge">${idx + 1}</div>
                                <div class="step-content">
                                    <p>${s}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    ${appData.importantNotes ? `
                        <div style="background-color: var(--accent-gold-light); border: 1px solid var(--accent-gold-border); padding: 0.85rem 1rem; border-radius: var(--border-radius-md); margin-top: 1.25rem; font-size: 0.85rem; color: #784703; line-height: 1.45;">
                            💡 <strong>${t('importantLenderNoteLabel', 'Important Lender Note:')}</strong> ${appData.importantNotes}
                        </div>
                    ` : ''}

                    <div class="loan-modal-footer">
                        <button class="btn btn-outline" id="btnBackToDocs">← ${t('btnBackToChecklist', 'Back to Checklist')}</button>
                        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                            <button class="btn btn-secondary" id="btnDownloadProcess">${t('btnDownloadProcess', '📥 Download Process')}</button>
                            <button class="btn btn-primary" id="btnProceedToApply">${t('btnProceedToApply', 'Apply ↗')}</button>
                        </div>
                    </div>
                </div>
            `;

            const backBtn = document.getElementById('btnBackToDocs');
            if (backBtn) {
                backBtn.addEventListener('click', () => {
                    LoanApplicationState.currentStep = 1;
                    this.renderLoanModalStep();
                });
            }

            const downloadBtn = document.getElementById('btnDownloadProcess');
            if (downloadBtn) {
                downloadBtn.addEventListener('click', () => this.downloadProcessGuide(scheme, appData));
            }

            const proceedBtn = document.getElementById('btnProceedToApply');
            if (proceedBtn) {
                proceedBtn.addEventListener('click', () => {
                    LoanApplicationState.currentStep = 3;
                    this.renderLoanModalStep();
                });
            }

        } else if (step === 3) {
            // STEP 3: OFFICIAL APPLY SAFETY CONFIRMATION
            const targetUrl = appData.officialApplicationUrl || scheme.officialUrl;
            let domainStr = 'Official Government Portal';
            try {
                domainStr = new URL(targetUrl).hostname;
            } catch(e) {}

            bodyEl.innerHTML = `
                <div class="safety-confirm-card" style="text-align: center; padding: 1rem 0;">
                    <div style="font-size: 2.25rem; margin-bottom: 0.5rem;">🔒</div>
                    <h3 style="font-size: 1.25rem; font-weight: 900; color: var(--text-dark); margin-bottom: 0.35rem;">
                        ${t('safetyConfirmTitle', 'You are about to continue to the official application website')}
                    </h3>
                    <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 1.25rem; line-height: 1.5; max-width: 520px; margin-left: auto; margin-right: auto;">
                        ${t('safetyConfirmDesc', 'UdyamMitra provides decision support and application guidance. You will now complete your application directly on the official Government of India portal.')}
                    </p>

                    <div style="background-color: var(--bg-main); border: 1px solid var(--border-color); padding: 1rem 1.25rem; border-radius: var(--border-radius-md); text-align: left; margin-bottom: 1.25rem; font-size: 0.85rem;">
                        <div style="margin-bottom: 0.35rem;"><strong>${t('targetSchemeLabel', 'Target Scheme:')}</strong> ${scheme.name}</div>
                        <div style="margin-bottom: 0.35rem;"><strong>${t('officialDomainLabel', 'Official Domain:')}</strong> <span style="color: var(--primary-green); font-weight: 700;">${domainStr}</span></div>
                        <div><strong>${t('verifiedUrlLabel', 'Verified URL:')}</strong> <span style="color: var(--text-muted); word-break: break-all;">${targetUrl}</span></div>
                    </div>

                    <div style="background-color: var(--positive-bg); color: var(--positive-green); border: 1px solid #BBF7D0; padding: 0.75rem 1rem; border-radius: var(--border-radius-md); font-size: 0.825rem; text-align: left; margin-bottom: 1.5rem;">
                        ${t('safetyNoticeText', '🛡️ Safety Notice: UdyamMitra does not collect or store your sensitive personal identity documents. Your information is secure.')}
                    </div>

                    <div class="loan-modal-footer">
                        <button class="btn btn-outline" id="btnCancelSafety">${t('btnCancel', 'Cancel')}</button>
                        <button class="btn btn-primary" id="btnConfirmSafety">
                            ${t('btnConfirmSafety', 'Continue to Official Application ↗')}
                        </button>
                    </div>
                </div>
            `;

            const cancelBtn = document.getElementById('btnCancelSafety');
            if (cancelBtn) {
                cancelBtn.addEventListener('click', () => {
                    LoanApplicationState.currentStep = 2;
                    this.renderLoanModalStep();
                });
            }

            const confirmBtn = document.getElementById('btnConfirmSafety');
            if (confirmBtn) {
                confirmBtn.addEventListener('click', () => {
                    window.open(targetUrl, '_blank');
                    this.closeLoanModal();
                });
            }
        }
    },

    downloadGeneratedProjectReport(scheme, bizName, promoterName, locationStr, totalCost, ownContribution, loanNeeded) {
        const text = `
================================================================================
OFFICIAL DETAILED PROJECT REPORT (DPR) & FEASIBILITY PLAN
Target Scheme: ${scheme.name} (${scheme.categoryLabel})
================================================================================

1. ENTERPRISE & PROMOTER PROFILE
--------------------------------------------------------------------------------
Enterprise Name      : ${bizName}
Promoter Name        : ${promoterName}
Operating Location   : ${locationStr}
Business Activity    : ${UdyamState.userData.businessIdea || 'Micro Enterprise Operations'}
Experience Level     : ${UdyamState.userData.experience || 'First-Time Entrepreneur'}

2. PROJECT OUTLAY & COST STRUCTURE
--------------------------------------------------------------------------------
A. Fixed Capital Expenditure (Machinery / Equipment / Tools) : ₹${Math.round(totalCost * 0.70).toLocaleString('en-IN')}
B. Working Capital Reserve (Raw Material & Operational Cash)   : ₹${Math.round(totalCost * 0.30).toLocaleString('en-IN')}
--------------------------------------------------------------------------------
TOTAL ESTIMATED PROJECT COST                                  : ₹${totalCost.toLocaleString('en-IN')}

3. MEANS OF FINANCE
--------------------------------------------------------------------------------
Promoter Margin Money (Own Contribution)                     : ₹${ownContribution.toLocaleString('en-IN')} (${Math.round((ownContribution/totalCost)*100)}%)
Requested Bank Loan / Credit Line                            : ₹${loanNeeded.toLocaleString('en-IN')} (${Math.round((loanNeeded/totalCost)*100)}%)
Target Loan Scheme                                           : ${scheme.name}
Government Subsidy Eligibility                               : ${scheme.benefit}

4. MONTHLY REVENUE & PROFITABILITY PROJECTIONS
--------------------------------------------------------------------------------
Estimated Monthly Sales Revenue                               : ₹1,65,000
Less: Raw Material & Operational Expenses                    : ₹1,05,000
Less: Estimated Bank EMI & Interest                          : ₹18,000
--------------------------------------------------------------------------------
NET ESTIMATED MONTHLY CASH PROFIT                            : ₹42,000
ESTIMATED BREAK-EVEN TIMELINE                                : 14 to 18 Months

5. REPAYMENT SCHEDULE & SECURITY
--------------------------------------------------------------------------------
Repayment Tenor                                              : ${scheme.repayment}
Interest Rate Structure                                      : ${scheme.interestRate}
Collateral Security Guarantee                                : ${scheme.collateral}

================================================================================
Generated via UdyamMitra Decision Support Platform
Date of Generation: ${new Date().toLocaleDateString('en-IN')}
================================================================================
`.trim();

        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        const cleanName = bizName.replace(/[^a-zA-Z0-9_-]/g, '_');
        link.download = `${cleanName}_Project_Report.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    },

    closeLoanModal() {
        const modalOverlay = document.getElementById('loanAppModalOverlay');
        if (modalOverlay) modalOverlay.classList.remove('show');
    },

    showSchemeDetailsModal(schemeId) {
        let scheme = FULL_SCHEMES_DATABASE.find(s => s.id === schemeId);
        if (!scheme) scheme = FULL_SCHEMES_DATABASE[0];

        const content = `
            <div style="display: flex; flex-direction: column; gap: 1rem;">
                <div style="background-color: var(--primary-green-light); padding: 1rem; border-radius: 8px; color: var(--primary-green);">
                    <div style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase;">${scheme.categoryLabel}</div>
                    <h3 style="font-size: 1.25rem; font-weight: 900; margin-top: 0.2rem;">${scheme.name}</h3>
                </div>

                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.75rem; font-size: 0.85rem;">
                    <div style="background: var(--bg-main); padding: 0.75rem; border-radius: 6px;"><strong>Funding Limit:</strong> ${scheme.amountLabel}</div>
                    <div style="background: var(--bg-main); padding: 0.75rem; border-radius: 6px;"><strong>Interest Rate:</strong> ${scheme.interestRate}</div>
                    <div style="background: var(--bg-main); padding: 0.75rem; border-radius: 6px;"><strong>Repayment:</strong> ${scheme.repayment}</div>
                    <div style="background: var(--bg-main); padding: 0.75rem; border-radius: 6px;"><strong>Collateral:</strong> ${scheme.collateral}</div>
                </div>

                <div style="font-size: 0.875rem; line-height: 1.5; color: var(--text-dark);">
                    <strong>Purpose & Objective:</strong> ${scheme.purpose}
                </div>

                <div style="font-size: 0.875rem; line-height: 1.5; color: var(--text-dark);">
                    <strong>Eligibility:</strong> ${scheme.eligibility}
                </div>

                <div style="font-size: 0.875rem; line-height: 1.5; color: var(--text-dark);">
                    <strong>Key Benefit:</strong> ${scheme.benefit}
                </div>

                <div style="padding-top: 1rem; border-top: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; margin-top: 0.5rem; flex-wrap: wrap; gap: 0.5rem;">
                    <a href="${scheme.officialUrl}" target="_blank" style="font-size: 0.85rem; color: var(--primary-green); font-weight: 700;">Visit Official Website ↗</a>
                    <button class="btn btn-primary btn-sm" id="btnDetailsModalApply" data-scheme-id="${scheme.id}">
                        Start Application Checklist 🚀
                    </button>
                </div>
            </div>
        `;

        this.showModal(scheme.name, content);

        const detailsApplyBtn = document.getElementById('btnDetailsModalApply');
        if (detailsApplyBtn) {
            detailsApplyBtn.addEventListener('click', (e) => {
                const sId = e.currentTarget.getAttribute('data-scheme-id');
                const genericModal = document.getElementById('modalOverlay');
                if (genericModal) genericModal.classList.remove('show');
                this.openLoanApplicationFlow(sId);
            });
        }
    },

    downloadProcessGuide(scheme, appData) {
        const text = `
================================================================================
UDYAM MITRA — HYPER-LOCAL BUSINESS DECISION SUPPORT PLATFORM
OFFICIAL LOAN APPLICATION GUIDE
================================================================================

SCHEME NAME: ${scheme.name}
CATEGORY: ${scheme.categoryLabel}
FUNDING LIMIT: ${scheme.amountLabel}
INTEREST RATE: ${scheme.interestRate}
REPAYMENT TENOR: ${scheme.repayment}
COLLATERAL TERMS: ${scheme.collateral}

--------------------------------------------------------------------------------
REQUIRED DOCUMENTS CHECKLIST
--------------------------------------------------------------------------------
${appData.documents.map((d, i) => `${i + 1}. ${d.name} — ${d.desc}`).join('\n')}

--------------------------------------------------------------------------------
STEP-BY-STEP APPLICATION PROCESS
--------------------------------------------------------------------------------
${appData.applicationSteps.map((s, i) => `Step ${i + 1}: ${s}`).join('\n')}

--------------------------------------------------------------------------------
IMPORTANT ELIGIBILITY & LENDER NOTES
--------------------------------------------------------------------------------
- ${appData.importantNotes || 'Verify final requirements with your home bank branch.'}

--------------------------------------------------------------------------------
OFFICIAL APPLICATION PORTAL
--------------------------------------------------------------------------------
Official Link: ${appData.officialApplicationUrl || scheme.officialUrl}

================================================================================
DISCLAIMER:
UdyamMitra provides informational guidance. Final eligibility, documentation
requirements, loan approval, and terms are determined by the relevant
government authority, bank, or lender.
================================================================================
`.trim();

        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${scheme.id}_Application_Guide.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    },

    showModal(title, htmlContent) {
        const modalOverlay = document.getElementById('modalOverlay');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');

        if (modalOverlay && modalTitle && modalBody) {
            modalTitle.innerText = title;
            modalBody.innerHTML = htmlContent;
            modalOverlay.classList.add('show');
        }
    },

    showVoiceModal() {
        this.showModal('Voice Business Guide', `
            <div style="text-align: center; padding: 1rem 0;">
                <div class="voice-anim-circle">🎙️</div>
                <p style="font-weight: 700; font-size: 1.1rem; color: #1F2937; margin-bottom: 0.5rem;">Listening in Hindi / Punjabi / English...</p>
                <p style="font-size: 0.9rem; color: #6B7280; margin-bottom: 1.5rem;">Ask: "Mera budget ₹2 Lakh hai, kya yeh business sahi hai?"</p>
                <div style="background-color: #E8F5F1; padding: 1rem; border-radius: 8px; font-size: 0.9rem; color: #0F5A47; text-align: left;">
                    <strong>AI Voice Response:</strong> "Haan, aapke Ludhiana district ke dairy market gap ke anusar, ₹1.5 Lakh initial capital se aap sidhe 40 households tak milk delivery shuru kar sakte hain."
                </div>
            </div>
        `);
    }
};

// Initialize Application when DOM ready
document.addEventListener('DOMContentLoaded', () => {
    UI.init();
});
