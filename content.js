// Forge © 2026 Nir Amar. All rights reserved. Unauthorised copying or reuse is prohibited.
// Coach guides by movement pattern: pro tips and common mistakes.
const GUIDE={
hpress:{t:['Pin your shoulder blades back and down before you unrack, and keep them there.','Lower under control (about 2 seconds) and touch the same spot every rep.','Drive your feet into the floor and press the weight back up over your shoulders.'],x:['Flaring elbows straight out to 90°, which loads the front of the shoulder.','Bouncing the weight off the chest to get through the hard part.','Letting the hips lift off the bench or the lower back sag on push-ups.']},
vpress:{t:['Squeeze glutes and brace your abs so the press comes from the shoulders, not a back bend.','Start with forearms vertical under the weight.','Move your head out of the way and finish with the weight over the middle of your foot.'],x:['Leaning back into a standing incline press.','Pressing the weight forward instead of straight up.','Cutting reps short at the bottom.']},
fly:{t:['Keep a soft, fixed bend in the elbows the whole set.','Think "hug a big tree" — move from the shoulder, not the elbow.','Go only as deep as you can control; the stretch is where the work happens.'],x:['Turning the fly into a press by bending the elbows more each rep.','Using weights so heavy you drop into the bottom.','Shrugging the shoulders up toward the ears.']},
vpull:{t:['Start each rep from a dead hang or full arm stretch.','Lead with the elbows: drive them down toward your back pockets.','Keep the chest up and ribs down; pause briefly at the top.'],x:['Kipping or swinging to finish reps.','Half reps that never reach full stretch.','Pulling with the hands and biceps while the shoulders roll forward.']},
row:{t:['Brace the torso so only the arms and shoulder blades move.','Pull the elbows toward your hips and squeeze for a moment.','Let the shoulder blades stretch forward on the way down.'],x:['Using momentum from the hips or lower back to heave the weight.','Shrugging the weight up with the traps.','Rounding the lower back on bent-over rows.']},
squat:{t:['Brace hard before each rep: big breath into the belly, then descend.','Knees track over the toes; it is fine for them to travel forward.','Sit down between your hips and stand up with chest and hips rising together.'],x:['Knees caving inward as you stand up.','Heels lifting off the floor.','Cutting depth as the weight goes up.']},
hinge:{t:['Push the hips back as if closing a car door with your butt.','Keep the bar or weights close to your legs the whole way.','Stand up by squeezing the glutes, finishing tall, not leaning back.'],x:['Rounding the lower back to reach lower.','Turning the hinge into a squat by bending the knees too much.','Jerking the weight off the floor instead of pulling the slack out first.']},
lunge:{t:['Take a stride long enough that the front shin stays fairly vertical at the bottom.','Lower straight down; the back knee should almost touch the floor.','Drive up through the whole front foot.'],x:['Pushing off the back leg instead of the front.','Front knee collapsing inward.','Stance too narrow, as if walking a tightrope.']},
bridge:{t:['Tuck the chin and keep the ribs down so the hips do the work.','Shins roughly vertical at the top.','Pause one second at full hip extension each rep.'],x:['Arching the lower back to fake height.','Pushing through the toes instead of the heels.','Rushing reps without a full lockout.']},
legiso:{t:['Line up the knee joint with the machine pivot.','Control the lowering for 2–3 seconds.','Use the full range — full stretch to full squeeze.'],x:['Swinging the weight with momentum.','Lifting the hips off the pad.','Partial reps at the easy end of the range.']},
curl:{t:['Pin the elbows by your sides.','Squeeze at the top, then lower slowly to a full stretch.','Keep the wrists neutral, not bent back.'],x:['Swinging the torso to lift the weight.','Elbows drifting forward to make the rep easier.','Skipping the bottom half of the rep.']},
ext:{t:['Keep the upper arms still; only the forearms move.','Reach full lockout and squeeze the triceps.','Overhead variations stretch the long head — use them for growth.'],x:['Elbows flaring wide.','Turning pushdowns into a body-weight lean.','Going so heavy the elbows ache — lighter and controlled works better.']},
raise:{t:['Lead with the elbows and stop around shoulder height.','Lean slightly forward and think of pushing the weights out to the walls.','Light weight, strict form and higher reps win here.'],x:['Shrugging the weights up with the traps.','Swinging the body to start each rep.','Turning the thumbs far up or down, which pinches the shoulder.']},
calf:{t:['Pause at the bottom for a full stretch, then rise as high as possible.','Go slowly — calves respond well to controlled tempo.','Keep the knees steady; the ankle does the work.'],x:['Fast, bouncy reps that use the Achilles like a spring.','Short range of motion.','Bending the knees to push the weight.']},
shrug:{t:['Lift the shoulders straight up toward the ears.','Pause at the top for a full second.','Use straps if grip gives out first.'],x:['Rolling the shoulders in circles.','Bending the elbows to help.','Jutting the head forward.']},
core:{t:['Exhale as you curl or brace — it helps you engage the abs.','Move slowly; control matters more than rep count.','Keep the lower back in contact with the floor on lying movements.'],x:['Pulling on the neck with your hands.','Using hip flexors and momentum to swing.','Letting the hips sag on planks and rollouts.']},
stretch:{t:['Ease into the stretch and breathe slowly.','Hold 30–60 seconds, or move gently in and out of the position.','Mild tension is right; sharp pain is not.'],x:['Bouncing in the stretch.','Holding your breath.','Forcing range you do not have yet.']},
cardio:{t:['Pick an effort where you can still say short sentences for most easy sessions.','Warm up for 5 minutes before harder efforts.','Log duration so you can progress it gradually.'],x:['Going all-out every session.','Jumping volume up too fast week to week.','Skipping cardio entirely — it helps recovery between sets too.']},
plyo:{t:['Land softly with knees tracking over toes.','Quality over quantity: stop the set when height or speed drops.','Rest fully between sets.'],x:['Landing with stiff legs or knees caving.','Doing plyometrics when already fatigued.','Too many contacts too soon.']},
oly:{t:['Learn the positions with an empty bar or PVC first.','Keep the bar close and finish the pull with the hips.','Consider coaching for these lifts — they are technical.'],x:['Pulling early with the arms.','Letting the bar drift forward.','Going heavy before technique is consistent.']},
genpush:{t:['Brace the torso before each rep.','Control the lowering phase.','Use a full, pain-free range of motion.'],x:['Rushing reps.','Using momentum.','Cutting range short as you fatigue.']},
genpull:{t:['Set the shoulders before you pull.','Lead with the elbows rather than the hands.','Pause briefly at peak contraction.'],x:['Jerking the weight.','Rounding the back.','Shrugging the shoulders up.']},
gen:{t:['Brace and keep a neutral spine.','Control both directions of the movement.','Add weight only when every rep looks the same.'],x:['Using momentum.','Partial reps.','Sacrificing form for heavier weight.']}};

// Forge Academy — 12 short evidence-based lessons.
const LESSONS=[
{id:'po',t:'Progressive overload',min:3,k:['Muscles adapt to what you ask of them, so the ask has to grow slowly.','Add reps first, then weight: hit the top of your rep range on all sets, then go up 2.5–5%.','Small, steady progress beats big jumps.'],b:['Your body adapts to the training it gets. If every workout looks the same, progress stalls. Progressive overload just means doing a little more over time — more reps, more weight, more sets, or the same work with better control.','The simplest method is double progression. Pick a rep range such as 8–12. Use one weight until you can do 12 good reps on every set, then add the smallest weight jump available and work back up from 8.'],a:'Forge pre-fills last session\'s weights and reps and shows them above every exercise. Try to beat one number each workout.'},
{id:'rir',t:'Effort: reps in reserve',min:3,k:['RIR is how many more good reps you could have done.','Most sets for muscle growth work well at 0–3 RIR.','Save true failure (0 RIR) for isolation exercises and the last set.'],b:['A set only builds muscle if it is reasonably hard. Reps in reserve (RIR) is an easy way to rate it: if you stopped with 2 more clean reps in the tank, that set was 2 RIR. RPE is the same idea flipped: RPE 8 ≈ 2 RIR.','Research suggests sets taken close to failure (roughly 0–3 RIR) produce similar growth, while sets far from failure produce less. Going to failure on heavy compound lifts adds fatigue and risk without much extra benefit.'],a:'Tap the set number in the logger to record RIR. Over time you will learn to judge it accurately.'},
{id:'vol',t:'How much volume?',min:4,k:['Count hard sets per muscle per week.','Roughly 10–20 weekly sets per muscle suits most lifters.','Start near the lower end and add sets only if progress stalls.'],b:['Weekly volume — the number of hard sets a muscle gets per week — is one of the main drivers of growth. Too little and you leave gains on the table; too much and you cannot recover.','Coaches describe ranges: MEV (minimum effective volume) is the least that still produces growth, MAV (maximum adaptive volume) is where most progress happens, and MRV (maximum recoverable volume) is the most you can recover from. These differ between people and muscles, so treat any numbers as starting points.'],a:'Progress → Volume compares your weekly sets per muscle with approximate MEV and MAV ranges.'},
{id:'rep',t:'Rep ranges and load',min:3,k:['Muscle grows across a wide range: about 5–30 reps per set if effort is high.','Heavier sets (1–6 reps) build maximal strength best.','Mix ranges: heavy compounds, moderate accessories, lighter isolations.'],b:['For muscle growth, the rep count matters less than once thought. Sets from about 5 to 30 reps produce similar growth when taken close to failure. Very light sets are just more tiring and take longer.','For strength — lifting the most weight once — practice with heavy loads matters. That is why strength programs keep big lifts in the 3–6 rep range.'],a:'Your goal in onboarding sets the default rep ranges. Change them any time in Plan → Workouts.'},
{id:'rom',t:'Range of motion',min:3,k:['Full range of motion usually beats partial reps.','Training at long muscle lengths (the stretch) seems especially effective.','Control the lowering phase — about 2 seconds.'],b:['Using a full, controlled range of motion builds more muscle and strength through the whole movement. Recent studies suggest the stretched position — the bottom of a squat, the bottom of a fly — may be the most productive part of the rep.','Cutting range short lets you lift more weight, but that number is less meaningful and the training effect is smaller.'],a:'Open any exercise to see the start and finish frames and common mistakes to avoid.'},
{id:'rest',t:'Rest between sets',min:2,k:['Big compound lifts: 2–3 minutes.','Isolation exercises: 1–2 minutes.','Too little rest costs reps, and lost reps cost progress.'],b:['Short rest feels productive but often reduces the reps you can do on the next set. Studies comparing rest times found longer rest (2–3 minutes) usually leads to equal or better growth for compound lifts.','Supersets of non-competing muscles (for example, biceps with triceps) save time without hurting performance much.'],a:'The rest timer starts automatically: 2 minutes after compounds, 75 seconds after isolations. Tap ±15 to adjust.'},
{id:'pro',t:'Protein and macros',min:4,k:['Aim for about 1.6–2.2 g of protein per kg of bodyweight per day.','Spread it over 3–5 meals of roughly 0.4 g/kg each.','Fat and carbs fill the rest; neither is the enemy.'],b:['Protein supplies the building blocks for muscle. Meta-analyses suggest benefits level off around 1.6 g/kg per day for most people, with up to about 2.2 g/kg helpful when dieting to protect muscle.','Carbohydrates fuel hard training and fat supports hormones and health. A practical split: set protein first, keep fat around 20–35% of calories, and let carbs make up the rest.'],a:'Body → Nutrition calculates targets from your bodyweight and diet phase.'},
{id:'kcal',t:'Calories and body weight',min:4,k:['To gain muscle with little fat: a small surplus, about 0.25–0.5% of bodyweight per week.','To lose fat: about 0.5–1% of bodyweight per week.','Judge by the weekly average weight, not single days.'],b:['Daily weight jumps around by 1–2 kg with water, salt and food in the gut. The 7-day average shows the real trend.','Big surpluses mostly add fat. Big deficits make it hard to keep strength and muscle. Moderate rates are slower on paper but usually faster in the long run.'],a:'Body → Metrics plots your daily weigh-ins with a 7-day moving average.'},
{id:'sleep',t:'Sleep and recovery',min:3,k:['Adults need 7–9 hours of sleep per night.','Short sleep reduces strength, motivation and muscle retention when dieting.','Keep a regular sleep and wake time.'],b:['Muscle is built between workouts, not during them. Poor sleep lowers training performance and, in studies of dieters, shifts weight loss away from fat and toward lean mass.','Simple habits help: consistent bedtime, a dark, cool room, and less caffeine after midday.'],a:'Add "Sleep 7h+" to your daily habits to track it alongside training.'},
{id:'deload',t:'Deload weeks',min:3,k:['A deload is a planned easier week to shed fatigue.','Cut sets by about half and keep the weights similar.','Consider one every 4–8 weeks, or when progress stalls and joints ache.'],b:['Fatigue builds over weeks of hard training and can hide your real fitness. A deload lowers training stress so fatigue clears while strength and muscle are kept.','The easiest version: same exercises and weights, half the sets, and stop each set further from failure (3–4 RIR).'],a:'Duplicate a workout in Plan → Workouts, halve the sets, and use it for a week.'},
{id:'warm',t:'Warming up',min:2,k:['5 minutes of light movement, then ramp-up sets.','Warm-up sets prepare the movement without causing fatigue.','Keep them out of your volume count — Forge does this automatically.'],b:['A good warm-up raises body temperature and rehearses the exact movement you are about to load. For the first big lift of the day, do 2–4 lighter sets with fewer reps as the weight climbs.','Later exercises for the same muscles usually need one light set at most.'],a:'Tap "Auto warm-up" on any weighted exercise to add 40%, 60% and 80% ramp-up sets.'},
{id:'plat',t:'Plateaus and consistency',min:3,k:['Most plateaus come from missed sessions, poor sleep or eating too little.','Check the basics before changing the program.','Swap an exercise after several stalled weeks, not after one bad day.'],b:['Progress is rarely linear. A bad session usually means a bad day, not a broken program. Look at trends across 3–4 weeks.','If a lift has truly stalled, try in this order: improve sleep and food, add one set per week, adjust the rep range, or swap to a similar exercise that hits the same muscle.'],a:'The Swap button in a live workout shows alternatives for the same muscle that fit your equipment.'}];

// Coach program templates. Exercises are referenced by seed exercise name.
const PROGRAMS=[
{id:'ppl6',n:'PPL 6-Day Hypertrophy',lvl:'Intermediate–advanced',eq:'g',days:6,d:'Push, pull and legs twice a week for high weekly volume on every muscle.',w:[
 ['Push A',[['Barbell Bench Press',4,6,10],['Overhead Press',3,6,10],['Incline Dumbbell Press',3,8,12],['Cable Fly',3,12,15],['Lateral Raise',4,12,20],['Triceps Pushdown',3,10,15]]],
 ['Pull A',[['Pull-Up',4,6,10],['Barbell Row',3,6,10],['Seated Cable Row',3,10,12],['Face Pull',3,12,20],['Barbell Curl',3,8,12],['Hammer Curl',3,10,15]]],
 ['Legs A',[['Back Squat',4,5,8],['Romanian Deadlift',3,8,10],['Leg Press',3,10,15],['Lying Leg Curl',3,10,15],['Standing Calf Raise',4,10,15],['Cable Crunch',3,10,15]]],
 ['Push B',[['Incline Barbell Press',4,6,10],['Dumbbell Shoulder Press',3,8,12],['Chest Dip',3,8,12],['Cable Lateral Raise',3,12,20],['Skull Crusher',3,8,12],['Overhead Dumbbell Extension',3,10,15]]],
 ['Pull B',[['Lat Pulldown',4,8,12],['One-Arm Dumbbell Row',3,8,12],['T-Bar Row',3,8,12],['Rear Delt Fly',3,12,20],['Incline Dumbbell Curl',3,10,15],['Cable Curl',3,10,15]]],
 ['Legs B',[['Front Squat',4,6,10],['Barbell Hip Thrust',3,8,12],['Bulgarian Split Squat',3,8,12],['Leg Extension',3,12,15],['Seated Calf Raise',4,12,20],['Hanging Leg Raise',3,10,15]]]]},
{id:'ul4',n:'Upper/Lower 4-Day Strength',lvl:'Intermediate',eq:'g',days:4,d:'Heavy compound lifts in low rep ranges, with accessories for balance.',w:[
 ['Upper Heavy',[['Barbell Bench Press',5,3,5],['Barbell Row',5,3,5],['Overhead Press',3,5,8],['Chin-Up',3,5,8],['Skull Crusher',2,8,12]]],
 ['Lower Heavy',[['Back Squat',5,3,5],['Romanian Deadlift',3,5,8],['Leg Press',3,8,10],['Standing Calf Raise',3,8,12],['Ab Wheel Rollout',3,8,12]]],
 ['Upper Volume',[['Incline Barbell Press',4,6,8],['Lat Pulldown',4,8,10],['Dumbbell Shoulder Press',3,8,10],['Seated Cable Row',3,8,12],['Barbell Curl',3,8,12]]],
 ['Lower Volume',[['Deadlift',3,3,5],['Front Squat',3,6,8],['Barbell Hip Thrust',3,8,10],['Lying Leg Curl',3,10,12],['Hanging Leg Raise',3,10,15]]]]},
{id:'fb3',n:'3-Day Full Body Foundations',lvl:'Beginner',eq:'g',days:3,d:'Learn the main lifts and build a base with full-body sessions three times a week.',w:[
 ['Full Body A',[['Back Squat',3,6,10],['Barbell Bench Press',3,6,10],['Lat Pulldown',3,8,12],['Romanian Deadlift',2,8,10],['Lateral Raise',2,12,15]]],
 ['Full Body B',[['Leg Press',3,8,12],['Overhead Press',3,6,10],['Seated Cable Row',3,8,12],['Lying Leg Curl',2,10,15],['Cable Crunch',2,10,15]]],
 ['Full Body C',[['Goblet Squat',3,8,12],['Incline Dumbbell Press',3,8,12],['One-Arm Dumbbell Row',3,8,12],['Barbell Hip Thrust',2,8,12],['Dumbbell Curl',2,10,15]]]]},
{id:'db4',n:'Dumbbell-Only Home Plan',lvl:'All levels',eq:'d',days:4,d:'Upper/lower split that needs only adjustable dumbbells and a bench.',w:[
 ['Upper A',[['Dumbbell Bench Press',4,8,12],['One-Arm Dumbbell Row',4,8,12],['Dumbbell Shoulder Press',3,8,12],['Dumbbell Fly',3,12,15],['Hammer Curl',3,10,15]]],
 ['Lower A',[['Goblet Squat',4,8,12],['Dumbbell Romanian Deadlift',4,8,12],['Walking Lunge',3,10,12],['Dumbbell Calf Raise',3,12,20],['Crunch',3,15,20]]],
 ['Upper B',[['Incline Dumbbell Press',4,8,12],['Pull-Up',3,6,10],['Arnold Press',3,8,12],['Lateral Raise',3,12,20],['Overhead Dumbbell Extension',3,10,15]]],
 ['Lower B',[['Bulgarian Split Squat',4,8,12],['Single-Leg Glute Bridge',3,10,15],['Step-Up',3,10,12],['Dumbbell Calf Raise',3,12,20],['Hanging Leg Raise',3,10,15]]]]},
{id:'min3',n:'3-Day Minimalist',lvl:'All levels',eq:'g',days:3,d:'Four exercises per session, about 45 minutes. Big lifts only.',w:[
 ['Day 1',[['Back Squat',3,5,8],['Barbell Bench Press',3,5,8],['Barbell Row',3,6,10],['Cable Crunch',2,10,15]]],
 ['Day 2',[['Deadlift',3,3,5],['Overhead Press',3,5,8],['Pull-Up',3,6,10],['Lateral Raise',2,12,20]]],
 ['Day 3',[['Front Squat',3,6,8],['Incline Barbell Press',3,6,10],['Lat Pulldown',3,8,12],['Barbell Hip Thrust',2,8,12]]]]},
{id:'bw3',n:'Bodyweight Anywhere',lvl:'Beginner–intermediate',eq:'b',days:3,d:'No equipment beyond a pull-up bar. Progress by adding reps, then a backpack.',w:[
 ['Day A',[['Push-Up',4,8,20],['Pull-Up',4,4,10],['Bodyweight Squat',4,15,25],['Glute Bridge',3,15,20],['Crunch',3,15,25]]],
 ['Day B',[['Pike Push-Up',4,6,12],['Inverted Row',4,8,15],['Single-Leg Glute Bridge',3,10,15],['Bodyweight Calf Raise',3,12,20],['Hanging Leg Raise',3,8,15]]],
 ['Day C',[['Diamond Push-Up',3,8,15],['Chin-Up',4,4,10],['Bodyweight Squat',4,15,25],['Back Extension',3,12,20],['Ab Wheel Rollout',3,6,12]]]]},
{id:'hyb5',n:'5-Day Upper/Lower + Push/Pull/Legs',lvl:'Intermediate',eq:'g',days:5,d:'Two heavier upper/lower days and three volume days.',w:[
 ['Upper',[['Barbell Bench Press',4,4,6],['Barbell Row',4,4,6],['Overhead Press',3,6,8],['Pull-Up',3,6,10]]],
 ['Lower',[['Back Squat',4,4,6],['Romanian Deadlift',3,6,8],['Leg Press',3,8,12],['Standing Calf Raise',3,8,12]]],
 ['Push',[['Incline Dumbbell Press',4,8,12],['Machine Chest Press',3,10,12],['Lateral Raise',4,12,20],['Triceps Pushdown',3,10,15]]],
 ['Pull',[['Lat Pulldown',4,8,12],['Seated Cable Row',3,10,12],['Face Pull',3,12,20],['Incline Dumbbell Curl',3,10,15]]],
 ['Legs',[['Hack Squat',4,8,12],['Lying Leg Curl',4,10,15],['Leg Extension',3,12,15],['Seated Calf Raise',3,12,20]]]]},
{id:'glute4',n:'Lower Body & Glute Focus',lvl:'Intermediate',eq:'g',days:4,d:'Two lower-body days led by hip thrusts and hinges, plus two upper days.',w:[
 ['Glutes & Hamstrings',[['Barbell Hip Thrust',4,6,10],['Romanian Deadlift',3,8,10],['Bulgarian Split Squat',3,8,12],['Cable Pull-Through',3,12,15],['Lying Leg Curl',3,10,15]]],
 ['Upper A',[['Incline Dumbbell Press',3,8,12],['Lat Pulldown',3,8,12],['Dumbbell Shoulder Press',3,8,12],['Seated Cable Row',3,10,12]]],
 ['Quads & Glutes',[['Back Squat',4,6,10],['Walking Lunge',3,10,12],['Leg Press',3,10,15],['Glute Bridge',3,12,15],['Leg Extension',3,12,15]]],
 ['Upper B',[['Push-Up',3,8,15],['One-Arm Dumbbell Row',3,8,12],['Lateral Raise',3,12,20],['Face Pull',3,12,20]]]]},
{id:'exp2',n:'2-Day Express Full Body',lvl:'All levels',eq:'g',days:2,d:'Two efficient sessions a week for busy schedules.',w:[
 ['Express A',[['Back Squat',3,6,10],['Barbell Bench Press',3,6,10],['Barbell Row',3,8,10],['Lying Leg Curl',2,10,15],['Lateral Raise',2,12,20]]],
 ['Express B',[['Deadlift',3,4,6],['Overhead Press',3,6,10],['Lat Pulldown',3,8,12],['Walking Lunge',2,10,12],['Cable Crunch',2,10,15]]]]}];

// ───────── v4: more programs ─────────
// Extra fields: g = goals it suits, lv = levels, min = minutes per session, tag = category, pr = how to progress.
PROGRAMS.push(
{id:'lp5',n:'5×5 Linear Strength',lvl:'Beginner',eq:'g',days:3,d:'Two alternating barbell workouts. Add weight every session while you complete all reps. The fastest way for a new lifter to get strong.',pr:'Add 2.5 kg to upper lifts and 5 kg to squats and deadlifts each time you complete every set. After two missed sessions on a lift, drop it 10% and build back.',w:[
 ['Workout A',[['Back Squat',5,5,5],['Barbell Bench Press',5,5,5],['Barbell Row',5,5,5],['Plank',3,30,45]]],
 ['Workout B',[['Back Squat',5,5,5],['Overhead Press',5,5,5],['Deadlift',1,5,5],['Chin-Up',3,5,8]]]]},
{id:'pl4',n:'Powerlifting Base 4-Day',lvl:'Intermediate–advanced',eq:'g',days:4,d:'Squat, bench and deadlift each get a heavy day and a technique/volume day, with targeted accessories for weak points.',pr:'Weeks 1–3: add 2.5 kg to the main lifts each week at the same reps. Week 4: deload with half the sets. Then start the next block 2.5–5 kg heavier.',w:[
 ['Heavy Squat + Bench Volume',[['Back Squat',5,3,5],['Barbell Bench Press',4,6,8],['Romanian Deadlift',3,6,8],['Face Pull',3,12,15],['Ab Wheel Rollout',3,8,12]]],
 ['Heavy Bench + Upper Back',[['Barbell Bench Press',5,3,5],['Barbell Row',4,6,8],['Close-Grip Bench Press',3,6,8],['Lat Pulldown',3,8,12],['Triceps Pushdown',3,10,15]]],
 ['Heavy Deadlift + Squat Volume',[['Deadlift',4,2,4],['Front Squat',3,5,7],['Good Morning',3,6,8],['Lying Leg Curl',3,10,12],['Hanging Leg Raise',3,8,12]]],
 ['Bench Variations + Arms',[['Incline Barbell Press',4,6,8],['Overhead Press',3,6,8],['Chin-Up',3,6,10],['Skull Crusher',3,8,12],['Barbell Curl',3,8,12]]]]},
{id:'str3',n:'Squat · Bench · Deadlift 3-Day',lvl:'Intermediate',eq:'g',days:3,d:'One main lift per day with a lighter practice of another, for lifters who want strength in the big three on three days.',pr:'Work up to the top of the rep range on every set, then add 2.5–5 kg. Rate sets with RIR and keep main lifts at 1–2 reps in reserve.',w:[
 ['Squat Day',[['Back Squat',5,3,5],['Barbell Bench Press',3,6,8],['Bulgarian Split Squat',3,8,10],['Seated Cable Row',3,8,12],['Plank',3,30,60]]],
 ['Bench Day',[['Barbell Bench Press',5,3,5],['Pull-Up',4,5,8],['Overhead Press',3,6,8],['Lying Leg Curl',3,10,12],['Triceps Pushdown',3,10,15]]],
 ['Deadlift Day',[['Deadlift',4,3,5],['Front Squat',3,5,8],['Incline Dumbbell Press',3,8,10],['Barbell Row',3,6,10],['Hanging Leg Raise',3,8,12]]]]},
{id:'mast3',n:'Masters 40+ Strength & Mobility',lvl:'All levels',eq:'g',days:3,d:'Joint-friendly lifts, longer warm-ups and more reps in reserve. Built for lifters over 40 who want strength that lasts.',pr:'Keep 2–3 reps in reserve on every set. Add reps before weight, and take an easy week every fifth week.',w:[
 ['Day 1',[['Trap Bar Deadlift',3,5,8],['Machine Chest Press',3,8,12],['Seated Cable Row',3,10,12],['Goblet Squat',2,10,12],['Pallof Press',3,10,12],['Farmer\'s Carry',3,30,45]]],
 ['Day 2',[['Leg Press',3,8,12],['Lat Pulldown',3,8,12],['Dumbbell Shoulder Press',3,8,12],['Single-Leg Glute Bridge',2,10,15],['Face Pull',3,12,15],['Side Plank',2,20,40]]],
 ['Day 3',[['Goblet Squat',3,8,12],['Incline Dumbbell Press',3,8,12],['One-Arm Dumbbell Row',3,8,12],['Dumbbell Romanian Deadlift',3,8,12],['Dead Bug',3,8,12],['Farmer\'s Carry',3,30,45]]]]},
{id:'new2',n:'First Steps 2-Day Starter',lvl:'New to lifting',eq:'g',days:2,d:'Machines and simple movements so you can learn safely. About 40 minutes, twice a week.',pr:'Pick a weight you could lift 3 more times. When you reach the top of the rep range on every set, add the smallest weight step.',w:[
 ['Starter A',[['Leg Press',2,10,12],['Machine Chest Press',2,10,12],['Lat Pulldown',2,10,12],['Lying Leg Curl',2,10,12],['Plank',2,20,30]]],
 ['Starter B',[['Goblet Squat',2,10,12],['Machine Shoulder Press',2,10,12],['Seated Cable Row',2,10,12],['Glute Bridge',2,12,15],['Dead Bug',2,8,10]]]]},
{id:'home3',n:'Beginner Home Workout',lvl:'New to lifting',eq:'b',days:3,d:'No equipment and about 30 minutes. Builds a base of strength with easy-to-learn moves.',pr:'Add 1–2 reps per set each week. When you reach the top of the range, move to a harder version (for example, incline push-up → push-up).',w:[
 ['Day A',[['Incline Push-Up',3,8,15],['Bodyweight Squat',3,12,20],['Glute Bridge',3,12,20],['Superman',3,10,15],['Plank',3,20,40]]],
 ['Day B',[['Push-Up',3,5,12],['Reverse Lunge',3,8,12],['Inverted Row',3,6,12],['Dead Bug',3,8,12],['Side Plank',2,15,30]]],
 ['Day C',[['Incline Push-Up',3,10,15],['Bodyweight Squat',3,15,25],['Single-Leg Glute Bridge',3,8,12],['Bodyweight Calf Raise',3,15,20],['Crunch',3,12,20]]]]},
{id:'hiit3',n:'Fat-Burn Conditioning Circuits',lvl:'All levels',eq:'b',days:3,d:'Short bodyweight circuits that raise your heart rate and keep muscle. Link the exercises as supersets and rest after each round.',pr:'Add 5 seconds to timed moves or 1–2 reps each week. Keep rest between rounds at 60–90 seconds.',w:[
 ['Circuit A',[['Jump Squat',3,10,15],['Push-Up',3,8,15],['Mountain Climber',3,30,40],['Reverse Lunge',3,10,12],['Plank',3,30,45]]],
 ['Circuit B',[['Burpee',3,8,12],['Inverted Row',3,8,12],['Jumping Jacks',3,40,60],['Glute Bridge',3,15,20],['Russian Twist',3,16,24]]],
 ['Circuit C',[['Bodyweight Squat',3,15,25],['Pike Push-Up',3,6,10],['Mountain Climber',3,30,40],['Single-Leg Glute Bridge',3,10,12],['Side Plank',3,20,30]]]]},
{id:'kb3',n:'Kettlebell & Dumbbell Conditioning',lvl:'Beginner–intermediate',eq:'d',days:3,d:'Swings, carries and full-body dumbbell work for strength and conditioning at home.',pr:'Add reps to swings first, then move to a heavier bell. Add weight to the other lifts when you reach the top of the range.',w:[
 ['Day 1',[['Kettlebell Swing',4,12,20],['Goblet Squat',3,8,12],['Dumbbell Bench Press',3,8,12],['Bent-Over Dumbbell Row',3,8,12],['Farmer\'s Carry',3,30,45]]],
 ['Day 2',[['Dumbbell Romanian Deadlift',3,8,12],['Reverse Lunge',3,8,12],['Dumbbell Shoulder Press',3,8,12],['One-Arm Dumbbell Row',3,8,12],['Russian Twist',3,16,24]]],
 ['Day 3',[['Kettlebell Swing',5,10,15],['Step-Up',3,8,12],['Push-Up',3,8,15],['Hammer Curl',2,10,15],['Plank',3,30,60]]]]},
{id:'ppl3',n:'Push / Pull / Legs 3-Day',lvl:'Beginner–intermediate',eq:'g',days:3,d:'The classic split once a week. Simple to follow and good for building muscle on a 3-day schedule.',pr:'Double progression: when every set hits the top of the rep range, add 2.5 kg and start again at the bottom.',w:[
 ['Push',[['Barbell Bench Press',4,6,10],['Dumbbell Shoulder Press',3,8,12],['Incline Dumbbell Press',3,8,12],['Lateral Raise',3,12,20],['Triceps Pushdown',3,10,15]]],
 ['Pull',[['Lat Pulldown',4,8,12],['Barbell Row',3,6,10],['Face Pull',3,12,20],['Dumbbell Curl',3,10,15],['Hammer Curl',2,10,15]]],
 ['Legs',[['Back Squat',4,6,10],['Romanian Deadlift',3,8,10],['Leg Press',3,10,15],['Seated Leg Curl',3,10,15],['Standing Calf Raise',3,10,15]]]]},
{id:'ulh4',n:'Upper/Lower 4-Day Hypertrophy',lvl:'Intermediate',eq:'g',days:4,d:'Each muscle twice a week with moderate reps. A strong default for building muscle.',pr:'Double progression in every exercise. Add a set to lagging muscles after 4 weeks.',w:[
 ['Upper A',[['Incline Dumbbell Press',4,8,12],['Lat Pulldown',4,8,12],['Machine Chest Press',3,10,12],['Seated Cable Row',3,10,12],['Lateral Raise',3,12,20],['Cable Curl',3,10,15]]],
 ['Lower A',[['Hack Squat',4,8,12],['Romanian Deadlift',3,8,10],['Leg Extension',3,12,15],['Seated Leg Curl',3,10,15],['Standing Calf Raise',4,10,15]]],
 ['Upper B',[['Barbell Bench Press',4,6,10],['Pull-Up',3,6,10],['Dumbbell Shoulder Press',3,8,12],['Pec Deck',3,12,15],['Overhead Dumbbell Extension',3,10,15]]],
 ['Lower B',[['Back Squat',4,6,10],['Barbell Hip Thrust',3,8,12],['Walking Lunge',3,10,12],['Lying Leg Curl',3,10,15],['Seated Calf Raise',4,12,20]]]]},
{id:'fbh3',n:'Full Body 3-Day Hypertrophy',lvl:'Intermediate',eq:'g',days:3,d:'Three full-body sessions with different exercises each day. High frequency, moderate volume.',pr:'Double progression. Take sets to 1–2 reps in reserve.',w:[
 ['Full Body 1',[['Back Squat',3,6,10],['Incline Barbell Press',3,8,10],['Chin-Up',3,6,10],['Lying Leg Curl',3,10,12],['Lateral Raise',3,12,20],['Cable Crunch',2,10,15]]],
 ['Full Body 2',[['Romanian Deadlift',3,8,10],['Dumbbell Bench Press',3,8,12],['Seated Cable Row',3,10,12],['Leg Press',3,10,15],['Face Pull',3,12,20],['Skull Crusher',2,10,12]]],
 ['Full Body 3',[['Hack Squat',3,8,12],['Overhead Press',3,6,10],['Lat Pulldown',3,8,12],['Barbell Hip Thrust',3,8,12],['Pec Deck',2,12,15],['Incline Dumbbell Curl',2,10,15]]]]},
{id:'split5',n:'Body-Part Split 5-Day',lvl:'Intermediate–advanced',eq:'g',days:5,d:'One muscle group per day with lots of exercise variety. Popular with bodybuilders who like long, focused sessions.',pr:'Double progression. Keep the last set of each exercise close to failure.',w:[
 ['Chest',[['Barbell Bench Press',4,6,10],['Incline Dumbbell Press',3,8,12],['Chest Dip',3,8,12],['Pec Deck',3,12,15],['Cable Fly',2,12,15]]],
 ['Back',[['Deadlift',3,4,6],['Pull-Up',4,6,10],['T-Bar Row',3,8,12],['Seated Cable Row',3,10,12],['Straight-Arm Pulldown',3,12,15]]],
 ['Shoulders',[['Overhead Press',4,6,10],['Arnold Press',3,8,12],['Lateral Raise',4,12,20],['Rear Delt Fly',3,12,20],['Dumbbell Shrug',3,10,15]]],
 ['Legs',[['Back Squat',4,6,10],['Leg Press',3,10,15],['Romanian Deadlift',3,8,10],['Leg Extension',3,12,15],['Seated Leg Curl',3,10,15],['Standing Calf Raise',4,10,15]]],
 ['Arms',[['Close-Grip Bench Press',3,6,10],['Barbell Curl',3,8,12],['Skull Crusher',3,8,12],['Preacher Curl',3,10,12],['Triceps Pushdown',3,10,15],['Hammer Curl',3,10,15]]]]},
{id:'arms4',n:'Arms & Shoulders Specialization',lvl:'Intermediate',eq:'g',days:4,d:'An upper/lower split with extra direct work for arms and side delts, for 6–8 weeks at a time.',pr:'Double progression. Run it for 6–8 weeks, then go back to a balanced program.',w:[
 ['Upper + Arms A',[['Barbell Bench Press',3,6,10],['Lat Pulldown',3,8,12],['Barbell Curl',4,8,12],['Skull Crusher',4,8,12],['Lateral Raise',4,12,20]]],
 ['Lower A',[['Back Squat',3,6,10],['Romanian Deadlift',3,8,10],['Leg Extension',2,12,15],['Standing Calf Raise',3,10,15]]],
 ['Upper + Arms B',[['Overhead Press',3,6,10],['Seated Cable Row',3,10,12],['Preacher Curl',3,10,12],['Overhead Dumbbell Extension',3,10,15],['Cable Lateral Raise',3,12,20],['Hammer Curl',3,10,15]]],
 ['Lower B',[['Leg Press',3,10,15],['Barbell Hip Thrust',3,8,12],['Seated Leg Curl',3,10,15],['Hanging Leg Raise',3,10,15]]]]},
{id:'ath4',n:'Athletic Performance 4-Day',lvl:'Intermediate',eq:'g',days:4,d:'Jumps, heavy compound lifts, single-leg work and core stability for sport and everyday power.',pr:'Keep jumps fast and crisp: stop a set when speed drops. Add weight to the main lifts every 1–2 weeks.',w:[
 ['Lower Power',[['Jump Squat',3,5,5],['Trap Bar Deadlift',4,3,5],['Bulgarian Split Squat',3,6,8],['Pallof Press',3,10,12],['Farmer\'s Carry',3,30,40]]],
 ['Upper Power',[['Overhead Press',4,4,6],['Pull-Up',4,5,8],['Dumbbell Bench Press',3,6,10],['One-Arm Dumbbell Row',3,8,10],['Side Plank',3,20,30]]],
 ['Lower Strength',[['Front Squat',4,4,6],['Kettlebell Swing',3,10,15],['Reverse Lunge',3,8,10],['Seated Leg Curl',3,8,12],['Ab Wheel Rollout',3,6,10]]],
 ['Upper Strength',[['Barbell Bench Press',4,4,6],['Barbell Row',4,6,8],['Push-Up',2,10,20],['Face Pull',3,12,15],['Dead Bug',3,8,12]]]]},
{id:'db3',n:'Dumbbell Full Body 3-Day',lvl:'Beginner',eq:'d',days:3,d:'Three full-body sessions with only dumbbells. Great for a home setup or a busy hotel gym.',pr:'Double progression. When you run out of dumbbell weight, slow the lowering to 3 seconds and add reps.',w:[
 ['Day A',[['Goblet Squat',3,8,12],['Dumbbell Bench Press',3,8,12],['One-Arm Dumbbell Row',3,8,12],['Lateral Raise',2,12,15],['Dead Bug',2,8,12]]],
 ['Day B',[['Dumbbell Romanian Deadlift',3,8,12],['Dumbbell Shoulder Press',3,8,12],['Bent-Over Dumbbell Row',3,8,12],['Reverse Lunge',2,8,12],['Plank',2,30,45]]],
 ['Day C',[['Bulgarian Split Squat',3,8,12],['Incline Dumbbell Press',3,8,12],['Pull-Up',3,4,8],['Hammer Curl',2,10,15],['Overhead Dumbbell Extension',2,10,15]]]]},
{id:'glh3',n:'Home Glute Builder',lvl:'Beginner–intermediate',eq:'d',days:3,d:'Glute-focused lower-body work with dumbbells and a bench, plus a short upper-body block.',pr:'Add reps until the top of the range, then a heavier dumbbell. Pause 1 second at the top of every bridge and thrust.',w:[
 ['Glutes A',[['Single-Leg Glute Bridge',3,10,15],['Dumbbell Romanian Deadlift',3,8,12],['Bulgarian Split Squat',3,8,12],['Kettlebell Swing',3,12,15],['Push-Up',3,8,15]]],
 ['Glutes B',[['Goblet Squat',3,10,15],['Reverse Lunge',3,10,12],['Step-Up',3,10,12],['Glute Bridge',3,15,20],['One-Arm Dumbbell Row',3,10,12]]],
 ['Glutes C',[['Dumbbell Romanian Deadlift',3,10,12],['Single-Leg Glute Bridge',3,12,15],['Walking Lunge',3,10,12],['Dumbbell Shoulder Press',3,8,12],['Side Plank',2,20,40]]]]},
{id:'cal4',n:'Calisthenics Strength 4-Day',lvl:'Intermediate',eq:'b',days:4,d:'Pull-ups, dips and pressing variations to build real bodyweight strength. Needs a bar and parallel bars or chairs.',pr:'When you can do the top of the range on every set, add a backpack or a harder variation.',w:[
 ['Pull Focus',[['Pull-Up',5,4,8],['Inverted Row',3,8,12],['Chin-Up',3,4,8],['Hanging Leg Raise',3,8,12]]],
 ['Legs + Core',[['Jump Squat',3,6,8],['Bulgarian Split Squat',3,8,12],['Single-Leg Glute Bridge',3,10,15],['Bodyweight Calf Raise',3,15,20],['Plank',3,45,60]]],
 ['Push Focus',[['Chest Dip',4,6,12],['Pike Push-Up',4,6,10],['Diamond Push-Up',3,8,15],['Push-Up',2,12,20],['Dead Bug',3,8,12]]],
 ['Full Body Skill',[['Pull-Up',3,5,8],['Chest Dip',3,6,10],['Walking Lunge',3,10,12],['Ab Wheel Rollout',3,6,10],['Side Plank',2,30,45]]]]},
{id:'exp4',n:'30-Minute Express 4-Day',lvl:'All levels',eq:'g',days:4,d:'Four short gym sessions, four exercises each, paired into supersets to finish in about 30 minutes.',pr:'Double progression. Link pairs as supersets in the workout to save time.',w:[
 ['Upper Express A',[['Barbell Bench Press',3,6,10],['Lat Pulldown',3,8,12],['Lateral Raise',2,12,20],['Cable Curl',2,10,15]]],
 ['Lower Express A',[['Back Squat',3,6,10],['Lying Leg Curl',3,10,12],['Standing Calf Raise',2,10,15],['Cable Crunch',2,10,15]]],
 ['Upper Express B',[['Overhead Press',3,6,10],['Seated Cable Row',3,8,12],['Incline Dumbbell Press',2,8,12],['Triceps Pushdown',2,10,15]]],
 ['Lower Express B',[['Romanian Deadlift',3,8,10],['Leg Press',3,10,15],['Barbell Hip Thrust',2,8,12],['Plank',2,30,60]]]]},
{id:'lean3',n:'Lean & Fit 3-Day Gym',lvl:'Beginner–intermediate',eq:'g',days:3,d:'Higher-rep strength work with a short conditioning finisher, for losing fat while keeping muscle.',pr:'Add reps, then weight. Pair the diet phase "Fat loss" in Body → Nutrition.',w:[
 ['Day 1',[['Goblet Squat',3,12,15],['Machine Chest Press',3,12,15],['Lat Pulldown',3,12,15],['Glute Bridge',3,15,20],['Mountain Climber',3,30,40]]],
 ['Day 2',[['Dumbbell Romanian Deadlift',3,12,15],['Dumbbell Shoulder Press',3,12,15],['Seated Cable Row',3,12,15],['Walking Lunge',3,10,12],['Burpee',3,8,10]]],
 ['Day 3',[['Leg Press',3,12,15],['Incline Dumbbell Press',3,12,15],['Face Pull',3,15,20],['Kettlebell Swing',3,15,20],['Plank',3,30,60]]]]}
);
// Metadata for every program: goals it suits, levels, minutes, category.
const PMETA={ppl6:['muscle',['intermediate','advanced'],75,'Hypertrophy'],ul4:['strength',['intermediate'],70,'Strength'],fb3:['muscle,general',['new','beginner'],55,'Full body'],db4:['muscle,general',['beginner','intermediate','advanced'],50,'Home'],min3:['strength,general',['beginner','intermediate','advanced'],45,'Strength'],bw3:['general,muscle',['beginner','intermediate'],45,'Bodyweight'],hyb5:['muscle,strength',['intermediate'],65,'Hybrid'],glute4:['muscle',['intermediate'],60,'Glutes'],exp2:['general,muscle',['beginner','intermediate','advanced'],50,'Express'],
 lp5:['strength',['new','beginner'],50,'Strength'],pl4:['strength',['intermediate','advanced'],80,'Powerlifting'],str3:['strength',['intermediate','advanced'],65,'Powerlifting'],mast3:['general,strength',['beginner','intermediate','advanced'],55,'Masters 40+'],new2:['general,muscle,fat',['new','beginner'],40,'Starter'],home3:['general,fat',['new','beginner'],30,'Bodyweight'],hiit3:['fat,athletic,general',['new','beginner','intermediate','advanced'],30,'Conditioning'],kb3:['fat,athletic,general',['beginner','intermediate'],40,'Conditioning'],ppl3:['muscle',['beginner','intermediate'],60,'Hypertrophy'],ulh4:['muscle',['intermediate','advanced'],65,'Hypertrophy'],fbh3:['muscle',['intermediate','advanced'],65,'Full body'],split5:['muscle',['intermediate','advanced'],70,'Bodybuilding'],arms4:['muscle',['intermediate','advanced'],60,'Specialization'],ath4:['athletic,strength',['intermediate','advanced'],60,'Athletic'],db3:['muscle,general,fat',['new','beginner'],45,'Home'],glh3:['muscle,general',['beginner','intermediate'],45,'Glutes'],cal4:['strength,athletic,muscle',['intermediate','advanced'],50,'Calisthenics'],exp4:['general,muscle,fat',['beginner','intermediate','advanced'],30,'Express'],lean3:['fat,general',['beginner','intermediate'],45,'Fat loss']};
PROGRAMS.forEach(p=>{const m=PMETA[p.id]||['general',['beginner','intermediate','advanced'],60,'Program'];p.g=m[0].split(',');p.lv=m[1];p.min=m[2];p.tag=m[3];if(!p.pr)p.pr='Double progression: when every set reaches the top of the rep range, add the smallest weight step and start again at the bottom.';
  p.w=p.w.map(([n,l])=>[n,l.filter(e=>e[1]>0)])});

// ───────── Meal and snack ideas (rule-based suggestions, all offline) ─────────
// [name, portion, kcal, protein g, carbs g, fat g, kind, tags, meals]
// kind: m = meat, d = dairy, p = parve (neither, for kosher). Fish and eggs are parve.
// tags: v vegetarian, g vegan, f fish, e eggs, w gluten, l lactose, n nuts. meals: b breakfast, l lunch, d dinner, s snack.
// Values are typical averages for the portion shown, rounded.
const IDEAS=[
 ['Greek yogurt with berries and honey','200 g yogurt 0%, a handful of berries, 1 tsp honey',190,21,25,1,'d','vl','bs'],
 ['Cottage cheese on whole-wheat bread','125 g cottage 5%, 2 slices bread, cucumber',285,20,29,8,'d','vwl','bsd'],
 ['Israeli breakfast plate','2 eggs, 100 g cottage 5%, chopped salad, 1 slice bread',353,27,24,16,'d','vewl','bd'],
 ['Labneh and egg toast','2 slices bread, 50 g labneh, 1 egg, za\'atar',300,16,28,12,'d','vewl','b'],
 ['Oatmeal with milk and banana','50 g oats, 200 ml milk 1%, 1 banana',363,14,66,6,'d','vwl','b'],
 ['Granola with Greek yogurt','150 g yogurt 0%, 40 g granola',270,19,32,7,'d','vwnl','bs'],
 ['High-protein yogurt','1 cup (200 g)',140,20,12,1,'d','vl','bs'],
 ['Cottage cheese with fruit','200 g cottage 5%, 1 cup fruit',246,22,15,10,'d','vl','bs'],
 ['Rice cakes with cottage and tomato','3 rice cakes, 100 g cottage 5%',215,13,23,5,'d','vl','s'],
 ['Protein shake with water','1 scoop whey (30 g)',120,24,3,2,'d','vl','bs'],
 ['Protein shake with milk and banana','1 scoop whey, 250 ml milk 1%, 1 banana',314,33,38,4,'d','vl','bs'],
 ['Pasta with tomato sauce and parmesan','80 g dry pasta, tomato sauce, 20 g parmesan',405,17,66,7,'d','vwl','ld'],
 ['Oatmeal with soy milk and berries','50 g oats, 250 ml soy milk, a handful of berries',325,14,46,8,'p','vgw','b'],
 ['Tofu scramble on toast','150 g firm tofu, 1 tsp oil, 1 slice bread',330,26,17,18,'p','vgw','bl'],
 ['Shakshuka with bread','2 eggs in tomato sauce, 1 slice bread',320,16,24,17,'p','vew','bld'],
 ['Vegetable omelette','3 eggs, vegetables, 1 tsp oil',300,19,8,20,'p','ve','bld'],
 ['Hard-boiled eggs','2 eggs',140,12,1,10,'p','ve','s'],
 ['Hummus with pita and vegetables','80 g hummus, ½ pita, vegetables',370,12,42,18,'p','vgw','ls'],
 ['Sabich-style pita','1 pita, 1 egg, eggplant, hummus or tahini',550,17,58,28,'p','vew','l'],
 ['Lentil soup with bread','2 cups lentil soup, 1 slice bread',355,21,57,5,'p','vgw','ld'],
 ['Tofu stir-fry with rice','150 g firm tofu, vegetables, 150 g cooked rice',460,28,55,14,'p','vg','ld'],
 ['Chickpea and quinoa salad','150 g cooked quinoa, 100 g chickpeas, vegetables, 1 tbsp olive oil',464,16,64,19,'p','vg','ld'],
 ['Black bean and rice bowl','150 g rice, 150 g black beans, salsa, ¼ avocado',513,17,90,9,'p','vg','ld'],
 ['Edamame','150 g shelled, cooked',180,18,13,8,'p','vg','s'],
 ['Banana with peanut butter','1 banana, 1 tbsp peanut butter',184,5,26,8,'p','vgn','s'],
 ['Apple with almonds','1 apple, 20 g almonds',194,4,25,10,'p','vgn','s'],
 ['Dates with walnuts','3 medjool dates, 15 g walnuts',298,3,56,10,'p','vgn','s'],
 ['Tuna salad sandwich','1 can tuna in water, 1 tbsp light mayo, 2 slices bread',305,33,26,7,'p','fw','ls'],
 ['Tuna with rice cakes','1 can tuna in water, 2 rice cakes',195,28,15,1,'p','f','s'],
 ['Pasta with tuna and tomato sauce','80 g dry pasta, 1 can tuna, tomato sauce',445,38,65,3,'p','fw','ld'],
 ['Salmon with potatoes and vegetables','150 g salmon, 200 g potatoes, vegetables',515,40,43,19,'p','f','ld'],
 ['Chicken breast with rice and salad','150 g chicken breast, 150 g cooked rice, salad',503,50,47,10,'m','','ld'],
 ['Chicken and hummus pita','100 g grilled chicken, ½ pita, 40 g hummus, salad',415,38,31,13,'m','w','ld'],
 ['Pargit (chicken thigh) with bulgur','150 g grilled chicken thigh, 150 g cooked bulgur, salad',440,43,31,14,'m','w','ld'],
 ['Baked schnitzel with sweet potato','150 g oven schnitzel, 200 g sweet potato',500,41,55,12,'m','w','ld'],
 ['Turkey breast sandwich','80 g turkey breast slices, 2 slices bread, vegetables',250,22,30,3,'m','w','bls'],
 ['Beef stir-fry with rice','150 g lean beef, vegetables, 150 g cooked rice',545,45,52,16,'m','','ld'],
 ['Beef patty with potatoes and salad','150 g lean beef patty, 200 g potatoes, salad',515,42,41,19,'m','','ld'],
 ['Turkey meatballs with couscous','150 g turkey meatballs in tomato sauce, 150 g cooked couscous',470,36,48,13,'m','w','ld']
].map(([n,q,kcal,p,c,f,k,t,s])=>({n,q,kcal,p,c,f,k,t,s}));
