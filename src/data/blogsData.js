/**
 * Sample PadKingoo blogs — shown on the website until at least one blog is
 * published from the admin panel (or when the API is unreachable).
 * Newer posts use `contentHtml`; the original four use `content` paragraphs.
 * Mirrored in she-care-backend/data/defaultBlogs.js for "Import sample blogs".
 */
import howOftenToChangeYourPadCover from "../assets/PadKINGO Herbal Comfort Display.webp";
import menstrualCupsBeginnersGuideCover from "../assets/products/menstrual-cup-small.svg";
import periodCrampsNaturalReliefCover from "../assets/women.webp";
import herbsBehindPadkingooCover from "../assets/neem-care.webp";
import whatToEatDuringYourPeriodCover from "../assets/mint-cool.webp";
import betterSleepDuringYourPeriodCover from "../assets/overnight-pads.webp";
import padsVsCupsVsPeriodUnderwearCover from "../assets/products/period-underwear-classic.svg";

export const blogsData = [
  {
    "id": 106,
    "slug": "pads-vs-cups-vs-period-underwear",
    "title": "Pads, Cups, Tampons or Period Underwear: Which Is Right for You?",
    "excerpt": "An honest side-by-side look at the most common period products — comfort, cost, wear time and convenience — so you can choose with confidence.",
    "category": "Period Education",
    "date": "Nov 30, 2026",
    "readTime": "2 min read",
    "author": "PadKingoo Team",
    "image": padsVsCupsVsPeriodUnderwearCover,
    "contentHtml": "<p>Choosing period products used to mean \"whatever my mother used\". Today there are more options than ever, and the best choice depends on your body, your routine and your budget. Here's an honest comparison.</p><h2>Sanitary pads</h2><p><strong>Best for:</strong> beginners, overnight use, and anyone who prefers nothing internal.</p><ul><li>Easy to use, widely available, many sizes for different flows</li><li>Change every 4–6 hours</li><li>Can feel bulky during sport and create waste</li></ul><h2>Menstrual cups</h2><p><strong>Best for:</strong> long days, travel, swimming and reducing waste.</p><ul><li>Reusable for years, so lowest cost over time</li><li>Can usually be worn for up to 8–12 hours (check your cup's instructions)</li><li>Takes a few cycles to learn; needs clean water to rinse</li></ul><h2>Tampons</h2><p><strong>Best for:</strong> swimming and sports when you want something discreet.</p><ul><li>Small and invisible under clothes</li><li>Must be changed every 4–8 hours — never leave one in overnight for longer</li><li>Use the lowest absorbency that handles your flow to reduce the small risk of toxic shock syndrome (TSS)</li></ul><h2>Period underwear</h2><p><strong>Best for:</strong> light days, backup with a cup or tampon, and overnight peace of mind.</p><ul><li>Feels just like normal underwear; washable and reusable</li><li>Higher upfront cost; you'll need a few pairs to rotate</li><li>May need changing mid-day on heavy days</li></ul><h2>Panty liners</h2><p>Thin and light, ideal for the very start or end of your period, spotting, or as backup with a cup.</p><h2>Our suggestion</h2><ol><li>Use a <strong>regular or heavy-flow pad</strong> on your heaviest days.</li><li>Switch to a <strong>panty liner or period underwear</strong> for the last light days.</li><li>Try a <strong>cup</strong> when you're ready to cut waste and cost.</li></ol><blockquote>Whatever you choose, the most important habits are the same: change on time, keep the area clean and dry, and listen to your body.</blockquote>",
    "keyTakeaways": [
      "There's no single best product — many people combine two depending on the day.",
      "Pads are the easiest to start with; cups and period underwear are reusable.",
      "Tampons must be changed every 4–8 hours; use the lowest absorbency you need.",
      "Try new products on a light day at home first."
    ],
    "tags": [
      "comparison",
      "menstrual cup",
      "period underwear",
      "tampons",
      "pads"
    ]
  },
  {
    "id": 105,
    "slug": "better-sleep-during-your-period",
    "title": "Sleeping Better on Your Period: Leak-Free Nights and Real Rest",
    "excerpt": "Hormone changes, cramps and leak worries all disrupt sleep. Small changes to your routine and the right overnight protection help you wake up rested.",
    "category": "Period Care Guide",
    "date": "Nov 29, 2026",
    "readTime": "2 min read",
    "author": "PadKingoo Care Specialists",
    "image": betterSleepDuringYourPeriodCover,
    "contentHtml": "<p>If you sleep badly around your period, you're not imagining it. Many people report more broken sleep in the days before and during menstruation. Hormones play a part — levels of progesterone drop sharply — and so do cramps, a warmer body temperature and worrying about leaks.</p><h2>Get your protection right</h2><ul><li><strong>Use an overnight pad.</strong> It's longer and wider at the back, which is where most night leaks happen.</li><li><strong>Change right before bed</strong>, not an hour earlier.</li><li><strong>Wear snug cotton underwear</strong> so the pad stays in place, or try period underwear for extra backup.</li><li>On your heaviest nights, keep a dark towel on the sheet for peace of mind.</li></ul><h2>Find a comfortable position</h2><p>Sleeping on your side with your knees pulled up (the fetal position) relaxes the abdominal muscles and naturally keeps your thighs closer together, reducing leaks. If you sleep on your back, a pillow under your knees eases lower-back pain.</p><h2>Build a calm wind-down routine</h2><ol><li>A warm shower or hot water bottle 30 minutes before bed relaxes cramping muscles.</li><li>Keep your room cool and dark — your body runs slightly warmer during this phase.</li><li>Put your phone away 30–60 minutes before sleep.</li><li>Avoid tea and coffee after mid-afternoon.</li><li>Try slow breathing: in for 4 counts, out for 6, for a few minutes.</li></ol><h2>If leaks still happen</h2><p>Rinse the stain in <strong>cold water</strong> as soon as you can — hot water sets blood stains. A paste of baking soda or a little salt helps lift older marks.</p><blockquote>Regularly waking up soaked through, even with overnight protection, can be a sign of heavy menstrual bleeding. It's worth mentioning to your doctor.</blockquote>",
    "keyTakeaways": [
      "Falling progesterone and cramps commonly disturb sleep before and during periods.",
      "Use an overnight pad with a wider back and change it right before bed.",
      "Sleeping on your side in the fetal position reduces leaks and eases cramps.",
      "Keep a cool room, limit screens and skip late caffeine."
    ],
    "tags": [
      "sleep",
      "overnight",
      "leak protection"
    ]
  },
  {
    "id": 104,
    "slug": "what-to-eat-during-your-period",
    "title": "What to Eat During Your Period: Foods That Help (and What to Skip)",
    "excerpt": "Iron, magnesium and plenty of water can make a real difference to energy, cramps and mood. A practical, Indian-kitchen-friendly guide.",
    "category": "Period Education",
    "date": "Nov 28, 2026",
    "readTime": "2 min read",
    "author": "PadKingoo Wellness Team",
    "image": whatToEatDuringYourPeriodCover,
    "contentHtml": "<p>What you eat won't stop your period, but it can noticeably change how you feel during it — your energy, your mood, bloating and even cramps. The best part: everything you need is probably already in your kitchen.</p><h2>Foods that help</h2><h3>Iron-rich foods</h3><p>You lose iron with every period, and low iron causes tiredness and dizziness. Good sources include <strong>dal, rajma, chana, spinach, methi, beetroot, dates and jaggery</strong>, plus eggs, fish and chicken if you eat them. Squeeze lemon or have an amla or orange alongside — vitamin C helps your body absorb plant iron.</p><h3>Magnesium for cramps</h3><p>Magnesium helps muscles relax. Find it in <strong>bananas, almonds, pumpkin seeds, peanuts and whole grains</strong> like bajra and ragi.</p><h3>Healthy fats</h3><p>Omega-3 fats in walnuts, flaxseeds and fish have anti-inflammatory effects that may reduce period pain for some people.</p><h3>Warm drinks and water</h3><p>Staying hydrated reduces water retention and headaches. Ginger tea, jeera water or warm pudina (mint) water are comforting choices.</p><h2>Foods to go easy on</h2><ul><li><strong>Very salty snacks</strong> — make bloating worse</li><li><strong>Fried and heavily processed food</strong> — can increase inflammation and discomfort</li><li><strong>Too much sugar</strong> — causes energy spikes and crashes</li><li><strong>Excess tea, coffee and cola</strong> — caffeine can worsen cramps and anxiety for some</li></ul><h2>A simple period-day plate</h2><ol><li>Breakfast: poha or ragi dosa with a banana and a few almonds</li><li>Lunch: dal, palak sabzi, roti and a salad with lemon</li><li>Snack: roasted chana, dates or a fruit</li><li>Dinner: khichdi with vegetables and a glass of warm milk</li></ol><blockquote>If you feel very tired, breathless or dizzy every period, ask your doctor for a simple blood test to check for anaemia — it's very common and easy to treat.</blockquote>",
    "keyTakeaways": [
      "Replace lost iron with dals, leafy greens, chana and dates — pair them with vitamin C.",
      "Magnesium-rich foods like bananas, nuts and seeds may ease cramps.",
      "Drink plenty of water and warm fluids to reduce bloating.",
      "Go easy on very salty, fried and sugary foods and excess caffeine."
    ],
    "tags": [
      "nutrition",
      "iron",
      "wellness"
    ]
  },
  {
    "id": 103,
    "slug": "herbs-behind-padkingoo",
    "title": "Neem, Aloe, Lavender & Rose: The Herbs That Inspire PadKingoo",
    "excerpt": "Why we chose these four botanicals, what traditional care has valued them for, and what herbal-inspired really means for your pad.",
    "category": "Herbal Ingredients",
    "date": "Nov 26, 2026",
    "readTime": "2 min read",
    "author": "PadKingoo Formulation Lab",
    "image": herbsBehindPadkingooCover,
    "contentHtml": "<p>Long before modern period products, women across India relied on plants they trusted — neem from the courtyard, aloe from the windowsill, rose water from the kitchen. PadKingoo's flavours are inspired by that everyday wisdom.</p><h2>Neem — freshness</h2><p>Neem has been part of Indian households for centuries, used in everything from bath water to twig toothbrushes. It has traditionally been valued for its cleansing, purifying properties. <strong>Neem Care</strong> is inspired by that feeling of clean, all-day freshness.</p><h2>Aloe vera — soothing</h2><p>Aloe gel is a familiar remedy for sunburn and dry skin because it feels cool and calming. Periods bring friction and moisture that can leave skin irritated, which is why <strong>Aloe Vera Soothing</strong> is designed around a gentle, cooling feel.</p><h2>Lavender — calm</h2><p>Lavender's soft scent is widely used in aromatherapy to help people relax and unwind. <strong>Lavender Fresh</strong> brings a light floral touch to the days when you need a little calm.</p><h2>Rose — softness</h2><p>Rose water has been a beauty staple for generations, loved for its gentle, refreshing nature. <strong>Rose Soft</strong> is about feeling delicate and cared-for from morning to night.</p><h2>What \"herbal-inspired\" means — honestly</h2><ul><li>Herbs add a fresh, pleasant experience — they don't replace good hygiene.</li><li>Comfort still depends on a <strong>breathable top layer</strong>, the right absorbency, and changing every 4–6 hours.</li><li>No pad can treat an infection. If you have unusual discharge, itching that won't go away, or pain, please see a doctor.</li></ul><blockquote>Our promise: herbal inspiration you can feel, with honest information about what it can and can't do.</blockquote>",
    "keyTakeaways": [
      "Neem, aloe vera, lavender and rose have long histories in traditional Indian care.",
      "Each PadKingoo flavour is inspired by one herb's feel — fresh, soothing, calm or soft.",
      "Herbal care works alongside breathable materials and regular changing, not instead of them.",
      "If you have sensitive or allergy-prone skin, try a new product on a light day first."
    ],
    "tags": [
      "neem",
      "aloe vera",
      "lavender",
      "rose",
      "herbal"
    ]
  },
  {
    "id": 102,
    "slug": "period-cramps-natural-relief",
    "title": "Period Cramps: 7 Simple Ways to Find Relief at Home",
    "excerpt": "Cramps are caused by your uterus contracting — and there's a lot you can do about them. Practical remedies that work, and when pain needs a doctor.",
    "category": "Period Care Guide",
    "date": "Nov 24, 2026",
    "readTime": "2 min read",
    "author": "PadKingoo Wellness Team",
    "image": periodCrampsNaturalReliefCover,
    "contentHtml": "<p>Period cramps (doctors call them <em>dysmenorrhoea</em>) happen when the uterus contracts to shed its lining. Chemicals called prostaglandins drive those contractions — the more you have, the stronger the cramps. The good news: most cramps can be eased at home.</p><h2>1. Apply heat</h2><p>A hot water bottle or heating pad on your lower belly or lower back relaxes the muscles. Research shows heat can be as helpful as some pain tablets for mild to moderate cramps.</p><h2>2. Keep moving gently</h2><p>It's the last thing you feel like doing, but a short walk, yoga or light stretching improves blood flow and releases endorphins, your body's natural pain relievers. Try child's pose or cat–cow stretches.</p><h2>3. Stay hydrated</h2><p>Drinking enough water helps reduce bloating, which can make cramps feel worse. Warm drinks like ginger or tulsi tea feel especially soothing.</p><h2>4. Massage your lower belly</h2><p>Gentle circular massage for a few minutes can relax tight muscles. A little warm coconut or sesame oil makes it more comfortable.</p><h2>5. Watch salt, sugar and caffeine</h2><p>Too much salt causes water retention and bloating, and caffeine can make some people more uncomfortable. Choose warm, home-cooked meals on heavy days.</p><h2>6. Rest and sleep well</h2><p>Poor sleep lowers your pain threshold. Lie on your side with knees curled up — the fetal position takes pressure off your abdominal muscles.</p><h2>7. Consider pain relief early</h2><p>Common over-the-counter pain relievers (such as ibuprofen or paracetamol) work best when taken at the first sign of pain. Always follow the dose on the label and check with a pharmacist or doctor if you have other health conditions.</p><h2>When to see a doctor</h2><ul><li>Pain is severe or stops you from going to school, college or work</li><li>Cramps suddenly get worse than usual, or start happening outside your period</li><li>You have very heavy bleeding, fever, or pain during sex</li></ul><blockquote>Painful periods can sometimes be a sign of conditions like endometriosis or fibroids. You deserve answers — don't let anyone tell you to \"just live with it\".</blockquote>",
    "keyTakeaways": [
      "Heat on the lower belly is one of the most effective home remedies.",
      "Light movement, stretching and good hydration help many people.",
      "Over-the-counter pain relief works best when taken early — follow the label.",
      "Pain that stops you from daily life is not 'normal' — see a doctor."
    ],
    "tags": [
      "cramps",
      "pain relief",
      "wellness"
    ]
  },
  {
    "id": 101,
    "slug": "menstrual-cups-beginners-guide",
    "title": "Menstrual Cups 101: A Beginner's Guide to Switching",
    "excerpt": "Curious about cups but not sure where to start? How they work, how to choose a size, and a step-by-step routine for your first cycle.",
    "category": "Period Education",
    "date": "Nov 22, 2026",
    "readTime": "2 min read",
    "author": "PadKingoo Wellness Team",
    "image": menstrualCupsBeginnersGuideCover,
    "contentHtml": "<p>A menstrual cup is a small, flexible cup made of medical-grade silicone. Instead of absorbing blood like a pad, it <strong>collects</strong> it. You empty it, rinse it, and put it back in — and one cup can last for several years.</p><h2>Why people switch</h2><ul><li><strong>Longer wear:</strong> most cups can be worn for up to 8–12 hours depending on your flow.</li><li><strong>Less waste:</strong> one cup can replace hundreds of disposable products.</li><li><strong>Saves money</strong> over time.</li><li><strong>Freedom to move:</strong> great for travel, sport and swimming.</li></ul><h2>Choosing a size</h2><p>Most brands make two sizes. A <strong>small</strong> cup usually suits younger users, people who haven't given birth vaginally, or lighter flows. A <strong>large</strong> cup is often recommended after vaginal childbirth or for heavier flows. When in doubt, start with the smaller size.</p><h2>Your first-cycle routine</h2><ol><li><strong>Clean it:</strong> boil the cup in water for 5–7 minutes before first use.</li><li><strong>Fold it:</strong> try the C-fold or punch-down fold to make it smaller.</li><li><strong>Insert it:</strong> relax, then guide it in angled toward your tailbone, not straight up.</li><li><strong>Let it open:</strong> rotate it gently or run a finger around the base to make sure it has opened and sealed.</li><li><strong>Remove it:</strong> pinch the base to break the seal before pulling — never pull by the stem alone.</li><li><strong>Empty and rinse</strong> with clean water, then reinsert.</li></ol><h2>Is it right for me?</h2><p>Cups are safe for most people, including teenagers, but the first few cycles are a learning curve. Try it on a light day at home first, and keep a pad or panty liner as backup until you're confident. If you have an IUD, ask your doctor before using a cup.</p><blockquote>Tip: wear a panty liner with your cup for the first couple of cycles. It catches small leaks while you learn the right position.</blockquote>",
    "keyTakeaways": [
      "A cup collects blood instead of absorbing it and can be reused for years.",
      "Most cups can be worn for up to 8–12 hours — always follow your cup's instructions.",
      "Boil the cup between cycles and rinse it with clean water at every change.",
      "It usually takes 2–3 cycles to feel fully comfortable — that's normal."
    ],
    "tags": [
      "menstrual cup",
      "sustainable",
      "beginners"
    ]
  },
  {
    "id": 100,
    "slug": "how-often-to-change-your-pad",
    "title": "How Often Should You Change Your Pad? A Simple Day-by-Day Guide",
    "excerpt": "Every 4 to 6 hours is the usual rule — but your flow, your activity and the time of day all change the answer. Here's how to get it right.",
    "category": "Period Care Guide",
    "date": "Nov 20, 2026",
    "readTime": "2 min read",
    "author": "PadKingoo Care Specialists",
    "image": howOftenToChangeYourPadCover,
    "contentHtml": "<p>It's one of the most common questions about periods, and the honest answer is: <strong>it depends on your flow</strong>. Still, there is a simple rule that works for most people, plus a few signs that tell you when to change sooner.</p><h2>The basic rule: every 4–6 hours</h2><p>Most gynaecologists recommend changing a sanitary pad <strong>every 4 to 6 hours</strong>, even if it doesn't look full. Blood that sits against the skin for long creates warmth and moisture — exactly the conditions that cause odour, chafing and rashes.</p><h2>Adjust for your flow</h2><ul><li><strong>Heavy days (usually days 1–2):</strong> you may need a fresh pad every 2–3 hours. A heavy-flow or XL pad gives extra coverage.</li><li><strong>Regular days:</strong> every 4–6 hours works well with a regular pad.</li><li><strong>Light days:</strong> even if there's very little blood, change at least every 6 hours. A panty liner can be enough on the very last day.</li></ul><h2>What about at night?</h2><p>An overnight pad is longer and wider at the back so it can be worn through a full night's sleep of up to 8 hours. Put on a fresh one right before bed and change it as soon as you wake up.</p><h2>Signs you should change sooner</h2><ul><li>The pad feels wet, heavy or bunched up</li><li>You notice itching, burning or redness</li><li>There's a noticeable odour</li><li>You've been sweating — after sport, a long commute or a hot day</li></ul><h2>Good habits that help</h2><ol><li>Wash your hands before and after changing.</li><li>Rinse the area with plain lukewarm water — no need for scented soaps.</li><li>Wrap the used pad in its wrapper or paper and put it in a covered bin. Never flush pads.</li><li>Carry two spare pads in your bag so you're never caught out.</li></ol><blockquote>If you're soaking through a pad every hour for several hours in a row, or your periods regularly last longer than 7 days, talk to a doctor — heavy bleeding is common but it's worth checking.</blockquote>",
    "keyTakeaways": [
      "Change your pad every 4–6 hours, and sooner if it feels damp or full.",
      "Heavy days may need a change every 2–3 hours; light days still need regular changes.",
      "Use an overnight pad for sleep and change it first thing in the morning.",
      "Itching, a rash or a strong odour are signs to change more often."
    ],
    "tags": [
      "pads",
      "hygiene",
      "beginners"
    ]
  },
  {
    "id": 4,
    "slug": "our-story",
    "title": "Our Story: Building Herbal Care Around Real Comfort",
    "excerpt": "Why we started PadKingoo—combining traditional herbal wisdom with everyday menstrual care designed for real lives.",
    "category": "Our Story",
    "date": "Nov 16, 2026",
    "readTime": "5 min read",
    "author": "PadKingoo Team",
    "image": "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=80",
    "content": [
      "PadKingoo started with a straightforward observation: period care often forces a trade-off between reliable protection and gentle, skin-friendly comfort.",
      "We set out to create herbal-inspired care rooted in everyday practicality—products that fit naturally into busy school days, work schedules, and restful nights.",
      "Every blog, guide, and product we share is built around one goal: helping you feel informed, supported, and confident throughout your cycle."
    ],
    "keyTakeaways": [
      "Designed to bridge everyday reliability with gentle herbal care.",
      "Focused on clarity, comfort, and practical cycle education.",
      "Shaped by real feedback and everyday routines."
    ]
  },
  {
    "id": 3,
    "slug": "herbal-ingredients-skin-health",
    "title": "Why Herbal Extracts Matter for Sensitive Skin During Periods",
    "excerpt": "How botanicals like neem, aloe vera, lavender and rose support calm, irritation-free skin when friction and moisture peak.",
    "category": "Herbal Ingredients",
    "date": "Nov 05, 2026",
    "readTime": "4 min read",
    "author": "PadKingoo Formulation Lab",
    "image": "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1000&q=80",
    "content": [
      "Prolonged moisture and friction during periods can trigger redness, itching, and discomfort—especially for anyone with sensitive skin.",
      "Traditional botanicals like neem have long been valued for purifying care, while aloe vera, lavender and rose help calm skin and keep things feeling fresh.",
      "When choosing herbal-infused care, look for gentle, skin-friendly formulations free from harsh irritants so comfort lasts from morning through night."
    ],
    "keyTakeaways": [
      "Friction and trapped moisture are common causes of period rashes.",
      "Gentle botanicals can complement clean, breathable materials.",
      "Patch-test new products if you have reactive or allergy-prone skin."
    ]
  },
  {
    "id": 2,
    "slug": "period-care-guide",
    "title": "The Complete Period Care Guide for Everyday Comfort",
    "excerpt": "Simple hygiene habits, changing intervals, and breathable choices that prevent irritation and keep you comfortable all day.",
    "category": "Period Care Guide",
    "date": "Oct 24, 2026",
    "readTime": "6 min read",
    "author": "PadKingoo Care Specialists",
    "image": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80",
    "content": [
      "Good menstrual hygiene is about gentle balance rather than over-cleansing. The intimate area has a delicate natural pH and microbiome that harsh soaps can easily disrupt.",
      "Change sanitary pads every 4 to 6 hours—or more often on heavy flow days—to stay dry, reduce odor, and lower the risk of rashes or discomfort.",
      "Pair breathable top sheets with loose, airy clothing on heavy days, and wash with plain lukewarm water or a mild, pH-balanced wash."
    ],
    "keyTakeaways": [
      "Change pads every 4–6 hours even on lighter days.",
      "Avoid harsh scented washes inside or around sensitive skin.",
      "Breathable layers help minimize moisture buildup and chafing."
    ]
  },
  {
    "id": 1,
    "slug": "period-education",
    "title": "Period Education: Understanding Your Cycle Without Shame",
    "excerpt": "A clear, practical guide to menstrual phases, hormonal shifts, and listening to what your body tells you each month.",
    "category": "Period Education",
    "date": "Oct 12, 2026",
    "readTime": "5 min read",
    "author": "PadKingoo Wellness Team",
    "image": "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1000&q=80",
    "content": [
      "Understanding your menstrual cycle shouldn't feel complicated or taboo. Every cycle is a monthly check-in on your overall health, energy levels, and hormonal balance.",
      "Most cycles range between 21 and 35 days and revolve around four main phases: menstruation, the follicular phase, ovulation, and the luteal phase. Knowing which phase you're in helps explain shifts in mood, focus, digestion, and energy.",
      "Tracking symptoms like cramping, sleep quality, or flow heaviness over two or three cycles makes it much easier to spot patterns and know when something feels off."
    ],
    "keyTakeaways": [
      "Normal cycle length varies from person to person—consistency matters more than a strict 28-day rule.",
      "Energy and mood naturally fluctuate across menstrual phases.",
      "Tracking basic symptoms helps you plan rest, workouts, and care routines."
    ]
  }
];
