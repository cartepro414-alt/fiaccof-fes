/* ==========================================================================
   FIACCOF · Fès — V6 "Ivory Crystal Atelier" (Automotive LED Signature)
   Defaults: Arabic (RTL) + Light Ivory Theme (persisted in localStorage)
   19 Grounded Moroccan Comptable Agréé Services (Law 127-12 / 53-19)
   Quick Service Guide · Optional Binder Prep Hints · Live Casablanca Chronometer
   IntersectionObserver Off-Screen Motion Pause · Unified Physical Lighting
   ========================================================================== */

(() => {
  'use strict';

  const CONFIG = {
    WHATSAPP_NUMBER: '212661412204',
    PHONE_DISPLAY: '+212 5 35 73 33 11',
    EMAIL: 'fiaccof@gmail.com',
    MAPS_URL: 'https://maps.app.goo.gl/uEBXHfBbhiXw5vwK6',
    CANONICAL_URL: 'https://cartepro414-alt.github.io/fiaccof-fes/',
    DEFAULT_LANG: 'ar',
    DEFAULT_THEME: 'light',
    TIMEZONE: 'Africa/Casablanca',
    // Publication gate: set false if OPCA logo usage authorization is not yet confirmed
    SHOW_OPCA_BADGE: true,
    STORAGE_LANG: 'fiaccof_v5_lang',
    STORAGE_THEME: 'fiaccof_v12_theme'
  };

  /* ------------------------------------------------------------------------
     1. TRILINGUAL UI DICTIONARY (Strict single-language separation)
     ------------------------------------------------------------------------ */
  const I18N = {
    ar: {
      page_title: 'FIACCOF · فاس — السيد القريشي ميلود | محاسب معتمد من طرف الدولة',
      brand_chip: 'FIACCOF · فاس',
      city: 'فاس',
      owner_name: 'السيد القريشي ميلود',
      owner_title: 'محاسب معتمد من طرف الدولة',
      opca_kicker: 'الاعتماد المهني',
      opca_caption: 'المنظمة المهنية للمحاسبين المعتمدين',
      opca_law: 'ممارسة منظمة وفق القانون رقم ⁦127-12⁩ المعدل بالقانون ⁦53-19⁩',
      descriptor: 'مكتب المحاسبة والاستشارة الجبائية وتأسيس الشركات',
      portrait_alt: 'صورة السيد القريشي ميلود — عرض الصورة كاملة',
      opca_verify: 'رقم القيد 441 · تحقق من السجل الرسمي',
      opca_registration_label: 'رقم القيد',
      opca_registration_verify: 'تحقق من السجل الرسمي',
      act_review: 'تقييم على Google',
      reminder_title: 'ذكّرني بالاتصال بالمكتب',
      reminder_label: 'اليوم والساعة (بتوقيت جهازك)',
      reminder_save: 'إضافة تذكير إلى التقويم',
      reminder_note: 'تذكير شخصي فقط؛ ليس حجزاً للموعد. افتح الملف وأكّد حفظه في التقويم.',
      reminder_invalid: 'اختر وقتاً مستقبلياً.',
      reminder_ready: 'تم إعداد التذكير. افتح الملف وأكّد إضافته للتقويم.',
      reminder_event: 'الاتصال بمكتب FIACCOF',

      act_call: 'اتصال',
      act_whatsapp: 'واتساب',
      act_email: 'بريد إلكتروني',
      act_directions: 'الموقع',
      act_save: 'إضافة جهة اتصال',

      dock_call: 'اتصال',
      dock_whatsapp: 'واتساب',
      dock_email: 'بريد',
      dock_directions: 'الموقع',
      dock_save: 'إضافة',

      consult_title: 'طلب موعد أو استشارة',
      consult_lead: 'اختر حاجتك في خطوة واحدة ليظهر لك خيار التواصل المباشر برسالة جاهزة.',
      consult_step1_label: 'اختر حاجتك',
      consult_step2_label: 'التواصل المباشر',
      need_consult: 'أريد استشارة',
      need_appt: 'أريد موعداً',
      need_company: 'أريد تأسيس شركة',
      need_acc_tax: 'أحتاج إلى مساعدة في المحاسبة أو الضرائب',
      need_unsure: 'لست متأكداً من الخدمة المناسبة — ساعدني في الاختيار',

      guide_title: 'المُرشِد المحاسبي السريع',
      guide_sub: 'أجب عن سؤالين بسيطين لاقتراح الخدمة الأنسب من خدمات المكتب:',
      guide_q1: '1. وضعيتك الحالية:',
      guide_p_company: 'مقاولة قائمة',
      guide_p_founder: 'مشروع في طور التأسيس',
      guide_p_individual: 'فرد أو مهنة حرة',
      guide_q2: '2. أولويتك الآن:',
      guide_pr_acc: 'تنظيم الحسابات والأجور',
      guide_pr_tax: 'التصريحات والضرائب',
      guide_pr_form: 'إنشاء شركة والإجراءات',
      guide_rec_label: 'الخدمات المقترحة لك (اضغط لاختيارها):',

      selected_service_prefix: 'الخدمة المختارة:',
      selected_domain_prefix: 'المجال المختار:',
      opt_name_label: 'الاسم (اختياري)',
      opt_name_ph: 'مثال: السيد بنعلي',
      opt_date_label: 'اليوم أو التوقيت المفضل (اختياري)',
      opt_date_ph: 'مثال: صباح الغد أو هذا الأسبوع',
      msg_editable_label: 'رسالتك الجاهزة (يمكنك تعديلها قبل الإرسال)',
      appt_honesty: 'يتم تأكيد الموعد النهائي بعد موافقة المكتب. لا تُجمع أي وثائق أو بيانات حساسة داخل هذه الصفحة.',
      btn_send_wa: 'فتح الرسالة في واتساب',
      btn_call_direct: 'الاتصال المباشر بالمكتب',

      domains_title: 'مجالات التدخل والخدمات',
      domains_lead: 'اضغط على أي ملف لفتحه واستعراض الخدمات وطلب استشارة مباشرة حولها.',
      srv_compta_title: 'المحاسبة والتسيير',
      srv_compta_count: '6 خدمات',
      srv_fiscal_title: 'الاستشارة الجبائية',
      srv_fiscal_count: '7 خدمات',
      srv_const_title: 'تأسيس الشركات والمواكبة',
      srv_const_count: '6 خدمات',
      btn_service_ask: 'طلب استشارة',
      btn_show_more: 'عرض المزيد',
      btn_show_less: 'عرض أقل',
      prep_hint_summary: 'نصيحة اختيارية: ماذا يُفضّل تجهيزه قبل الاستشارة؟',
      cta_consult_domain: 'طلب استشارة في هذا المجال',

      avail_title: 'توفر المكتب والاتصال المباشر',
      status_open: 'مفتوح الآن',
      status_closed: 'مغلق الآن',
      summary_open_until: 'المكتب مفتوح الآن حتى {time} (متبقٍ {rem})',
      summary_closed_next: 'المكتب مغلق الآن — يفتح {next}',
      rem_hours_mins: '{h} س و{m} د',
      rem_mins_only: '{m} دقيقة',
      next_today_9: 'اليوم على الساعة 09:00',
      next_tomorrow_9: 'غداً على الساعة 09:00',
      next_monday_9: 'الإثنين على الساعة 09:00',
      hours_show_all: 'عرض أوقات العمل الكاملة',
      hours_hide_all: 'إخفاء أوقات العمل',
      hours_mon_fri: 'الإثنين – الجمعة',
      hours_sat: 'السبت',
      hours_sun: 'الأحد',
      hours_closed: 'مغلق',
      hours_tz_note: 'حسب التوقيت الرسمي للمغرب (فاس) — باستثناء العطل الرسمية.',
      info_phone_label: 'الهاتف الثابت للمكتب',
      office_contacts_title: 'بيانات الاتصال',
      info_mobile_office: 'الهاتف المحمول للمكتب',
      info_mobile_personal: 'الهاتف الشخصي',
      info_email_office: 'البريد الرسمي للمكتب',
      info_email_personal: 'البريد الشخصي',
      info_email_other: 'بريد المكتب الإضافي',
      info_phone_tap: 'اضغط للاتصال الفوري · فاس',

      nfc_kicker: 'بطاقة الأعمال الرقمية',
      nfc_desc: 'بطاقة NFC لا تلامسية للتواصل الفوري بلمسة واحدة',
      nfc_flip_back: 'عرض الوجه الخلفي',
      nfc_flip_front: 'عرض الوجه الأمامي',
      nfc_discover: 'معاينة الوجهين معاً',
      nfc_front_tag: 'NFC · لا تلامسية',
      nfc_drag_hint: 'اسحب لتدوير البطاقة · اضغط لقلبها',
      nfc_modal_title: 'بطاقة الأعمال الرقمية — الوجهان الأمامي والخلفي',
      nfc_modal_sub: 'تصميم رقمي تفاعلي بمقاس بطاقة الأعمال القياسي CR80.',
      nfc_recto_label: 'الوجه الأمامي',
      nfc_verso_label: 'الوجه الخلفي',
      nfc_zoom_face: 'تكبير الوجه الحالي',
      nfc_modal_zoom_hint: 'اضغط على أي وجه لتكبيره بدقة عالية ومعاينة التفاصيل ورمز QR بوضوح.',
      nfc_tap_zoom: 'اضغط للتكبير ⤢',

      review_title: 'رأيك يهمنا ويدعم جودة خدماتنا',
      review_desc: 'شارك تجربتك مع مكتب FIACCOF عبر صفحتنا الرسمية على خرائط Google.',
      review_cta: 'اترك تقييماً عبر خرائط Google',

      footer_line: 'FIACCOF · فاس — السيد القريشي ميلود',

      toast_shared: 'تم نسخ رابط البطاقة الرقمية بنجاح.',
      toast_vcard: 'جاري تحميل بطاقة الاتصال FIACCOF.vcf...',
      aria_lang_nav: 'اختيار اللغة',
      aria_theme: 'تبديل الوضع الفاتح أو الداكن',
      aria_share: 'مشاركة البطاقة الرقمية',
      aria_actions: 'إجراءات التواصل السريع',
      aria_dock: 'اختصارات التواصل السريع',
      aria_close: 'إغلاق',
      aria_theme_title: 'تبديل المظهر',
      aria_share_title: 'مشاركة',
      aria_need_group: 'اختيار الحاجة',
      aria_binders_tablist: 'مجالات التدخل',
      aria_collapse_form: 'طي النموذج',
      aria_clear_service: 'إلغاء تحديد الخدمة',
      aria_nfc_role: 'بطاقة تفاعلية ثلاثية الأبعاد',
      aria_nfc_stage: 'بطاقة NFC ثلاثية الأبعاد — اسحب للتدوير أو اضغط للقلب',
      aria_zoom_scale: 'مستوى التكبير',
      aria_share_url: 'رابط البطاقة الرقمية',
      nfc_recto_alt: 'FIACCOF CONNECT — الوجه الأمامي',
      nfc_verso_alt: 'FIACCOF CONNECT — الوجه الخلفي ورمز QR',
      nfc_qr_large: 'رمز QR كبير',
      nfc_qr_alt: 'رمز QR الرسمي لبطاقة FIACCOF الرقمية',
      nfc_qr_caption: 'امسح الرمز للوصول المباشر إلى البطاقة الرقمية الرسمية لـ FIACCOF · فاس',
      clock_fallback_status: 'أوقات العمل',
      clock_fallback_summary: 'يُرجى الاطلاع على أوقات العمل الرسمية بتوقيت المغرب (فاس) أدناه.',
      share_fallback_title: 'مشاركة رابط البطاقة الرقمية',
      share_fallback_sub: 'تعذّر النسخ التلقائي في هذا المتصفح. يمكنك تحديد الرابط أدناه ونسخه يدوياً:',
      share_fallback_select: 'تحديد الرابط',
      toast_share_selected: 'تم تحديد الرابط — اضغط نسخ للمشاركة.',

      wa_greeting: 'السلام عليكم السيد القريشي ميلود،',
      wa_needs: {
        consultation: 'أرغب في الحصول على استشارة مهنية لدى مكتب FIACCOF بفاس.',
        appointment: 'أرغب في طلب موعد لدى مكتب FIACCOF بفاس.',
        company: 'أرغب في الاستفسار حول تأسيس شركة ومواكبة الإجراءات الإدارية.',
        accounting_tax: 'أحتاج إلى مساعدة في المحاسبة أو التصريحات الضريبية.',
        unsure: 'أرغب في التوجيه الأولي لاختيار الخدمة المناسبة لوضعيتي.'
      },
      wa_service_line: 'بخصوص خدمة: {service}.',
      wa_domain_line: 'بخصوص مجال: {domain}.',
      wa_name_line: 'الاسم: {name}.',
      wa_date_line: 'التوقيت المقترح: {date}.',
      wa_closing: 'شكراً لكم.'
    },

    fr: {
      page_title: 'FIACCOF · Fès — MR EL KORAICHI MILOUD | Comptable agréé par l’État',
      brand_chip: 'FIACCOF · FÈS',
      city: 'Fès',
      owner_name: 'MR EL KORAICHI MILOUD',
      owner_title: 'Comptable agréé par l’État',
      opca_kicker: 'Agrément professionnel',
      opca_caption: 'Organisation Professionnelle des Comptables Agréés',
      opca_law: 'Exercice réglementé conformément à la loi n° 127-12 modifiée par la loi 53-19',
      descriptor: 'Cabinet de comptabilité, conseil fiscal et constitution de sociétés',
      portrait_alt: 'Portrait de MR EL KORAICHI MILOUD — afficher la photo entière',
      opca_verify: 'N° d’inscription 441 · Vérifier au registre officiel',
      opca_registration_label: 'N° d’inscription',
      opca_registration_verify: 'Vérifier au registre officiel',
      act_review: 'Avis Google',
      reminder_title: 'Me rappeler d’appeler le cabinet',
      reminder_label: 'Jour et heure (heure de votre appareil)',
      reminder_save: 'Ajouter un rappel au calendrier',
      reminder_note: 'Rappel personnel, pas une réservation. Ouvrez le fichier et confirmez son ajout au calendrier.',
      reminder_invalid: 'Choisissez une date et une heure futures.',
      reminder_ready: 'Rappel préparé. Ouvrez le fichier et confirmez son ajout au calendrier.',
      reminder_event: 'Appeler le cabinet FIACCOF',

      act_call: 'Appeler',
      act_whatsapp: 'WhatsApp',
      act_email: 'E-mail',
      act_directions: 'Itinéraire',
      act_save: 'Ajouter un contact',

      dock_call: 'Appeler',
      dock_whatsapp: 'WhatsApp',
      dock_email: 'E-mail',
      dock_directions: 'Itinéraire',
      dock_save: 'Ajouter',

      consult_title: 'Demander un rendez-vous ou un conseil',
      consult_lead: 'Sélectionnez votre besoin en un geste pour afficher le contact direct avec un message prêt à envoyer.',
      consult_step1_label: 'Choisissez votre besoin',
      consult_step2_label: 'Contact direct',
      need_consult: 'Je souhaite un conseil',
      need_appt: 'Je souhaite un rendez-vous',
      need_company: 'Je veux créer une société',
      need_acc_tax: 'Aide en comptabilité ou fiscalité',
      need_unsure: 'Je ne suis pas sûr du service adapté — aidez-moi à choisir',

      guide_title: 'Guide rapide de sélection',
      guide_sub: 'Répondez à deux questions simples pour identifier le service adapté :',
      guide_q1: '1. Votre situation actuelle :',
      guide_p_company: 'Entreprise existante',
      guide_p_founder: 'Projet en création',
      guide_p_individual: 'Particulier ou profession libérale',
      guide_q2: '2. Votre priorité immédiate :',
      guide_pr_acc: 'Comptabilité & paie',
      guide_pr_tax: 'Déclarations & fiscalité',
      guide_pr_form: 'Création de société & formalités',
      guide_rec_label: 'Services suggérés (touchez pour sélectionner) :',

      selected_service_prefix: 'Service sélectionné :',
      selected_domain_prefix: 'Domaine sélectionné :',
      opt_name_label: 'Votre nom (optionnel)',
      opt_name_ph: 'Ex. M. Benali',
      opt_date_label: 'Jour ou créneau souhaité (optionnel)',
      opt_date_ph: 'Ex. Demain matin ou cette semaine',
      msg_editable_label: 'Votre message prêt (modifiable avant envoi)',
      appt_honesty: 'Le rendez-vous définitif est confirmé après validation du cabinet. Aucun document ni donnée sensible n’est collecté sur cette page.',
      btn_send_wa: 'Ouvrir le message dans WhatsApp',
      btn_call_direct: 'Appeler directement le cabinet',

      domains_title: 'Domaines d’intervention & services',
      domains_lead: 'Touchez un dossier pour l’ouvrir, consulter les services et demander conseil directement.',
      srv_compta_title: 'Comptabilité & Gestion',
      srv_compta_count: '6 services',
      srv_fiscal_title: 'Conseil fiscal',
      srv_fiscal_count: '7 services',
      srv_const_title: 'Constitution & Accompagnement',
      srv_const_count: '6 services',
      btn_service_ask: 'Demander conseil',
      btn_show_more: 'Afficher plus',
      btn_show_less: 'Afficher moins',
      prep_hint_summary: 'Conseil optionnel : quels éléments préparer avant votre échange ?',
      cta_consult_domain: 'Demander conseil dans ce domaine',

      avail_title: 'Disponibilité du cabinet & ligne directe',
      status_open: 'Ouvert actuellement',
      status_closed: 'Fermé actuellement',
      summary_open_until: 'Cabinet ouvert jusqu’à {time} ({rem} restantes)',
      summary_closed_next: 'Cabinet fermé — prochaine ouverture {next}',
      rem_hours_mins: '{h}h {m}min',
      rem_mins_only: '{m} min',
      next_today_9: 'aujourd’hui à 09:00',
      next_tomorrow_9: 'demain à 09:00',
      next_monday_9: 'lundi à 09:00',
      hours_show_all: 'Voir tous les horaires',
      hours_hide_all: 'Masquer les horaires',
      hours_mon_fri: 'Lundi – Vendredi',
      hours_sat: 'Samedi',
      hours_sun: 'Dimanche',
      hours_closed: 'Fermé',
      hours_tz_note: 'Heure légale du Maroc (Fès) — hors jours fériés.',
      info_phone_label: 'Téléphone fixe du cabinet',
      office_contacts_title: 'Coordonnées',
      info_mobile_office: 'Mobile du cabinet',
      info_mobile_personal: 'Mobile personnel',
      info_email_office: 'E-mail officiel du cabinet',
      info_email_personal: 'E-mail personnel',
      info_email_other: 'Autre e-mail du cabinet',
      info_phone_tap: 'Appuyez pour appeler · Fès',

      nfc_kicker: 'Carte de visite numérique',
      nfc_desc: 'Carte NFC sans contact pour partager vos coordonnées en un geste',
      nfc_flip_back: 'Voir le verso',
      nfc_flip_front: 'Voir le recto',
      nfc_discover: 'Afficher les deux faces',
      nfc_front_tag: 'NFC · Sans contact',
      nfc_drag_hint: 'Glissez pour pivoter · Touchez pour retourner',
      nfc_modal_title: 'Carte de visite numérique — Recto & Verso',
      nfc_modal_sub: 'Maquette numérique interactive au format carte CR80.',
      nfc_recto_label: 'Recto',
      nfc_verso_label: 'Verso',
      nfc_zoom_face: 'Agrandir cette face',
      nfc_modal_zoom_hint: 'Touchez une face pour l’agrandir en haute définition et consulter les détails et le QR code.',
      nfc_tap_zoom: 'Toucher pour agrandir ⤢',

      review_title: 'Votre avis compte et valorise notre accompagnement',
      review_desc: 'Partagez votre expérience avec le cabinet FIACCOF sur notre fiche officielle Google Maps.',
      review_cta: 'Laisser un avis sur Google Maps',

      footer_line: 'FIACCOF · Fès — MR EL KORAICHI MILOUD',

      toast_shared: 'Lien de la carte numérique copié.',
      toast_vcard: 'Téléchargement de la fiche contact FIACCOF.vcf...',
      aria_lang_nav: 'Choix de la langue',
      aria_theme: 'Basculer entre thème clair et sombre',
      aria_share: 'Partager la carte numérique',
      aria_actions: 'Actions de contact rapide',
      aria_dock: 'Raccourcis de contact rapide',
      aria_close: 'Fermer',
      aria_theme_title: 'Changer le thème',
      aria_share_title: 'Partager',
      aria_need_group: 'Sélection du besoin',
      aria_binders_tablist: 'Domaines d’intervention',
      aria_collapse_form: 'Réduire le formulaire',
      aria_clear_service: 'Effacer le service sélectionné',
      aria_nfc_role: 'Carte interactive 3D',
      aria_nfc_stage: 'Carte NFC 3D — faites glisser pour incliner ou touchez pour retourner',
      aria_zoom_scale: 'Niveau de zoom',
      aria_share_url: 'Lien de la carte numérique',
      nfc_recto_alt: 'FIACCOF CONNECT — Recto',
      nfc_verso_alt: 'FIACCOF CONNECT — Verso et QR code',
      nfc_qr_large: 'QR agrandi',
      nfc_qr_alt: 'QR code officiel de la carte numérique FIACCOF',
      nfc_qr_caption: 'Scannez ce QR code pour ouvrir la carte numérique officielle FIACCOF · Fès',
      clock_fallback_status: 'Horaires du cabinet',
      clock_fallback_summary: 'Consultez ci-dessous les horaires officiels du cabinet à Fès (heure du Maroc).',
      share_fallback_title: 'Partager le lien de la carte',
      share_fallback_sub: 'La copie automatique est indisponible. Sélectionnez et copiez le lien ci-dessous :',
      share_fallback_select: 'Sélectionner le lien',
      toast_share_selected: 'Lien sélectionné — copiez-le pour partager.',

      wa_greeting: 'Bonjour MR EL KORAICHI MILOUD,',
      wa_needs: {
        consultation: 'Je souhaite solliciter un conseil professionnel auprès du cabinet FIACCOF à Fès.',
        appointment: 'Je souhaite convenir d’un rendez-vous au cabinet FIACCOF à Fès.',
        company: 'Je souhaite un accompagnement pour la constitution de ma société.',
        accounting_tax: 'J’ai besoin d’un accompagnement en comptabilité ou en fiscalité.',
        unsure: 'Je souhaite une première orientation afin d’identifier le service adapté à ma situation.'
      },
      wa_service_line: 'Concernant le service : {service}.',
      wa_domain_line: 'Concernant le domaine : {domain}.',
      wa_name_line: 'Nom : {name}.',
      wa_date_line: 'Créneau souhaité : {date}.',
      wa_closing: 'Merci d’avance.'
    },

    en: {
      page_title: 'FIACCOF · Fes — MR EL KORAICHI MILOUD | State-Certified Accountant',
      brand_chip: 'FIACCOF · FES',
      city: 'Fes',
      owner_name: 'MR EL KORAICHI MILOUD',
      owner_title: 'State-Certified Accountant',
      opca_kicker: 'Professional Accreditation',
      opca_caption: 'Professional Organization of Certified Accountants (OPCA)',
      opca_law: 'Regulated practice under Moroccan Law No. 127-12 as amended by Law 53-19',
      descriptor: 'Accounting, Tax Advisory & Company Formation Firm',
      portrait_alt: 'Portrait of MR EL KORAICHI MILOUD — view full photograph',
      opca_verify: 'Registration no. 441 · Verify official register',
      opca_registration_label: 'Registration No.',
      opca_registration_verify: 'Verify official register',
      act_review: 'Google Review',
      reminder_title: 'Remind me to call the office',
      reminder_label: 'Date and time (your device’s time)',
      reminder_save: 'Add calendar reminder',
      reminder_note: 'Personal reminder, not a booking. Open the file and confirm adding it to your calendar.',
      reminder_invalid: 'Choose a future date and time.',
      reminder_ready: 'Reminder prepared. Open the file and confirm adding it to your calendar.',
      reminder_event: 'Call FIACCOF office',

      act_call: 'Call',
      act_whatsapp: 'WhatsApp',
      act_email: 'Email',
      act_directions: 'Directions',
      act_save: 'Add contact',

      dock_call: 'Call',
      dock_whatsapp: 'WhatsApp',
      dock_email: 'Email',
      dock_directions: 'Directions',
      dock_save: 'Add',

      consult_title: 'Request an Appointment or Consultation',
      consult_lead: 'Select your need in one tap to reveal direct contact options with a ready-to-send message.',
      consult_step1_label: 'Select your need',
      consult_step2_label: 'Direct contact',
      need_consult: 'I need a consultation',
      need_appt: 'I would like an appointment',
      need_company: 'I want to form a company',
      need_acc_tax: 'Accounting or tax assistance',
      need_unsure: 'Not sure which service fits — help me choose',

      guide_title: 'Quick Service Selector',
      guide_sub: 'Answer two quick questions to highlight the most relevant office services:',
      guide_q1: '1. Your current profile:',
      guide_p_company: 'Existing company',
      guide_p_founder: 'New venture / founder',
      guide_p_individual: 'Individual or freelance',
      guide_q2: '2. Your main priority:',
      guide_pr_acc: 'Bookkeeping & payroll',
      guide_pr_tax: 'Tax filings & planning',
      guide_pr_form: 'Company formation & filings',
      guide_rec_label: 'Suggested services (tap to select):',

      selected_service_prefix: 'Selected service:',
      selected_domain_prefix: 'Selected area:',
      opt_name_label: 'Your name (optional)',
      opt_name_ph: 'e.g. Mr. Benali',
      opt_date_label: 'Preferred day or time (optional)',
      opt_date_ph: 'e.g. Tomorrow morning or this week',
      msg_editable_label: 'Your ready message (editable before sending)',
      appt_honesty: 'Final appointment time is confirmed upon office approval. No documents or sensitive data are collected on this page.',
      btn_send_wa: 'Open Message in WhatsApp',
      btn_call_direct: 'Call the Office Directly',

      domains_title: 'Practice Areas & Services',
      domains_lead: 'Tap any folder to open it, browse services, and request advice directly.',
      srv_compta_title: 'Accounting & Management',
      srv_compta_count: '6 services',
      srv_fiscal_title: 'Tax Advisory',
      srv_fiscal_count: '7 services',
      srv_const_title: 'Company Formation & Support',
      srv_const_count: '6 services',
      btn_service_ask: 'Request advice',
      btn_show_more: 'Show more',
      btn_show_less: 'Show less',
      prep_hint_summary: 'Optional tip: what helps to prepare before your consultation?',
      cta_consult_domain: 'Request advice in this area',

      avail_title: 'Office Availability & Direct Line',
      status_open: 'Open now',
      status_closed: 'Closed now',
      summary_open_until: 'Office open until {time} ({rem} left)',
      summary_closed_next: 'Office closed — next opening {next}',
      rem_hours_mins: '{h}h {m}m',
      rem_mins_only: '{m} min',
      next_today_9: 'today at 09:00',
      next_tomorrow_9: 'tomorrow at 09:00',
      next_monday_9: 'Monday at 09:00',
      hours_show_all: 'View full opening hours',
      hours_hide_all: 'Hide opening hours',
      hours_mon_fri: 'Monday – Friday',
      hours_sat: 'Saturday',
      hours_sun: 'Sunday',
      hours_closed: 'Closed',
      hours_tz_note: 'Morocco official time (Fes) — excluding public holidays.',
      info_phone_label: 'Office Landline',
      office_contacts_title: 'Contact details',
      info_mobile_office: 'Office mobile',
      info_mobile_personal: 'Personal mobile',
      info_email_office: 'Official office email',
      info_email_personal: 'Personal email',
      info_email_other: 'Other office email',
      info_phone_tap: 'Tap to call directly · Fes',

      nfc_kicker: 'Digital Business Card',
      nfc_desc: 'Contactless NFC card to share office details in a single tap',
      nfc_flip_back: 'View back side',
      nfc_flip_front: 'View front side',
      nfc_discover: 'Preview both sides',
      nfc_front_tag: 'NFC · Contactless',
      nfc_drag_hint: 'Drag to rotate · Tap to flip',
      nfc_modal_title: 'Digital Business Card — Front & Back',
      nfc_modal_sub: 'Interactive digital preview in standard CR80 card format.',
      nfc_recto_label: 'Front',
      nfc_verso_label: 'Back',
      nfc_zoom_face: 'Zoom current side',
      nfc_modal_zoom_hint: 'Tap either side to enlarge in high resolution and inspect details and the QR code.',
      nfc_tap_zoom: 'Tap to zoom ⤢',

      review_title: 'Your Feedback Matters',
      review_desc: 'Share your experience with FIACCOF on our official Google Maps listing.',
      review_cta: 'Leave a Google Maps Review',

      footer_line: 'FIACCOF · Fes — MR EL KORAICHI MILOUD',

      toast_shared: 'Digital card link copied.',
      toast_vcard: 'Downloading contact card FIACCOF.vcf...',
      aria_lang_nav: 'Language selector',
      aria_theme: 'Switch light or dark theme',
      aria_share: 'Share digital card',
      aria_actions: 'Quick contact actions',
      aria_dock: 'Quick contact shortcuts',
      aria_close: 'Close',
      aria_theme_title: 'Switch theme',
      aria_share_title: 'Share',
      aria_need_group: 'Select your need',
      aria_binders_tablist: 'Practice areas',
      aria_collapse_form: 'Collapse form',
      aria_clear_service: 'Clear selected service',
      aria_nfc_role: 'Interactive 3D card',
      aria_nfc_stage: '3D NFC card — drag to tilt or tap to flip',
      aria_zoom_scale: 'Zoom level',
      aria_share_url: 'Digital card link',
      nfc_recto_alt: 'FIACCOF CONNECT — Front side',
      nfc_verso_alt: 'FIACCOF CONNECT — Back side and QR code',
      nfc_qr_large: 'Large QR',
      nfc_qr_alt: 'Official QR code for FIACCOF digital profile',
      nfc_qr_caption: 'Scan this QR code to open the official FIACCOF · Fes digital card',
      clock_fallback_status: 'Office hours',
      clock_fallback_summary: 'Please refer to the official Fes office hours listed below (Morocco time).',
      share_fallback_title: 'Share digital card link',
      share_fallback_sub: 'Automatic copy is unavailable in this browser. Select and copy the link below:',
      share_fallback_select: 'Select link',
      toast_share_selected: 'Link selected — copy it to share.',

      wa_greeting: 'Hello MR EL KORAICHI MILOUD,',
      wa_needs: {
        consultation: 'I would like to request a professional consultation with FIACCOF in Fes.',
        appointment: 'I would like to schedule an appointment at FIACCOF in Fes.',
        company: 'I would like guidance on forming a company and handling administrative filings.',
        accounting_tax: 'I need assistance with accounting or tax filings.',
        unsure: 'I would appreciate initial guidance to select the right service for my situation.'
      },
      wa_service_line: 'Regarding service: {service}.',
      wa_domain_line: 'Regarding practice area: {domain}.',
      wa_name_line: 'Name: {name}.',
      wa_date_line: 'Preferred time: {date}.',
      wa_closing: 'Thank you.'
    }
  };

  /* ------------------------------------------------------------------------
     2. GROUNDED MOROCCAN COMPTABLE AGRÉÉ SERVICES (19 items — Law 127-12 / 53-19)
     ------------------------------------------------------------------------ */
  const SERVICES_DATA = {
    comptabilite: {
      openImg: 'assets/dossier-comptabilite-ouvert.webp',
      defaultNeed: 'accounting_tax',
      title: { ar: 'المحاسبة والتسيير', fr: 'Comptabilité & Gestion', en: 'Accounting & Management' },
      desc: {
        ar: 'مسك منتظم للحسابات وإعداد القوائم التركيبية ومواكبة الأجور والتسيير وفق القانون 127-12.',
        fr: 'Tenue comptable rigoureuse, états de synthèse, paie CNSS et pilotage financier conformément à la loi 127-12.',
        en: 'Rigorous bookkeeping, financial statements, CNSS payroll, and financial management under Law 127-12.'
      },
      prep: {
        ar: ['فكرة عامة عن طبيعة النشاط وحجم المعاملات الشهرية.', 'آخر وضعية محاسبية أو كشف أجور (إن توفر لديكم لاحقاً أثناء اللقاء).'],
        fr: ['Un aperçu de votre activité et du volume mensuel de pièces.', 'Votre dernière situation comptable ou état de paie (à évoquer lors du rendez-vous).'],
        en: ['A brief overview of your business activity and monthly volume.', 'Your latest financial summary or payroll overview (for discussion at the office).']
      },
      items: [
        {
          ar: ['المحاسبة العامة ومسك الحسابات', 'تنظيم ومسك السجلات اليومية والدفاتر المحاسبية ومراجعة الحسابات الدورية.'],
          fr: ['Comptabilité générale et tenue des comptes', 'Enregistrement régulier des opérations, suivi des journaux et rapprochements périodiques.'],
          en: ['General accounting & bookkeeping', 'Day-to-day ledger management, account monitoring, and periodic reconciliations.']
        },
        {
          ar: ['إعداد القوائم المحاسبية والتركيبية', 'إنجاز الحصيلة السنوية وحساب العائدات والتكاليف (CPC) والوضعيات المرحلية.'],
          fr: ['Établissement des états de synthèse', 'Préparation du bilan annuel, compte de produits et charges (CPC) et situations intermédiaires.'],
          en: ['Financial statements preparation', 'Annual balance sheet, income statement (CPC), and interim financial reports.']
        },
        {
          ar: ['محاسبة الأجور والتصريحات الاجتماعية (CNSS)', 'إعداد كشوف الأجور والتصريحات الشهرية عبر Damancom والالتزامات الاجتماعية.'],
          fr: ['Comptabilité des salaires & CNSS', 'Établissement des bulletins de paie et déclarations sociales mensuelles sur Damancom.'],
          en: ['Payroll accounting & CNSS filings', 'Monthly payslips and social security filings via Damancom.']
        },
        {
          ar: ['تنظيم الأنظمة والممارسات المحاسبية', 'هيكلة المساطر الداخلية وإرساء نظام محاسبي منظم وواضح للمقاولة.'],
          fr: ['Organisation des systèmes et pratiques comptables', 'Structuration des procédures internes et sécurisation de l’organisation comptable.'],
          en: ['Accounting systems & practices advisory', 'Structuring internal bookkeeping workflows and compliant accounting procedures.']
        },
        {
          ar: ['الاستشارات المالية والتسييرية', 'مواكبة المسيرين في متابعة الخزينة والمردودية واتخاذ قرارات التسيير.'],
          fr: ['Conseil financier et accompagnement de gestion', 'Appui aux dirigeants pour le suivi de trésorerie, les tableaux de bord et le pilotage.'],
          en: ['Financial & management advisory', 'Supporting business owners with cash-flow visibility and operational dashboards.']
        },
        {
          ar: ['التحليل المالي لخطط الأعمال', 'دراسة التوقعات المالية وجدوى المشاريع لدعم قرارات الاستثمار والتمويل.'],
          fr: ['Analyse financière des business plans', 'Évaluation de la viabilité financière et prévisions pour vos dossiers de financement.'],
          en: ['Business plan financial analysis', 'Financial viability modeling and forecasts to support investment and financing.']
        }
      ]
    },

    fiscal: {
      openImg: 'assets/dossier-fiscal-ouvert.webp',
      defaultNeed: 'accounting_tax',
      title: { ar: 'الاستشارة الجبائية', fr: 'Conseil fiscal', en: 'Tax Advisory' },
      desc: {
        ar: 'إعداد التصريحات الجبائية لدى المديرية العامة للضرائب (DGI) والتخطيط الضريبي للمقاولات والأفراد.',
        fr: 'Déclarations fiscales conformes auprès de la DGI et planification fiscale pour entreprises et particuliers.',
        en: 'Compliant DGI tax filings and structured tax planning for businesses and individuals.'
      },
      prep: {
        ar: ['تحديد نوع الضريبة المعنية (IS / IR / TVA) أو نوع التصريح المطلوب.', 'الاحتفاظ بنسخة من آخر تصريح أو مراسلة ضريبية لعرضها عند الحضور للمكتب.'],
        fr: ['Préciser l’impôt concerné (IS, IR, TVA) ou la nature de votre démarche.', 'Conserver votre dernière déclaration pour l’examiner lors de l’entretien au cabinet.'],
        en: ['Note the relevant tax type (CIT, Income Tax, VAT) or filing need.', 'Keep your latest return on hand for review during your office appointment.']
      },
      items: [
        {
          ar: ['التصريحات الضريبية للمقاولات', 'إعداد وإيداع التصريحات الضريبية الدورية والسنوية للمقاولات داخل الآجال القانونية.'],
          fr: ['Déclarations fiscales des entreprises', 'Établissement et télédéclaration des obligations fiscales périodiques et annuelles.'],
          en: ['Corporate tax returns', 'Preparation and e-filing of periodic and annual business tax declarations.']
        },
        {
          ar: ['الضريبة على الشركات والدخل والقيمة المضافة (IS / IR / TVA)', 'تدبير التصريحات الخاصة بـ IS و IR و TVA وفق المقتضيات الجبائية المغربية.'],
          fr: ['IS, IR et TVA', 'Suivi et déclarations de l’impôt sur les sociétés, de l’IR professionnel et de la TVA.'],
          en: ['CIT, Income Tax & VAT (IS / IR / TVA)', 'Ongoing management of corporate income tax, personal income tax, and VAT filings.']
        },
        {
          ar: ['التصريحات الضريبية للأفراد', 'إعداد ومراجعة التصريح السنوي بمجموع الدخل للملزمين الأفراد.'],
          fr: ['Déclarations fiscales des particuliers', 'Préparation claire et conforme de votre déclaration annuelle de revenu global.'],
          en: ['Individual income tax returns', 'Clear and compliant preparation of annual personal income tax returns.']
        },
        {
          ar: ['التخطيط الجبائي للمقاولات والأفراد', 'هيكلة الالتزامات الضريبية بشكل قانوني ومدروس لتحسين الوضعية الجبائية.'],
          fr: ['Planification fiscale entreprises et particuliers', 'Anticipation et organisation légale de la charge fiscale de votre activité ou patrimoine.'],
          en: ['Corporate & personal tax planning', 'Lawful structuring and anticipation of corporate and personal tax obligations.']
        },
        {
          ar: ['التحليل الجبائي للخطط المالية', 'تقييم الأثر الضريبي لقرارات الاستثمار والتمويل والتوسع.'],
          fr: ['Analyse fiscale des plans financiers', 'Évaluation de l’impact fiscal de vos projets d’investissement et de développement.'],
          en: ['Tax analysis of financial plans', 'Evaluating the tax impact of investment, financing, and expansion plans.']
        },
        {
          ar: ['معالجة ملفات استرداد الضرائب', 'تكوين وتتبع ملفات طلب استرجاع الضريبة على القيمة المضافة أو الفائض الضريبي.'],
          fr: ['Traitement des remboursements d’impôts', 'Constitution et suivi des dossiers de demande de remboursement ou restitution fiscale.'],
          en: ['Tax refund filings', 'Preparing and tracking VAT credit and tax refund dossiers with authorities.']
        },
        {
          ar: ['إثبات التصريحات بالمداخيل', 'توثيق وتبرير التصريحات بالمداخيل المصرح بها لدى الجهات المعنية.'],
          fr: ['Établissement de preuve des déclarations de revenus', 'Justification documentée de vos revenus déclarés auprès des organismes concernés.'],
          en: ['Income declaration verification', 'Documented verification of declared income for banks and official bodies.']
        }
      ]
    },

    constitution: {
      openImg: 'assets/dossier-constitution-ouvert.webp',
      defaultNeed: 'company',
      title: { ar: 'تأسيس الشركات والمواكبة', fr: 'Constitution & Accompagnement', en: 'Company Formation & Support' },
      desc: {
        ar: 'مواكبة كاملة لتأسيس مقاولتك عبر المساطر الرسمية (OMPIC / DirectEntreprise / DGI / CNSS) منذ اليوم الأول.',
        fr: 'Accompagnement complet de la création via OMPIC, DirectEntreprise, DGI et CNSS sur des bases solides.',
        en: 'End-to-end company formation via OMPIC, DirectEntreprise, DGI, and CNSS from day one.'
      },
      prep: {
        ar: ['فكرة واضحة عن طبيعة النشاط، عدد الشركاء، والاسم المقترح للشركة.', 'تصور أولي لمقر النشاط (عقد كراء أو توطين) لمناقشة الخيار القانوني الأنسب.'],
        fr: ['Une idée précise de l’activité, du nombre d’associés et de la dénomination souhaitée.', 'Une piste pour le siège social afin de choisir la forme juridique adaptée.'],
        en: ['A clear outline of your planned activity, number of partners, and preferred company name.', 'An initial idea for your registered address to discuss the right legal form.']
      },
      items: [
        {
          ar: ['تأسيس الشركات (SARL / SARL AU / الشخص الذاتي)', 'مواكبة شاملة لمراحل إحداث الشركة وتجهيز الملف القانوني والإداري.'],
          fr: ['Constitution de sociétés (SARL, SARL AU, EI)', 'Accompagnement complet des étapes de création et préparation du dossier de constitution.'],
          en: ['Company formation (SARL, SARL AU, sole proprietor)', 'End-to-end incorporation support and formation dossier preparation.']
        },
        {
          ar: ['المساعدة في اختيار الشكل القانوني والجبائي', 'مقارنة الخيارات القانونية والضريبية الأنسب لطبيعة نشاطك وحجم مشروعك.'],
          fr: ['Aide au choix de la forme juridique et fiscale', 'Orientation vers la structure la mieux adaptée à votre activité et à vos objectifs.'],
          en: ['Legal & tax structure guidance', 'Choosing the legal and tax status best aligned with your activity and growth plan.']
        },
        {
          ar: ['الإجراءات والتسجيلات الإدارية (OMPIC / DirectEntreprise / DGI / CNSS)', 'مواكبة الشهادة السلبية، السجل التجاري، التعريف الضريبي ICE/IF والانخراط في CNSS.'],
          fr: ['Formalités OMPIC, DirectEntreprise, DGI & CNSS', 'Prise en charge du certificat négatif, RC, identifiants IF/ICE et affiliation CNSS.'],
          en: ['OMPIC, DirectEntreprise, DGI & CNSS filings', 'Handling negative certificate, trade register, tax IDs (IF/ICE), and CNSS registration.']
        },
        {
          ar: ['مواكبة حاملي المشاريع', 'تأطير عملي لتحويل فكرة المشروع إلى مقاولة منظمة وجاهزة للانطلاق.'],
          fr: ['Accompagnement des porteurs de projets', 'Cadrage concret pour structurer votre projet et sécuriser son lancement.'],
          en: ['Project founders support', 'Practical guidance to turn your business idea into a structured launch.']
        },
        {
          ar: ['دراسة خطط الأعمال والتوقعات', 'صياغة الفرضيات المالية وهيكلة خطة العمل لعرضها على الشركاء والأبناك.'],
          fr: ['Étude de business plans et prévisionnels', 'Construction d’un modèle financier lisible pour vos partenaires et banques.'],
          en: ['Business plan & financial forecasting', 'Building structured business plans and forecasts for banks and partners.']
        },
        {
          ar: ['المواكبة المحاسبية والجبائية عند التأسيس', 'إرساء التنظيم المحاسبي والرزنامة الضريبية والاجتماعية منذ بداية النشاط.'],
          fr: ['Mise en place comptable et fiscale au démarrage', 'Installation dès le premier jour d’un socle comptable, fiscal et social conforme.'],
          en: ['Startup accounting & tax setup', 'Setting up your bookkeeping framework and tax/CNSS calendar from day one.']
        }
      ]
    }
  };

  /* Simple deterministic recommendation map for the Quick Service Guide */
  const GUIDE_MATRIX = {
    'company:accounting': [['comptabilite', 0], ['comptabilite', 1], ['comptabilite', 2]],
    'company:tax': [['fiscal', 0], ['fiscal', 1], ['fiscal', 3]],
    'company:formation': [['constitution', 2], ['constitution', 5], ['comptabilite', 4]],
    'founder:accounting': [['constitution', 5], ['comptabilite', 5], ['comptabilite', 0]],
    'founder:tax': [['constitution', 1], ['fiscal', 3], ['fiscal', 4]],
    'founder:formation': [['constitution', 0], ['constitution', 1], ['constitution', 2]],
    'individual:accounting': [['comptabilite', 0], ['comptabilite', 4]],
    'individual:tax': [['fiscal', 2], ['fiscal', 3], ['fiscal', 6]],
    'individual:formation': [['constitution', 0], ['constitution', 1], ['constitution', 3]]
  };

  const state = {
    lang: CONFIG.DEFAULT_LANG,
    theme: CONFIG.DEFAULT_THEME,
    selectedNeed: null,
    selectedService: null,
    selectedDomain: null,
    guideProfile: null,
    guidePriority: null,
    activeBinder: null,
    binderExpanded: false,
    messageTouched: false,
    nfcFlipped: false,
    nfcRotX: 4,
    nfcRotY: -6,
    isModalOpen: false,
    isScrolling: false,
    isClockInView: true
  };

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const dom = {
    html: document.documentElement,
    pageShell: $('#page-shell'),
    transition: $('#panel-transition'),
    langNav: $('#lang-switch-nav'),
    langBtns: $$('.lang-btn'),
    themeBtn: $('#theme-toggle'),
    shareBtn: $('#share-btn'),
    actionsSection: $('#actions-section'),
    dockNav: $('#bottom-dock-nav'),
    portraitAlt: $('#portrait-alt'),
    opcaMonument: $('#opca-monument'),
    opcaImg: $('#opca-badge-img'),

    // Consultation + Quick Guide
    needGrid: $('#need-grid'),
    needBtns: $$('.need-chip'),
    quickGuide: $('#quick-guide'),
    guideQ1Btns: $$('#guide-q1-pills .guide-pill'),
    guideQ2Wrap: $('#guide-q2-wrap'),
    guideQ2Btns: $$('#guide-q2-pills .guide-pill'),
    guideResults: $('#guide-results'),
    guideResultsList: $('#guide-results-list'),
    step2: $('#consult-step2'),
    collapseBtn: $('#consult-collapse-btn'),
    serviceTag: $('#selected-service-tag'),
    serviceTagPrefix: $('.selected-service-tag__prefix'),
    serviceTagName: $('#selected-service-name'),
    clearServiceBtn: $('#clear-selected-service'),
    nameInput: $('#consult-name'),
    dateInput: $('#consult-date'),
    msgTextarea: $('#consult-message'),
    waLink: $('#consult-wa-link'),

    // Binders
    bindersTablist: $('#binders-tablist'),
    binderTabs: $$('.binder-card'),
    binderPanel: $('#binder-detail-panel'),
    binderClose: $('#binder-close-btn'),
    binderOpenImg: $('#binder-open-img'),
    binderTitle: $('#binder-detail-title'),
    binderDesc: $('#binder-detail-desc'),
    binderList: $('#binder-detail-list'),
    binderPrepHint: $('#binder-prep-hint'),
    binderPrepList: $('#binder-prep-list'),
    binderMoreBtn: $('#binder-more-btn'),
    binderMoreLabel: $('#binder-more-label'),
    binderConsultBtn: $('#binder-consult-btn'),

    // Chronometer & Progress Bar
    availabilitySection: $('#availability-section'),
    hoursToggleBtn: $('#hours-toggle-btn'),
    hoursToggleLabel: $('#hours-toggle-label'),
    hoursDrawer: $('#hours-drawer'),
    statusBadge: $('#open-status-badge'),
    statusIcon: $('#open-status-icon'),
    statusText: $('#open-status-text'),
    statusSummary: $('#open-status-summary'),
    timeReadout: $('#casablanca-time'),
    chronoProgress: $('#chrono-progress'),
    chronoProgressFill: $('#chrono-progress-fill'),
    handHour: $('#clock-hand-hour'),
    handMin: $('#clock-hand-min'),
    handSec: $('#clock-hand-sec'),

    // NFC & Modals
    nfcStage: $('#nfc-card-stage'),
    nfcCard: $('#nfc-card-3d'),
    nfcStageRectoImg: $('#nfc-stage-recto-img'),
    nfcStageVersoImg: $('#nfc-stage-verso-img'),
    nfcModalRectoImg: $('#nfc-modal-recto-img'),
    nfcModalVersoImg: $('#nfc-modal-verso-img'),
    nfcFlipBtn: $('#nfc-flip-btn'),
    nfcFlipLabel: $('#nfc-flip-label'),
    nfcFacePill: $('#nfc-active-face-pill'),
    nfcZoomBtn: $('#nfc-zoom-btn'),
    nfcModalOpen: $('#nfc-modal-open'),
    nfcModal: $('#nfc-modal'),
    nfcModalClose: $('#nfc-modal-close'),
    nfcZoomModal: $('#nfc-zoom-modal'),
    nfcZoomFrame: $('#nfc-zoom-frame'),
    nfcZoomImg: $('#nfc-zoom-img'),
    nfcZoomTitle: $('#nfc-zoom-title'),
    nfcZoomCaption: $('#nfc-zoom-caption'),
    nfcZoomClose: $('#nfc-zoom-close'),
    nfcZoomSwitchBtns: $$('[data-zoom-select]'),
    nfcZoomScaleGroup: $('#zoom-scale-group'),
    nfcZoomScaleBtns: $$('[data-zoom-scale]'),
    nfcModalZoomCards: $$('[data-zoom-face]'),

    // Share Fallback Modal
    shareModal: $('#share-fallback-modal'),
    shareModalClose: $('#share-fallback-close'),
    shareInput: $('#share-fallback-input'),
    shareSelectBtn: $('#share-fallback-select'),

    toast: $('#toast'),
    vcardLinks: $$('[data-action="vcard"]')
  };

  state.activeZoomFace = 'recto';
  state.zoomScale = '1';

  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.ar[key] || '';
  const prefersReducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showToast(msg) {
    if (!dom.toast) return;
    dom.toast.textContent = msg;
    dom.toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => { dom.toast.hidden = true; }, 3000);
  }

  function triggerSweep() {
    if (!dom.transition || prefersReducedMotion()) return;
    dom.transition.classList.remove('is-sweeping');
    void dom.transition.offsetWidth;
    dom.transition.classList.add('is-sweeping');
  }

  function getServiceItem(domainKey, index) {
    const domain = SERVICES_DATA[domainKey];
    if (!domain || !domain.items[index]) return null;
    return domain.items[index][state.lang] || domain.items[index].ar;
  }

  /* ------------------------------------------------------------------------
     MODAL ACCESSIBILITY STACK MANAGER (WCAG 2.2 AA: Focus Trap, Inert, Restore)
     ------------------------------------------------------------------------ */
  const modalStack = [];
  const FOCUSABLE_SEL = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function getFocusable(container) {
    return Array.from(container.querySelectorAll(FOCUSABLE_SEL)).filter((el) => {
      if (el.hidden || el.closest('[hidden]')) return false;
      const style = window.getComputedStyle(el);
      return style.display !== 'none' && style.visibility !== 'hidden';
    });
  }

  function syncBackgroundInert() {
    const hasOpen = modalStack.length > 0;
    state.isModalOpen = hasOpen;
    document.body.classList.toggle('is-modal-locked', hasOpen);
    if (dom.pageShell) dom.pageShell.inert = hasOpen;
    if (dom.dockNav) dom.dockNav.inert = hasOpen;
    // Only top modal is interactive when nested
    modalStack.forEach((entry, idx) => {
      entry.el.inert = idx < modalStack.length - 1;
    });
    syncLedTimer();
  }

  function openModal(modalEl, triggerEl) {
    if (!modalEl) return;
    const existingIdx = modalStack.findIndex((m) => m.el === modalEl);
    if (existingIdx !== -1) {
      modalEl.hidden = false;
      syncBackgroundInert();
      return;
    }
    const opener = triggerEl || document.activeElement;
    modalEl.hidden = false;
    modalEl.inert = false;
    modalStack.push({ el: modalEl, opener });
    syncBackgroundInert();

    const focusables = getFocusable(modalEl);
    if (focusables.length) focusables[0].focus();
  }

  function closeTopModal(specificEl = null) {
    if (!modalStack.length) return;
    let idx = modalStack.length - 1;
    if (specificEl) {
      idx = modalStack.findIndex((m) => m.el === specificEl);
      if (idx === -1) return;
    }
    const [closed] = modalStack.splice(idx, 1);
    closed.el.hidden = true;
    closed.el.inert = false;
    syncBackgroundInert();
    if (closed.opener && typeof closed.opener.focus === 'function' && document.contains(closed.opener)) {
      closed.opener.focus();
    }
  }

  document.addEventListener('keydown', (e) => {
    if (!modalStack.length) return;
    const top = modalStack[modalStack.length - 1].el;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeTopModal(top);
      return;
    }
    if (e.key === 'Tab') {
      const focusables = getFocusable(top);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !top.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last || !top.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  });

  /* ------------------------------------------------------------------------
     3. LANGUAGE & THEME ENGINE (100% Trilingual AR / FR / EN)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang, animate = false) {
    if (!I18N[lang]) lang = CONFIG.DEFAULT_LANG;
    state.lang = lang;
    if (animate) triggerSweep();
    if (dom.toast) dom.toast.hidden = true;
    const reminderStatus = $('#office-reminder-status');
    if (reminderStatus) reminderStatus.hidden = true;

    dom.html.lang = lang;
    dom.html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('page_title');

    $$('[data-i18n]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n'));
      if (val) el.textContent = val;
    });

    // Localize ALL accessible labels, titles, alts, and placeholders
    if (dom.portraitAlt) dom.portraitAlt.setAttribute('aria-label', t('portrait_alt'));
    if (dom.opcaImg) dom.opcaImg.setAttribute('alt', t('opca_caption'));
    dom.vcardLinks.forEach(link => link.setAttribute('aria-label', t('act_save')));
    if (dom.nameInput) dom.nameInput.placeholder = t('opt_name_ph');
    if (dom.dateInput) dom.dateInput.placeholder = t('opt_date_ph');
    if (dom.langNav) dom.langNav.setAttribute('aria-label', t('aria_lang_nav'));
    if (dom.themeBtn) {
      dom.themeBtn.setAttribute('aria-label', t('aria_theme'));
      dom.themeBtn.setAttribute('title', t('aria_theme_title'));
    }
    if (dom.shareBtn) {
      dom.shareBtn.setAttribute('aria-label', t('aria_share'));
      dom.shareBtn.setAttribute('title', t('aria_share_title'));
    }
    if (dom.actionsSection) dom.actionsSection.setAttribute('aria-label', t('aria_actions'));
    if (dom.dockNav) dom.dockNav.setAttribute('aria-label', t('aria_dock'));
    if (dom.needGrid) dom.needGrid.setAttribute('aria-label', t('aria_need_group'));
    if (dom.bindersTablist) dom.bindersTablist.setAttribute('aria-label', t('aria_binders_tablist'));
    if (dom.collapseBtn) dom.collapseBtn.setAttribute('aria-label', t('aria_collapse_form'));
    if (dom.clearServiceBtn) dom.clearServiceBtn.setAttribute('aria-label', t('aria_clear_service'));
    if (dom.binderClose) dom.binderClose.setAttribute('aria-label', t('aria_close'));
    if (dom.nfcModalClose) dom.nfcModalClose.setAttribute('aria-label', t('aria_close'));
    if (dom.nfcZoomClose) dom.nfcZoomClose.setAttribute('aria-label', t('aria_close'));
    if (dom.shareModalClose) dom.shareModalClose.setAttribute('aria-label', t('aria_close'));
    if (dom.nfcZoomScaleGroup) dom.nfcZoomScaleGroup.setAttribute('aria-label', t('aria_zoom_scale'));
    if (dom.shareInput) dom.shareInput.setAttribute('aria-label', t('aria_share_url'));

    if (dom.nfcStage) {
      dom.nfcStage.setAttribute('aria-roledescription', t('aria_nfc_role'));
      dom.nfcStage.setAttribute('aria-label', t('aria_nfc_stage'));
    }
    if (dom.nfcStageRectoImg) dom.nfcStageRectoImg.setAttribute('alt', t('nfc_recto_alt'));
    if (dom.nfcStageVersoImg) dom.nfcStageVersoImg.setAttribute('alt', t('nfc_verso_alt'));
    if (dom.nfcModalRectoImg) dom.nfcModalRectoImg.setAttribute('alt', t('nfc_recto_alt'));
    if (dom.nfcModalVersoImg) dom.nfcModalVersoImg.setAttribute('alt', t('nfc_verso_alt'));

    dom.langBtns.forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (dom.nfcFlipLabel) {
      dom.nfcFlipLabel.textContent = state.nfcFlipped ? t('nfc_flip_front') : t('nfc_flip_back');
    }
    if (dom.nfcFacePill) {
      dom.nfcFacePill.textContent = state.nfcFlipped ? t('nfc_verso_label') : t('nfc_recto_label');
    }

    if (dom.nfcZoomModal && !dom.nfcZoomModal.hidden) {
      syncZoomContent(state.activeZoomFace);
    }

    if (dom.hoursToggleBtn && dom.hoursToggleLabel) {
      const expanded = dom.hoursToggleBtn.getAttribute('aria-expanded') === 'true';
      dom.hoursToggleLabel.textContent = expanded ? t('hours_hide_all') : t('hours_show_all');
    }

    if (state.activeBinder) renderBinderPanel(state.activeBinder, false);
    if (state.guideProfile && state.guidePriority) renderGuideResults();

    updateSelectedTagUI();

    if (!state.messageTouched && !dom.step2.hidden) composeWhatsAppMessage();
    else if (!dom.step2.hidden) updateWhatsAppHref();

    updateLiveClock();
    try { localStorage.setItem(CONFIG.STORAGE_LANG, lang); } catch (_) {}
  }

  function applyTheme(theme, animate = false) {
    if (theme !== 'light' && theme !== 'dark') theme = CONFIG.DEFAULT_THEME;
    state.theme = theme;
    if (animate) triggerSweep();
    dom.html.setAttribute('data-theme', theme);
    const metaTheme = $('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#060f1d' : '#f5f0e6');
    try { localStorage.setItem(CONFIG.STORAGE_THEME, theme); } catch (_) {}
  }

  /* ------------------------------------------------------------------------
     4. CONSULTATION & NON-INTRUSIVE QUICK SERVICE GUIDE
     ------------------------------------------------------------------------ */
  function updateSelectedTagUI() {
    const prep = $('#consult-preparation');
    const prepList = $('#consult-preparation-list');
    const domainKey = state.selectedService?.domain || state.selectedDomain;
    const tips = domainKey && SERVICES_DATA[domainKey]?.prep;
    if (prep && prepList) {
      prep.hidden = !tips;
      prepList.textContent = '';
      if (tips) (tips[state.lang] || tips.ar).forEach(tip => {
        const item = document.createElement('li');
        item.textContent = tip;
        prepList.appendChild(item);
      });
    }
    if (!dom.serviceTag || !dom.serviceTagName) return;
    if (state.selectedService) {
      const svc = getServiceItem(state.selectedService.domain, state.selectedService.index);
      if (svc) {
        if (dom.serviceTagPrefix) dom.serviceTagPrefix.textContent = t('selected_service_prefix');
        dom.serviceTagName.textContent = svc[0];
        dom.serviceTag.hidden = false;
        return;
      }
    }
    if (state.selectedDomain && SERVICES_DATA[state.selectedDomain]) {
      const domTitle = SERVICES_DATA[state.selectedDomain].title[state.lang] || SERVICES_DATA[state.selectedDomain].title.ar;
      if (dom.serviceTagPrefix) dom.serviceTagPrefix.textContent = t('selected_domain_prefix');
      dom.serviceTagName.textContent = domTitle;
      dom.serviceTag.hidden = false;
      return;
    }
    dom.serviceTag.hidden = true;
  }

  function composeWhatsAppMessage() {
    const dict = I18N[state.lang] || I18N.ar;
    const needKey = state.selectedNeed || 'consultation';
    const lines = [dict.wa_greeting, dict.wa_needs[needKey] || dict.wa_needs.consultation];

    if (state.selectedService) {
      const svc = getServiceItem(state.selectedService.domain, state.selectedService.index);
      if (svc) lines.push(dict.wa_service_line.replace('{service}', svc[0]));
    } else if (state.selectedDomain && SERVICES_DATA[state.selectedDomain]) {
      const domTitle = SERVICES_DATA[state.selectedDomain].title[state.lang] || SERVICES_DATA[state.selectedDomain].title.ar;
      lines.push(dict.wa_domain_line.replace('{domain}', domTitle));
    }

    const nameVal = (dom.nameInput?.value || '').trim();
    const dateVal = (dom.dateInput?.value || '').trim();
    if (nameVal) lines.push(dict.wa_name_line.replace('{name}', nameVal));
    if (dateVal) lines.push(dict.wa_date_line.replace('{date}', dateVal));
    lines.push(dict.wa_closing);

    if (dom.msgTextarea) dom.msgTextarea.value = lines.join('\n');
    updateWhatsAppHref();
  }

  function updateWhatsAppHref() {
    if (!dom.waLink || !dom.msgTextarea) return;
    dom.waLink.href = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(dom.msgTextarea.value.trim())}`;
  }

  function renderGuideResults() {
    if (!dom.guideResults || !dom.guideResultsList) return;
    const key = `${state.guideProfile}:${state.guidePriority}`;
    const picks = GUIDE_MATRIX[key] || [];
    dom.guideResultsList.textContent = '';
    picks.forEach(([domainKey, idx]) => {
      const svc = getServiceItem(domainKey, idx);
      if (!svc) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'guide-rec-btn';
      const spanTxt = document.createElement('span');
      const label = document.createElement('strong');
      label.textContent = svc[0];
      const desc = document.createElement('small');
      desc.className = 'guide-rec-desc';
      desc.textContent = svc[1] || '';
      spanTxt.append(label, desc);
      const spanChev = document.createElement('span');
      spanChev.setAttribute('aria-hidden', 'true');
      spanChev.textContent = '›';
      btn.append(spanTxt, spanChev);
      btn.addEventListener('click', () => {
        if (dom.quickGuide) dom.quickGuide.hidden = true;
        transferServiceToConsult(domainKey, idx, false);
      });
      dom.guideResultsList.appendChild(btn);
    });
    dom.guideResults.hidden = picks.length === 0;
  }

  function selectNeed(needKey, openDrawer = true, clearSelection = false) {
    if (clearSelection) {
      state.selectedService = null;
      state.selectedDomain = null;
      updateSelectedTagUI();
    }

    state.selectedNeed = needKey;
    state.messageTouched = false;

    dom.needBtns.forEach((btn) => {
      const active = btn.dataset.need === needKey;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-checked', String(active));
    });

    if (dom.quickGuide) {
      dom.quickGuide.hidden = needKey !== 'unsure';
    }

    if (openDrawer && dom.step2) dom.step2.hidden = false;
    composeWhatsAppMessage();
  }

  function transferServiceToConsult(domainKey, index, scroll = true) {
    const domain = SERVICES_DATA[domainKey];
    if (!domain) return;

    if (typeof index === 'number') {
      state.selectedService = { domain: domainKey, index };
      state.selectedDomain = null;
    } else {
      state.selectedService = null;
      state.selectedDomain = domainKey;
    }

    updateSelectedTagUI();
    selectNeed(domain.defaultNeed || 'consultation', true, false);
    if (scroll) {
      $('#consult-section')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
    }
  }

  /* ------------------------------------------------------------------------
     5. ACCOUNTING BINDERS + OPTIONAL PREP HINTS
     ------------------------------------------------------------------------ */
  function renderBinderPanel(domainKey, resetExpanded = true) {
    const data = SERVICES_DATA[domainKey];
    if (!data || !dom.binderPanel) return;

    state.activeBinder = domainKey;
    if (resetExpanded) {
      state.binderExpanded = false;
      if (dom.binderPrepHint) dom.binderPrepHint.open = false;
    }

    dom.binderTabs.forEach((tab) => {
      const active = tab.dataset.service === domainKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (dom.binderOpenImg) {
      if (dom.binderOpenImg.getAttribute('src') !== data.openImg) {
        dom.binderOpenImg.setAttribute('src', data.openImg);
      }
      // Always update localized alt even when src is unchanged
      dom.binderOpenImg.setAttribute('alt', data.title[state.lang] || data.title.ar);
    }
    if (dom.binderTitle) dom.binderTitle.textContent = data.title[state.lang] || data.title.ar;
    if (dom.binderDesc) dom.binderDesc.textContent = data.desc[state.lang] || data.desc.ar;

    const visibleCount = state.binderExpanded ? data.items.length : 3;
    const askLabel = t('btn_service_ask');

    if (dom.binderList) {
      dom.binderList.textContent = '';
      data.items.slice(0, visibleCount).forEach((item, idx) => {
        const [title, desc] = item[state.lang] || item.ar;
        const li = document.createElement('li');
        li.className = 'service-row';
        const copyDiv = document.createElement('div');
        copyDiv.className = 'service-row__copy';
        const h4 = document.createElement('h4');
        h4.className = 'service-row__title';
        h4.textContent = title;
        const p = document.createElement('p');
        p.className = 'service-row__desc';
        p.textContent = desc;
        copyDiv.append(h4, p);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'service-row__btn';
        btn.textContent = askLabel;
        btn.addEventListener('click', () => transferServiceToConsult(domainKey, idx, true));
        li.append(copyDiv, btn);
        dom.binderList.appendChild(li);
      });
    }

    if (dom.binderPrepList && data.prep) {
      const tips = data.prep[state.lang] || data.prep.ar;
      dom.binderPrepList.textContent = '';
      tips.forEach((tip) => {
        const li = document.createElement('li');
        li.textContent = tip;
        dom.binderPrepList.appendChild(li);
      });
    }

    if (dom.binderMoreBtn && dom.binderMoreLabel) {
      if (data.items.length > 3) {
        dom.binderMoreBtn.hidden = false;
        dom.binderMoreLabel.textContent = state.binderExpanded
          ? t('btn_show_less')
          : `${t('btn_show_more')} (${data.items.length - 3}+)`;
      } else {
        dom.binderMoreBtn.hidden = true;
      }
    }

    dom.binderPanel.hidden = false;
  }

  function closeBinderPanel() {
    state.activeBinder = null;
    state.binderExpanded = false;
    if (dom.binderPanel) dom.binderPanel.hidden = true;
    dom.binderTabs.forEach((tab) => {
      tab.classList.remove('is-active');
      tab.setAttribute('aria-selected', 'false');
    });
  }

  /* ------------------------------------------------------------------------
     6. LIVING CASABLANCA CHRONOMETER (Safe Fallback — Never Shows Wrong TZ)
     ------------------------------------------------------------------------ */
  function getCasablancaParts(dateObj = new Date()) {
    try {
      const fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: CONFIG.TIMEZONE,
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      const parts = {};
      fmt.formatToParts(dateObj).forEach((p) => { parts[p.type] = p.value; });
      const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      const day = dayMap[parts.weekday];
      const hour = parseInt(parts.hour, 10);
      const minute = parseInt(parts.minute, 10);
      const second = parseInt(parts.second, 10);
      if (day === undefined || Number.isNaN(hour) || Number.isNaN(minute) || Number.isNaN(second)) {
        return null;
      }
      return { day, hour: hour % 24, minute, second };
    } catch (_) {
      return null;
    }
  }

  function updateLiveClock(forcedDate) {
    const parts = getCasablancaParts(forcedDate instanceof Date ? forcedDate : new Date());
    if (!parts) {
      if (dom.timeReadout) dom.timeReadout.textContent = '--:--';
      if (dom.statusBadge && dom.statusText && dom.statusIcon) {
        dom.statusBadge.classList.remove('is-open', 'is-closed');
        dom.statusIcon.textContent = '◷';
        dom.statusText.textContent = t('clock_fallback_status');
      }
      if (dom.statusSummary) dom.statusSummary.textContent = t('clock_fallback_summary');
      if (dom.chronoProgress) dom.chronoProgress.hidden = true;
      return;
    }

    const { day, hour, minute, second } = parts;
    const pad = (n) => String(n).padStart(2, '0');

    const secDeg = second * 6;
    const minDeg = minute * 6 + second * 0.1;
    const hourDeg = (hour % 12) * 30 + minute * 0.5;

    if (dom.handHour) dom.handHour.setAttribute('transform', `rotate(${hourDeg} 50 50)`);
    if (dom.handMin) dom.handMin.setAttribute('transform', `rotate(${minDeg} 50 50)`);
    if (dom.handSec) dom.handSec.setAttribute('transform', `rotate(${secDeg} 50 50)`);
    if (dom.timeReadout) dom.timeReadout.textContent = `${pad(hour)}:${pad(minute)}`;

    const mins = hour * 60 + minute;
    let isOpen = false;
    let closeStr = '17:30';
    let openStart = 540;
    let openEnd = 1050;
    let nextKey = 'next_tomorrow_9';

    if (day >= 1 && day <= 5) {
      if (mins >= 540 && mins < 1050) { isOpen = true; closeStr = '17:30'; openStart = 540; openEnd = 1050; }
      else if (mins < 540) { nextKey = 'next_today_9'; }
      else { nextKey = 'next_tomorrow_9'; }
    } else if (day === 6) {
      if (mins >= 540 && mins < 780) { isOpen = true; closeStr = '13:00'; openStart = 540; openEnd = 780; }
      else if (mins < 540) { nextKey = 'next_today_9'; }
      else { nextKey = 'next_monday_9'; }
    } else {
      nextKey = 'next_tomorrow_9';
    }

    if (dom.statusBadge && dom.statusText && dom.statusIcon) {
      dom.statusBadge.classList.toggle('is-open', isOpen);
      dom.statusBadge.classList.toggle('is-closed', !isOpen);
      dom.statusIcon.textContent = isOpen ? '●' : '◐';
      dom.statusText.textContent = isOpen ? t('status_open') : t('status_closed');
    }

    if (dom.statusSummary) {
      if (isOpen) {
        const remTotal = openEnd - mins;
        const rh = Math.floor(remTotal / 60);
        const rm = remTotal % 60;
        const remTxt = rh > 0
          ? t('rem_hours_mins').replace('{h}', rh).replace('{m}', rm)
          : t('rem_mins_only').replace('{m}', rm);
        dom.statusSummary.textContent = t('summary_open_until').replace('{time}', closeStr).replace('{rem}', remTxt);
      } else {
        dom.statusSummary.textContent = t('summary_closed_next').replace('{next}', t(nextKey));
      }
    }

    if (dom.chronoProgress && dom.chronoProgressFill) {
      dom.chronoProgress.hidden = !isOpen;
      if (isOpen) {
        const pct = Math.max(4, Math.min(100, Math.round(((mins - openStart) / (openEnd - openStart)) * 100)));
        dom.chronoProgressFill.style.width = `${pct}%`;
      }
    }
  }

  /* ------------------------------------------------------------------------
     7. INTERACTIVE 3D NFC CARD + ON-DEMAND HD ZOOM & LARGE QR VIEW
     ------------------------------------------------------------------------ */
  let cardRafId = null;

  function applyCardTransformImmediate() {
    cardRafId = null;
    if (!dom.nfcCard) return;
    const baseY = state.nfcFlipped ? 180 : 0;
    dom.nfcCard.style.transform = `rotateX(${state.nfcRotX}deg) rotateY(${baseY + state.nfcRotY}deg)`;
  }

  function scheduleCardTransform() {
    if (cardRafId !== null) return;
    cardRafId = requestAnimationFrame(applyCardTransformImmediate);
  }

  function flipNfcCard() {
    state.nfcFlipped = !state.nfcFlipped;
    state.nfcRotX = 4;
    state.nfcRotY = state.nfcFlipped ? 6 : -6;
    applyCardTransformImmediate();
    if (dom.nfcFlipLabel) dom.nfcFlipLabel.textContent = state.nfcFlipped ? t('nfc_flip_front') : t('nfc_flip_back');
    if (dom.nfcFacePill) dom.nfcFacePill.textContent = state.nfcFlipped ? t('nfc_verso_label') : t('nfc_recto_label');
  }

  function setZoomScale(scaleVal) {
    state.zoomScale = String(scaleVal || '1');
    if (dom.nfcZoomFrame) {
      dom.nfcZoomFrame.setAttribute('data-zoom-level', state.zoomScale);
      dom.nfcZoomFrame.scrollTop = 0;
      dom.nfcZoomFrame.scrollLeft = 0;
    }
    dom.nfcZoomScaleBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.zoomScale === state.zoomScale));
  }

  function syncZoomContent(face) {
    const mode = face === 'verso' ? 'verso' : (face === 'qr' ? 'qr' : 'recto');
    state.activeZoomFace = mode;
    if (!dom.nfcZoomImg) return;

    const map = {
      recto: { src: 'assets/nfc-recto-hd.webp?v=13.0', title: t('nfc_recto_label'), alt: t('nfc_recto_alt'), w: 1268, h: 800 },
      verso: { src: 'assets/nfc-verso-hd.webp?v=13.0', title: t('nfc_verso_label'), alt: t('nfc_verso_alt'), w: 1268, h: 800 },
      qr:    { src: 'assets/nfc-qr-only.png?v=13.0',   title: t('nfc_qr_large'),    alt: t('nfc_qr_alt'),    w: 540,  h: 540 }
    };
    const cfg = map[mode];
    dom.nfcZoomImg.src = cfg.src;
    dom.nfcZoomImg.alt = cfg.alt;
    dom.nfcZoomImg.width = cfg.w;
    dom.nfcZoomImg.height = cfg.h;
    dom.nfcZoomImg.classList.toggle('zoom-lightbox__img--qr', mode === 'qr');
    if (dom.nfcZoomTitle) dom.nfcZoomTitle.textContent = cfg.title;
    if (dom.nfcZoomCaption) dom.nfcZoomCaption.hidden = mode !== 'qr';
    dom.nfcZoomSwitchBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.zoomSelect === mode));
  }

  function openZoomLightbox(face, triggerEl) {
    if (!dom.nfcZoomModal || !dom.nfcZoomImg) return;
    setZoomScale('1');
    syncZoomContent(face);
    openModal(dom.nfcZoomModal, triggerEl);
  }

  function initNfcInteractions() {
    if (!dom.nfcStage || !dom.nfcCard) return;
    let activePointerId = null;
    let gestureMode = 'idle'; // 'idle' | 'pending' | 'drag' | 'scroll'
    let startX = 0, startY = 0, origX = state.nfcRotX, origY = state.nfcRotY;

    const resetGesture = (shouldFlip) => {
      if (activePointerId === null) return;
      const pid = activePointerId;
      activePointerId = null;
      gestureMode = 'idle';
      dom.nfcCard.classList.remove('is-dragging');
      dom.nfcStage.classList.remove('is-interacting');
      try {
        if (dom.nfcStage.hasPointerCapture?.(pid)) dom.nfcStage.releasePointerCapture(pid);
      } catch (_) {}
      if (shouldFlip) flipNfcCard();
    };

    dom.nfcStage.addEventListener('pointerdown', (e) => {
      // Ignore secondary touches or non-primary mouse buttons
      if (activePointerId !== null || (e.pointerType === 'mouse' && e.button !== 0)) return;
      activePointerId = e.pointerId;
      gestureMode = 'pending';
      startX = e.clientX;
      startY = e.clientY;
      origX = state.nfcRotX;
      origY = state.nfcRotY;
      dom.nfcStage.classList.add('is-interacting');
      try { dom.nfcStage.setPointerCapture?.(e.pointerId); } catch (_) {}
    });

    dom.nfcStage.addEventListener('pointermove', (e) => {
      if (e.pointerId !== activePointerId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (gestureMode === 'pending') {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        // If predominantly vertical on touch, yield cleanly to vertical page scroll
        if (e.pointerType === 'touch' && Math.abs(dy) > Math.abs(dx) * 1.25) {
          gestureMode = 'scroll';
          resetGesture(false);
          return;
        }
        gestureMode = 'drag';
        dom.nfcCard.classList.add('is-dragging');
      }

      if (gestureMode === 'drag') {
        state.nfcRotY = Math.max(-34, Math.min(34, origY + dx * 0.28));
        state.nfcRotX = Math.max(-18, Math.min(18, origX - dy * 0.2));
        scheduleCardTransform();
      }
    });

    dom.nfcStage.addEventListener('pointerup', (e) => {
      if (e.pointerId !== activePointerId) return;
      const wasTap = gestureMode === 'pending';
      resetGesture(wasTap);
    });

    // NEVER flip on pointercancel or lostpointercapture
    dom.nfcStage.addEventListener('pointercancel', (e) => {
      if (e.pointerId !== activePointerId) return;
      resetGesture(false);
    });

    dom.nfcStage.addEventListener('lostpointercapture', (e) => {
      if (e.pointerId !== activePointerId) return;
      resetGesture(false);
    });

    dom.nfcStage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        flipNfcCard();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        state.nfcRotY = Math.max(-28, state.nfcRotY - 10);
        scheduleCardTransform();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        state.nfcRotY = Math.min(28, state.nfcRotY + 10);
        scheduleCardTransform();
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. INTERSECTION OBSERVER + REAL TIMER STOPPING (LED & CLOCK)
     ------------------------------------------------------------------------ */
  function initMotionObserver() {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.setAttribute('data-inview', entry.isIntersecting ? 'true' : 'false');
      });
    }, { rootMargin: '60px 0px' });

    $$('.observe-motion').forEach((el) => io.observe(el));
  }

  function initTouchBloom() {
    if (prefersReducedMotion()) return;
    $$('.touch-bloom').forEach((el) => {
      el.addEventListener('pointerdown', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--tx', `${Math.round(e.clientX - r.left)}px`);
        el.style.setProperty('--ty', `${Math.round(e.clientY - r.top)}px`);
        el.classList.add('is-blooming');
        setTimeout(() => el.classList.remove('is-blooming'), 340);
      }, { passive: true });
    });
  }

  let ledIntervalId = null;
  let ledClearTimer = null;
  let ledRunner = null;

  function syncLedTimer() {
    if (!ledRunner) return;
    const shouldRun = !document.hidden && !state.isModalOpen && !prefersReducedMotion() && !dom.html.classList.contains('cp-lite');
    if (shouldRun && !ledIntervalId) {
      ledIntervalId = setInterval(ledRunner, 2150);
    } else if (!shouldRun && ledIntervalId) {
      clearInterval(ledIntervalId);
      ledIntervalId = null;
      clearTimeout(ledClearTimer);
      $$('[data-led-seq].is-led-lit').forEach((el) => el.classList.remove('is-led-lit'));
    }
  }

  function initSequentialLed() {
    if (prefersReducedMotion() || dom.html.classList.contains('cp-lite')) return;
    const allTargets = $$('[data-led-seq]');
    if (!allTargets.length) return;

    let lastLitEl = null;
    let scrollTimer = null;

    window.addEventListener('scroll', () => {
      state.isScrolling = true;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => { state.isScrolling = false; }, 320);
    }, { passive: true });

    const isVisibleInViewport = (el) => {
      if (!el || el.offsetParent === null) return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 && rect.bottom > 12 && rect.top < (window.innerHeight - 12);
    };

    ledRunner = () => {
      const ae = document.activeElement;
      const typing = ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA');
      if (document.hidden || state.isModalOpen || state.isScrolling || typing) return;

      const visibleTargets = allTargets.filter(isVisibleInViewport);
      if (!visibleTargets.length) return;

      allTargets.forEach((el) => el.classList.remove('is-led-lit'));
      clearTimeout(ledClearTimer);

      const prevIdx = lastLitEl ? visibleTargets.indexOf(lastLitEl) : -1;
      const nextEl = visibleTargets[(prevIdx + 1) % visibleTargets.length];
      lastLitEl = nextEl;

      nextEl.classList.add('is-led-lit');
      ledClearTimer = setTimeout(() => {
        nextEl.classList.remove('is-led-lit');
      }, 1780);
    };

    setTimeout(() => {
      if (!document.hidden && !state.isModalOpen) ledRunner();
      syncLedTimer();
    }, 900);
  }

  let clockIntervalId = null;

  function syncClockTimer() {
    const shouldRun = !document.hidden && state.isClockInView;
    if (shouldRun && !clockIntervalId) {
      updateLiveClock();
      clockIntervalId = setInterval(updateLiveClock, 1000);
    } else if (!shouldRun && clockIntervalId) {
      clearInterval(clockIntervalId);
      clockIntervalId = null;
    }
  }

  function initVisibilityAndClockGating() {
    const onVisibility = () => {
      dom.html.classList.toggle('is-page-hidden', document.hidden);
      syncClockTimer();
      syncLedTimer();
    };
    document.addEventListener('visibilitychange', onVisibility);
    dom.html.classList.toggle('is-page-hidden', document.hidden);

    if ('IntersectionObserver' in window && dom.availabilitySection) {
      const clockIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          state.isClockInView = entry.isIntersecting;
          syncClockTimer();
        });
      }, { rootMargin: '80px 0px' });
      clockIO.observe(dom.availabilitySection);
    }

    syncClockTimer();
  }

  /* ------------------------------------------------------------------------
     9. KEYBOARD NAVIGATION HELPERS (Radiogroup & Tablist)
     ------------------------------------------------------------------------ */
  function bindRovingArrowKeys(items, onActivate) {
    items.forEach((item, idx) => {
      item.addEventListener('keydown', (e) => {
        const isRtl = dom.html.dir === 'rtl';
        let nextIdx = -1;
        if (e.key === 'ArrowRight') nextIdx = (idx + (isRtl ? -1 : 1) + items.length) % items.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx + (isRtl ? 1 : -1) + items.length) % items.length;
        else if (e.key === 'ArrowDown') nextIdx = (idx + 1) % items.length;
        else if (e.key === 'ArrowUp') nextIdx = (idx - 1 + items.length) % items.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = items.length - 1;
        if (nextIdx !== -1) {
          e.preventDefault();
          items[nextIdx].focus();
          if (onActivate) onActivate(items[nextIdx]);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. EVENT BINDING & BOOTSTRAP
     ------------------------------------------------------------------------ */
  function bindEvents() {
    dom.langBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.lang !== state.lang) applyLanguage(btn.dataset.lang, true);
      });
    });

    dom.themeBtn?.addEventListener('click', () => {
      applyTheme(state.theme === 'light' ? 'dark' : 'light', true);
    });

    // Honest Share: canonical URL, AbortError handled quietly, verified copy, manual fallback modal
    dom.shareBtn?.addEventListener('click', async () => {
      const shareUrl = CONFIG.CANONICAL_URL;
      const shareData = { title: t('page_title'), text: `${t('brand_chip')} — ${t('owner_name')}`, url: shareUrl };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(shareUrl);
          showToast(t('toast_shared'));
          return;
        } catch (_) {}
      }

      // Open manual fallback dialog instead of falsely claiming copy success
      if (dom.shareInput) dom.shareInput.value = shareUrl;
      openModal(dom.shareModal, dom.shareBtn);
    });

    dom.shareModalClose?.addEventListener('click', () => closeTopModal(dom.shareModal));
    dom.shareModal?.addEventListener('click', (e) => { if (e.target === dom.shareModal) closeTopModal(dom.shareModal); });
    dom.shareSelectBtn?.addEventListener('click', () => {
      if (!dom.shareInput) return;
      dom.shareInput.focus();
      dom.shareInput.select();
      dom.shareInput.setSelectionRange(0, dom.shareInput.value.length);
      showToast(t('toast_share_selected'));
    });

    dom.vcardLinks.forEach((link) => {
      link.addEventListener('click', () => showToast(t('toast_vcard')));
    });

    dom.needBtns.forEach((btn) => {
      btn.addEventListener('click', () => selectNeed(btn.dataset.need, true, true));
    });
    bindRovingArrowKeys(dom.needBtns, (btn) => selectNeed(btn.dataset.need, true, true));

    // Quick Service Guide pills
    dom.guideQ1Btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.guideProfile = btn.dataset.profile;
        dom.guideQ1Btns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (dom.guideQ2Wrap) dom.guideQ2Wrap.hidden = false;
        if (state.guidePriority) renderGuideResults();
      });
    });

    dom.guideQ2Btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.guidePriority = btn.dataset.priority;
        dom.guideQ2Btns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderGuideResults();
      });
    });

    dom.collapseBtn?.addEventListener('click', () => {
      if (dom.step2) dom.step2.hidden = true;
      if (dom.quickGuide) dom.quickGuide.hidden = true;
      dom.needBtns.forEach((btn) => {
        btn.classList.remove('is-selected');
        btn.setAttribute('aria-checked', 'false');
      });
      state.selectedNeed = null;
      state.selectedService = null;
      state.selectedDomain = null;
      updateSelectedTagUI();
    });

    dom.clearServiceBtn?.addEventListener('click', () => {
      state.selectedService = null;
      state.selectedDomain = null;
      updateSelectedTagUI();
      state.messageTouched = false;
      composeWhatsAppMessage();
    });

    dom.nameInput?.addEventListener('input', () => { if (!state.messageTouched) composeWhatsAppMessage(); });
    dom.dateInput?.addEventListener('input', () => { if (!state.messageTouched) composeWhatsAppMessage(); });
    dom.msgTextarea?.addEventListener('input', () => { state.messageTouched = true; updateWhatsAppHref(); });

    dom.binderTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.service;
        if (state.activeBinder === key && !dom.binderPanel.hidden) closeBinderPanel();
        else renderBinderPanel(key, true);
      });
    });
    bindRovingArrowKeys(dom.binderTabs, (tab) => renderBinderPanel(tab.dataset.service, true));

    dom.binderClose?.addEventListener('click', closeBinderPanel);
    dom.binderMoreBtn?.addEventListener('click', () => {
      state.binderExpanded = !state.binderExpanded;
      if (state.activeBinder) renderBinderPanel(state.activeBinder, false);
    });
    dom.binderConsultBtn?.addEventListener('click', () => {
      if (state.activeBinder) transferServiceToConsult(state.activeBinder, null, true);
    });

    dom.hoursToggleBtn?.addEventListener('click', () => {
      const willOpen = dom.hoursDrawer.hidden;
      dom.hoursDrawer.hidden = !willOpen;
      dom.hoursToggleBtn.setAttribute('aria-expanded', String(willOpen));
      if (dom.hoursToggleLabel) dom.hoursToggleLabel.textContent = willOpen ? t('hours_hide_all') : t('hours_show_all');
    });

    dom.nfcFlipBtn?.addEventListener('click', flipNfcCard);
    dom.nfcZoomBtn?.addEventListener('click', () => {
      openZoomLightbox(state.nfcFlipped ? 'verso' : 'recto', dom.nfcZoomBtn);
    });
    dom.nfcModalOpen?.addEventListener('click', () => {
      openModal(dom.nfcModal, dom.nfcModalOpen);
    });

    dom.nfcModalClose?.addEventListener('click', () => closeTopModal(dom.nfcModal));
    dom.nfcModal?.addEventListener('click', (e) => { if (e.target === dom.nfcModal) closeTopModal(dom.nfcModal); });

    dom.nfcZoomClose?.addEventListener('click', () => closeTopModal(dom.nfcZoomModal));
    dom.nfcZoomModal?.addEventListener('click', (e) => { if (e.target === dom.nfcZoomModal) closeTopModal(dom.nfcZoomModal); });

    dom.nfcModalZoomCards.forEach((btn) => {
      btn.addEventListener('click', () => openZoomLightbox(btn.dataset.zoomFace, btn));
    });
    dom.nfcZoomSwitchBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setZoomScale('1');
        syncZoomContent(btn.dataset.zoomSelect);
      });
    });
    dom.nfcZoomScaleBtns.forEach((btn) => {
      btn.addEventListener('click', () => setZoomScale(btn.dataset.zoomScale));
    });

    // Graceful broken image handling without console errors
    $$('img').forEach((img) => {
      img.addEventListener('error', () => { img.classList.add('is-broken'); });
    });
  }

  function initOfficeReminder() {
    const form = $('#office-reminder-form');
    const input = $('#office-reminder-time');
    const status = $('#office-reminder-status');
    if (!form || !input || !status) return;
    const localInputValue = (date) => {
      const pad = (n) => String(n).padStart(2, '0');
      return date.getFullYear() + '-' + pad(date.getMonth()+1) + '-' + pad(date.getDate()) + 'T' + pad(date.getHours()) + ':' + pad(date.getMinutes());
    };
    const stamp = (date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
    const normalizeMin = () => { input.min = localInputValue(new Date()); };
    normalizeMin();
    $('#office-reminder')?.addEventListener('toggle', normalizeMin);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const when = new Date(input.value);
      if (!Number.isFinite(when.getTime()) || when <= new Date()) {
        status.textContent = t('reminder_invalid'); status.hidden = false; return;
      }
      const eventTitle = t('reminder_event');
      const now = new Date();
      const content = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//CartePro Maroc//FIACCOF//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT',
        'UID:fiaccof-' + now.getTime() + '@cartepro414-alt.github.io',
        'DTSTAMP:' + stamp(now),'DTSTART:' + stamp(when),
        'DTEND:' + stamp(new Date(when.getTime()+15*60000)),
        'SUMMARY:' + eventTitle, 'DESCRIPTION:FIACCOF - ' + CONFIG.PHONE_DISPLAY,
        'URL:' + CONFIG.CANONICAL_URL,
        'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:FIACCOF','END:VALARM',
        'END:VEVENT','END:VCALENDAR',''].join('\r\n');
      const url = URL.createObjectURL(new Blob([content], { type:'text/calendar;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url; link.download = 'FIACCOF-rappel.ics';
      document.body.append(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 15000);
      status.textContent = t('reminder_ready'); status.hidden = false;
    });
  }

  function init() {
    const mem = navigator.deviceMemory || 4;
    const cores = navigator.hardwareConcurrency || 4;
    if (mem <= 2 || cores <= 2) dom.html.classList.add('cp-lite');

    if (!CONFIG.SHOW_OPCA_BADGE && dom.opcaMonument) {
      dom.opcaMonument.hidden = true;
    }

    let savedLang = CONFIG.DEFAULT_LANG;
    let savedTheme = CONFIG.DEFAULT_THEME;
    try {
      savedLang = localStorage.getItem(CONFIG.STORAGE_LANG) || CONFIG.DEFAULT_LANG;
      savedTheme = localStorage.getItem(CONFIG.STORAGE_THEME) || CONFIG.DEFAULT_THEME;
    } catch (_) {}

    applyTheme(savedTheme, false);
    applyLanguage(savedLang, false);
    bindEvents();
    initOfficeReminder();
    initNfcInteractions();
    initMotionObserver();
    initTouchBloom();
    initSequentialLed();
    initVisibilityAndClockGating();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
