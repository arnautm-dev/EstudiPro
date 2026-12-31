(function () {
    "use strict";

    const STORAGE_KEY = "estudipro.language.v1";
    const translations = {
        ca: {
            "nav.home": "Inici",
            "nav.about": "Sobre EstudiPro",
            "nav.help": "Ajuda",
            "nav.tools": "Eines",
            "nav.colorPicker": "Selector de colors",
            "nav.dashboard": "Dashboard",
            "nav.unitConverter": "Conversor d'unitats",
            "nav.fileConverter": "Conversor de fitxers",
            "nav.periodicTable": "Taula periòdica",
            "app.subtitle": "Temporitzador d'estudi minimalista i molt senzill d'utilitzar",
            "timer.methodLabel": "Què estudies?",
            "timer.methodPlaceholder": "Ex: examen mates, deures història, etc.",
            "timer.durationLabel": "Duració de la sessió",
            "timer.start": "Iniciar",
            "timer.stop": "Aturar",
            "timer.noSession": "Sense sessió",
            "timer.session": "Sessió",
            "timer.overlayHint": "Toca la pantalla per mostrar controls",
            "history.title": "Historial d'estudi",
            "history.export": "Exporta CSV",
            "history.empty": "Sense registres",
            "history.leftDuringSession": "Sortida durant sessió",
            "history.continuousSession": "Sessió contínua",
            "history.clear": "Neteja historial",
            "history.clearConfirmation": "Netejar historial?",
            "history.noData": "Sense dades per exportar",
            "settings.title": "Configuració",
            "settings.background": "Fons (degradat)",
            "settings.font": "Tipus de font",
            "settings.save": "Desa configuracions",
            "settings.actions": "Accions",
            "settings.saved": "Estil guardat localment",
            "language.label": "Idioma",
            "auth.checking": "Comprovant la sessió...",
            "auth.title": "Benvingut/da a EstudiPro",
            "auth.description": "Inicia sessió per accedir al teu compte o utilitza EstudiPro sense iniciar-la.",
            "auth.login": "Continua amb AuthIdenta",
            "auth.signIn": "Inicia sessió",
            "auth.continueWithoutSigningIn": "Continua sense iniciar sessió",
            "auth.retry": "Torna-ho a provar",
            "auth.logout": "Tanca la sessió",
            "auth.account": "El meu compte",
            "auth.accountLink": "Obre el teu compte a AuthIdenta",
            "auth.close": "Tanca",
            "auth.fullName": "Nom complet",
            "auth.username": "Nom d'usuari",
            "auth.email": "Correu electrònic",
            "auth.notProvided": "No proporcionat",
            "auth.provider": "L'autenticació es gestiona mitjançant AuthIdenta.",
            "auth.error": "No s'ha pogut iniciar la sessió amb AuthIdenta. Torna-ho a provar.",
            "auth.cancelled": "Has cancel·lat l'autorització.",
            "auth.security": "La verificació de seguretat ha fallat. Torna-ho a provar.",
            "auth.accountOrSignIn": "Inicia sessió o obre el teu compte",
            "about.pageTitle": "Informació | EstudiPro",
            "about.subtitle": "Temporitzador d'estudi minimalista i molt senzill d'utilitzar",
            "about.logoAlt": "Logotip a color d'EstudiPro",
            "about.introHeading": "Què és EstudiPro?",
            "about.intro1": "EstudiPro és una plataforma en línia pensada per a persones que volen aprendre, organitzar i millorar els seus hàbits d'estudi d'una manera senzilla.",
            "about.intro2": "La filosofia d'EstudiPro combina tres pilars principals: organització, productivitat i aprenentatge continuat. L'objectiu no és només oferir eines per estudiar millor, sinó també proporcionar un entorn digital que ajudi a mantenir la constància i l'ordre.",
            "about.intro3": "Entre les seves funcionalitats principals, destaca el temporitzador d'estudi, que permet fixar un objectiu de temps d'estudi o treball. D'aquesta manera, l'usuari pot concentrar-se millor i evitar la desconcentració. També incorpora una secció d'historial, que mostra el temps dedicat, la regularitat i l'evolució dels hàbits al llarg dels dies o setmanes.",
            "about.intro4": "Un altre aspecte important és la possibilitat de personalitzar l'experiència: des de triar estils visuals i colors, fins a establir objectius concrets d'aprenentatge. EstudiPro vol que cada estudiant pugui sentir que l'eina s'adapta al seu propi ritme i manera de treballar.",
            "about.faqHeading": "Preguntes freqüents",
            "about.faq1Question": "És gratuït?",
            "about.faq1Answer": "Actualment, EstudiPro es pot utilitzar de forma gratuïta. En el futur podria tenir opcions avançades amb subscripció.",
            "about.faq2Question": "Necessito registrar-me per utilitzar EstudiPro?",
            "about.faq2Answer": "Per utilitzar el temporitzador d'estudi, inicia sessió amb AuthIdenta. El teu historial d'estudi continua desat localment en aquest navegador.",
            "about.faq3Question": "Quins dispositius són compatibles?",
            "about.faq3Answer": "Funciona des de qualsevol navegador web, tant a ordinadors com a mòbils o tauletes.",
            "about.faq4Question": "Quines eines inclou?",
            "about.faq4Answer": "Un temporitzador d'estudi, estadístiques i opcions de personalització estètica. També inclou un selector de color, conversor d'unitats i fitxers i accés directe a un dashboard.",
            "about.faq5Question": "EstudiPro només serveix per a estudiants?",
            "about.faq5Answer": "No. També és útil per a professionals, opositors, freelancers o qualsevol persona que vulgui organitzar millor el seu temps.",
            "about.faq6Question": "Es pot personalitzar l'aparença?",
            "about.faq6Answer": "Sí. Pots triar estils visuals, colors i fonts perquè l'aplicació s'adapti al teu gust.",
            "about.faq7Question": "Quins idiomes té disponibles?",
            "about.faq7Answer": "Inicialment està disponible en català i anglès, però s'està treballant per ampliar més idiomes com el castellà.",
            "about.faq8Question": "Què diferencia EstudiPro d'altres aplicacions?",
            "about.faq8Answer": "La seva combinació de simplicitat, eines bàsiques però efectives i una orientació clara a l'aprenentatge constant.",
            "about.versionsHeading": "Versions",
            "about.versionsBeforeLink": "Pots veure el control de versions i el codi font",
            "about.link": "aquí",
            "about.contactHeading": "Contacte",
            "about.contactBeforeLink": "Per a més informació, dubtes o suggeriments podeu contactar amb",
            "about.contactAfterLink": "Gràcies.",
            "help.pageTitle": "Ajuda | EstudiPro",
            "help.configureHeading": "Com configurar EstudiPro per primer cop",
            "help.configureIntro": "EstudiPro és molt fàcil de configurar. Si mai abans no has accedit a EstudiPro, ara t'ensenyem com configurar-ne l'estil:",
            "help.configureStep1": "A la pantalla principal, accedeix al botó de configuració.",
            "help.configureStep2": "A l'apartat de fons, hi ha dos selectors de color: el primer és per seleccionar l'inici del degradat i el segon, el final. Selecciona els colors que més t'agradin o deixa'ls com estan per defecte (#FAFAFA).",
            "help.configureStep3": "Desplega l'apartat de fonts i selecciona la que prefereixis. La que ve per defecte és Montserrat, ja que és una font agradable a la vista i fàcil de llegir.",
            "help.configureStep4": "Ara ja pots desar les configuracions i cada vegada que entris a EstudiPro veuràs aquests estils.",
            "help.useHeading": "Com utilitzar EstudiPro?",
            "help.useIntro": "Per començar a utilitzar EstudiPro, escriu a l'entrada de text què faràs durant el temps de treball. Selecciona un dels temps predeterminats o tria tu mateix el temps amb el selector de números. Fes clic a Iniciar i ja pots començar a treballar.",
            "help.useOvertime": "Quan s'acabi el temps, el comptador començarà a comptar amb un + al davant, indicant el temps que portes de més respecte al que t'havies proposat. L'historial mostra el temps total. Pots descarregar-lo fent clic a «Exporta CSV».",
            "help.homeHeading": "Com torno a l'inici?",
            "help.homeText": "Si vols tornar a la pàgina inicial d'EstudiPro (on hi ha el cronòmetre, l'historial i la configuració), només has de fer clic al títol del web.",
            "help.screenHeading": "Què he de fer si trobo algun error d'adaptació de la pantalla?",
            "help.screenBeforeEmail": "Si trobes algun error d'adaptació de la pantalla en pantalles petites —per exemple, si alguna part no es mostra o no es veu com hauria—, envia'ns un correu a",
            "help.screenAfterEmail": "En aquest correu, inclou una breu descripció del problema, algunes captures de pantalla o fotografies i les teves dades de contacte. Intentarem solucionar-ho al més aviat possible i t'informarem quan estigui resolt.",
            "help.buttonHeading": "El botó no fa res quan hi faig clic",
            "help.buttonBeforeEmail": "Si algun botó no funciona, pot ser per un error intern o del dispositiu o navegador. Primer, prova de refrescar la pàgina o reiniciar el dispositiu. Si encara no funciona, envia'ns un correu electrònic a",
            "help.buttonAfterEmail": "explicant-nos el problema. Mirarem si l'error és nostre o del dispositiu o navegador.",
            "tool.colorPicker.title": "Selector de colors",
            "tool.colorPicker.pageTitle": "Selector de colors | EstudiPro",
            "tool.colorPicker.color": "Color",
            "tool.colorPicker.copyHex": "Copia HEX",
            "tool.colorPicker.copyRgb": "Copia RGB"
        },
        en: {
            "nav.home": "Home",
            "nav.about": "About EstudiPro",
            "nav.help": "Help",
            "nav.tools": "Tools",
            "nav.colorPicker": "Color picker",
            "nav.dashboard": "Dashboard",
            "nav.unitConverter": "Unit converter",
            "nav.fileConverter": "File converter",
            "nav.periodicTable": "Periodic table",
            "app.subtitle": "Minimalistic and very easy to use study timer",
            "timer.methodLabel": "What are you working on?",
            "timer.methodPlaceholder": "E.g. maths exam, history homework...",
            "timer.durationLabel": "Session duration",
            "timer.start": "Start",
            "timer.stop": "Stop",
            "timer.noSession": "No session",
            "timer.session": "Session",
            "timer.overlayHint": "Tap the screen to show controls",
            "history.title": "Study history",
            "history.export": "Export CSV",
            "history.empty": "No sessions",
            "history.leftDuringSession": "Left during session",
            "history.continuousSession": "Continuous session",
            "history.clear": "Clear history",
            "history.clearConfirmation": "Clear history?",
            "history.noData": "No data to export",
            "settings.title": "Settings",
            "settings.background": "Background (gradient)",
            "settings.font": "Font family",
            "settings.save": "Save settings",
            "settings.actions": "Actions",
            "settings.saved": "Style saved locally",
            "language.label": "Language",
            "auth.checking": "Checking your session...",
            "auth.title": "Welcome to EstudiPro",
            "auth.description": "Sign in to access your account, or use EstudiPro without signing in.",
            "auth.login": "Continue with AuthIdenta",
            "auth.signIn": "Sign in",
            "auth.continueWithoutSigningIn": "Continue without signing in",
            "auth.retry": "Try again",
            "auth.logout": "Sign out",
            "auth.account": "My account",
            "auth.accountLink": "Open your account at AuthIdenta",
            "auth.close": "Close",
            "auth.fullName": "Full name",
            "auth.username": "Username",
            "auth.email": "Email",
            "auth.notProvided": "Not provided",
            "auth.provider": "Authentication is handled by AuthIdenta.",
            "auth.error": "Could not sign in with AuthIdenta. Please try again.",
            "auth.cancelled": "Authorization was cancelled.",
            "auth.security": "The security check failed. Please try again.",
            "auth.accountOrSignIn": "Sign in or open your account",
            "about.pageTitle": "About Us | EstudiPro",
            "about.subtitle": "Minimalistic and very easy to use study timer",
            "about.logoAlt": "EstudiPro color logo",
            "about.introHeading": "What is EstudiPro?",
            "about.intro1": "EstudiPro is an online platform designed for people who want to learn, organize and improve their study habits in a simple way.",
            "about.intro2": "EstudiPro's philosophy combines three main pillars: organization, productivity and continuous learning. The goal is not only to offer tools to study better, but also to provide a digital environment that helps maintain consistency and order.",
            "about.intro3": "Among its main features, the study timer stands out, which allows you to set a study or work time goal. In this way, the user can concentrate better and avoid distraction. It also incorporates a history section, which shows the time spent, the regularity and the evolution of habits over the days or weeks.",
            "about.intro4": "Another important aspect is the possibility of customizing the experience: from choosing visual styles and colors, to establishing specific learning goals. EstudiPro wants each student to feel that the tool adapts to their own pace and way of working.",
            "about.faqHeading": "FAQs",
            "about.faq1Question": "Is it free?",
            "about.faq1Answer": "Currently, EstudiPro can be used for free. In the future, it may have advanced options with a subscription.",
            "about.faq2Question": "Do I need to register to use EstudiPro?",
            "about.faq2Answer": "Sign in with AuthIdenta to use the study timer. Your study history continues to be stored locally in this browser.",
            "about.faq3Question": "Which devices are compatible?",
            "about.faq3Answer": "It works in any web browser, on computers, mobile phones and tablets.",
            "about.faq4Question": "What tools does it include?",
            "about.faq4Answer": "A study timer, statistics and appearance customization options. It also includes a color picker, unit and file converters, and direct access to a dashboard.",
            "about.faq5Question": "Is EstudiPro only for students?",
            "about.faq5Answer": "No. It is also useful for professionals, candidates, freelancers or anyone who wants to organize their time better.",
            "about.faq6Question": "Can the appearance be customized?",
            "about.faq6Answer": "Yes. You can choose visual styles, colors and fonts so that the application suits your taste.",
            "about.faq7Question": "Which languages are available?",
            "about.faq7Answer": "It is currently available in Catalan and English, and work is underway to add more languages such as Spanish.",
            "about.faq8Question": "What makes EstudiPro different from other applications?",
            "about.faq8Answer": "Its combination of simplicity, basic but effective tools and a clear focus on continuous learning.",
            "about.versionsHeading": "Versions",
            "about.versionsBeforeLink": "You can view the version history and source code",
            "about.link": "here",
            "about.contactHeading": "Contact",
            "about.contactBeforeLink": "For more information, questions or suggestions, contact",
            "about.contactAfterLink": "Thank you.",
            "help.pageTitle": "Help | EstudiPro",
            "help.configureHeading": "How to configure EstudiPro for the first time",
            "help.configureIntro": "EstudiPro is very easy to configure. If you have never used EstudiPro before, here is how to configure its style:",
            "help.configureStep1": "On the main screen, open the settings button.",
            "help.configureStep2": "In the background section, there are two color selectors: the first sets the start of the gradient and the second sets its end. Choose the colors you like or leave the defaults (#FAFAFA).",
            "help.configureStep3": "Expand the font section and select the one you prefer. The default is Montserrat, a font that is easy on the eyes and easy to read.",
            "help.configureStep4": "Now save the settings. You will see these styles every time you open EstudiPro.",
            "help.useHeading": "How do I use EstudiPro?",
            "help.useIntro": "To get started, type what you will be working on in the text field. Choose one of the preset durations or enter your own. Click Start and begin working.",
            "help.useOvertime": "When the time is up, the counter continues with a + in front to show how long you have gone over your goal. The history shows the total time. You can download it by clicking “Export CSV”.",
            "help.homeHeading": "How do I get back to the home page?",
            "help.homeText": "To return to the EstudiPro home page (with the timer, history and settings), click the website title.",
            "help.screenHeading": "What should I do if the page does not fit my screen?",
            "help.screenBeforeEmail": "If you find a display issue on a smaller screen —for example, if something is missing or looks wrong—, email us at",
            "help.screenAfterEmail": "Include a brief description of the problem, screenshots or photos, and your contact details. We will try to fix it as soon as possible and let you know when it is resolved.",
            "help.buttonHeading": "The button does nothing when I click it",
            "help.buttonBeforeEmail": "If a button does not work, it may be an internal error or an issue with your device or browser. First, try refreshing the page or restarting your device. If it still does not work, email us at",
            "help.buttonAfterEmail": "with details of the problem. We will check whether the issue is on our end or with your device or browser.",
            "tool.colorPicker.title": "Color Picker",
            "tool.colorPicker.pageTitle": "Color Picker | EstudiPro",
            "tool.colorPicker.color": "Color",
            "tool.colorPicker.copyHex": "Copy HEX",
            "tool.colorPicker.copyRgb": "Copy RGB"
        }
    };
    const localizedPaths = {
        ca: {
            about: "/about.html",
            help: "/help.html",
            colorPicker: "/eines/color-picker/",
            unitConverter: "/eines/unit-conversor/"
        },
        en: {
            about: "/about.html",
            help: "/help.html",
            colorPicker: "/eines/color-picker/",
            unitConverter: "/eines/unit-conversor/"
        }
    };

    function storedLanguage() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === "ca" || saved === "en") return saved;
        if (window.location.pathname === "/auth/callback" &&
            sessionStorage.getItem("estudipro.oauth.returnPath") === "/EN/") {
            return "en";
        }
        return /^\/en(?:\/|$)/i.test(window.location.pathname) ? "en" : "ca";
    }

    let language = new URLSearchParams(window.location.search).get("lang");
    if (language !== "ca" && language !== "en") language = storedLanguage();
    localStorage.setItem(STORAGE_KEY, language);

    function translate(key) {
        return translations[language][key] || translations.ca[key] || key;
    }

    function applyLanguage() {
        document.documentElement.lang = language;
        document.querySelectorAll("[data-i18n]").forEach(element => {
            element.textContent = translate(element.dataset.i18n);
        });
        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
            element.placeholder = translate(element.dataset.i18nPlaceholder);
        });
        document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
            element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel));
        });
        document.querySelectorAll("[data-i18n-title]").forEach(element => {
            element.title = translate(element.dataset.i18nTitle);
        });
        document.querySelectorAll("[data-i18n-alt]").forEach(element => {
            element.alt = translate(element.dataset.i18nAlt);
        });
        document.querySelectorAll("[data-language-href]").forEach(element => {
            element.href = localizedPaths[language][element.dataset.languageHref];
        });

        const selector = document.getElementById("languageSelect");
        if (selector) selector.value = language;
        window.dispatchEvent(new CustomEvent("estudipro-language-changed", {
            detail: { language }
        }));
    }

    window.EstudiProI18n = {
        getLanguage: () => language,
        translate,
        applyLanguage
    };

    const selector = document.getElementById("languageSelect");
    if (selector) {
        selector.addEventListener("change", () => {
            language = selector.value === "en" ? "en" : "ca";
            localStorage.setItem(STORAGE_KEY, language);
            applyLanguage();
        });
    }
    applyLanguage();
    if (window.location.search) {
        const url = new URL(window.location.href);
        url.searchParams.delete("lang");
        history.replaceState({}, "", url.pathname + url.search + url.hash);
    }
})();
