const projectImages = {
  game: ['hakay-cover.jpg','hakay-story.jpg','hakay-store.jpg','hakay-profile.jpg'],
  dashboard: ['training-trainee.jpg','training-admin.jpg','training-trainer.jpg'],
  boundless: ['boundless-home.jpg','boundless-skills.jpg','boundless-about.jpg'],
  maharah: ['maharah-home.jpg','maharah-assessment.jpg','maharah-results.jpg']
};
window.updatePortfolioCopy = function(copy) {
  const en=copy.en, ar=copy.ar;
  en.nav.push('Activities','Certificates'); ar.nav.push('المشاركات','الشهادات');
  Object.assign(ar,{
    hello:'أهلًا، أنا',name:'ريماس أبو خليل.',title:'مهندسة برمجيات ومطوّرة ويب Full-Stack',
    intro:'خريجة علوم الحاسب من جامعة أم القرى في مكة. أحب أشتغل على مشاريع تجمع بين البرمجة وتجربة المستخدم، وأحوّل الأفكار إلى تطبيقات سهلة الاستخدام وحلول تقنية عملية.',
    explore:'شوف أعمالي',contact:'تواصل معي',projects:'مشاريعي',projectsSub:'هنا أبرز المشاريع اللي اشتغلت عليها، ودوري في تطويرها والتقنيات اللي استخدمتها.',role:'دوري في المشروع',outcome:'وش حققنا',skills:'مهاراتي والأدوات اللي أستخدمها',skillsSub:'التقنيات والمهارات اللي اكتسبتها من الدراسة والتدريب والمشاريع.',experience:'خبراتي وتعليمي',experienceSub:'تجربتي في تطوير البرمجيات خلال الدراسة والتدريب التعاوني.',awards:'الجوائز والإنجازات',awardsSub:'إنجازات أفتخر فيها مع الفرق اللي اشتغلت معها.',connect:'خلّينا نتواصل!',connectText:'مهتمة بفرص العمل والتعاون في مجال هندسة البرمجيات، ومتحمسة أتعلم وأطوّر مهاراتي وأشارك في بناء مشاريع تقنية جديدة.',certificates:'الشهادات الاحترافية والدورات',top:'العودة للأعلى',
  });
  ar.explore='تصفح أعمالي';
  ar.intro='خريجة علوم الحاسب ومهندسة برمجيات. أطور مواقع الويب باستخدام React وNode.js وExpress.js، وأتعامل مع قواعد بيانات SQL وMongoDB. أساعدك في تحويل فكرتك إلى موقع جاهز للإطلاق، من التحليل والتطوير إلى الاختبار والنشر.';
  en.intro='Computer Science graduate and software engineer. I develop web applications with React, Node.js, Express.js, SQL and MongoDB. I help you turn your idea into a production-ready website, from requirements analysis and development through testing and deployment.';
  en.experience='Education';
  ar.experience='تعليمي';
  ar.education='بكالوريوس علوم الحاسب الآلي';
  en.nav[2]='Education';
  ar.nav[2]='التعليم';
  ar.github='GitHub';
  en.github='GitHub';
  ar.certList[0][0]='شهادة IBM الاحترافية في تطوير JavaScript المتكامل';
  for(const version of [en,ar]){
    version.skillGroups[0][1]=version.skillGroups[0][1].filter(skill=>!['Python','C#'].includes(skill));
    version.skillGroups[1][1]=version.skillGroups[1][1].filter(skill=>!['PHP','Bootstrap'].includes(skill));
    version.skillGroups[2][1].push('MongoDB');
  }
  Object.assign(ar.cases[0],{desc:'منصة تساعد المتدربين على تعلم المهارات العملية وتقييم أدائهم باستخدام الذكاء الاصطناعي والرؤية الحاسوبية.',role:'اشتغلت على تطوير الواجهات المتجاوبة ومنطق احتساب الدرجات، واستخدام MediaPipe لتحليل وضعيات الجسم والزوايا بشكل لحظي.',outcome:'ربطت المنصة بـ Gemini API وSupabase لحفظ بيانات المهارات المرجعية، ونشرت الواجهة على Netlify والـ FastAPI على Railway.'});
  Object.assign(ar.cases[1],{desc:'لعبة تعليمية تفاعلية من مشروع تخرجي، فيها قصص ومتجر وملف شخصي للاعب.',role:'صممت تجربة المستخدم والواجهات في Figma، وطورت ميزات قصتين والمتجر والملف الشخصي باستخدام Unity وC#، وربطت اللعبة بـ Firebase وFirestore.',outcome:'نفذت 16 اختبارًا آليًا في 6 مجالات بنسبة نجاح 100%. عرضنا اللعبة في معرض إنجاز وجربها أكثر من 65 زائر.'});
  Object.assign(ar.cases[2],{desc:'منصة ويب لتنظيم البرامج التدريبية، من إدارة الدورات والتسجيل إلى التقييمات والشهادات.',role:'طورت ثلاث لوحات تحكم للمسؤول والمدرب والمتدرب، بالإضافة إلى الواجهات المتجاوبة والوظائف الخلفية.',outcome:'اختبرت الوظائف الأساسية وعالجت الأخطاء قبل النشر، وتعاونت مع أصحاب المصلحة لفهم متطلباتهم.'});
  en.cases.splice(1,0,{name:'Boundless',type:'Digital learning experience · In development',desc:'A digital experience for learning movement, sports, and physical fitness skills step by step.',role:'Developing the visual identity, interface concepts, and motion direction for the learning experience.',outcome:'Created a visual identity and early interface concepts for exploring and learning movement skills.',stack:['JavaScript','React.js','Node.js','Express.js','MongoDB'],theme:'',mock:'boundless'});
  ar.cases.splice(1,0,{name:'باوندليس | Boundless',type:'تجربة تعليمية رقمية · قيد التطوير',desc:'تجربة رقمية لتعلم المهارات الحركية والرياضية واللياقة البدنية خطوة بخطوة.',role:'أشتغل على الهوية البصرية وتصورات الواجهات والتوجه الحركي للتجربة.',outcome:'جهزت الهوية البصرية وتصورات أولية لواجهات استكشاف المهارات وتعلمها.',stack:['JavaScript','React.js','Node.js','Express.js','MongoDB'],theme:'',mock:'boundless'});
  for(const version of [en,ar]){
    version.cases[0].url='https://github.com/Remashhp/Mhara-Behavioural-Skills-Mentor';
    version.cases[1].url='https://github.com/Remashhp/boundless';
  }
  en.cases[0].type='2026';
  ar.cases[0].type='2026';
  en.cases[1].type='In development · 2026';
  ar.cases[1].type='قيد التطوير · 2026';
  en.activitiesTitle='Student activities & university participation'; ar.activitiesTitle='الأنشطة الطلابية والمشاركات الجامعية';
  en.activities=[
    ['Designer · Google Developer Student Clubs (GDSC)','Umm Al-Qura University · Sep 2023 – Apr 2024','Contributed as a designer and active member of GDSC UQU for eight months and received a Certificate of Appreciation.'],
    ['Event Organizer · UQU Computing Club','Umm Al-Qura University · Sep 2023 – Jun 2024','Volunteered on the organizing committee and received a Certificate of Excellence for my contributions. Represented the Computer Science department as a speaker at the Computing Majors Orientation Forum and led the presentation design team for TechPro Talk.'],
    ['She Jam 2025','Game development competition · 2025','Collaborated with a team to develop a pixel-art pizza-making game using JavaScript, where players complete customer orders.','https://lnkd.in/p/d9B38eGH'],
    ['National Programming Competition','6th National Computing Colleges Conference · May 2024','Selected to participate with my team in the National Programming Competition organized by Imam Abdulrahman Bin Faisal University.','https://lnkd.in/p/d6ipzZ3c']
  ];
  ar.activities=[
    ['مصممة · نادي Google للطلاب المطورين (GDSC)','جامعة أم القرى · سبتمبر 2023 – أبريل 2024','شاركت كمصممة وعضوة فعّالة في النادي لمدة ثمانية أشهر، وحصلت على شهادة شكر وتقدير نظير مساهماتي.'],
    ['منظمة فعاليات · نادي الحاسب','جامعة أم القرى · سبتمبر 2023 – يونيو 2024','تطوعت في لجنة التنظيم وحصلت على شهادة تميز تقديرًا لمساهماتي. شاركت كمتحدثة ممثلة لقسم علوم الحاسب في ملتقى التعريف بتخصصات الحاسب، وقدت فريق تصميم العروض في فعالية TechPro Talk.'],
    ['مسابقة She Jam 2025','مسابقة تطوير الألعاب · 2025','شاركت مع فريقي في تطوير لعبة لصناعة البيتزا بأسلوب Pixel Art باستخدام JavaScript، تعتمد على تنفيذ طلبات العملاء بشكل صحيح.','https://lnkd.in/p/d9B38eGH'],
    ['المسابقة الوطنية للبرمجة','المؤتمر الوطني السادس لكليات الحاسبات · مايو 2024','ترشحت للمشاركة مع فريقي في المسابقة الوطنية للبرمجة التي نظمتها جامعة الإمام عبدالرحمن بن فيصل.','https://lnkd.in/p/d6ipzZ3c']
  ];
  en.awardDescriptions=['Recognition for Maharah, the team’s AI-powered behavioural skills mentor.','Second place with the Terhalkom team for a travel experience designed around historical and heritage sites.'];
  ar.awardDescriptions=['تكريم لمشروع مهارة اللي اشتغلت عليه مع فريقي، بهدف تحسين تقييم المهارات العملية باستخدام الذكاء الاصطناعي.','حققنا المركز الثاني مع فريق ترحالكم على فكرة تجربة سفر ذكية للمواقع التاريخية والتراثية.'];
  en.galleryNames={game:'HakayTech interface screenshots',dashboard:'Training platform interface screenshots',boundless:'Boundless interface screenshots',maharah:'Maharah interface screenshots'};
  ar.galleryNames={game:'صور من واجهات حكاياتك',dashboard:'صور من واجهات منصة التدريب',boundless:'صور من واجهات باوندليس',maharah:'صور من واجهات مهارة'};
  en.projectsSub='Selected software and digital experiences I have developed.';
  ar.projectsSub='مجموعة من المشاريع البرمجية والتجارب الرقمية التي عملت على تطويرها.';
  en.experienceSub='';
  ar.experienceSub='';
  en.skillsSub='';
  ar.skillsSub='';
  en.stackLabel='Technologies';
  ar.stackLabel='التقنيات المستخدمة';
  en.projectDescriptions={
    maharah:'An AI-powered platform for real-time assessment of practical skills using computer vision. It analyzes body movements and provides immediate performance feedback and detailed session reports.',
    boundless:'A digital learning platform for movement, sports and physical fitness skills, with structured practice, step-by-step videos, safety guidance and progress tracking.',
    game:'An interactive educational game that introduces programming concepts to school students through stories and challenges. The game includes a store and player profiles.',
    dashboard:'A web platform for managing training programs at the General Administration of Education in Makkah. It supports course management, enrollment, assessments and certificates through dedicated dashboards for administrators, trainers and trainees.'
  };
  ar.projectDescriptions={
    maharah:'منصة ذكية لتقييم المهارات العملية في الوقت الفعلي باستخدام الذكاء الاصطناعي والرؤية الحاسوبية. تحلل حركة الجسم وتقدم تغذية راجعة فورية وتقارير مفصلة عن الأداء.',
    boundless:'منصة رقمية لتعلم المهارات الحركية والرياضية واللياقة البدنية، من خلال مسارات تدريب متدرجة وفيديوهات تعليمية وإرشادات للسلامة وتتبع التقدم.',
    game:'لعبة تعليمية تفاعلية تقدم مفاهيم البرمجة لطلاب المدارس من خلال القصص والتحديات، وتضم متجرًا وملفات شخصية للاعبين.',
    dashboard:'منصة ويب لإدارة البرامج التدريبية بالإدارة العامة للتعليم في مكة المكرمة، تشمل إدارة الدورات والتسجيل والتقييمات والشهادات عبر لوحات تحكم مخصصة للمسؤول والمدرب والمتدرب.'
  };
};
window.projectGallery=function(item,t,lang){
  const images=projectImages[item.mock];
  if(item.mock==='maharah'&&!images) return '<div class="project-no-image" hidden></div>';
  if(!images)return null;
  const caption=t.galleryNames[item.mock];
  return `<div class="visual ${item.theme} real-visual"><div class="gallery"><img class="gallery-main" src="images/${images[0]}" alt="${caption}" loading="lazy" width="1400" height="800"><div class="gallery-thumbs" aria-label="${caption}">${images.map((file,i)=>`<button type="button" class="gallery-thumb${i===0?' active':''}" aria-label="${lang==='ar'?'عرض الصورة':'View image'} ${i+1}" data-image="images/${file}"><img src="images/${file}" alt="" loading="lazy"></button>`).join('')}</div><p class="gallery-caption">${lang==='ar'?'الواجهات':'Screenshots'}</p></div></div>`;
};
window.enhancePortfolio=function(t,lang){
  document.querySelector('.availability')?.remove();
  document.querySelector('.metrics')?.remove();
  const educationSection=document.querySelector('#experience');
  const trainingArticle=educationSection.querySelector('article.experience:has(ul)');
  const degreeArticle=educationSection.querySelector('article.experience:not(:has(ul))');
  trainingArticle?.remove();
  if(degreeArticle) degreeArticle.style.marginTop='0';
  const hero=document.querySelector('.hero');
  const intro=hero.firstElementChild;
  const heading=intro.querySelector('h1');
  hero.classList.add('identity-hero');
  intro.classList.add('hero-intro');
  document.querySelector('.profile').remove();
  const nameRow=document.createElement('div');
  nameRow.className='hero-name';
  nameRow.innerHTML=`<img class="hero-portrait" src="images/profile.jpg" alt="${lang==='ar'?'صورة ريماس أبو خليل المهنية':'Professional portrait of Rimas AbuKhalil'}" width="184" height="184">`;
  heading.before(nameRow);
  const nameText=document.createElement('div');
  nameText.className='hero-name-text';
  const role=intro.querySelector('.eyebrow');
  role.classList.add('hero-role');
  nameText.append(heading,role);
  nameRow.append(nameText);
  document.querySelectorAll('.case').forEach((card,i)=>{
    const project=t.cases[i];
    const caseCopy=card.querySelector('.case-copy');
    caseCopy.querySelector('p.muted').textContent=t.projectDescriptions[project.mock];
    caseCopy.querySelector('.case-facts').outerHTML=`<h4 class="stack-heading">${t.stackLabel}</h4>`;
    if(card.querySelector('.project-no-image')) card.classList.add('case-text-only');
    if(project.mock==='maharah'||project.mock==='boundless'){
      const link=card.querySelector('a.textlink');
      link.textContent=lang==='ar'?'مستودع GitHub':'GitHub repository';
    }
  });
  const nav=document.querySelector('#nav');
  const navLinks=[...nav.children];
  nav.append(navLinks[5]);
  document.querySelector('.menu').classList.add('expanded-nav-menu');
  document.querySelectorAll('.gallery').forEach(gallery=>gallery.querySelectorAll('.gallery-thumb').forEach(button=>button.addEventListener('click',()=>{
    gallery.querySelector('.gallery-main').src=button.dataset.image;
    gallery.querySelectorAll('.gallery-thumb').forEach(item=>item.classList.toggle('active',item===button));
  })));
  const awards=document.querySelectorAll('.award');
  const photos=['maharah-award.jpg','terhalkom-award.jpg'];
  awards.forEach((award,i)=>{
    award.querySelector('.award-visual').outerHTML=`<div class="award-photo"><img src="images/${photos[i]}" alt="${t.awardList[i][0]}" loading="lazy"></div>`;
    award.querySelector('.award-copy').insertAdjacentHTML('beforeend',`<p class="muted award-note">${t.awardDescriptions[i]}</p>`);
  });
  const certGrid=document.querySelector('.certs');
  const certHeading=certGrid.previousElementSibling;
  const certSection=document.createElement('section');certSection.className='section';certSection.id='certificates';
  certSection.innerHTML=`<div class="section-head reveal"><h2>${t.certificates}</h2></div>`;
  certHeading.remove(); certSection.append(certGrid);
  const activities=document.createElement('section');activities.className='section';activities.id='activities';
  activities.innerHTML=`<div class="section-head reveal"><h2>${t.activitiesTitle}</h2></div><div class="activity-list">${t.activities.map(a=>`<article class="activity reveal"><div><p class="eyebrow">${a[1]}</p><h3>${a[0]}</h3><p class="muted">${a[2]}</p>${a[3]?`<a class="textlink" href="${a[3]}" target="_blank" rel="noopener noreferrer">${lang==='ar'?'المنشور على LinkedIn':'View LinkedIn post'}</a>`:''}</div></article>`).join('')}</div>`;
  const contact=document.querySelector('#contact');contact.before(activities,certSection);
};
