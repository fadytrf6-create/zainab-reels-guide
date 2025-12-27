import React, { useState, useEffect } from 'react';
import { 
  Camera, 
  Video, 
  PlayCircle, 
  ClipboardList, 
  ChevronRight, 
  Sparkles, 
  AlertTriangle, 
  FileText, 
  Award, 
  Zap, 
  User, 
  Palette, 
  CheckCircle2, 
  Circle,
  Heart
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  
  // State لإدارة حالة الإنجاز (Checklist)
  const [completedReels, setCompletedReels] = useState({});

  useEffect(() => {
    setIsVisible(false);
    setTimeout(() => setIsVisible(true), 50);
  }, [activeTab]);

  const toggleComplete = (id) => {
    setCompletedReels(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const reelsData = [
    {
      id: 1,
      title: "1. ريل: مقبرة الوعود الكذابة",
      hook: "ادخلي الكادر وإنتي شايلة كيس أسود كبير كأنه كيس زبالة، وارميه بكل قوتك على الترابيزة قدام الكاميرا لحد ما يعمل صوت خبطة عالية، وعلب \"لولي\" الفاضية تخرج منه وتملى المكان. بصي للكاميرا بحدة وقولي: \"أنا مش ببيعلك منتجات هتتركن .. أنا ببيعلك الالتزام اللي في الكيس ده!\"",
      script: "\"شفتي الكومة دي؟ (وارفيعهم قدام الكاميرا) دي مش زبالة، دي فلوس ووقت ومجهود متركنش على الرف زي باقي المنتجات. أنا عارفة إنك زهقتي، وعارفة إن تليفونك مليان صور لمنتجات (شوحي بايدك قدام الكاميرا من اليمين للشمال) جربتيها شهر ورميتيها وقلتي 'مفيش فايدة'. الوجع مش في الفلوس اللي ضاعت، الوجع في كل مرة بتبصي فيها في المراية وبتحسي إن شعرك بيخف وإنتي واقفة عاجزة. أنا هنا عشان أقولك إن السر مش في المعجزات، السر في النفس الطويل. العلب الفاضية دي هي الدليل إني مش بطلع أتكلم وخلاص، أنا جربت في نفسي وفي بنتي كل نقطة قبل ما أوصلك النتيجة اللي بتبهرك دلوقتي. لو إنتي من النوع اللي بيفقد الأمل بسرعة، الفيديو ده مش ليكي. منتجاتنا للي عايزة توصل للنتيجة دي بجد (شاوري على كومة العلب).\"",
      cta: "لو مستعدة تلتزمي وتوصلي لآخر إزازة، سيبي كلمة (التزام) في الكومنتات وهقلك انسب حل لمشكلتك ومتنسيش تعملي (save) عشان ترجعي للفيدو دة في وقت .",
      icon: <Video className="w-5 h-5" />
    },
    {
      id: 2,
      title: "2. ريل: \"رعب الفراغات\" (PDF إنبات المقدمة)",
      hook: "اقفي قدام الكاميرا، وحطي كف إيدك (4 أصابع) بالعرض على جبهتك (بين حواجبك وبداية طرحتك). لو في مساحة فاضية زيادة فوق صوابعك، هزي راسك بـ \"لأ\" وانتي مرعوبة، وقولي بصدمة: \"لو صوابعك الـ 4 ملهومش مكان هنا.. يبقى إنتي في مرحلة الخطر وشعرك بيودعك!\"",
      script: "\"أصعب إحساس في الدنيا إنك تحسي إن ملامح أنوثتك بتهرب منك. الفراغات اللي في مقدمة راسك دي مش مجرد شعر وقع، دي 'جرس إنذار' (قوليها بصدمة) بيقولك إنك لو ملحقتيش البصيلات دي دلوقتي، بعد سنة بالظبط المكان ده هيبقى جلد ميت، ومفيش أي زيت في العالم هينبته تاني. بتهربي وتداريها بالبندانة؟ البندانة هي اللي بتموتها زيادة بضغطها. بتخافي تسرحي شعرك لورا عشان شكلك بيبان أكبر بـ 10 سنين؟ الوجع ده أنا عشته، وكنت ببكي لما أشوف منبت شعري بيرجع لورا كل يوم. أنا مش هسيبك تعيشي الرعب ده لوحدك. قعدت شهور أدرس إيه اللي بيحيي البصيلات دي من تاني، وجمعتلك الخلاصة في PDF واحد فيه 'خطة الطوارئ' باليوم.\"",
      cta: "اكتبي كلمة (إنبات) وهبعتلك الخطة اللي رجعتلي شعري وشعر بنتي فوراً ومتنسيش تعملي (save) عشان ترجعي للفيدو دة في وقت.",
      icon: <AlertTriangle className="w-5 h-5" />
    },
    {
      id: 3,
      title: "3. ريل: \"جريمة في حق المشط\" (PDF الفيتامينات والتحاليل)",
      hook: "امسكي مشطك وهو مليان \"كتلة شعر\" كبيرة متجمعة، وبصي للمشط بقرف وزعل، وهاتي مقص وقصي كتلة الشعر دي نصين وهي في المشط, وقولي بغضب: \"بلاش تضحكي على نفسك وتشتري زيوت تانية.. المشكلة مش في شعرك!\"",
      script: "\"كل شعرة بتقع في المشط ده هي حتة من نفسيتك بتقع معاها. إنتي بتصرفي ميزانية الشهر على كريمات وزيوت براندات، وتفتكري إن العيب في المنتج. الحقيقة المرة إن شعرك بيصرخ من جوه! جسمك ذكي، لما بيلاقي عندك نقص حديد أو فيتامين د أو خلل في الغدة، بيقرر يضحي بشعرك عشان يبعت الغذاء للأعضاء الحيوية اللي تخليكِ تعيشي. لو دمك فاضي، لو دهنتي دهب على شعرك مش هيطلع. أنا وجعني قلبي على البنات اللي بتدفع آخر قرش معاها في زيت وهي أصلاً محتاجة تحليل دم. عشان كده عملتلك ملف فيه 'روشتة التحاليل المنسية' اللي أي دكتور جلدية مش هيقولك عليها، عشان تعالجي الجذور قبل ما تدهني الأطراف.\"",
      cta: "اكتبي كلمة (تحليل) وهبعتلك قايمة الفحوصات اللي هتوفر عليكي آلاف الجنيهات ومتنسيش تعملي (save) عشان ترجعي للفيدو دة في وقت.",
      icon: <FileText className="w-5 h-5" />
    },
    {
      id: 4,
      title: "4. ريل: \"خريطة طريقك لـ 30 يوم\" (Save & Screenshot)",
      hook: "اضربي بكفك على الكاميرا (Transition) وانقلينا لجدول مطبوع وكبير ومعلقاه على الحيطة، وشاوري عليه بقلم وقولي بحماس: \"بطلي عشوائية.. شعرك محتاج نظام مش معجزات!\"",
      script: "\"التوهة هي اللي بتضيع شعرك. يوم تفتكري تدهني زيت، و10 أيام تنسي. يوم تغسلي بشامبو تجاري، ويوم تجربي وصفة من النت. النتيجة إيه؟ شعرك تاه ومبقاش عارف ينمو ولا يقع. أنا صممتلك الجدول ده (شاوري على الجدول بالتفصيل: السبت كذا، الأحد كذا). الجدول ده فيه توازن بين الترطيب، والتنظيف، والتحفيز. مش مسموح ليكي تغلطي غلطة واحدة لو عايزة تشوفي لمعة وكثافة بجد بعد شهر. الخطوات دي بسيطة بس تأثيرها زي السحر لو اتعملت في وقتها وبترتيبها.\"",
      cta: "الفيديو ده أغلى من أي منتج، اعملي له Save وسكرين شوت للجدول، وابدأي من بكرة!",
      icon: <ClipboardList className="w-5 h-5" />
    },
    {
      id: 5,
      title: "5. ريل: \"ماسك الكونسيلر\" (PDF النضارة)",
      hook: "حطي \"باليت مكياج\" كبيرة وفرشة على وشك كأنك بتداري هالات أو بقع، وبعدين نزليها بزهق وبصي للكاميرا وقولي بصدق: \"لحد إمتى هتفضلي تداري وشك ورا طبقات 'كونسيلر'؟ وشك محتاج علاج مش دارية!\"",
      script: "\"بتصحي الصبح تلاقي وشك باهت، كأنك بقالك سنة مانمتيش؟ الهالات السوداء، آثار الحبوب اللي مش راضية تروح، واللون المخطوف اللي بيخلي الناس تسألك 'إنتي تعبانة؟'.. ده مش تعب، ده إهمال لغذاء بشرتك. الوجع الحقيقي لما تغسلي وشك بالليل وتلاقي شكلك في المراية غريب عنك، وتحسي إن جمالك الطبيعي استخبى ورا البقع والبهتان. المكياج مش حل, المكياج 'ماسك' مؤقت بيخلص بمنديل مبلل. أنا عايزة وشك ينور من جواه، عايزة بشرتك تبقى صافية لدرجة إنك تنزلي من غير نقطة مكياج وإنتي واثقة في نفسك. الكريم ده (وقلي اسم الكريم الي عندك ايا كان )فيه الفيتامينات اللي بشرتك محتاجاها.\"",
      cta: "لو عايزة وشك يرجع لحيويته ومن غير فلاتر، اكتبي كلمة (نضارة) وهبعتلك الروتين.",
      icon: <Sparkles className="w-5 h-5" />
    },
    {
      id: 6,
      title: "6. ريل: \"رعب المخدة\" (حبوب البشرة)",
      hook: "امسكي كيس مخدة وبصي له بقرف وشاوري على بقع (تخيليها حبوب)، وقولي بصدمة: \"عارفة إن مخدتك ممكن تكون هي اللي بتموت بشرتك؟\"",
      script: "\"بتعالجي الحبوب وبترجع تطلع تاني؟ الوجع إنك مش عارفة السبب. البكتيريا اللي بتعيش على المخدة أو غسل الوش بفوطة خشنة بتدمر كل اللي بتعمليه. إنتي محتاجة تنظيف عميق يسحب الالتهاب من الجدر ويقفل المسام صح. الكريم ده مش بس بيفتح، ده بيعقم البشرة وبيحميها من اللي إنتي مش شايفاه. الحبوب مش مجرد مظهر، دي التهاب بيوجع وبسيب أثر بيفضل سنين. الحل ببدأ من النظافة العميقة والترميم الصح.\"",
      cta: "سيبي كلمة (بشرة) لو عايزة تعرفي إزاي تنظفي بشرتك صح وتحميها",
      icon: <AlertTriangle className="w-5 h-5" />
    },
    {
      id: 7,
      title: "7. ريل: \"الفرق في الصور\" (Progress)",
      hook: "صوري نفسك وانتي بتفتحي صور قديمة ليكي على الموبايل وشاوري على وشك النهاردة، وقولي بفخر: \"أنا مكنتش بصدق إن وشي ممكن يرجع ينور تاني!\"",
      script: "\"الصور القديمة كانت بتوجعني، كنت بشوف واحدة باهتة ومجهدة ومكسوفة تتصور. النهاردة أنا بفتح الكاميرا من غير فلاتر وبكل ثقة. التغيير مش مستحيل، التغيير محتاج قرار ومنتج صح وصبر. لو إنتي لسه مترددة، افتكري إن كل يوم بيعدي وإنتي بتهملي نفسك هو يوم ضايع من جمالك وثقتك. ابدأي النهاردة عشان بعد شهر تشوفي النسخة اللي بتحبيها من نفسك.\"",
      cta: "شاركينا تجربتك في الكومنتات ولو محتاجة اي نصائح عن الشعر والعنايه بالبشرة اكتبي مشكلتك وهرد عليك!",
      icon: <PlayCircle className="w-5 h-5" />
    },
    {
      id: 8,
      title: "8. ريل: \"تاليا\"",
      hook: "أصعب حاجة على الأم إنها تحس بالعجز وهي شايفة جمال بنتها بيضيع قدام عينها.. أنا عشت الكابوس ده!\"",
      script: "\"كنت كل يوم الصبح في خناقة وعياط مع بنتي عشان نسرح شعرها. الوجع مش بس في التشابك، الوجع في كمية الشعر اللي كنت بلاقيها في المشط بعد ما نخلص. كنت بحس بالذنب، كنت بقول لنفسي 'أنا أهملت فيها؟'.. جربت في شعرها كل حاجة غالية ورخيصة وكان قلبي بيتقطع لما ألاقي شعرها خفيف ومطفي مقارنة بصاحباتها. لحد ما قررت أوقف كل العك ده وأمشي ورا الطبيعة والعلم صح. . حلة الإنبات خدت وقتها، بس اللحظة اللي شفت فيها البيبي هير طالع في راس بنتي كانت عندي بالدنيا. اللمعة دي حقيقية، والفرحة اللي في عينها دي ميتشراش بفلوس. دي قصتي مع بنتي، ودي الأمانة اللي بقدمهالك.\"",
      cta: "لو عايزة تعرفي الروتين اللي أنقذ شعر بنتي بالتفصيل، اكتبي كلمة (انبات) وهبعتلك الـ PDF اللي فيه الخلاصة.",
      icon: <Award className="w-5 h-5" />
    },
    {
      id: 9,
      title: "🎁 سكريبت ريل: \"مسابقة إنقاذ الشعر\"",
      hook: "اقفي في الكادر وإنتي ماسكة مجموعة الإنبات كاملة في إيدك، وبُصي للمنتجات بنظرة حب وفخر، وقربيها من الكاميرا جداً وقولي: \"نفسك في النتيجة دي (شاوري بصباعك لورا كأن الصور بتظهر في المونتاج وراكي ) بس الميزانية مش سامحة دلوقتي؟ الهدية دي ممكن تكون من نصيبك النهاردة وببلاش!\"",
      script: "\"أنا عارفة إن الوجع مش بس في الشعر اللي بيقع.. الوجع الحقيقي في الـ 2000 والـ 3000 جنيه اللي بتصرفيهم كل شهر على منتجات 'كلام فاضي' ومبتجيبش نتيجة. أنا قررت النهاردة أراضي واحدة منكم وأديها فرصة تغير حياتها بمجموعة الإنبات دي هدية مني. وزي ما فرحنا بنات كتير قبل كدة ، جيه الدور عليكي إنتي كمان عشان تدخلي تجربة زينب وتشوفي الفرق بنفسك.\"",
      cta: "عشان الهدية دي تروح لصاحبتها، الشروط بسيطة بس عايزة 'سرعة':\n1. اعملي لايك وتفاعل على آخر ريلين نزلوا على الصفحة واخر بوستين.\n2. منشني 3 من صاحباتك بيعانوا من نفس المشكلة هنا في الكومنتات.\n3. وطبعاً تكوني متابعة الصفحة.\nالسحب هيكون في الريل الجاي وهعمله على موقع بيختار عشؤائي من الكمنتات عشان المصداقيه طبعا والهدية هتوصلك لحد باب البيت.. مستنية أشوف مين أكتر واحدة محتاجة الهدية دي بجد!",
      icon: <Zap className="w-5 h-5" />
    }
  ];

  return (
    <div className="min-h-screen bg-[#070908] text-gray-200 font-sans selection:bg-emerald-500/30" style={{ direction: 'rtl' }}>
      
      {/* Navigation Top Bar - THE MB GRAPHIC STUDIO */}
      <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-xl border-b border-emerald-900/20 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-700 rounded-xl flex items-center justify-center font-black text-black text-xl shadow-[0_0_20px_rgba(52,211,153,0.3)] transition-transform hover:scale-110">
              MB
            </div>
            <div>
              <div className="text-white font-black text-lg tracking-tight leading-none">THE MB GRAPHIC STUDIO</div>
              <div className="text-[10px] text-emerald-500 font-bold tracking-[0.2em] uppercase opacity-80">Visual Excellence</div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3 text-pink-400/60 text-[10px] font-bold uppercase tracking-widest">
            <Heart className="w-3 h-3 animate-pulse" /> Zainab Store Branding Project
          </div>
        </div>
      </nav>

      {/* Cinematic Header */}
      <header className="max-w-6xl mx-auto pt-16 pb-12 px-4">
        <div className="relative overflow-hidden rounded-[2.5rem] p-12 bg-gradient-to-br from-[#0d1310] via-[#070908] to-black border border-emerald-900/20 shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-600 to-transparent"></div>
          <div className="relative z-10 text-center">
            <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter leading-none">
              دليل الريلز لـ <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-pink-400 to-emerald-400">زينب ستور</span>
            </h1>
            <div className="flex justify-center gap-3 mt-8">
              <div className="h-1.5 w-16 bg-emerald-600 rounded-full shadow-[0_0_10px_rgba(5,150,105,0.5)]"></div>
              <div className="h-1.5 w-6 bg-pink-600/40 rounded-full"></div>
              <div className="h-1.5 w-6 bg-pink-600/40 rounded-full"></div>
            </div>
          </div>
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-pink-600/5 blur-[100px] rounded-full"></div>
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-emerald-600/5 blur-[100px] rounded-full"></div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-8 flex flex-col lg:flex-row gap-8 pb-32">
        
        {/* Sidebar Menu */}
        <aside className="lg:w-80 flex-shrink-0">
          <div className="sticky top-28 bg-[#0c100e] rounded-3xl border border-emerald-900/10 p-6 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white font-black text-sm flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-emerald-500" />
                قائمة التنفيذ
              </h3>
              <span className="text-[10px] text-pink-400 bg-pink-400/10 px-2 py-1 rounded-full font-bold">
                {Object.values(completedReels).filter(Boolean).length} / 9
              </span>
            </div>
            <div className="space-y-3">
              {reelsData.map((reel, index) => (
                <div key={reel.id} className="relative flex items-center group">
                  <button
                    onClick={() => toggleComplete(reel.id)}
                    className={`ml-3 transition-colors ${completedReels[reel.id] ? 'text-pink-500' : 'text-emerald-900 hover:text-emerald-700'}`}
                  >
                    {completedReels[reel.id] ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={() => setActiveTab(index)}
                    className={`flex-grow group relative flex items-center gap-3 p-3.5 rounded-2xl transition-all duration-500 overflow-hidden ${
                      activeTab === index 
                      ? 'bg-gradient-to-l from-emerald-600 to-emerald-800 text-white font-black shadow-[0_4px_15px_rgba(5,150,105,0.3)]' 
                      : 'hover:bg-white/5 text-gray-500'
                    }`}
                  >
                    <div className={`transition-colors ${activeTab === index ? 'text-white' : 'text-emerald-600'}`}>
                      {reel.icon}
                    </div>
                    <span className={`text-[11px] text-right line-clamp-1 ${completedReels[reel.id] && activeTab !== index ? 'line-through opacity-50' : ''}`}>
                      {reel.title}
                    </span>
                    {/* Pulsing Dot - Restored */}
                    {activeTab === index && (
                      <div className="absolute left-3 w-2 h-2 bg-pink-400 rounded-full animate-pulse shadow-[0_0_8px_#f472b6]"></div>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Content Section */}
        <section className="flex-grow min-h-[700px]">
          <div className={`bg-[#0c100e] rounded-[3rem] border border-emerald-900/10 overflow-hidden transition-all duration-700 shadow-3xl transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            
            {/* Project Status Bar */}
            <div className="bg-white/[0.02] px-8 py-4 flex justify-between items-center border-b border-white/5">
              <div className="flex gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-pink-500/30"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/30"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-white/10"></div>
              </div>
              <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-emerald-700">
                Scene // 0{reelsData[activeTab].id}
              </div>
            </div>

            <div className="p-8 md:p-14 space-y-12">
              {/* Reel Title in Content */}
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-pink-500/10 rounded-2xl text-pink-400">
                  {reelsData[activeTab].icon}
                </div>
                <h2 className="text-3xl font-black text-white tracking-tight">
                  {reelsData[activeTab].title}
                </h2>
              </div>

              {/* Hook Card */}
              <div className="group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-emerald-600/10 rounded-xl flex items-center justify-center text-emerald-500">
                    <Camera className="w-5 h-5" />
                  </div>
                  <h4 className="text-xl font-bold text-white tracking-wide">الهوك البصري</h4>
                </div>
                <div className="bg-black/40 p-8 rounded-[2rem] border border-emerald-900/10 text-gray-300 leading-relaxed text-xl italic relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-1.5 h-full bg-pink-500/40"></div>
                  <span className="relative z-10">{reelsData[activeTab].hook}</span>
                </div>
              </div>

              {/* Script Card */}
              <div className="group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-pink-600/10 rounded-xl flex items-center justify-center text-pink-500">
                    <PlayCircle className="w-5 h-5" />
                  </div>
                  <h4 className="text-xl font-bold text-white tracking-wide">السكريبت</h4>
                </div>
                <div className="bg-emerald-950/[0.05] p-10 rounded-[2.5rem] border border-emerald-900/5 text-white leading-[2.1] text-2xl font-medium shadow-inner">
                  {reelsData[activeTab].script}
                </div>
              </div>

              {/* CTA Card */}
              <div className="group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-white">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h4 className="text-xl font-bold text-white tracking-wide">الـ Call to Action</h4>
                </div>
                <div className="bg-gradient-to-l from-pink-950/10 to-transparent p-8 rounded-[2.5rem] border border-pink-900/10 text-pink-200 font-black text-xl flex items-center justify-between">
                  <span className="max-w-[80%]">{reelsData[activeTab].cta}</span>
                  <div className="p-3 bg-pink-500 rounded-2xl text-white shadow-xl">
                     <ChevronRight className="w-5 h-5 rotate-180" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Branding Footer */}
      <footer className="max-w-7xl mx-auto p-16 mt-12 border-t border-emerald-900/20 text-center relative overflow-hidden">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="text-emerald-700 text-[10px] font-black uppercase tracking-[0.4em]">Designed With Passion For Zainab Store By</div>
          <div className="text-4xl md:text-6xl font-black text-white flex items-center gap-4 group cursor-pointer tracking-tighter">
            <Palette className="w-10 h-10 text-emerald-500 group-hover:rotate-12 transition-transform duration-500" />
            THE MB <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-pink-400">GRAPHIC STUDIO</span>
          </div>
          <div className="w-32 h-1.5 bg-gradient-to-r from-emerald-600 via-pink-500 to-emerald-600 rounded-full mt-4"></div>
          <p className="text-gray-700 text-xs mt-4 font-bold tracking-widest uppercase tracking-[0.2em]">Visual Identity Experts</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
