// Twinkle – أسئلة علي. One source for the form (index.html) and the read view (admin.html).
window.TW_Q = (function () {
  const PHOTO_TIPS = 'صوّر في نور النهار، على خلفية سادة فاتحة، والمنتج في نص الصورة ومش مقصوص. من غير وشوش.';
  const GENDER = { k: 'gender', type: 'chips', label: 'لمين؟', opts: ['رجالي', 'حريمي', 'للجنسين'] };
  const UNSURE = 'مش متأكد';

  const house = [{"ar": "ألف ليلة وليلة", "en": "1001 Nights", "sku": "TW-381", "g": "للجنسين"}, {"ar": "ثري جي", "en": "3G", "sku": "TW-387", "g": ""}, {"ar": "فور جي", "en": "4G", "sku": "TW-388", "g": ""}, {"ar": "الأماكن", "en": "Al Amaken", "sku": "TW-393", "g": "للجنسين"}, {"ar": "الحجر الأسود", "en": "Al Hajar Al Aswad", "sku": "TW-394", "g": "للجنسين"}, {"ar": "الأسطورة", "en": "Al Ostoura", "sku": "TW-395", "g": "للجنسين"}, {"ar": "عود بحريني", "en": "Bahraini Oud", "sku": "TW-418", "g": "للجنسين"}, {"ar": "بصمة", "en": "Basmat", "sku": "TW-419", "g": "للجنسين"}, {"ar": "بيانكا نوكتيل", "en": "Bianca Noctelle", "sku": "Bianca Noctelle", "g": ""}, {"ar": "بلاك ليكزس", "en": "Black Lexus", "sku": "TW-423", "g": ""}, {"ar": "بلو فور مان", "en": "Blue for Men", "sku": "TW-434", "g": ""}, {"ar": "بوبي جيلي", "en": "Bobby Jelly", "sku": "TW-439", "g": ""}, {"ar": "عود كمبودي", "en": "Cambodian Oud", "sku": "TW-454", "g": "للجنسين"}, {"ar": "مسك كشميري", "en": "Cashmere Musk", "sku": "TW-x376", "g": "للجنسين"}, {"ar": "تشيليز", "en": "Chilies", "sku": "TW-461", "g": "للجنسين"}, {"ar": "كلير", "en": "Clear", "sku": "TW-464", "g": "للجنسين"}, {"ar": "مسك متسلق", "en": "Climbing Musk", "sku": "TW-465", "g": "للجنسين"}, {"ar": "جوز الهند", "en": "Coconut", "sku": "TW-470", "g": "للجنسين"}, {"ar": "جوليا", "en": "Julia", "sku": "TW-541", "g": ""}, {"ar": "ليكويد جولد", "en": "Liquid Gold", "sku": "TW-575", "g": "للجنسين"}, {"ar": "مارشميلو", "en": "Marshmallow", "sku": "TW-589", "g": ""}, {"ar": "مخلط الإمارات", "en": "Mukhallat Al Emarat", "sku": "TW-599", "g": "للجنسين"}, {"ar": "مخلط ماء الذهب", "en": "Mukhallat Ma Al Dhahab", "sku": "TW-600", "g": "للجنسين"}, {"ar": "مسك الطهارة", "en": "Musk Al Tahara", "sku": "TW-601", "g": "للجنسين"}, {"ar": "مسك توت", "en": "Musk Berry", "sku": "TW-602", "g": "للجنسين"}, {"ar": "مسك شوكولاتة", "en": "Musk Chocolate", "sku": "TW-603", "g": "للجنسين"}, {"ar": "مسك مكة", "en": "Musk Makkah", "sku": "TW-604", "g": "للجنسين"}, {"ar": "مسك رمان", "en": "Musk Pomegranate", "sku": "TW-605", "g": "للجنسين"}, {"ar": "مسك بودرة", "en": "Musk Powder", "sku": "TW-606", "g": "للجنسين"}, {"ar": "مسك سويت جيرلز", "en": "Musk Sweet Girls", "sku": "TW-607", "g": ""}, {"ar": "عود عماني", "en": "Omani Oud", "sku": "TW-620", "g": "للجنسين"}, {"ar": "أومبري فالي", "en": "Ombre Valley", "sku": "TW-623", "g": "للجنسين"}, {"ar": "عود الذهب", "en": "Oud Al Dhahab", "sku": "TW-636", "g": "للجنسين"}, {"ar": "عود إميلارد", "en": "Oud Emillard", "sku": "TW-638", "g": "للجنسين"}, {"ar": "عود مبخر", "en": "Oud Mubakhar", "sku": "TW-641", "g": "للجنسين"}, {"ar": "عود نوار", "en": "Oud Noir", "sku": "TW-642", "g": "للجنسين"}, {"ar": "عود زعفران", "en": "Oud Saffron", "sku": "TW-643", "g": "للجنسين"}, {"ar": "بلاتوه", "en": "Plateau", "sku": "TW-652", "g": "للجنسين"}, {"ar": "صندل", "en": "Sandalwood", "sku": "TW-670", "g": "للجنسين"}, {"ar": "صقر الجزيرة", "en": "Saqr Al Jazeera", "sku": "TW-672", "g": ""}, {"ar": "سوفاج أوفر ريد", "en": "Sauvage Overred", "sku": "TW-675", "g": ""}, {"ar": "شي عود", "en": "She Oud", "sku": "TW-682", "g": ""}, {"ar": "مسك الحرير", "en": "Silk Musk", "sku": "TW-691", "g": "للجنسين"}, {"ar": "سلطان العطور", "en": "Sultan of Perfumes", "sku": "TW-704", "g": "للجنسين"}, {"ar": "سويت كوفي", "en": "Sweet Coffee", "sku": "TW-706", "g": "للجنسين"}, {"ar": "ورد طائفي", "en": "Taif Rose", "sku": "TW-707", "g": "للجنسين"}, {"ar": "توينكل عود", "en": "Twinkle Oud", "sku": "TW-721", "g": "للجنسين"}, {"ar": "فانيليا", "en": "Vanilla", "sku": "TW-724", "g": "للجنسين"}];

  const sections = [
    {
      id: 'branches', icon: '🏬', title: 'الفروع',
      intro: 'الموقع وجوجل بيعرضوا فروع، وعايزين نتأكد إن كل فرع مكتوب موجود فعلاً وعنوانه ومواعيده صح.',
      qs: [
        {
          id: 'branch_list', title: 'الفروع المكتوبة على الموقع دلوقتي',
          why: 'دي الفروع اللي ظاهرة في صفحات الموقع. قولنا كل واحد حالته إيه.',
          items: [
            { id: 'dokki', label: 'فرع الدقي' },
            { id: 'seven_stars', label: 'فرع سيفن ستارز مول' },
            { id: 'carrefour', label: 'كشك كارفور البنفسج (التجمع)', sub: 'قدام مدخل كارفور' },
            { id: 'sohar', label: 'صحار مول (عُمان)' },
            { id: 'oasis_dubai', label: 'أواسيس مول دبي' },
            { id: 'cenomi_riyadh', label: 'سينومي ذا فيو الرياض' }
          ],
          fields: [
            { k: 'status', type: 'chips', label: 'حالته', opts: ['فرع بتاعنا وشغال', 'اتقفل', 'مش بتاعنا (موزّع أو شريك)', UNSURE] },
            { k: 'address', type: 'text', label: 'العنوان بالظبط', ph: 'مثال: الدور الأرضي، جنب البوابة 3' },
            { k: 'hours', type: 'text', label: 'المواعيد', ph: 'مثال: كل يوم من 11 الصبح لـ 12 بالليل' },
            { k: 'phone', type: 'text', label: 'رقم الفرع (لو في)', ph: '01xxxxxxxxx', dir: 'ltr' },
            { k: 'photos', type: 'photos', label: 'صورة الواجهة (اختياري)', max: 3 }
          ]
        },
        {
          id: 'branch_other', title: 'فرع تالت أو أي فرع مش في القايمة',
          why: 'عندنا 3 فروع في مصر وعنوان التالت ناقص. لو في فرع النادي الأهلي في مدينة نصر أو أي فرع تاني، اكتبه هنا.',
          fields: [
            { k: 'name', type: 'text', label: 'اسم الفرع', ph: 'مثال: فرع النادي الأهلي – مدينة نصر' },
            { k: 'address', type: 'area', label: 'العنوان بالتفصيل' },
            { k: 'maps', type: 'text', label: 'لينك جوجل ماب (لو معاك)', ph: 'https://maps.app.goo.gl/...', dir: 'ltr' },
            { k: 'hours', type: 'text', label: 'المواعيد' },
            { k: 'phone', type: 'text', label: 'رقم الفرع (لو في)', dir: 'ltr' },
            { k: 'photos', type: 'photos', label: 'صورة الفرع من برّه ومن جوّه', max: 4 }
          ]
        },
        {
          id: 'online_branch', title: 'طلبات الموقع بتتجهز منين؟',
          why: 'عشان نربط مخزون الموقع بالفرع الصح.',
          fields: [
            { k: 'branch', type: 'text', label: 'الفرع أو المخزن اللي بيجهّز ويشحن أوردرات الموقع', ph: 'مثال: الدقي' },
            { k: 'notes', type: 'area', label: 'ملاحظات (اختياري)' }
          ]
        },
        {
          id: 'pos_branches', title: 'السيستم القديم في الفروع',
          why: 'السيستم القديم (SMART CASHIER) فيه فرع واحد بس اسمه SEVEN STAR MALL.',
          fields: [
            { k: 'only_seven', type: 'chips', label: 'السيستم ده شغال في سيفن ستارز بس؟', opts: ['أيوه سيفن ستارز بس', 'لأ، في فروع تانية عليه', UNSURE] },
            { k: 'others', type: 'area', label: 'الفروع التانية بتسجّل البيع والمخزون إزاي؟', ph: 'مثال: كشكول، شيت إكسل، واتساب...' }
          ]
        }
      ]
    },
    {
      id: 'contact', icon: '📞', title: 'الأرقام والإيميل والسوشيال',
      intro: 'الموقع فيه أكتر من رقم وإيميلين مختلفين. عايزين نعرف أنهي شغال فعلاً.',
      qs: [
        {
          id: 'phones', title: 'الأرقام دي بتاعة مين؟',
          items: [
            { id: 'p01112311525', label: '01112311525', sub: 'رقم الواتساب على الموقع', ltr: true },
            { id: 'p01108583755', label: '01108583755', sub: 'الرقم اللي على جوجل', ltr: true },
            { id: 'p01016090663', label: '01016090663', sub: 'مكتوب في صفحة التواصل', ltr: true },
            { id: 'p96877803882', label: '+968 7780 3882', sub: 'رقم عُمان', ltr: true }
          ],
          fields: [
            { k: 'status', type: 'chips', label: 'الرقم ده', opts: ['رقم الشركة وشغال', 'رقم شخصي، ميتكتبش', 'قديم أو مقفول', UNSURE] },
            { k: 'whatsapp', type: 'chips', label: 'عليه واتساب؟', opts: ['أيوه', 'لأ'] },
            { k: 'who', type: 'text', label: 'مين بيرد عليه؟', ph: 'مثال: خدمة العملاء من 12 الضهر لـ 10 بالليل' }
          ]
        },
        {
          id: 'email', title: 'أنهي إيميل حد بيفتحه فعلاً؟',
          why: 'الفوتر مكتوب فيه perfumetwinkle@gmail.com وصفحة التواصل مكتوب فيها info@twinkleperfume.com.',
          fields: [
            { k: 'which', type: 'chips', label: 'الإيميل اللي بيتفتح', opts: ['perfumetwinkle@gmail.com', 'info@twinkleperfume.com', 'الاتنين', 'ولا واحد'], ltr: true },
            { k: 'other', type: 'text', label: 'لو في إيميل تاني اكتبه', dir: 'ltr' }
          ]
        },
        {
          id: 'tiktok', title: 'حساب تيك توك الصح',
          why: 'الموقع مكتوب فيه @twinkle_perfume وجوجل مكتوب فيه @twinkleperfumes.',
          fields: [
            { k: 'which', type: 'chips', label: 'الحساب', opts: ['@twinkle_perfume', '@twinkleperfumes', 'الاتنين بتوعنا', 'حاجة تانية'], ltr: true },
            { k: 'other', type: 'text', label: 'لو حاجة تانية اكتبها', dir: 'ltr' },
            { k: 'photos', type: 'photos', label: 'سكرين شوت من صفحة الحساب (اختياري)', max: 2 }
          ]
        }
      ]
    },
    {
      id: 'shipping', icon: '🚚', title: 'الشحن والدفع والمرتجع',
      intro: 'اكتب اللي بيحصل فعلاً النهارده، مش اللي المفروض يحصل. القرار النهائي في السياسة عند أيمن.',
      qs: [
        {
          id: 'courier', title: 'بنشحن مع مين؟',
          fields: [
            { k: 'name', type: 'text', label: 'اسم شركة الشحن (أو أكتر من شركة)', ph: 'مثال: بوسطة، أرامكس، مندوب خاص' }
          ]
        },
        {
          id: 'ship_cairo', title: 'التوصيل للقاهرة والجيزة',
          fields: [
            { k: 'days', type: 'text', label: 'بياخد كام يوم؟', ph: 'مثال: من يوم لـ يومين' },
            { k: 'fee', type: 'num', label: 'مصاريف الشحن', unit: 'جنيه' }
          ]
        },
        {
          id: 'ship_gov', title: 'التوصيل لباقي المحافظات',
          fields: [
            { k: 'days', type: 'text', label: 'بياخد كام يوم؟', ph: 'مثال: من 2 لـ 4 أيام' },
            { k: 'fee', type: 'num', label: 'مصاريف الشحن', unit: 'جنيه' },
            { k: 'except', type: 'area', label: 'محافظات مش بنشحنلها أو سعرها مختلف', ph: 'مثال: أسوان والبحر الأحمر 120 جنيه' }
          ]
        },
        {
          id: 'open_pkg', title: 'العميل يقدر يفتح الشحنة قبل ما يدفع؟',
          fields: [
            { k: 'answer', type: 'chips', label: 'اختار', opts: ['أيوه يفتح ويجرّب', 'يفتح ويشوف بس من غير تجربة', 'لأ، يدفع الأول', 'على حسب شركة الشحن'] }
          ]
        },
        {
          id: 'pickup', title: 'ينفع العميل يطلب من الموقع ويستلم من الفرع؟',
          fields: [
            { k: 'answer', type: 'chips', label: 'اختار', opts: ['أيوه من أي فرع', 'أيوه من فروع معيّنة', 'لأ'] },
            { k: 'which', type: 'text', label: 'لو فروع معيّنة، أنهي؟' }
          ]
        },
        {
          id: 'payment_now', title: 'العميل بيدفع إزاي فعلاً النهارده؟',
          why: 'الموقع مكتوب فيه فيزا وميزة وفودافون كاش، بس صفحة الطلب فيها الدفع عند الاستلام بس.',
          fields: [
            { k: 'ways', type: 'multi', label: 'اختار كل اللي بيحصل', opts: ['كاش عند الاستلام', 'إنستاباي', 'فودافون كاش أو محفظة', 'فيزا في الفرع', 'تحويل بنكي'] },
            { k: 'notes', type: 'text', label: 'ملاحظات (اختياري)' }
          ]
        },
        {
          id: 'gulf_now', title: 'بيجيلنا طلبات من الخليج؟',
          fields: [
            { k: 'answer', type: 'chips', label: 'اختار', opts: ['أيوه وبنشحنها', 'أيوه بس بنعتذر', 'لأ مفيش'] },
            { k: 'how', type: 'area', label: 'لو بنشحن: إزاي؟ (شركة الشحن، العميل بيدفع إزاي، بياخد كام يوم، المصاريف تقريباً)' }
          ]
        },
        {
          id: 'returns_now', title: 'لو عميل عايز يرجّع حاجة، بيحصل إيه؟',
          fields: [
            { k: 'what', type: 'chips', label: 'بنعمل إيه؟', opts: ['بنبدّل بس', 'بنرجّع الفلوس', 'الاتنين', 'مش بنرجّع'] },
            { k: 'ship', type: 'chips', label: 'مين بيدفع شحن المرتجع؟', opts: ['العميل', 'إحنا', 'على حسب السبب'] },
            { k: 'refund', type: 'multi', label: 'الفلوس بترجع إزاي؟', opts: ['كاش من الفرع', 'إنستاباي', 'محفظة', 'مع المندوب'] },
            { k: 'notes', type: 'area', label: 'أي تفاصيل تانية', ph: 'مثال: العطر المفتوح مبيترجعش إلا لو فيه عيب' }
          ]
        }
      ]
    },
    {
      id: 'unknown', icon: '🔎', title: 'عطور مش واضحة في السيستم',
      intro: 'دي أصناف في ملف الكاشير (Items_Export) مش عارفين هي إيه بالظبط، فمش على الموقع لسه.',
      qs: [
        {
          id: 'unknown8', title: 'الأصناف دي مستوحاة من إيه؟',
          why: 'الرقم اللي جنب الاسم هو كود الصنف في الكاشير، والجرامات هي الرصيد.',
          items: [
            { id: 'c8485511', label: 'امواج ايمليو', sub: 'كود 8485511 · شرقي B+ · 118 جرام' },
            { id: 'c6731257', label: 'امواج لايتث', sub: 'كود 6731257 · شرقي B+ · 114 جرام · Lyric رجالي ولا حريمي؟' },
            { id: 'c5488289', label: 'امواج لوستر', sub: 'كود 5488289 · شرقي B+ · 80 جرام' },
            { id: 'c9818040', label: 'بي ام (b m)', sub: 'كود 9818040 · رجالي · 120 جرام' },
            { id: 'c5327841', label: 'بو', sub: 'كود 5327841 · شرقي B · 43 جرام' },
            { id: 'c570', label: 'التراميل (Le Tramel)', sub: 'كود 570 · رجالي · 136 جرام' },
            { id: 'c510', label: 'غرام', sub: 'كود 510 · شرقي C · 138 جرام' },
            { id: 'c333333', label: 'جاكوار جرين', sub: 'كود 333333 · رجالي · 134 جرام' }
          ],
          fields: [
            { k: 'kind', type: 'chips', label: 'ده إيه؟', opts: ['مستوحى من عطر معروف', 'خلطة توينكل خاصة', 'مش عطر (فواحة أو حاجة تانية)', UNSURE] },
            { k: 'original', type: 'text', label: 'لو مستوحى: اسم العطر الأصلي والبراند', ph: 'مثال: Amouage Lyric Man', dir: 'ltr' },
            GENDER,
            { k: 'notes', type: 'text', label: 'لو خلطة: ريحته إيه؟', ph: 'مثال: عود وورد وعنبر' },
            { k: 'photos', type: 'photos', label: 'صورة الزجاجة أو الاستيكر (اختياري)', max: 2 }
          ]
        },
        {
          id: 'guesses4', title: 'ربطنا الأصناف دي بعطور على الموقع، صح؟',
          items: [
            { id: 'c408', label: 'ارماني كود بلاك (كود 408)', sub: 'ربطناه بـ Armani Code – Giorgio Armani' },
            { id: 'c629', label: 'ون مليون جولد (كود 629)', sub: 'ربطناه بـ 1 Million Golden Oud – Paco Rabanne' },
            { id: 'c577', label: 'لوجيان جرلان (كود 577)', sub: 'ربطناه بـ Mon Guerlain – Guerlain' },
            { id: 'c625', label: 'اون ذا ستار (كود 625)', sub: 'ربطناه بـ On The Beach – Louis Vuitton' }
          ],
          fields: [
            { k: 'ok', type: 'chips', label: 'الربط ده', opts: ['صح', 'غلط', UNSURE] },
            { k: 'real', type: 'text', label: 'لو غلط: هو مستوحى من إيه؟', dir: 'ltr' }
          ]
        },
        {
          id: 'paradoxe', title: 'برادا باراودكس (كود 2365824)',
          why: 'مسجّل في السيستم 100. مش عارفين ده زيت ولا زجاجات جاهزة.',
          fields: [
            { k: 'unit', type: 'chips', label: 'الرصيد ده', opts: ['زيت بالجرام', 'زجاجات جاهزة بالعدد', UNSURE] }
          ]
        },
        {
          id: 'chocolate', title: 'مسك شوكولاتة (كود 603) وشوكولاتة مسك (كود 462)',
          fields: [
            { k: 'same', type: 'chips', label: 'هما', opts: ['نفس الريحة', 'ريحتين مختلفين', UNSURE] }
          ]
        },
        {
          id: 'freshener', title: 'الزيوت دي للجسم ولا فواحة للجو؟',
          why: 'عندهم رصيد كبير، وحاطينهم مؤقتاً "مش على الموقع".',
          items: [
            { id: 'vanilla', label: 'فانيليا', sub: '875 جرام' },
            { id: 'black_ice', label: 'بلاك آيس', sub: '896 جرام' },
            { id: 'strawberry', label: 'فراولة', sub: '745 جرام' },
            { id: 'apple', label: 'تفاح', sub: '350 جرام' }
          ],
          fields: [
            { k: 'use', type: 'chips', label: 'ده', opts: ['زيت عطر للجسم', 'زيت فواحة للجو', UNSURE] }
          ]
        },
        {
          id: 'grams', title: 'كام جرام زيت بيدخل في كل زجاجة؟',
          why: 'عشان سيستم الكاشير الجديد يخصم المخزون صح. لو مش متأكد اكتب التقريبي.',
          fields: [
            { k: 'p40', type: 'num', label: 'برفان 40 مل', unit: 'جرام' },
            { k: 'p60', type: 'num', label: 'برفان 60 مل', unit: 'جرام' },
            { k: 'p110', type: 'num', label: 'برفان 110 مل', unit: 'جرام' },
            { k: 'o6', type: 'num', label: 'زيت 6 مل', unit: 'جرام' },
            { k: 'o12', type: 'num', label: 'زيت 12 مل', unit: 'جرام' },
            { k: 'o20', type: 'num', label: 'زيت 20 مل', unit: 'جرام' }
          ]
        }
      ]
    },
    {
      id: 'blends', icon: '🌸', title: 'مكونات خلطات توينكل',
      intro: 'دي العطور اللي مالهاش أصل عالمي، فمفيش حد يعرف مكوناتها غيرك. صفحتها على الموقع من غير جدول مكونات. اكتب اللي تعرفه، حتى لو وصف بسيط زي "عود وورد وفانيليا". مش لازم تخلّصهم مرة واحدة، كل عطر بيتحفظ لوحده.',
      qs: [
        {
          id: 'house48', title: 'مكونات كل عطر', compact: true,
          items: house.map(h => ({ id: h.sku.replace(/[^A-Za-z0-9-]/g, '_'), label: h.ar + ' · ' + h.en, sub: (h.sku.startsWith('TW') ? 'كود ' + h.sku.replace(/^TW-?x?/i, '') : '') + (h.g ? ' · على الموقع: ' + h.g : '') })),
          fields: [
            { k: 'top', type: 'text', label: 'الافتتاحية (أول ما ترش)', ph: 'مثال: برجموت، زعفران' },
            { k: 'heart', type: 'text', label: 'القلب (بعد ربع ساعة)', ph: 'مثال: ورد، ياسمين' },
            { k: 'base', type: 'text', label: 'القاعدة (اللي بيفضل على الجلد)', ph: 'مثال: عود، عنبر، مسك' },
            GENDER,
            { k: 'desc', type: 'area', label: 'لو مش عارف المكونات، اوصف الريحة بكلامك', ph: 'مثال: ريحة دافية وحلوة، شبه البخور، بتنفع للسهرات' },
            { k: 'photos', type: 'photos', label: 'صورة الزجاجة (اختياري)', max: 3 }
          ]
        }
      ]
    },
    {
      id: 'bottle', icon: '📏', title: 'مقاسات الزجاجة السودة',
      intro: 'عشان علبة "From Day to Night" تتقص على مقاس الزجاجة بالظبط. الزجاجة السودة أم الغطا المضلّع. لو معاك كاليبر (قدمة) استخدمه، ولو مفيش مسطرة عادية. اكتب بالملّي.',
      qs: [
        {
          id: 'black_bottle', title: 'مقاس كل حجم',
          items: [
            { id: 'ml40', label: 'الزجاجة 40 مل' },
            { id: 'ml60', label: 'الزجاجة 60 مل' },
            { id: 'ml110', label: 'الزجاجة 110 مل' }
          ],
          fields: [
            { k: 'w', type: 'num', label: 'العرض (من قدّام)', unit: 'ملّي' },
            { k: 'd', type: 'num', label: 'السُمك (من الجنب)', unit: 'ملّي' },
            { k: 'h_cap', type: 'num', label: 'الطول كله بالغطا', unit: 'ملّي' },
            { k: 'h', type: 'num', label: 'الطول من غير الغطا', unit: 'ملّي' },
            { k: 'photos', type: 'photos', label: 'صورتين: الزجاجة جنب المسطرة من قدّام ومن الجنب', max: 4 }
          ]
        }
      ]
    },
    {
      id: 'photos', icon: '📸', title: 'صور ناقصة',
      intro: PHOTO_TIPS + ' أي صورة هتترفع هنا بتوصل لأيمن الأول، وبعدين بتتظبط وتتحط على الموقع بعد موافقته.',
      qs: [
        {
          id: 'missing_photos', title: 'صور محتاجينها',
          items: [
            { id: 'brooches', label: 'البروشات', sub: 'كل بروش لوحده في صورة' },
            { id: 'sage_cord', label: 'سوار الخيط اللون Sage', sub: 'الاستاند، وبعدين كل charm لوحده' },
            { id: 'black_jar', label: 'البرطمان الأسود أبو غطا دهب (أورينتال)', sub: 'الصورة القديمة مقصوصة' },
            { id: 'house_bottles', label: 'زجاجات خلطات توينكل', sub: 'لو مصوّرتهاش تحت في قسم المكونات، ارفعها هنا واكتب الاسم' }
          ],
          fields: [
            { k: 'photos', type: 'photos', label: 'الصور', max: 15 },
            { k: 'notes', type: 'text', label: 'اكتب اسم كل منتج في الصور (اختياري)' }
          ]
        },
        {
          id: 'any_photos', title: 'أي صور تانية عايز تبعتها',
          multi: true,
          fields: [
            { k: 'what', type: 'text', label: 'الصور دي لإيه؟', ph: 'مثال: صورة جديدة لعطر Khamrah' },
            { k: 'photos', type: 'photos', label: 'الصور', max: 15 }
          ]
        }
      ]
    },
    {
      id: 'notes', icon: '✍️', title: 'ملاحظات لأيمن',
      qs: [
        {
          id: 'free_notes', title: 'أي حاجة غلط شايفها على الموقع أو عايز تقولها',
          multi: true,
          fields: [{ k: 'text', type: 'area', label: 'اكتب هنا' }]
        }
      ]
    }
  ];

  // Questions that only Ayman decides (shown in the read view only, never on Ali's page).
  const aymanOnly = [
    'طرق الدفع على الموقع: كاش عند الاستلام بس، ولا نفعّل دفع أونلاين (Paymob)؟',
    'الخليج: نشيل كلام الشحن للخليج، ولا "الخليج بالطلب على واتساب"، ولا نضيف دول الخليج في الشيك أوت؟',
    'الإيميل الرسمي اللي يتكتب في كل الموقع (بعد ما علي يقول أنهي بيتفتح).',
    'سياسة الاسترجاع النهائية: 14 يوم للمقفول، المفتوح لو فيه عيب بس، ومين يدفع شحن المرتجع.',
    'نشيل "منذ 2020" من الموقع (موجودة في 6 أماكن)؟',
    'بانرات Signature وOriental: نربطها مؤقتاً بالأكثر مبيعاً والزيوت، ولا ننزّل خط Signature، ولا نشيلها؟',
    'الموافقة على ملف تصليحات المنتجات (منتجات التست، المكررات، الأسماء، الـ meta).',
    'شحن رصيد Higgsfield (حوالي 420-500 كريدت) لصور الـ 209 عطر اللي بصور عامة، ولا نعملها على Lovart؟',
    'تصليحات السرعة (فيديوهات الهوم، البانرات، صور PNG) والترجمة واتجاه الصفحة بالعربي: موافقة على كل بند.',
    'رقم تليفون عام لفرع كارفور على جوجل (ولا نسيبه فاضي).',
    'أسعار زيوت التولة (12 / 6 / 3 جرام) وإمتى تنزل على الموقع.',
    'علبة From Day to Night: اتجاه التدرّج، نص ضهر العلبة، وصيغة ملف المطبعة.',
    'الموقع الجديد: تختار الشكل (Noir / Ivory / Pop) وتوافق على عمل الريبو.',
    'أسعار القطع في الكاشير (علب، زجاج فاضي، أتومايزر، فواحات).'
  ];

  return { sections, aymanOnly, PHOTO_TIPS };
})();
