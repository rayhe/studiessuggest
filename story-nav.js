/* story-nav.js — auto-inject share buttons + prev/next article nav on Studies Suggest story pages */
(function() {
  'use strict';

  // Article order (newest first) — matches homepage grid order
  var articles = [
    { slug: 'resolution-advice-prompts-no-benefit-554-adults-year', title: 'The Standard Resolution Advice Added Nothing Measurable. In 554 Swedish Adults Followed Monthly for a Year, Support, Subgoals, and SMART Prompts Did Not Beat No Advice.' },
    { slug: 'loaded-dice-moved-sentences-5-28-to-7-81-months', title: 'Junior Lawyers Rolled Loaded Dice to Set a Sentencing Demand. Rolling 9 Instead of 3 Raised the Sentence From 5.28 to 7.81 Months.' },
    { slug: 'walking-breaks-cut-postmeal-glucose-17-percent-seven-trials', title: 'Standing Up Helped Your Blood Sugar a Little. Walking Instead Cut the Postmeal Rise 17%, Nearly Twice as Much, Across Seven Trials.' },
    { slug: 'strangers-say-yes-twice-as-often-as-askers-expect', title: 'Strangers Said Yes Twice as Often as Askers Expected. To Get Five Questionnaires Filled, Students Predicted 20.5 Approaches and Needed 10.5.' },
    { slug: 'longer-colonoscopy-remembered-less-painful-682-patients', title: 'A Longer Colonoscopy Was Remembered as Less Painful. In 682 Patients, a Gentler Ending Cut Remembered Unpleasantness From 4.9 to 4.4.' },
    { slug: 'mindfulness-course-matched-escitalopram-anxiety-276-adults', title: 'An Eight-Week Mindfulness Course Matched a First-Line Anxiety Drug. In 276 Adults, Anxiety Fell 1.35 Points With Meditation and 1.43 With Escitalopram, While Side Effects Hit 15% Versus 79%.' },
    { slug: 'lecturing-raised-failure-rates-55-percent-225-studies', title: 'Lecturing Raised Failure Rates 55%. Across 225 STEM Studies, Students Who Solved Problems in Class Scored 0.47 SD Higher, Then Felt They Learned Less.' },
    { slug: 'gratitude-letters-land-better-than-writers-expect-634-pairs', title: 'Your Thank-You Note Will Land Better Than You Think. Across 634 Writer and Recipient Pairs, Recipients Felt More Positive Than Writers Predicted, by d = 0.63.' },
    { slug: 'gift-cards-lose-more-value-than-wrapped-gifts-476-presents', title: 'Gift Cards Lost More Value Than Wrapped Gifts. Across 476 Christmas Presents, Cards Kept 86 Cents on the Dollar and Objects Kept 93.' },
    { slug: 'if-then-plans-work-quarter-famous-effect-642-tests', title: 'If-Then Plans Work, at a Quarter of Their Famous Size. Across 642 Tests, the Effect Fell From d = 0.65 to d = 0.15 After Correcting for Publication Bias.' },
    { slug: 'tennessee-prek-lottery-winners-scored-lower-sixth-grade', title: 'Winning Tennessee\'s Pre-K Lottery Left Kids Behind by Sixth Grade. In 2,990 Children, the Waitlist Group Scored Higher in Math, Reading, and Science.' },
    { slug: 'metabolism-stable-age-20-to-60-6421-people', title: 'Your Metabolism Does Not Slow Down at 40. In 6,421 People, Size-Adjusted Calorie Burn Held Flat From 20 to 60, Then Fell 0.7% a Year.' },
    { slug: 'temptation-bundling-gym-only-audiobooks', title: 'Locking Audiobooks in the Gym Raised Visits 51% in Week One. Then the Effect Decayed, and a 6,792-Person Trial Found 10% to 14%.' },
    { slug: 'mixed-math-practice-61-versus-38', title: 'Shuffling Math Problems Raised Scores From 38% to 61%. In 54 Classrooms, Mixed Practice Beat One Type at a Time a Month Later.' },
    { slug: 'giving-advice-raises-your-own-grades', title: 'Eight Minutes of Giving Advice Raised Students\' Own Grades. In a 1,982-Student Trial, Advising Younger Kids Beat Doing Nothing.' },
    { slug: 'strangers-prayed-heart-surgery-no-benefit', title: 'Strangers Prayed for 604 Heart Patients for 14 Days. Complications Were 52% With Prayer and 51% Without, and 59% for Those Told for Certain.' },
    { slug: 'opioids-benefit-vanishes-after-twelve-weeks', title: 'Opioids Beat Placebo for Four Weeks. By Twelve Weeks, the Advantage Was Gone and the Trend Pointed the Other Way.' },
    { slug: 'hands-free-phone-driving-reaction-time', title: 'Hands-Free Was Supposed to Make Phone Calls Safe While Driving. Reaction Times Slowed Almost as Much as Holding the Phone, 0.18 Seconds Against 0.21.' },
    { slug: 'youngest-in-class-adhd-diagnosis-birthday-cutoff', title: 'Born in August, Diagnosed 34% More Often. The Youngest Kids in Class Look Like ADHD Next to Classmates Nearly a Year Older.' },
    { slug: 'halving-lit-windows-bird-collisions-elevenfold', title: 'Halving One Building\'s Lit Windows Cut Bird Collisions Elevenfold in Spring. The Building Never Even Went Dark.' },
    { slug: 'potassium-salt-model-296-million-deaths', title: 'Changing the Salt, Not Banning It, Could Prevent 2.96 Million Deaths a Year. That Number Is a Model, and the Trial Beneath It Is Real.' },
    { slug: 'creatine-memory-benefit-vanished-recount', title: 'Creatine Was Sold as a Brain Supplement on a Meta-Analysis. Recount the Same People Once, and the Memory Benefit Vanishes Except After Age 66.' },
    { slug: 'chatgpt-homework-help-hurt-exam-scores', title: 'ChatGPT Raised Practice Scores 48%. When It Was Taken Away, Students Scored 17% Worse Than Classmates Who Never Had It.' },
    { slug: 'shingles-vaccine-dementia-birthday-cutoff', title: 'A Shingles Shot Was Never Meant to Protect the Brain. In Wales, People Born a Week Later Had 20% Fewer Dementia Diagnoses.' },
    { slug: 'testing-beats-rereading-memory', title: 'Testing Yourself Beats Rereading. After a Week, Self-Testers Remembered 61%; Rereaders Who Read 14 Times Remembered 40%.' },
    { slug: 'ice-baths-blunt-muscle-gains', title: 'Your Post-Workout Ice Bath Cut Muscle Growth by Two-Thirds. In 21 Lifters, the Cold Group Gained 103 Grams Against 309.' },
    { slug: 'fiction-empathy-boost-mostly-vanished', title: 'Reading Literary Fiction Was Supposed to Make You Better at Reading Minds. After 2,500 People in Failed Replications, the Effect Is Real but Barely There.' },
    { slug: '10000-hour-rule-practice-explains-14-percent', title: '10,000 Hours Won\'t Make You an Expert. Across 88 Studies, Practice Explained Only 14% of Who Got Good.' },
    { slug: 'spotlight-effect-barry-manilow-t-shirt', title: 'You Were Sure Half the Room Noticed Your Embarrassing T-Shirt. Only a Quarter Did.' },
    { slug: 'warm-bath-before-bed-fall-asleep-faster', title: 'A Warm Bath 90 Minutes Before Bed Helps You Fall Asleep Faster, 17 Studies Show' },
    { slug: 'thyroid-cancer-epidemic-that-wasnt', title: 'South Korea Found Fifteen Times More Thyroid Cancer. The Death Rate Never Moved.' },
    { slug: 'running-doesnt-wreck-your-knees', title: 'Running Doesn\'t Wreck Your Knees. Recreational Runners Had Less Arthritis Than People Who Never Ran.' },
    { slug: 'expensive-placebo-beats-cheap-placebo', title: 'A $2.50 Sugar Pill Relieved Pain Better Than a 10-Cent One. The Pills Were Identical.' },
    { slug: 'dancing-cut-dementia-risk-76-percent', title: 'Dancing Was the Only Exercise Linked to Lower Dementia Risk. In 469 Adults Over 75, Frequent Dancers Had 76% Lower Risk' },
    { slug: 'eggs-dont-raise-heart-disease-risk', title: 'An Egg a Day Didn\'t Raise Heart Risk. In 215,618 People Followed for 32 Years, the Yolk Was Innocent and the Bacon Was the Problem' },
    { slug: 'stents-no-better-than-sham-orbita-trial', title: 'Heart Stents Didn\'t Beat a Fake Operation. A 200-Patient Sham Trial Found the Relief Was Mostly Placebo' },
    { slug: 'taking-photos-makes-you-forget', title: 'Taking Photos Makes You Forget. A Museum Study Found the Camera Remembers What You Don\'t, Unless You Zoom In' },
    { slug: 'walking-through-doorways-makes-you-forget', title: 'Walking Through a Doorway Makes You Forget What You Came For. A Four-Experiment Replication Found It Only Happens When Your Mind Is Busy' },
    { slug: 'eating-with-friends-48-percent-more-food', title: 'Dinner With Friends Makes You Eat Up to 48% More. A 42-Study Meta-Analysis Found the Effect Vanishes With Strangers' },
    { slug: 'hugs-protect-against-colds', title: 'Arguing Raises Your Risk of Catching a Cold. Hugs Erase the Effect, a 404-Person Viral-Challenge Study Found' },
    { slug: 'oxytocin-trust-love-hormone-failed-replication', title: 'The "Love Hormone" Won\'t Make You Trust a Stranger. A Registered Replication Found No Effect, Except in Men Who Trust No One.' },
    { slug: 'swearing-honesty-link-disputed', title: 'People Who Swear More Are More Honest, a Study of 73,789 Facebook Users Found. A Rebuttal Says the Measure Was Backwards.' },
    { slug: 'income-happiness-plateau-wrong-75000', title: 'Money Keeps Buying Happiness Past $75,000. The Famous Plateau Holds Only for the Unhappiest Fifth.' },
    { slug: 'exercise-before-breakfast-double-fat-burn', title: 'Exercising Before Breakfast Burns Twice the Fat. The Scale Doesn\'t Care.' },
    { slug: 'placebo-response-getting-stronger', title: 'Placebos Keep Getting Stronger in U.S. Drug Trials. The Sugar Pill Now Relieves 30% of Pain' },
    { slug: 'weekend-warrior-exercise-same-mortality-benefit', title: 'You Can Cram Your Whole Week of Exercise Into the Weekend. In 350,978 Adults, It Worked Just as Well' },
    { slug: 'quitting-facebook-month-happier-less-informed', title: 'They Were Paid $102 to Quit Facebook for a Month. They Came Out Happier, Less Informed, and Still Using It Less Weeks Later' },
    { slug: 'ikea-effect-builders-pay-63-percent-more', title: 'Build It Yourself and It Feels Worth More. Builders Paid 63% More for the Same IKEA Box, and Priced Their Own Origami as Highly as an Expert\'s' },
    { slug: 'daycare-fine-doubled-late-pickups', title: 'A Daycare Fined Parents $2.70 for Picking Up Late. Late Pickups Nearly Doubled, and Removing the Fine Changed Nothing' },
    { slug: 'antioxidant-vitamins-cancel-exercise-insulin-benefit', title: 'Your Antioxidant Pills May Be Cancelling Your Workout. In 39 Men, Vitamins C and E Wiped Out Exercise\'s Insulin Benefit' },
    { slug: 'no-male-brain-or-female-brain-1400-mri-scans', title: 'There Is No \'Male Brain\' or \'Female Brain.\' In 1,400 MRI Scans, Almost Every Brain Was a Mosaic' },
    { slug: 'coffee-hydrates-as-well-as-water-50-man-trial', title: 'Coffee Doesn\'t Dehydrate You. In 50 Men, Four Cups a Day Hydrated as Well as Water' },
    { slug: 'sham-knee-surgery-matches-real-arthroscopy', title: 'Sham Knee Surgery Matched the Real Operation. In 180 Patients, Cutting Open the Joint Added Nothing to a Fake Procedure' },
    { slug: 'msg-doesnt-cause-headaches-130-person-trial', title: 'MSG Doesn\'t Cause Headaches. In 130 People Convinced It Did, the Reactions Didn\'t Survive a Retest' },
    { slug: 'left-brain-right-brain-myth-1011-scans', title: 'You Are Not Left-Brained or Right-Brained. In 1,011 Brain Scans, the Two Types Never Showed Up' },
    { slug: 'vitamin-c-doesnt-prevent-colds', title: 'Vitamin C Won\'t Stop You Catching a Cold. 11,306 People in 29 Trials Say So, and a Nobel Laureate Started the Whole Thing' },
    { slug: 'knuckle-cracking-doesnt-cause-arthritis', title: 'Cracking Your Knuckles Doesn\'t Cause Arthritis. One Doctor Cracked One Hand 36,500 Times in 50 Years, and 215 X-Rays Back Him Up' },
    { slug: 'runners-high-endocannabinoids-not-endorphins', title: 'The Runner\'s High Isn\'t Caused by Endorphins. In 63 Runners, an Opioid Blocker Changed Nothing While the Body\'s Own Cannabis-Like Chemicals Rose' },
    { slug: 'exercise-four-hours-after-learning-boosts-memory', title: 'Study, Wait Four Hours, Then Exercise. In 72 Adults, a Delayed Workout Improved Memory Two Days Later While an Immediate One Did Nothing' },
    { slug: 'brain-training-no-transfer', title: 'Brain Training Made People Better at Brain Games and Nothing Else. 11,430 Volunteers, Six Weeks, and Zero Transfer to General Thinking' },
    { slug: 'liking-gap', title: 'People Like You More Than You Think. Five Studies Found the Gap Lasts for Months, Even With Your Roommate' },
    { slug: 'annual-checkups-dont-save-lives', title: 'Annual Checkups Don\'t Save Lives. 17 Randomized Trials, 251,891 Adults, and a Mortality Risk Ratio of Exactly 1.00' },
    { slug: 'push-ups-predict-heart-disease', title: 'Men Who Could Do 40 Push-Ups Had 96% Lower Heart Risk. In 1,104 Firefighters, the Two-Minute Test Beat the Treadmill' },
    { slug: 'living-near-golf-courses-parkinsons-risk', title: 'Living Within a Mile of a Golf Course Was Linked to 126% Higher Parkinson\'s Odds. 419 Cases Near 139 Courses Point at the Pesticides' },
    { slug: 'lost-wallets-more-money-more-honest', title: 'The More Cash in a Lost Wallet, the More Likely Strangers Were to Return It. 17,303 Wallets Across 40 Countries Defied What Economists Predicted' },
    { slug: 'two-hours-nature-week-good-health', title: 'Two Hours a Week in Nature Was Linked to Better Health in 19,806 Adults. Less Than Two Hours Showed No Link at All' },
    { slug: 'weak-ties-beat-close-friends-jobs', title: 'Acquaintances Beat Close Friends for Finding Jobs. A 20-Million-Person LinkedIn Experiment Found Moderately Weak Ties Work Best' },
    { slug: 'later-breakfast-mortality-older-adults', title: 'Eating Breakfast Later Was Linked to Higher Death Risk in 2,945 Older Adults. The Clock Is Probably a Warning Light, Not a Cause' },
    { slug: 'placebo-works-even-when-you-know', title: 'Patients Told Their Pills Were Fake Still Got Better. 59% Reported Relief, and the Effect Has Held Up.' },
    { slug: 'dog-ownership-longer-life-meta-analysis', title: 'Dog Owners Showed a 24% Lower Risk of Death in a 3.8-Million-Person Analysis. The Dog May Not Deserve the Credit.' },
    { slug: 'one-minute-bursts-cut-mortality-vilpa', title: 'Skip the Gym: Three One-Minute Bursts of Stair-Climbing a Day Were Linked to 40% Lower Death Risk in 25,241 Non-Exercisers' },
    { slug: 'daily-aspirin-after-70-aspree-trial', title: 'The Daily Aspirin Habit: A 19,114-Person Trial Found No Extra Healthy Years in Older Adults, 38% More Major Bleeding, and 14% Higher Mortality' },
    { slug: 'hearing-aids-cognitive-decline-achieve-trial', title: 'Hearing Aids Slowed Cognitive Decline 48% in High-Risk Adults. The 977-Person ACHIEVE Trial Found Nothing Overall, and Both Results Are True' },
    { slug: 'tetris-trauma-flashbacks', title: 'Can 20 Minutes of Tetris Really Blunt Traumatic Flashbacks? After 16 Years of Trials, the Honest Answer Is Still Unsettled' },
    { slug: 'mri-spinal-degeneration-pain-free', title: 'Your MRI Says ‘Degenerative Disc Disease.’ A 3,110-Person Review Found It in 96% of 80-Year-Olds With No Back Pain' },
    { slug: 'lottery-winners-happier-after-all', title: 'The Famous Study Saying Lottery Winners Aren’t Happier Used 22 People. A 3,362-Person Study Says Otherwise.' },
    { slug: 'growth-mindset-63-study-meta-analysis', title: 'The Growth-Mindset Revolution Was Built on 63 Studies. A 98,000-Student Meta-Analysis Found the Average Grade Gain Rounds to Zero.' },
    { slug: 'walking-may-match-therapy-depression-bmj', title: 'Walking May Match Therapy for Depression, and Beat Antidepressants. A 218-Trial BMJ Analysis Says So' },
    { slug: 'facial-feedback-revived', title: 'Smiling Was Declared Dead by the Replication Crisis. A 3,878-Person, 19-Country Collaboration Brought It Back to Life.' },
    { slug: 'colonoscopy-screening-no-mortality-benefit', title: 'The First Randomized Colonoscopy Trial Still Can\'t Prove It Saves Lives' },
    { slug: 'sleep-regularity-beats-sleep-duration', title: 'Forget Chasing 8 Hours. In 60,977 Adults, Sleep Regularity Predicted Death Better Than Sleep Duration' },
    { slug: 'xylitol-heart-risk-replicated', title: 'Your Sugar-Free Gum May Raise Heart Attack Risk. A 17,710-Person Study Just Replicated the Warning' },
    { slug: 'chemical-imbalance-depression-no-evidence', title: 'Depression Probably Isn\'t a Serotonin Deficiency. An Umbrella Review Found No Evidence for the \'Chemical Imbalance,\' and 35 Researchers Say the Review Missed the Point' },
    { slug: 'school-phone-bans-dont-improve-teen-wellbeing', title: 'School Phone Bans Don\'t Improve Teen Wellbeing. 1,227 Students Across 30 Schools Found the Bans Changed Nothing Except Where Kids Use Their Phones' },
    { slug: 'half-of-social-science-doesnt-replicate', title: 'Half of Social Science Didn\'t Survive a Seven-Year Retest. 274 Claims Redone, and the Survivors Came Back Half as Strong' },
    { slug: 'sugar-rush-is-a-myth', title: 'The Sugar Rush Is a Myth. 31 Trials Found Sugar Makes You More Tired, Not More Alert' },
    { slug: 'backfire-effect-failed-to-replicate', title: 'Fact-Checking Doesn\'t Backfire. 52 Issues, 10,100 People, Zero Boomerangs' },
    { slug: 'diversity-training-evidence-problem', title: 'Diversity Training Has an Evidence Problem. 418 Experiments, and 6 Tested the Real Thing' },
    { slug: 'cranberries-prevent-utis-after-all', title: 'Cranberries Prevent UTIs After All. 50 Trials Reversed a Decade of Medical Skepticism' },
    { slug: 'statin-side-effects-mostly-nocebo', title: '90% of Statin Side Effects Are the Nocebo Effect. A 60-Patient Crossover Trial Found Sugar Pills Caused Nearly All the Symptoms Blamed on Statins' },
    { slug: 'scared-straight-increased-teen-crime', title: '\'Scared Straight\' Didn\'t Scare Kids Straight. Nine Randomized Trials Found Prison Visits Raised the Odds of Youth Reoffending by 68%' },
    { slug: 'nudge-effects-shrink-at-scale', title: 'Nudges Don’t Scale. 126 Government Trials Covering 23 Million People Found Behavioral Tweaks Work at One-Sixth the Strength the Journals Claim' },
    { slug: 'crying-doesnt-make-you-feel-better', title: 'The Good Cry Is a Myth. In 615 Real-Time Crying Episodes, Tears Were Followed by Worse Mood, Not Better' },
    { slug: 'gluten-sensitivity-failed-its-own-replication', title: 'Gluten Sensitivity Didn\'t Survive Its Own Replication. The Monash Team Behind the Famous 2011 Finding Re-Tested 37 Patients Under Blinded Conditions and Found Gluten-Specific Effects in Just 8%' },
    { slug: 'ants-perform-life-saving-amputations', title: 'Ants Perform Life-Saving Amputations. Florida Carpenter Ants Triage Leg Wounds by Location, Lifting Survival From 15% to 95%' },
    { slug: 'listening-doesnt-change-minds', title: 'Listening Doesn\'t Change Minds. In 1,485 Video Conversations, the Story Did All the Persuading' },
    { slug: 'appendicitis-antibiotics-not-surgery', title: 'Appendicitis Doesn\'t Mean Automatic Surgery Anymore. A 10-Year Trial Found 56% of Patients Kept Their Appendix With Less Than One-Third the Complications' },
    { slug: 'screen-time-smaller-than-wearing-glasses', title: 'Screen Time Explains 0.4% of Teen Wellbeing. In a Study of 355,358 Adolescents, Wearing Glasses Mattered More' },
    { slug: 'wood-wide-web-mostly-myth', title: 'The "Wood Wide Web" Outran Its Evidence. Of 26 Field Studies, Zero Show Mother Trees Feeding Their Young' },
    { slug: 'cotton-tote-needs-20000-uses', title: 'California Banned Plastic Grocery Bags. Trash-Bag Sales Surged 120% and Erased 30% of the Plastic Savings' },
    { slug: 'probiotics-slow-gut-recovery-after-antibiotics', title: 'Probiotics After Antibiotics May Slow Your Gut\'s Recovery. An 11-Strain Probiotic Kept 21 People\'s Gut Microbiomes From Rebuilding, While Their Own Banked Stool Restored It in Days' },
    { slug: 'rent-control-raised-rents', title: 'Rent Control Raised Rents. San Francisco\'s 1994 Expansion Cut Rental Supply 15% and Pushed Citywide Rents Up 5.1%' },
    { slug: 'running-wont-ruin-your-knees', title: 'Running Won\'t Ruin Your Knees. 114,829 People Show Recreational Runners Get Arthritis at One-Third the Rate of the Sedentary' },
    { slug: 'full-fat-dairy-linked-to-lower-heart-risk', title: 'Whole-Fat Dairy Was Supposed to Clog Your Arteries. 136,384 People Across 21 Countries Ate More of It and Died Less' },
    { slug: 'fish-oil-doesnt-protect-your-heart', title: 'Fish Oil Will Not Protect Your Heart. 25,871 People Proved It Over Five Years, and 79 Trials Agree' },
    { slug: 'mouthwash-blunts-exercise-blood-pressure-benefit', title: 'Your Post-Workout Mouthwash Habit Erases 60% of Exercise\'s Blood-Pressure Benefit. A Crossover Trial in 23 Adults Found Oral Bacteria Are the Key That Keeps Blood Vessels Open After You Train' },
    { slug: 'multivitamins-dont-extend-your-life', title: 'Your Daily Multivitamin Will Not Help You Live Longer. 390,124 Adults Followed for 27 Years Got Zero Longevity Benefit, and a Whiff of the Opposite' },
    { slug: 'money-buys-happiness-after-all', title: 'The $75,000 Happiness Plateau Was Wrong. 1.7 Million Real-Time Mood Reports Show Money Keeps Buying Happiness, and Kahneman Co-Signed the Reversal' },
    { slug: 'standing-desks-dont-protect-your-heart', title: 'Standing More Didn\'t Lower Heart Disease Risk in 83,000 Adults. Every Extra Half Hour Above Two Hours a Day Was Linked to 11% Higher Circulatory Risk' },
    { slug: 'red-light-cameras-rear-end-crash-tradeoff', title: 'Red-Light Cameras Cut Dangerous T-Bone Crashes by 29% and Raise Rear-End Crashes by 19%. The Most Careful Studies Find the Net Safety Benefit Near Zero' },
    { slug: 'botox-injections-reduce-depression', title: 'Botox Paralyzes the Muscles You Frown With. A Double-Blind Trial Found It Lifted Depression in 52% of Patients, Against 15% on Placebo' },
    { slug: 'marshmallow-test-replication-debate', title: 'The Marshmallow Test Convinced the World That a Four-Year-Old\'s Willpower Predicts Adult Success. A 918-Child Replication Cut the Effect by Two Thirds, and Psychologists Are Still Fighting Over the Rest' },
    { slug: 'growth-mindset-interventions-barely-work', title: 'Growth Mindset Was Supposed to Revolutionize Education. Two Meta-Analyses of 423,000 Students Put the Intervention Effect at 0.08 Standard Deviations' },
    { slug: 'choice-blindness-swapped-decisions', title: 'Scientists Used a Magic Trick to Swap People\'s Choices. 87% Never Noticed, Then Explained in Detail Why They Chose What They Rejected' },
    { slug: 'grit-mostly-conscientiousness', title: 'Grit Was Sold as the Secret to Success. A Meta-Analysis of 88 Studies Found It Is 84% Correlated With Conscientiousness and Adds Almost Nothing New' },
    { slug: 'hot-hand-fallacy-reversed', title: 'Every Textbook Says the Hot Hand Is a Cognitive Illusion. Reanalyzing the Original Data With Corrected Math Found Shooters Really Do Get Hot' },
    { slug: 'imagined-eating-reduces-consumption', title: 'Everyone Thinks Imagining Food Makes You Crave It More. Five Experiments Found Imagining Eating 30 Times Cuts Subsequent Intake by Half' },
    { slug: 'food-miles-matter-less-than-diet', title: 'Everyone Says Buy Local to Save the Planet. Two Life-Cycle Studies Found That Skipping Red Meat One Day a Week Beats Buying Everything Local' },
    { slug: 'ikea-effect-labor-leads-to-love', title: 'Everyone Assumes Convenience Wins. Four Experiments Found That Building an IKEA Box Makes You Value It 63% More — As Much as an Expert\'s Creation' },
    { slug: 'boredom-boosts-creativity', title: 'Everyone Treats Boredom as a Productivity Problem. Two Experiments Found That 15 Minutes of Copying Phone Numbers Increased Creative Output by 45%.' },
    { slug: 'handwriting-boosts-brain-connectivity', title: 'Everyone Assumes Typing Is Just Faster Handwriting. A 256-Sensor EEG Study Found Handwriting Creates Brain Connectivity That Typing Does Not.' },
    { slug: 'watching-eyes-triple-honesty-box-payments', title: 'A Poster of Watching Eyes Tripled Honesty-Box Payments. Two Meta-Analyses Later Found the Effect Shrinks Toward Zero.' },
    { slug: 'testosterone-increases-fair-bargaining', title: 'Everyone Blames Testosterone for Aggression. A Double-Blind Trial of 121 Women Found a Single Dose Made Them Fairer, While Merely Believing They Received It Made Them Greedier.' },
    { slug: 'reading-aloud-boosts-memory', title: 'Everyone Stops Reading Aloud After Elementary School. Eight Experiments Found That Words Spoken to Yourself Are a Third More Memorable Than Words Read in Silence.' },
    { slug: 'spending-on-others-makes-you-happier', title: 'Everyone Assumes Spending Money on Yourself Feels Best. A Survey of 234,917 People Across 136 Countries Found Spending on Others Is a Stronger Predictor of Happiness, Even in the Poorest Nations.' },
    { slug: 'microdosing-psychedelics-no-better-than-placebo', title: 'Millions Microdose LSD for Creativity, Focus, and Well-Being. The Largest Placebo-Controlled Trial Found That Sugar Pills Produced the Same Improvements.' },
    { slug: 'night-owls-higher-mortality-risk', title: 'Being a Night Owl Isn\u2019t Just a Preference. A Study of 433,268 Adults Found Evening Types Had a 10% Higher Risk of Dying Over Six and a Half Years \u2014 Even After Adjusting for Sleep Duration.' },
    { slug: 'naps-outperform-caffeine-for-memory', title: '90% of Americans Use Caffeine Daily to Think Better. A Head-to-Head Trial Found a 60-Minute Nap Improved Memory While Caffeine Made It Worse.' },
    { slug: 'screen-reading-hurts-comprehension', title: 'Schools Replaced Books With Tablets. A Meta-Analysis of 54 Studies and 171,055 Readers Found Students Comprehend Less on Screens Than Paper \u2014 and the Deficit Grows Worse Every Year.' },
    { slug: 'mild-intoxication-boosts-creative-insight', title: 'Everyone Assumes Alcohol Only Impairs Thinking. A Study Found People Below the Legal Limit Solved 58% of Creative Puzzles Versus 42% for the Sober Group \u2014 and Solved Them Faster.' },
    { slug: 'identical-twins-diverge-epigenetically', title: 'Identical Twins Share Every Gene. A Study of 80 Twin Pairs Found That by Age 50, the Chemical Tags Controlling Their DNA Had Diverged So Much They Were No Longer Epigenetically Identical.' },
    { slug: 'stressed-plants-emit-airborne-sounds', title: 'Everyone Assumes Plants Are Silent. A Tel Aviv University Team Recorded Stressed Tomato Plants Emitting 35 Ultrasonic Clicks Per Hour at the Volume of Normal Conversation.' },
    { slug: 'city-trees-grow-faster-die-younger', title: 'Everyone Assumes Cities Are Hostile to Trees. A Study of 1,383 Trees Across Ten Metropolises Found They Grow Up to 25% Faster in Concrete Than in Forest Soil.' },
    { slug: 'light-weights-build-same-muscle-as-heavy', title: 'Every Gym in the World Says Lift Heavy to Build Muscle. A Meta-Analysis of 21 Studies Found That Loads as Light as 30% of Your Max Produce the Same Hypertrophy.' },
    { slug: 'smell-loss-predicts-mortality', title: 'Nobody Tests Your Sense of Smell at a Physical. A Study of 3,005 Older Adults Found That Failing a Simple Scratch-and-Sniff Test Tripled the Odds of Dying Within Five Years.' },
    { slug: 'intelligence-praise-undermines-children', title: 'Every Parent Tells Their Child \u201CYou\u2019re So Smart.\u201D Six Experiments Found That Praise for Intelligence Makes Children Avoid Challenges, Quit Faster, and Lie About Their Scores.' },
    { slug: 'dunning-kruger-is-statistical-illusion', title: 'Hundreds of Studies Confirmed That the Least Competent People Are the Most Overconfident. A Psychological Review Paper Found They All Fell for the Same Statistical Illusion.' },
    { slug: 'body-temperature-keeps-dropping', title: 'Everyone Knows Normal Body Temperature Is 98.6\u00B0F. A Stanford Analysis of 677,423 Measurements Found It Has Dropped by More Than a Full Degree Since the Civil War.' },
    { slug: 'aging-improves-emotional-well-being', title: 'Everyone Dreads Getting Older. A Gallup Survey of 340,847 Americans Found That Emotional Well-Being Improves After 50, With Stress and Anger Declining Steadily From the Early 20s.' },
    { slug: 'bilingualism-no-cognitive-advantage', title: 'Everyone Believes Speaking Two Languages Sharpens the Mind. A Meta-Analysis of 891 Effect Sizes From 152 Studies Found the Advantage Disappears After Correcting for Publication Bias.' },
    { slug: 'changing-test-answers-improves-scores', title: 'Every Test-Prep Book Says Go with Your First Instinct. A Review of 33 Studies Found That Changed Answers Go From Wrong to Right Twice as Often as Right to Wrong.' },
    { slug: 'daydreaming-makes-you-unhappy', title: 'Everyone Celebrates Daydreaming. A Harvard Study Tracking 2,250 Adults in Real Time Found That a Wandering Mind Is an Unhappy Mind \u2014 No Matter Where It Wanders.' },
    { slug: 'practice-does-not-make-perfect', title: 'Malcolm Gladwell Said 10,000 Hours of Practice Produces Expertise. A Meta-Analysis of 88 Studies Found Practice Explains Just 12% of the Gap Between Top Performers and Everyone Else.' },
    { slug: 'human-smell-rivals-dogs-19th-century-myth', title: 'Everyone Knows Dogs Smell Better Than Humans. A Rutgers Neuroscientist Reviewed 150 Years of Evidence and Found the Whole Idea Traces Back to a Single Untested Hypothesis From 1879.' },
    { slug: 'walking-boosts-creative-thinking', title: 'Everyone Sits Down to Think Harder. Four Stanford Experiments Found Walking Increases Creative Output by 60 Percent, Even on a Treadmill Facing a Blank Wall.' },
    { slug: 'smartphone-presence-reduces-cognitive-capacity', title: 'Putting Your Phone on Silent Should Be Enough. Two Experiments with 800 People Found That a Smartphone\u2019s Mere Presence Reduces Working Memory and Fluid Intelligence \u2014 Even When It\u2019s Off.' },
    { slug: 'one-leg-balance-test-predicts-death', title: 'Nobody Checks Your Balance at a Routine Physical. A Prospective Study of 1,702 Adults Found That Failing a Simple Ten-Second One-Leg Stand Nearly Doubled the Risk of Dying.' },
    { slug: 'resistance-training-reduces-anxiety', title: 'Everyone Prescribes Cardio for Anxiety. A Meta-Analysis of 16 Randomized Trials Found Lifting Weights Reduces Anxiety Symptoms With an Effect Size Comparable to Medication.' },
    { slug: 'cold-water-kills-germs-as-well-as-hot', title: 'Every Kitchen Sign Says Wash Your Hands with Hot Water. A Six-Month Rutgers Study Found Cold Water at 60°F Removes the Same Amount of Bacteria as Water at 100°F.' },
    { slug: 'meditation-adverse-effects-one-in-twelve', title: 'The NHS, Calm, and Your Therapist All Prescribe Meditation for Stress. A Systematic Review of 6,703 Participants Found One in Twelve Developed Anxiety, Depression, or Cognitive Problems Instead.' },
    { slug: 'ultra-processed-food-drives-overeating', title: 'Every Nutritionist Says a Calorie Is a Calorie. An NIH Metabolic Ward Study Matched Two Diets for Calories, Sugar, Fat, and Fiber, Then Found People Ate 500 Extra Calories a Day on the Ultra-Processed One.' },
    { slug: 'vitamin-d-supplements-dont-prevent-fractures', title: 'Vitamin D Is the World\'s Most Popular Bone Supplement. The Largest Trial Ever Conducted Found It Does Not Prevent Fractures.' },
    { slug: 'organic-food-not-more-nutritious', title: 'Americans Spent $70 Billion on Organic Food Last Year for Health. A Stanford Review of 240 Studies Found the Nutritional Difference Is Negligible.' },
    { slug: 'moderate-noise-boosts-creativity', title: 'Everyone Seeks Quiet to Think Clearly. Five Experiments Found That Coffee-Shop-Level Background Noise Makes You More Creative Than Silence.' },
    { slug: 'birth-order-does-not-shape-personality', title: 'Everyone Believes the Oldest Child Is Responsible and the Youngest Is a Rebel. The Largest Study of Birth Order and Personality, 377,000 People, Found the Correlation Is 0.02.' },
    { slug: 'sun-avoidance-doubles-mortality-risk', title: 'Every Dermatologist Says to Stay Out of the Sun. A 20-Year Study of 29,518 Swedish Women Found That Avoiding Sun Exposure Carried the Same Mortality Risk as Smoking.' },
    { slug: 'bad-mood-improves-memory-judgment', title: 'Everyone Tells You to Cheer Up. Dozens of Experiments Found That a Bad Mood Makes Your Memory Sharper, Your Judgment More Accurate, and Your Arguments More Persuasive.' },
    { slug: 'expensive-weddings-predict-divorce', title: 'Everyone Assumes an Expensive Wedding Reflects a Stronger Commitment. A Study of 3,151 Marriages Found Couples Who Spent Over $20,000 Were 3.5 Times More Likely to Divorce.' },
    { slug: 'homework-no-benefit-elementary-school', title: 'Every Parent Believes Homework Helps Their Child Learn. A Duke University Research Synthesis Found That for Elementary Students, the Correlation With Achievement Is Effectively Zero.' },
    { slug: 'antibacterial-soap-no-better-than-plain-soap', title: 'Three-Quarters of Americans Had Triclosan in Their Urine. A Systematic Review of 27 Studies Found the Antibacterial Soap That Put It There Killed No More Germs Than Plain Soap.' },
    { slug: 'grip-strength-predicts-death-better-than-blood-pressure', title: 'Every Doctor Checks Your Blood Pressure. A Study of 139,691 People Across 17 Countries Found Grip Strength Predicts Cardiovascular Death More Accurately.' },
    { slug: 'people-prefer-shocks-over-thinking-alone', title: 'Participants Said They\u2019d Pay to Avoid an Electric Shock. Then 67% of Men Chose It Over Fifteen Minutes Alone with Their Thoughts.' },
    { slug: 'childhood-green-space-reduces-mental-illness', title: 'Children Who Grew Up Near Trees Had Up to 55% Lower Risk of Mental Illness. A Study of 943,027 Danes Used Satellite Imagery to Track Every Child From Birth.' },
    { slug: 'tetris-blocks-ptsd-flashbacks', title: 'Playing Tetris After a Traumatic Event Reduced Flashbacks Tenfold. A Lancet Psychiatry Trial of 99 Healthcare Workers Found a 20-Minute Video Game Outperformed Standard Care.' },
    { slug: 'air-pollution-increases-violent-crime', title: 'Dirty Air Doesn\'t Just Damage Lungs. A Study of 2 Million Chicago Crimes Found Pollution Increased Violent Assaults — With No Effect on Property Crime.' },
    { slug: 'sauna-bathing-reduces-mortality', title: 'A 21-Year Study of 2,315 Middle-Aged Men Found Those Who Used a Sauna Four to Seven Times a Week Had 40% Lower Mortality and 63% Fewer Sudden Cardiac Deaths.' },
    { slug: 'placebo-sleep-affects-cognition', title: 'Researchers Told 164 People They Slept Poorly. Their Cognitive Performance Dropped — Even Though Their Actual Sleep Was Fine.' },
    { slug: 'honey-outperforms-cough-treatments', title: 'Doctors Dismiss Honey as Folk Medicine. An Oxford Meta-Analysis of 1,761 Patients Found It Relieves Coughs and Colds Better Than Standard Treatments.' },
    { slug: 'failing-first-improves-learning', title: 'Every Classroom Teaches the Lesson Before Assigning Problems. A Meta-Analysis of 53 Studies Found Students Learn More Deeply When They Struggle and Fail First.' },
    { slug: 'fasting-windows-dont-boost-weight-loss', title: 'Millions Follow the 16:8 Rule: Eat for Eight Hours, Fast for Sixteen, Lose More Weight. A Year-Long NEJM Trial Found the Fasting Window Adds Nothing.' },
    { slug: 'outdoor-light-prevents-childhood-myopia', title: 'Every Parent Limits Screen Time to Protect Their Child\'s Eyes. A Randomized Trial of 1,903 Children Found That Adding 40 Minutes of Outdoor Time Cut Nearsightedness by 23%.' },
    { slug: 'nostalgia-was-a-disease-now-it-heals', title: 'For 300 Years, Doctors Classified Nostalgia as a Potentially Fatal Disease. Seven Studies Found It Actually Strengthens Mental Health.' },
    { slug: 'speed-reading-is-just-skimming', title: 'Speed Reading Apps Promise 1,000 Words per Minute. A Review of Decades of Eye-Tracking Research Found the Entire Premise Is Biologically Impossible.' },
    { slug: 'swearing-increases-pain-tolerance', title: 'Everyone Told You to Watch Your Mouth. Six Experiments Found Swearing Increases Pain Tolerance — but Frequent Swearers Get Almost No Benefit.' },
    { slug: 'loneliness-deadlier-than-obesity', title: 'Your Doctor Worries About Your Weight. Not Your Friendships. A Meta-Analysis of 308,849 People Found Social Isolation Is Deadlier Than Obesity.' },
    { slug: 'bystanders-almost-always-intervene', title: 'The Most Famous Finding in Social Psychology Says Bystanders Won\'t Help. Surveillance Footage from Three Countries Found They Intervene 91% of the Time.' },
    { slug: 'people-like-you-more-than-you-think', title: 'Humans Are Overconfident About Almost Everything. Five Studies Found the One Exception: After Conversations, People Systematically Underestimate How Much Others Liked Them.' },
    { slug: 'overweight-lower-mortality-than-normal-bmi', title: 'BMI Guidelines Say Overweight Is a Health Risk. A JAMA Meta-Analysis of 2.88 Million People Found Those Classified as Overweight Were Less Likely to Die Than Those at \'Normal\' Weight.' },
    { slug: 'expensive-wine-tastes-no-better', title: 'Everyone Believes Expensive Wine Tastes Better. In 6,175 Blind Tastings, the Correlation Between Price and Enjoyment Was Negative.' },
    { slug: 'humans-cannot-detect-lies', title: 'Police, Judges, and Federal Agents Are Trained to Spot Liars. A Meta-Analysis of 206 Studies Found They Perform No Better Than Untrained College Students.' },
    { slug: 'farm-dust-protects-children-asthma', title: 'Parents Sanitize Everything to Protect Their Children. Amish Children Who Grow Up in Barn Dust Have One-Quarter the Asthma Rate of Their Genetically Similar Neighbors.' },
    { slug: 'sweeteners-impair-glucose-tolerance', title: 'Artificial Sweeteners Were Assumed to Be Metabolically Inert. A Randomized Trial of 120 Adults Found Saccharin and Sucralose Impaired Blood Sugar by Disrupting the Gut Microbiome.' },
    { slug: 'chili-peppers-reduce-mortality', title: 'Everyone Warns You That Spicy Food Will Ruin Your Stomach. A Meta-Analysis of 570,762 Adults Found Regular Chili Pepper Consumption Reduces Mortality Risk by 12%.' },
    { slug: 'dying-is-unexpectedly-positive', title: 'Everyone Imagines Dying as Dreadful. An Analysis of 2,616 Blog Posts by Terminal Patients Found Their Words Grew More Positive as Death Approached.' },
    { slug: 'six-hours-sleep-impaired-as-total-deprivation', title: 'One in Three Americans Sleeps Six Hours a Night and Feels Fine. A Controlled Experiment Found Their Brains Worked as Poorly as if They\'d Been Awake for Two Days Straight.' },
    { slug: 'social-interaction-prevents-drug-addiction-rats', title: 'Addiction Hijacks the Brain So Nothing Else Matters. NIH Researchers Found That Even \'Addicted\' Rats Chose a Friend Over Methamphetamine Every Time.' },
    { slug: 'thought-suppression-improves-mental-health', title: 'Therapists Tell You Never to Suppress Negative Thoughts. A Cambridge Study of 120 People Across 16 Countries Found Suppression Training Reduced Depression for Three Months.' },
    { slug: 'fidgeting-protects-against-sitting-mortality', title: 'Your Teacher Told You to Stop Fidgeting. A 12-Year Study of 12,778 Women Found Fidgeting Eliminated the Deadly Risk of Prolonged Sitting.' },
    { slug: 'cold-showers-reduce-sick-days', title: 'Your Mother Told You Cold Would Make You Sick. A Randomized Trial of 3,018 Adults Found Cold Showers Cut Sick Days by 29%.' },
    { slug: 'early-peanut-introduction-prevents-allergy', title: 'Pediatricians Told Parents to Keep Peanuts Away from Babies Until Age Three. A Trial of 640 Infants Found That Feeding Them Peanuts Early Cut Allergy by 81%.' },
    { slug: 'prostate-monitoring-matches-surgery-survival', title: 'Every Instinct Says to Fight Cancer with Surgery. A 15-Year Trial of 1,643 Men Found That Monitoring Prostate Cancer Achieves the Same Survival Rate.' },
    { slug: 'trigger-warnings-dont-reduce-distress', title: 'Every University Adds Trigger Warnings to Protect Students. A Meta-Analysis of 7,000 Participants Found They Increase Anxiety Without Reducing Distress.' },
    { slug: 'strangers-commute-happier-than-solitude', title: 'Everyone on Your Train Is Avoiding Everyone Else. Nine Experiments Found They\'d All Be Happier If They Talked.' },
    { slug: 'paying-blood-donors-reduces-supply', title: 'Paying Blood Donors $7 Should Have Increased Supply. In a Swedish Field Experiment, It Cut Female Donations Nearly in Half.' },
    { slug: 'four-thousand-steps-cut-mortality', title: 'Everyone Chases 10,000 Steps a Day. That Number Was a 1965 Marketing Slogan. A Meta-Analysis of 226,889 People Found You Need Fewer Than 4,000.' },
    { slug: 'screen-time-tiny-effect-teen-mental-health', title: 'Every Parent Worries About Screen Time. A Study of 355,358 Adolescents Found It Explains Less of Their Well-Being Than Wearing Glasses or Eating Potatoes.' },
    { slug: 'music-training-does-not-boost-intelligence', title: '80% of Americans Believe Music Lessons Make Kids Smarter. A Meta-Analysis of 54 Studies and 6,984 Children Found the Effect Is Zero.' },
    { slug: 'willpower-not-a-limited-resource', title: 'Your Willpower Doesn\'t Run Out. Two Preregistered Studies With 5,672 Participants Across 59 Labs Found the \'Ego Depletion\' Effect Is Essentially Zero.' },
    { slug: 'patient-satisfaction-higher-mortality', title: 'Hospitals Spend Billions Making Patients Happy. A Study of 51,946 Adults Found the Most Satisfied Patients Were 26% More Likely to Die.' },
    { slug: 'experienced-doctors-worse-outcomes', title: 'Everyone Wants the Most Experienced Doctor. A Study of 736,537 Hospitalizations Found Patients of Older Physicians Had Higher Mortality.' },
    { slug: 'foreign-language-changes-moral-decisions', title: 'People Who Speak a Foreign Language Make Different Moral Choices. A Meta-Analysis of 38 Experiments Found the Language You Think In Reshapes What You Think Is Right.' },
    { slug: 'recreational-running-protects-knees', title: 'Your Doctor Told You Running Would Ruin Your Knees. A Meta-Analysis of 125,810 People Found Runners Get Less Arthritis Than Couch Potatoes.' },
    { slug: 'acetaminophen-reduces-empathy-for-pain', title: '52 Million Americans Take Acetaminophen Every Week. Two Double-Blind Trials Found It Also Reduces Their Empathy.' },
    { slug: 'trauma-debriefing-increases-ptsd', title: 'Talking Through Trauma Right After It Happens Seems Obviously Helpful. A Cochrane Review of 15 Trials Found It Can Make PTSD Worse.' },
    { slug: 'open-label-placebos-work-without-deception', title: 'Patients Who Knew They Were Taking Sugar Pills Still Got Better. A Meta-Analysis of 60 Trials Exposed the Paradox.' },
    { slug: 'hospital-readmission-penalties-increased-deaths', title: 'Medicare Penalized Hospitals for Readmitting Patients. A Study of 8 Million Cases Found It Increased Deaths.' },
    { slug: 'ice-baths-cut-muscle-growth', title: 'Athletes Swear by Ice Baths for Recovery. A 12-Week Trial Found They Cut Muscle Growth by Two-Thirds.' },
    { slug: 'nba-playoff-officiating-bias-series-extension', title: 'NBA Playoff Series Go to Seven Games Less Often Than Math Predicts. The Rigging Theory Gets the Numbers Backward.' },
    { slug: 'venting-anger-increases-aggression', title: 'Rage Rooms Charge $50 to Smash Things. A Meta-Analysis of 154 Studies Found Venting Anger Makes It Worse.' },
    { slug: 'bed-rest-delays-back-pain-recovery', title: 'Doctors Prescribed Bed Rest for Back Pain for Decades. A Landmark Trial Found It Made Recovery Slower.' },
    { slug: 'video-game-surgeons-fewer-errors-faster', title: 'Surgeons Who Play Video Games Make 37% Fewer Errors and Operate 27% Faster' },
    { slug: 'rto-mandates-dont-improve-company-performance', title: 'Companies That Forced Workers Back to the Office Got Worse, Not Better. Three Studies Exposed the Damage.' },
    { slug: 'moderate-drinking-no-mortality-benefit', title: 'The Largest Study of Alcohol and Lifespan Found That "Moderate Drinking" Doesn\'t Help You Live Longer' },
    { slug: 'microcredit-doesnt-reduce-poverty', title: 'Microcredit Was Supposed to End Poverty. Six Randomized Trials Across Four Continents Found It Doesn\'t.' },
    { slug: 'open-offices-reduce-face-to-face-collaboration', title: 'Open Offices Were Designed to Boost Collaboration. A Harvard Study Found They Cut It by 70%.' },
    { slug: 'positive-affirmations-backfire-low-self-esteem', title: 'Repeating "I Am Lovable" Made People With Low Self-Esteem Feel Worse' },
    { slug: 'brainstorming-groups-fewer-ideas-than-individuals', title: 'Brainstorming in Groups Produces Fewer Ideas Than Working Alone' },
    { slug: 'stretching-before-exercise-no-injury-prevention', title: 'Stretching Before Exercise Does Not Prevent Injuries' },
    { slug: 'exercise-minimal-effect-weight-loss', title: 'Exercise Burns Far Fewer Calories Than You Think' },
    { slug: 'more-choices-less-satisfaction', title: 'More Options Make People Less Likely to Choose and Less Happy When They Do' },
    { slug: 'violent-video-games-no-aggression-link', title: 'The Largest Study of Video Game Violence Found No Link to Aggression' },
    { slug: 'antioxidant-supplements-increase-mortality', title: 'Taking Antioxidant Supplements Raises Your Risk of Dying. A Review of 296,707 People Exposed the Paradox.' },
    { slug: 'breakfast-not-most-important-meal', title: 'Breakfast Is Not the Most Important Meal of the Day' },
    { slug: 'cash-transfers-poor-invest-not-waste', title: 'Poor Families Given $709 With No Strings Attached Spent Less on Alcohol, Not More' },
    { slug: 'daylight-saving-time-increases-energy-use', title: 'Daylight Saving Time Was Created to Save Energy. A Study of 7 Million Indiana Households Found It Does the Opposite.' },
    { slug: 'financial-literacy-education-no-effect-behavior', title: 'Billions Are Spent Teaching People About Money. A Meta-Analysis of 168 Studies Found It Explains 0.1% of Their Financial Behavior.' },
    { slug: 'highlighting-rereading-least-effective-study-methods', title: 'Highlighting and Rereading Are Nearly Useless: A Review of Hundreds of Experiments Found Only 2 of 10 Common Study Strategies Actually Work' },
    { slug: 'houseplants-dont-purify-indoor-air', title: 'Your Houseplants Aren\'t Cleaning the Air. A 30-Year Review Found They\'d Need to Outnumber Your Furniture 100 to 1.' },
    { slug: 'knee-surgery-no-better-than-sham', title: '700,000 Knee Surgeries a Year. A Sham-Controlled Trial Found the Procedure Works No Better Than Placebo.' },
    { slug: 'learning-styles-no-evidence-matching-instruction', title: '93% of Teachers Believe in Learning Styles. After Reviewing All the Evidence, Four Psychologists Found Almost None.' },
    { slug: 'meta-conclusion-what-evidence-tells-us', title: 'We Reviewed 25 Counterintuitive Findings. One Pattern Explains Why Bad Ideas Survive Good Evidence.' },
    { slug: 'scared-straight-programs-increase-juvenile-crime', title: '"Scared Straight" Programs Were Supposed to Deter Crime. Nine Randomized Trials Found They Increased It.' },
    { slug: 'sleep-deprivation-rapidly-treats-depression', title: 'Skipping a Single Night of Sleep Relieves Depression Faster Than Any Known Drug' },
    { slug: 'sugar-does-not-make-children-hyperactive', title: 'Sugar Does Not Make Children Hyperactive: A Meta-Analysis of 23 Studies Found Zero Evidence' },
    { slug: 'wounds-heal-slower-at-night-circadian-clock', title: 'Your Wounds Heal 60% Slower at Night Because Your Skin Cells Keep Their Own Clock' }
  ];

  var currentSlug = window.location.pathname.replace(/.*\/stories\//, '').replace(/\.html$/, '').replace(/\/$/, '');

  var currentIdx = -1;
  for (var i = 0; i < articles.length; i++) {
    if (articles[i].slug === currentSlug) { currentIdx = i; break; }
  }

  /* ── Share Buttons ── */
  var shareBar = document.querySelector('.share-bar');
  if (!shareBar) {
    var storyBody = document.querySelector('.story-body');
    if (storyBody) {
      shareBar = document.createElement('div');
      shareBar.className = 'share-bar';
      storyBody.parentNode.insertBefore(shareBar, storyBody);
    }
  }
  if (shareBar && !shareBar.hasChildNodes()) {
    var url = encodeURIComponent(window.location.href);
    var title = encodeURIComponent(document.title);
    shareBar.innerHTML =
      '<span class="share-label">Share</span>' +
      '<a class="share-btn" href="https://twitter.com/intent/tweet?url=' + url + '&text=' + title + '" target="_blank" rel="noopener" title="Share on X">𝕏</a>' +
      '<a class="share-btn" href="https://www.facebook.com/sharer/sharer.php?u=' + url + '" target="_blank" rel="noopener" title="Share on Facebook">f</a>' +
      '<a class="share-btn" href="https://www.linkedin.com/sharing/share-offsite/?url=' + url + '" target="_blank" rel="noopener" title="Share on LinkedIn">in</a>' +
      '<a class="share-btn" href="mailto:?subject=' + title + '&body=' + url + '" title="Email this article">✉</a>' +
      '<button class="share-btn share-copy" title="Copy link" onclick="navigator.clipboard.writeText(window.location.href).then(function(){this.textContent=\'✓\';var b=this;setTimeout(function(){b.textContent=\'🔗\'},1500)}.bind(this))">🔗</button>';
  }

  /* ── Prev / Next Nav ── */
  if (currentIdx >= 0) {
    var navContainer = document.querySelector('.article-nav');
    if (!navContainer) {
      navContainer = document.createElement('div');
      navContainer.className = 'article-nav';
      var sources = document.querySelector('.sources');
      var bodyEnd = document.querySelector('.story-page');
      if (sources) { sources.parentNode.insertBefore(navContainer, sources.nextSibling); }
      else if (bodyEnd) { bodyEnd.appendChild(navContainer); }
    }

    var olderIdx = currentIdx + 1 < articles.length ? currentIdx + 1 : -1;
    var newerIdx = currentIdx - 1 >= 0 ? currentIdx - 1 : -1;

    var html = '';
    if (olderIdx >= 0) {
      html += '<a class="nav-link" href="/stories/' + articles[olderIdx].slug + '.html"><span class="nav-dir">← Older</span><span class="nav-title">' + articles[olderIdx].title + '</span></a>';
    } else {
      html += '<div class="nav-placeholder"></div>';
    }
    if (newerIdx >= 0) {
      html += '<a class="nav-link nav-newer" href="/stories/' + articles[newerIdx].slug + '.html"><span class="nav-dir">Newer →</span><span class="nav-title">' + articles[newerIdx].title + '</span></a>';
    }
    navContainer.innerHTML = html;
  }

})();
