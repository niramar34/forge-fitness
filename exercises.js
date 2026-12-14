const RAW=[
['Barbell Bench Press','ch','tr,sh','g','c',1.2,0,'Lie back, feet planted, shoulder blades pinched. Lower bar to mid-chest. Press to lockout.'],
['Incline Barbell Press','ch','sh,tr','g','c',1,0,'Bench at 30°. Lower bar to upper chest. Press up and slightly back.'],
['Machine Chest Press','ch','tr','g','c',.9,0,'Set seat so handles align with mid-chest. Press out, pause, return slowly.'],
['Dumbbell Bench Press','ch','tr,sh','d','c',.45,0,'Dumbbells at chest, elbows 45°. Press up and together. Log weight per dumbbell.'],
['Incline Dumbbell Press','ch','sh','d','c',.4,0,'Bench at 30°. Lower to upper chest with a deep stretch. Press up.'],
['Push-Up','ch','tr,sh','b','c',.9,.64,'Hands under shoulders, body straight. Lower chest to floor. Push away. Log added weight only.'],
['Chest Dip','ch','tr','b','c',1.4,1,'Lean forward, elbows flared slightly. Lower until shoulders dip below elbows. Press up.'],
['Cable Fly','ch','sh','g','i',.3,0,'Cables at shoulder height, slight elbow bend. Hug arms forward. Squeeze, return slowly.'],
['Dumbbell Fly','ch','sh','d','i',.2,0,'Arms wide with soft elbows. Lower until chest stretches. Arc back up.'],
['Pull-Up','ba','bi','b','c',1.3,1,'Overhand grip, hang fully. Pull chest to bar. Lower under control. Log added weight.'],
['Chin-Up','ba','bi','b','c',1.4,1,'Underhand grip, shoulder width. Pull chin over bar. Lower fully.'],
['Barbell Row','ba','bi,ha','g','c',1,0,'Hinge to 45°, flat back. Pull bar to lower ribs. Lower slowly.'],
['Lat Pulldown','ba','bi','g','c',.9,0,'Grip wider than shoulders. Pull bar to upper chest, elbows down. Control the return.'],
['Seated Cable Row','ba','bi','g','c',.9,0,'Chest tall. Pull handle to navel, squeeze shoulder blades. Stretch forward slowly.'],
['T-Bar Row','ba','bi','g','c',.9,0,'Hinge over the bar, chest up. Row handle to chest. Lower with control.'],
['One-Arm Dumbbell Row','ba','bi','d','c',.45,0,'Hand and knee on bench. Pull dumbbell to hip. Lower to full stretch.'],
['Inverted Row','ba','bi','b','c',.8,.5,'Lie under a bar or table edge, body straight. Pull chest to it. Lower slowly.'],
['Straight-Arm Pulldown','ba','','g','i',.35,0,'Slight hinge, arms straight. Sweep bar to thighs. Return slowly.'],
['Dumbbell Shrug','ba','','d','i',.5,0,'Stand tall holding dumbbells. Lift shoulders straight up. Pause, lower.'],
['Back Extension','ba','gl,ha','b','i',.8,.4,'Hips on pad, body straight. Lower torso, then raise to neutral. Do not overarch.'],
['Overhead Press','sh','tr','g','c',.7,0,'Bar at collarbone, glutes tight. Press overhead, head through. Lower to chest.'],
['Machine Shoulder Press','sh','tr','g','c',.6,0,'Seat so handles are at shoulder level. Press up, lower slowly.'],
['Dumbbell Shoulder Press','sh','tr','d','c',.3,0,'Dumbbells at ear height. Press overhead. Lower to shoulders.'],
['Arnold Press','sh','tr','d','c',.28,0,'Start palms facing you. Rotate outward as you press. Reverse on the way down.'],
['Pike Push-Up','sh','tr','b','c',.8,.6,'Hips high in an inverted V. Lower head toward floor. Press back up.'],
['Lateral Raise','sh','','d','i',.12,0,'Slight elbow bend. Raise arms to shoulder height, lead with elbows. Lower slowly.'],
['Cable Lateral Raise','sh','','g','i',.1,0,'Cable low on the far side. Raise arm to shoulder height. Control the return.'],
['Face Pull','sh','ba','g','i',.3,0,'Rope at face height. Pull to forehead, hands apart. Squeeze rear delts.'],
['Rear Delt Fly','sh','ba','d','i',.12,0,'Hinge forward. Raise arms out wide. Squeeze, lower slowly.'],
['Barbell Curl','bi','','g','i',.5,0,'Elbows pinned to sides. Curl bar to chest. Lower fully.'],
['Cable Curl','bi','','g','i',.4,0,'Stand facing cable. Curl handle up, squeeze. Lower slowly.'],
['Dumbbell Curl','bi','','d','i',.2,0,'Palms up. Curl without swinging. Lower under control.'],
['Hammer Curl','bi','','d','i',.22,0,'Neutral grip. Curl toward shoulder. Lower slowly.'],
['Incline Dumbbell Curl','bi','','d','i',.17,0,'Recline on an incline bench. Curl from a full stretch. Lower slowly.'],
['Close-Grip Bench Press','tr','ch','g','c',.9,0,'Hands shoulder width. Keep elbows tucked. Press to lockout.'],
['Triceps Pushdown','tr','','g','i',.55,0,'Elbows at sides. Push handle down to lockout. Return to chest height.'],
['Skull Crusher','tr','','g','i',.5,0,'Lie back, bar over chest. Bend elbows to lower toward forehead. Extend.'],
['Overhead Dumbbell Extension','tr','','d','i',.35,0,'Hold one dumbbell overhead with both hands. Lower behind head. Extend.'],
['Diamond Push-Up','tr','ch','b','c',.8,.65,'Hands form a diamond under chest. Lower with elbows close. Press up.'],
['Bench Dip','tr','ch','b','i',.9,.6,'Hands on a bench behind you. Lower until elbows reach 90°. Press up.'],
['Back Squat','qu','gl','g','c',1.5,0,'Bar on upper back, feet shoulder width. Sit between hips to depth. Drive up.'],
['Front Squat','qu','gl','g','c',1.2,0,'Bar on front shoulders, elbows high. Squat deep, upright torso. Stand.'],
['Leg Press','qu','gl','g','c',2.5,0,'Feet shoulder width mid-platform. Lower until knees reach 90°. Press without locking out.'],
['Hack Squat','qu','gl','g','c',1.5,0,'Shoulders under pads. Lower to deep knee bend. Drive up.'],
['Leg Extension','qu','','g','i',.7,0,'Pad on lower shins. Extend to straight. Pause, lower slowly.'],
['Goblet Squat','qu','gl','d','c',.4,0,'Hold dumbbell at chest. Squat deep, elbows inside knees. Stand tall.'],
['Bulgarian Split Squat','qu','gl','d','c',.3,0,'Rear foot on bench. Lower straight down. Drive through front heel. Per-dumbbell weight.'],
['Walking Lunge','qu','gl','d','c',.3,0,'Long strides, torso upright. Back knee grazes floor. Step through.'],
['Step-Up','qu','gl','d','c',.3,0,'Whole foot on a box. Drive up without pushing off the back leg. Lower slowly.'],
['Bodyweight Squat','qu','gl','b','c',1.2,.7,'Feet shoulder width. Sit down to depth, chest up. Stand.'],
['Romanian Deadlift','ha','gl','g','c',1.3,0,'Soft knees, push hips back, bar close to legs. Feel hamstring stretch. Stand tall.'],
['Deadlift','ha','gl,ba','g','c',1.8,0,'Bar over mid-foot, back flat. Push the floor away. Lock out hips and knees.'],
['Dumbbell Romanian Deadlift','ha','gl','d','c',.4,0,'Dumbbells at thighs. Hinge back with flat spine. Return by squeezing glutes.'],
['Lying Leg Curl','ha','','g','i',.5,0,'Pad above heels. Curl toward glutes. Lower slowly.'],
['Barbell Hip Thrust','gl','ha','g','c',1.6,0,'Upper back on bench, bar on hips. Drive hips to full lockout. Pause.'],
['Cable Pull-Through','gl','ha','g','i',.6,0,'Face away from low cable. Hinge back, then snap hips forward.'],
['Glute Bridge','gl','ha','b','i',1.2,.8,'Lie on back, knees bent. Drive hips up, squeeze glutes. Lower.'],
['Single-Leg Glute Bridge','gl','ha','b','i',.9,.5,'One foot planted, other leg extended. Raise hips. Keep pelvis level.'],
['Standing Calf Raise','ca','','g','i',1.2,0,'Balls of feet on edge. Rise high, pause, lower to full stretch.'],
['Seated Calf Raise','ca','','g','i',.7,0,'Knees under pad. Raise heels, pause. Lower below the platform.'],
['Dumbbell Calf Raise','ca','','d','i',.35,0,'Hold dumbbell, toes on a step. Rise high, lower fully.'],
['Bodyweight Calf Raise','ca','','b','i',1.4,1,'Single leg on a step edge. Rise high, lower deep.'],
['Cable Crunch','co','','g','i',.5,0,'Kneel under high cable. Curl ribs to pelvis. Return slowly.'],
['Hanging Leg Raise','co','','b','i',.5,.3,'Hang from a bar. Raise legs to hip height or higher. Lower without swinging.'],
['Ab Wheel Rollout','co','','b','i',.6,.5,'Kneel, wheel under shoulders. Roll out, keep hips tucked. Pull back with abs.'],
['Crunch','co','','b','i',.5,.3,'Knees bent, hands by ears. Lift shoulder blades off floor. Lower slowly.']
];
// Demonstration frames from the public-domain free-exercise-db (github.com/yuhonas/free-exercise-db). null = no close match.
const SEED_IMG=["Barbell_Bench_Press_-_Medium_Grip","Barbell_Incline_Bench_Press_-_Medium_Grip","Machine_Bench_Press","Dumbbell_Bench_Press","Incline_Dumbbell_Press","Pushups","Dips_-_Chest_Version","Cable_Crossover","Dumbbell_Flyes","Pullups","Chin-Up","Bent_Over_Barbell_Row","Wide-Grip_Lat_Pulldown","Seated_Cable_Rows","T-Bar_Row_with_Handle","One-Arm_Dumbbell_Row","Inverted_Row","Straight-Arm_Pulldown","Dumbbell_Shrug","Hyperextensions_Back_Extensions","Standing_Military_Press","Machine_Shoulder_Military_Press","Dumbbell_Shoulder_Press","Arnold_Dumbbell_Press",null,"Side_Lateral_Raise","Cable_Seated_Lateral_Raise","Face_Pull","Seated_Bent-Over_Rear_Delt_Raise","Barbell_Curl","Standing_Biceps_Cable_Curl","Dumbbell_Bicep_Curl","Hammer_Curls","Incline_Dumbbell_Curl","Close-Grip_Barbell_Bench_Press","Triceps_Pushdown","EZ-Bar_Skullcrusher","Standing_Dumbbell_Triceps_Extension","Push-Ups_-_Close_Triceps_Position","Bench_Dips","Barbell_Squat","Front_Barbell_Squat","Leg_Press","Hack_Squat","Leg_Extensions","Goblet_Squat","Split_Squat_with_Dumbbells","Dumbbell_Lunges","Dumbbell_Step_Ups","Bodyweight_Squat","Romanian_Deadlift","Barbell_Deadlift","Stiff-Legged_Dumbbell_Deadlift","Lying_Leg_Curls","Barbell_Hip_Thrust","Pull_Through","Butt_Lift_Bridge","Single_Leg_Glute_Bridge","Standing_Calf_Raises","Seated_Calf_Raise","Standing_Dumbbell_Calf_Raise","Standing_Calf_Raises","Cable_Crunch","Hanging_Leg_Raise","Ab_Roller","Crunches"];
const IMG_BASE='https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';
const CATALOG_URLS=['https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@v1.0.0/dist/exercises.json','https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/dist/exercises.json','https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json'];
const FDB_MUSCLE={abdominals:'co',biceps:'bi',forearms:'bi',calves:'ca',chest:'ch',glutes:'gl',abductors:'gl',hamstrings:'ha',lats:'ba','middle back':'ba','lower back':'ba',traps:'ba',neck:'ba',quadriceps:'qu',adductors:'qu',shoulders:'sh',triceps:'tr'};
const FDB_EQ=e=>e==='body only'||e==null?'b':(e==='dumbbell'||e==='kettlebells'||e==='bands')?'d':'g';
// Movement pattern → coach guide (content.js). Order matters: first match wins.
const PAT_RULES=[[/calf/i,'calf'],[/shrug/i,'shrug'],[/leg extension|leg curl|hamstring curl/i,'legiso'],[/deadlift|rdl|romanian|good ?morning|pull[- ]?through|back extension|hyperextension|swing/i,'hinge'],[/hip thrust|bridge/i,'bridge'],[/lunge|split squat|step[- ]?up/i,'lunge'],[/squat|leg press/i,'squat'],[/pull-?ups?|chin-?up|pulldown|pull-down/i,'vpull'],[/row|face pull/i,'row'],[/rear delt|lateral raise|front raise/i,'raise'],[/fly|flye|crossover|pec deck/i,'fly'],[/overhead press|shoulder press|military|arnold|pike|handstand|push press/i,'vpress'],[/bench|incline.*press|chest press|push-?ups?|pushups|dip|floor press/i,'hpress'],[/curl/i,'curl'],[/extension|pushdown|skull|kickback|french press/i,'ext'],[/crunch|sit-?up|leg raise|plank|rollout|roller|twist|hollow|v-up|knee raise|ab /i,'core'],[/raise/i,'raise']];
function patOf(name,cat,force){if(cat==='stretching')return'stretch';if(cat==='cardio')return'cardio';if(cat==='plyometrics')return'plyo';if(cat==='olympic weightlifting')return'oly';
  for(const[r,p]of PAT_RULES)if(r.test(name))return p;return force==='push'?'genpush':force==='pull'?'genpull':'gen'}
// Convert a free-exercise-db record into the app's exercise shape.
function fromFdb(r){const ms=[...new Set([...(r.primaryMuscles||[]),...(r.secondaryMuscles||[])].map(m=>FDB_MUSCLE[m]).filter(Boolean))];const m=FDB_MUSCLE[(r.primaryMuscles||[])[0]]||ms[0]||'co',e=FDB_EQ(r.equipment);
  const time=r.category==='stretching'||r.category==='cardio';
  return{id:'f:'+r.id,n:r.name,m,s:ms.filter(x=>x!==m).join(','),e,t:r.mechanic==='compound'?'c':'i',k:null,f:e==='b'&&!time?.7:0,how:r.instructions||[],img:(r.images||[]).slice(0,2),mode:time?'time':(e==='b'||r.category==='plyometrics')?'bw':'wr',src:'fdb',cat:r.category,lvl:r.level,eqName:r.equipment||'body only',pat:patOf(r.name,r.category,r.force)}}
