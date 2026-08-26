import { useState, useEffect, useRef } from "react";

const VELVET_LOGO = "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/logovelvetkicks.png";

const PLAYER_PHOTOS = {
  1: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/violetvaleriavalencia.png",
  2: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/chief.png",
  3: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/katya.png",
  4: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/serena.png",
  5: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/elenawolff.png",
  6: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/gracebyrne.png",
  7: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/esperanza.png",
  8: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/odette.png",
  9: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/karinalavigne.png",
  10: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/valdis.png",
  11: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/emmahoffmann.png",
  12: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/2b.png",
  13: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/albedo.png",
  14: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/elysia.png",
  15: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/kujousara.png",
  16: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/ritarossweisse.png",
  17: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/clorinde.png",
  18: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/artoriapendragon.png",
  19: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/tracer.png",
  20: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/esdeath.png",
  21: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/yumekojabami.png",
  22: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Players%20Velvet%20Kicks/dva.png",
};

// ── Player Data ───────────────────────────────────────────────────────────────
const STARTING_XI = [
  {
    number: 1, name: "VIOLET VALERIA VALENCIA", pos: "ST", alt: "CF / CAM",
    archetype: "Poacher / Complete Forward", height: "173 cm",
    stats: { ATK_AWR: 99, BALL_CTL: 94, DRI: 90, TIGHT_POS: 87, LOW_PAS: 78, LOFT_PAS: 72, FIN: 99, HED: 88, SET_PC: 85, CURL: 88, DEF_AWR: 62, DEF_ENG: 58, TAC: 55, AGG: 70, GK: 20, CATCH: 18, CLEAR: 18, REF: 20, REACH: 17, SPD: 90, ACC: 88, KCK_PWR: 97, JMP: 76, PHY: 77, BAL: 92, STA: 85 },
    traits: ["Clinical Finisher", "Finesse Shot", "One-on-One Specialist", "Poacher", "Chip Shot", "Outside Foot Shot", "Beats Offside Trap"],
    weakFoot: 5, skillMoves: 5, stamina: 4.5,
    aura: "Tenang, fokus, efisien di depan gawang",
    posColor: "#e74c3c",
    workRate: "High/Low",
    rating:94, ovr:88, age:"16", foot:"R", nationality:"Germany", flag:"🇩🇪", salary:"$485,000", value:"$92,500,000",
    },
  {
    number: 2, name: "CHIEF", pos: "RW", alt: "CF / RM / ST",
    archetype: "Inside Forward / Inverted Winger", height: "179 cm",
    stats: { ATK_AWR: 92, BALL_CTL: 97, DRI: 98, TIGHT_POS: 91, LOW_PAS: 83, LOFT_PAS: 86, FIN: 91, HED: 88, SET_PC: 74, CURL: 92, DEF_AWR: 68, DEF_ENG: 65, TAC: 60, AGG: 88, GK: 20, CATCH: 17, CLEAR: 17, REF: 19, REACH: 16, SPD: 99, ACC: 98, KCK_PWR: 90, JMP: 78, PHY: 85, BAL: 90, STA: 84 },
    traits: ["Speed Dribbler", "Finesse Shot", "Flair", "Long Shot Taker", "Bicycle Kick", "Chip Shot", "Fake Shot"],
    weakFoot: 5, skillMoves: 5, stamina: 4.5,
    aura: "Dominan, agresif, karisma tinggi",
    posColor: "#e74c3c",
    workRate: "High/Medium",
    rating:92, ovr:87, age:"18", foot:"L", nationality:"Germany", flag:"🇩🇪", salary:"$430,000", value:"$78,000,000",
    },
  {
    number: 3, name: "KATYA EINARSDÓTTIR", pos: "LW", alt: "LM / CAM",
    archetype: "Playmaker Winger / Advanced Playmaker", height: "176 cm",
    stats: { ATK_AWR: 92, BALL_CTL: 94, DRI: 93, TIGHT_POS: 89, LOW_PAS: 93, LOFT_PAS: 95, FIN: 88, HED: 88, SET_PC: 83, CURL: 93, DEF_AWR: 72, DEF_ENG: 68, TAC: 62, AGG: 74, GK: 19, CATCH: 16, CLEAR: 16, REF: 18, REACH: 15, SPD: 93, ACC: 91, KCK_PWR: 86, JMP: 77, PHY: 84, BAL: 87, STA: 91 },
    traits: ["Playmaker", "Through Ball", "Flair Passes", "Technical Dribbler", "Finesse Shot", "Long Passer", "Power Header"],
    weakFoot: 4, skillMoves: 4, stamina: 5,
    aura: "Tenang, manipulatif, membaca permainan lawan, crowd favorite",
    posColor: "#e74c3c",
    workRate: "High/Medium",
    rating:93, ovr:86, age:"17", foot:"R", nationality:"Iceland", flag:"🇮🇸", salary:"$460,000", value:"$85,000,000",
    },
  {
    number: 4, name: "SERENA", pos: "CAM", alt: "CF / CM / CDM / LM / RM / RW / LW",
    archetype: "Advanced Playmaker / Trequartista", height: "167 cm",
    stats: { ATK_AWR: 93, BALL_CTL: 92, DRI: 98, TIGHT_POS: 92, LOW_PAS: 98, LOFT_PAS: 91, FIN: 86, HED: 68, SET_PC: 91, CURL: 92, DEF_AWR: 74, DEF_ENG: 65, TAC: 58, AGG: 66, GK: 18, CATCH: 15, CLEAR: 15, REF: 17, REACH: 14, SPD: 89, ACC: 92, KCK_PWR: 86, JMP: 70, PHY: 68, BAL: 90, STA: 84 },
    traits: ["Playmaker", "Set Piece Specialist", "Technical Dribbler", "Long Passer", "Flair", "Visionary", "Intelligence"],
    weakFoot: 5, skillMoves: 5, stamina: 4.5,
    aura: "Tenang, kreatif, pengatur serangan",
    posColor: "#f39c12",
    workRate: "High/Medium",
    rating:91, ovr:86, age:"18", foot:"R", nationality:"Germany", flag:"🇩🇪", salary:"$395,000", value:"$68,000,000",
    },
  {
    number: 5, name: "ELENA WOLFF", pos: "CM", alt: "CDM / CB / LM",
    archetype: "Box-to-Box Midfielder", height: "172 cm",
    stats: { ATK_AWR: 82, BALL_CTL: 88, DRI: 78, TIGHT_POS: 83, LOW_PAS: 90, LOFT_PAS: 92, FIN: 75, HED: 78, SET_PC: 70, CURL: 72, DEF_AWR: 88, DEF_ENG: 91, TAC: 93, AGG: 86, GK: 18, CATCH: 15, CLEAR: 15, REF: 16, REACH: 14, SPD: 82, ACC: 81, KCK_PWR: 85, JMP: 77, PHY: 88, BAL: 86, STA: 94 },
    traits: ["Long Passer", "Through Ball", "Anticipation", "Tackling", "Solid Player", "Long Throw"],
    weakFoot: 4, skillMoves: 3, stamina: 5,
    aura: "Tenang, kontrol tempo, presisi tinggi",
    posColor: "#f39c12",
    workRate: "High/High",
    rating:90, ovr:85, age:"17", foot:"L", nationality:"Germany", flag:"🇩🇪", salary:"$380,000", value:"$65,000,000",
    },
  {
    number: 6, name: "GRACE BYRNE", pos: "CM", alt: "CAM / RM",
    archetype: "Deep-Lying Playmaker / Creative", height: "170 cm",
    stats: { ATK_AWR: 87, BALL_CTL: 88, DRI: 90, TIGHT_POS: 86, LOW_PAS: 95, LOFT_PAS: 91, FIN: 86, HED: 72, SET_PC: 78, CURL: 80, DEF_AWR: 82, DEF_ENG: 80, TAC: 76, AGG: 78, GK: 18, CATCH: 15, CLEAR: 15, REF: 16, REACH: 14, SPD: 88, ACC: 90, KCK_PWR: 84, JMP: 73, PHY: 78, BAL: 86, STA: 84 },
    traits: ["Engine", "Long Shot Taker", "Technical Dribbler", "Through Ball"],
    weakFoot: 4, skillMoves: 4, stamina: 4.5,
    aura: "Energik, heroik, kreatif",
    posColor: "#f39c12",
    workRate: "Medium/Medium",
    rating:89, ovr:85, age:"16", foot:"R", nationality:"Ireland", flag:"🇮🇪", salary:"$350,000", value:"$60,000,000",
    },
  {
    number: 7, name: "ESPERANZA DE LA FUENTE", pos: "LB", alt: "LM / CB",
    archetype: "Complete Wing-Back / Defensive Winger", height: "174 cm",
    stats: { ATK_AWR: 72, BALL_CTL: 82, DRI: 76, TIGHT_POS: 74, LOW_PAS: 75, LOFT_PAS: 80, FIN: 65, HED: 74, SET_PC: 60, CURL: 65, DEF_AWR: 93, DEF_ENG: 90, TAC: 91, AGG: 82, GK: 18, CATCH: 15, CLEAR: 15, REF: 16, REACH: 14, SPD: 90, ACC: 92, KCK_PWR: 78, JMP: 78, PHY: 82, BAL: 84, STA: 87 },
    traits: ["Speed Dribbler", "Slide Tackle", "Stays Back While Attacking", "Team Player"],
    weakFoot: 3, skillMoves: 3, stamina: 4.5,
    aura: "Protektif, cepat, loyal",
    posColor: "#27ae60",
    workRate: "Medium/High",
    rating:88, ovr:85, age:"17", foot:"L", nationality:"Ceuta and Melilla", flag:"🇪🇦", salary:"$320,000", value:"$55,000,000",
    },
  {
    number: 8, name: "ODETTE VON ELYSEE", pos: "RB", alt: "RM / CDM",
    archetype: "Attacking Full-Back / Wing-Back", height: "184 cm",
    stats: { ATK_AWR: 84, BALL_CTL: 83, DRI: 78, TIGHT_POS: 84, LOW_PAS: 79, LOFT_PAS: 88, FIN: 72, HED: 93, SET_PC: 82, CURL: 75, DEF_AWR: 86, DEF_ENG: 85, TAC: 88, AGG: 93, GK: 18, CATCH: 15, CLEAR: 15, REF: 16, REACH: 14, SPD: 94, ACC: 90, KCK_PWR: 89, JMP: 93, PHY: 92, BAL: 85, STA: 94 },
    traits: ["Power Header", "Long Throw-In", "Tackles from Behind", "Aggressiveness"],
    weakFoot: 4, skillMoves: 3, stamina: 5,
    aura: "Agresif, kuat fisik, intimidasi",
    posColor: "#27ae60",
    workRate: "High/High",
    rating:88, ovr:85, age:"18", foot:"R", nationality:"England", flag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿", salary:"$310,000", value:"$52,000,000",
    },
  {
    number: 9, name: "KARINA LAVIGNE", pos: "CB", alt: "CDM",
    archetype: "Ball-Playing Defender / Libero", height: "186 cm",
    stats: { ATK_AWR: 65, BALL_CTL: 78, DRI: 68, TIGHT_POS: 72, LOW_PAS: 88, LOFT_PAS: 86, FIN: 60, HED: 93, SET_PC: 65, CURL: 63, DEF_AWR: 95, DEF_ENG: 97, TAC: 94, AGG: 86, GK: 18, CATCH: 15, CLEAR: 15, REF: 16, REACH: 14, SPD: 78, ACC: 76, KCK_PWR: 82, JMP: 88, PHY: 94, BAL: 83, STA: 80 },
    traits: ["Slide Tackle", "Anticipation", "Long Passer", "Team Player"],
    weakFoot: 3, skillMoves: 2, stamina: 4,
    aura: "Disiplin, presisi, otoritas tinggi",
    posColor: "#27ae60",
    workRate: "Low/High",
    rating:90, ovr:85, age:"17", foot:"R", nationality:"France", flag:"🇫🇷", salary:"$380,000", value:"$66,000,000",
    },
  {
    number: 10, name: "VALDIS KIHLSTRÖM", pos: "CB", alt: "CDM / RB",
    archetype: "The Warrior", height: "189 cm",
    stats: { ATK_AWR: 60, BALL_CTL: 72, DRI: 62, TIGHT_POS: 66, LOW_PAS: 74, LOFT_PAS: 78, FIN: 58, HED: 98, SET_PC: 60, CURL: 58, DEF_AWR: 94, DEF_ENG: 95, TAC: 97, AGG: 90, GK: 18, CATCH: 15, CLEAR: 15, REF: 16, REACH: 14, SPD: 74, ACC: 72, KCK_PWR: 84, JMP: 95, PHY: 96, BAL: 78, STA: 80 },
    traits: ["Anticipation", "Slide Tackle", "Beats Offside Trap", "Team Player", "Power Header"],
    weakFoot: 2, skillMoves: 2, stamina: 4,
    aura: "Pendiam, membaca permainan, efisien",
    posColor: "#27ae60",
    workRate: "Low/High",
    rating:91, ovr:85, age:"18", foot:"L", nationality:"Finland", flag:"🇫🇮", salary:"$390,000", value:"$70,000,000",
    },
  {
    number: 11, name: "EMMA HOFFMANN", pos: "GK", alt: "Sweeper Keeper",
    archetype: "Sweeper Keeper / Ball-Playing GK", height: "190 cm",
    stats: { ATK_AWR: 45, BALL_CTL: 55, DRI: 42, TIGHT_POS: 48, LOW_PAS: 72, LOFT_PAS: 78, FIN: 30, HED: 65, SET_PC: 40, CURL: 38, DEF_AWR: 88, DEF_ENG: 85, TAC: 40, AGG: 82, GK: 97, CATCH: 98, CLEAR: 96, REF: 99, REACH: 98, SPD: 68, ACC: 65, KCK_PWR: 82, JMP: 88, PHY: 86, BAL: 72, STA: 65 },
    traits: ["Rushes Out of Goal", "Saves With Feet", "GK Long Throw", "Leadership", "Comes For Crosses"],
    weakFoot: 3, skillMoves: 0, stamina: 3,
    aura: "Teatrikal, intimidasi psikologis, kontrol penuh",
    posColor: "#8e44ad",
    workRate: "Medium/Medium",
    rating:92, ovr:85, age:"17", foot:"R", nationality:"Germany", flag:"🇩🇪", salary:"$440,000", value:"$80,000,000",
    },
];

const BENCH = [
  {
    number: 12, name: "2B", pos: "CM", alt: "LM / CDM",
    archetype: "Box-to-Box Midfielder / Destroyer", height: "170 cm",
    stats: { ATK_AWR: 84, BALL_CTL: 88, DRI: 84, TIGHT_POS: 86, LOW_PAS: 88, LOFT_PAS: 82, FIN: 78, HED: 74, SET_PC: 68, CURL: 72, DEF_AWR: 88, DEF_ENG: 86, TAC: 85, AGG: 82, GK: 18, CATCH: 15, CLEAR: 15, REF: 16, REACH: 14, SPD: 86, ACC: 87, KCK_PWR: 82, JMP: 76, PHY: 82, BAL: 88, STA: 91 },
    traits: ["Engine", "Speed Dribbler", "Slide Tackle", "Relentless", "Technical Dribbler", "Team Player"],
    weakFoot: 4, skillMoves: 4, stamina: 5,
    aura: "Efisien, tenang dalam tekanan, eksekusi sempurna",
    posColor: "#f39c12",
    rating:87, ovr:83, age:"14", foot:"L", nationality:"Germany", flag:"🇩🇪", salary:"$290,000", value:"$48,000,000",
    },
  {
    number: 13, name: "ALBEDO", pos: "CB", alt: "CDM",
    archetype: "Ball-Playing Defender / Defensive Anchor", height: "181 cm",
    stats: { ATK_AWR: 62, BALL_CTL: 76, DRI: 65, TIGHT_POS: 70, LOW_PAS: 89, LOFT_PAS: 87, FIN: 58, HED: 80, SET_PC: 63, CURL: 62, DEF_AWR: 93, DEF_ENG: 92, TAC: 88, AGG: 74, GK: 18, CATCH: 15, CLEAR: 15, REF: 16, REACH: 14, SPD: 76, ACC: 75, KCK_PWR: 80, JMP: 84, PHY: 90, BAL: 80, STA: 80 },
    traits: ["Anticipation", "Long Passer", "Team Player", "Slide Tackle", "Tactical Awareness"],
    weakFoot: 3, skillMoves: 2, stamina: 4,
    aura: "Intelektual, kalkulatif, kontrol situasi",
    posColor: "#27ae60",
    rating:86, ovr:83, age:"14", foot:"R", nationality:"Germany", flag:"🇩🇪", salary:"$270,000", value:"$44,000,000",
    },
  {
    number: 14, name: "ELYSIA", pos: "CM", alt: "CAM / RW",
    archetype: "Creative Playmaker / Attacking Midfielder", height: "168 cm",
    stats: { ATK_AWR: 88, BALL_CTL: 90, DRI: 91, TIGHT_POS: 89, LOW_PAS: 92, LOFT_PAS: 88, FIN: 78, HED: 65, SET_PC: 74, CURL: 86, DEF_AWR: 65, DEF_ENG: 62, TAC: 58, AGG: 64, GK: 18, CATCH: 15, CLEAR: 15, REF: 16, REACH: 14, SPD: 84, ACC: 86, KCK_PWR: 78, JMP: 68, PHY: 70, BAL: 90, STA: 80 },
    traits: ["Playmaker", "Flair", "Technical Dribbler", "Through Ball", "Finesse Shot", "Set Piece Specialist"],
    weakFoot: 5, skillMoves: 5, stamina: 4,
    aura: "Elegan, karismatik, membawa energi positif",
    posColor: "#f39c12",
    rating:88, ovr:83, age:"14", foot:"R", nationality:"Germany", flag:"🇩🇪", salary:"$310,000", value:"$54,000,000",
    },
  {
    number: 15, name: "KUJOU SARA", pos: "RB", alt: "LB / CDM",
    archetype: "Defensive Full-Back / Tactical Wing-Back", height: "172 cm",
    stats: { ATK_AWR: 74, BALL_CTL: 76, DRI: 74, TIGHT_POS: 72, LOW_PAS: 76, LOFT_PAS: 84, FIN: 64, HED: 72, SET_PC: 62, CURL: 66, DEF_AWR: 90, DEF_ENG: 88, TAC: 89, AGG: 80, GK: 18, CATCH: 15, CLEAR: 15, REF: 16, REACH: 14, SPD: 91, ACC: 90, KCK_PWR: 78, JMP: 74, PHY: 78, BAL: 82, STA: 86 },
    traits: ["Slide Tackle", "Stays Back While Attacking", "Team Player", "Anticipation", "Leadership"],
    weakFoot: 3, skillMoves: 2, stamina: 4.5,
    aura: "Disiplin militer, loyal, tangguh",
    posColor: "#27ae60",
    rating:85, ovr:83, age:"14", foot:"R", nationality:"Germany", flag:"🇩🇪", salary:"$255,000", value:"$40,000,000",
    },
  {
    number: 16, name: "RITA ROSSWEISSE", pos: "CB", alt: "CDM / CM",
    archetype: "Ball-Playing CB / Build-Up Defender", height: "177 cm",
    stats: { ATK_AWR: 68, BALL_CTL: 84, DRI: 76, TIGHT_POS: 80, LOW_PAS: 92, LOFT_PAS: 91, FIN: 62, HED: 82, SET_PC: 68, CURL: 70, DEF_AWR: 93, DEF_ENG: 91, TAC: 90, AGG: 82, GK: 18, CATCH: 15, CLEAR: 15, REF: 16, REACH: 14, SPD: 78, ACC: 77, KCK_PWR: 84, JMP: 84, PHY: 88, BAL: 82, STA: 91 },
    traits: ["Long Passer", "Anticipation", "Solid Player", "Through Ball", "Team Player", "Composure", "Leadership"],
    weakFoot: 4, skillMoves: 2, stamina: 5,
    aura: "Elegan, tenang, membangun serangan dari belakang dengan presisi — bukan CB yang menghancurkan, tapi CB yang memulai segalanya",
    posColor: "#27ae60",
    rating:87, ovr:83, age:"15", foot:"L", nationality:"Germany", flag:"🇩🇪", salary:"$285,000", value:"$46,000,000",
    },
  {
    number: 17, name: "CLORINDE", pos: "ST", alt: "RW / LW / CF",
    archetype: "Complete Forward / Clinical Finisher", height: "175 cm",
    stats: { ATK_AWR: 91, BALL_CTL: 91, DRI: 94, TIGHT_POS: 89, LOW_PAS: 80, LOFT_PAS: 75, FIN: 90, HED: 77, SET_PC: 72, CURL: 88, DEF_AWR: 64, DEF_ENG: 60, TAC: 55, AGG: 78, GK: 18, CATCH: 15, CLEAR: 15, REF: 16, REACH: 14, SPD: 91, ACC: 92, KCK_PWR: 92, JMP: 76, PHY: 78, BAL: 88, STA: 84 },
    traits: ["Clinical Finisher", "Speed Dribbler", "Finesse Shot", "Tries to Beat Offside Trap", "Flair", "One-on-One Specialist"],
    weakFoot: 4, skillMoves: 5, stamina: 4.5,
    aura: "Tajam, fokus, mematikan di kotak penalti",
    posColor: "#e74c3c",
    rating:88, ovr:83, age:"14", foot:"L", nationality:"Germany", flag:"🇩🇪", salary:"$305,000", value:"$52,000,000",
    },
  {
    number: 18, name: "ARTORIA PENDRAGON (LANCER ALTER)", pos: "ST", alt: "CF / LW",
    archetype: "Target Man / Power Striker", height: "188 cm",
    stats: { ATK_AWR: 89, BALL_CTL: 86, DRI: 78, TIGHT_POS: 80, LOW_PAS: 74, LOFT_PAS: 78, FIN: 93, HED: 97, SET_PC: 75, CURL: 76, DEF_AWR: 68, DEF_ENG: 64, TAC: 60, AGG: 86, GK: 18, CATCH: 15, CLEAR: 15, REF: 16, REACH: 14, SPD: 85, ACC: 81, KCK_PWR: 95, JMP: 96, PHY: 94, BAL: 76, STA: 84 },
    traits: ["Power Header", "Target Forward", "Clinical Finisher", "Tries to Beat Offside Trap", "Long Shot Taker", "Leadership"],
    weakFoot: 3, skillMoves: 3, stamina: 4,
    aura: "Dominan, intimidasi fisik, kehadiran kuat di lini depan",
    posColor: "#e74c3c",
    rating:89, ovr:83, age:"15", foot:"R", nationality:"Germany", flag:"🇩🇪", salary:"$340,000", value:"$58,000,000",
    },
  {
    number: 19, name: "TRACER", pos: "LB", alt: "RB / CB",
    archetype: "Pressure Fullback", height: "166 cm",
    stats: { ATK_AWR: 72, BALL_CTL: 78, DRI: 78, TIGHT_POS: 76, LOW_PAS: 74, LOFT_PAS: 70, FIN: 62, HED: 68, SET_PC: 60, CURL: 68, DEF_AWR: 88, DEF_ENG: 87, TAC: 86, AGG: 84, GK: 18, CATCH: 15, CLEAR: 15, REF: 16, REACH: 14, SPD: 90, ACC: 91, KCK_PWR: 80, JMP: 72, PHY: 80, BAL: 84, STA: 93 },
    traits: ["Engine", "Stays Back While Attacking", "Slide Tackle", "Team Player", "Speed Dribbler"],
    weakFoot: 3, skillMoves: 3, stamina: 5,
    aura: "Keras kepala, tak kenal lelah, loyal — kecil dibanding lini belakang lain tapi kompensasi dengan semangat yang tidak pernah padam",
    posColor: "#27ae60",
    rating:83, ovr:83, age:"14", foot:"R", nationality:"Germany", flag:"🇩🇪", salary:"$180,000", value:"$28,000,000",
    },
  {
    number: 20, name: "ESDEATH", pos: "GK", alt: "—",
    archetype: "Imposing Shot-stopper", height: "187 cm",
    stats: { ATK_AWR: 46, BALL_CTL: 60, DRI: 45, TIGHT_POS: 48, LOW_PAS: 72, LOFT_PAS: 80, FIN: 31, HED: 64, SET_PC: 40, CURL: 38, DEF_AWR: 88, DEF_ENG: 85, TAC: 40, AGG: 82, GK: 96, CATCH: 97, CLEAR: 95, REF: 98, REACH: 96, SPD: 68, ACC: 65, KCK_PWR: 82, JMP: 88, PHY: 86, BAL: 78, STA: 65 },
    traits: ["Rushed Out of Goal", "Command of Area", "Comes for Crosses", "Leadership", "Saves with Feet"],
    weakFoot: 2, skillMoves: 2, stamina: 3,
    aura: "Dingin, brutal, menguasai kotak penalti seperti medan perang",
    posColor: "#8e44ad",
    rating:86, ovr:83, age:"15", foot:"R", nationality:"Germany", flag:"🇩🇪", salary:"$260,000", value:"$42,000,000",
    },
  {
    number: 21, name: "YUMEKO JABAMI", pos: "CAM", alt: "CM / LW",
    archetype: "Unpredictable Playmaker", height: "171 cm",
    stats: { ATK_AWR: 90, BALL_CTL: 88, DRI: 90, TIGHT_POS: 87, LOW_PAS: 90, LOFT_PAS: 84, FIN: 78, HED: 65, SET_PC: 72, CURL: 86, DEF_AWR: 62, DEF_ENG: 58, TAC: 52, AGG: 68, GK: 18, CATCH: 15, CLEAR: 15, REF: 16, REACH: 14, SPD: 82, ACC: 84, KCK_PWR: 76, JMP: 68, PHY: 70, BAL: 88, STA: 72 },
    traits: ["Flair", "Playmaker", "Technical Dribbler", "Visionary", "Through Ball"],
    weakFoot: 5, skillMoves: 4, stamina: 4.5,
    aura: "Karismatik, tidak terduga, gambling instinct — membaca permainan seperti meja taruhan",
    posColor: "#f39c12",
    rating:88, ovr:83, age:"14", foot:"R", nationality:"Germany", flag:"🇩🇪", salary:"$300,000", value:"$50,000,000",
    },
  {
    number: 22, name: "D.VA", pos: "CF", alt: "ST",
    archetype: "Dummy Runner", height: "166 cm",
    stats: { ATK_AWR: 88, BALL_CTL: 87, DRI: 94, TIGHT_POS: 88, LOW_PAS: 80, LOFT_PAS: 74, FIN: 88, HED: 68, SET_PC: 65, CURL: 80, DEF_AWR: 72, DEF_ENG: 70, TAC: 58, AGG: 84, GK: 18, CATCH: 15, CLEAR: 15, REF: 16, REACH: 14, SPD: 92, ACC: 96, KCK_PWR: 86, JMP: 70, PHY: 76, BAL: 88, STA: 91 },
    traits: ["Engine", "Speed Dribbler", "Team Player", "Technical Dribbler", "Tries to Beat Offside Trap"],
    weakFoot: 4, skillMoves: 4, stamina: 4,
    aura: "Lincah, kompetitif, gamer mindset — selalu on, selalu pressing, menjadikan lapangan seperti arena permainan miliknya",
    posColor: "#e74c3c",
    rating:84, ovr:83, age:"14", foot:"R", nationality:"Germany", flag:"🇩🇪", salary:"$220,000", value:"$36,000,000",
    },
];

const POS_BG = { GK: "#8e44ad", CB: "#27ae60", LB: "#27ae60", RB: "#27ae60", CAM: "#f39c12", CM: "#f39c12", CDM: "#2980b9", LW: "#e74c3c", RW: "#e74c3c", ST: "#e74c3c", CF: "#e74c3c" };

const LOADING_MESSAGES = [
  "Initializing Tactical Systems",
  "Loading Squad Data",
  "Preparing Club Dashboard",
];

// ── Helpers ───────────────────────────────────────────────────────────────────
function Stars({ count, max = 5, color = "#f1c40f" }) {
  const full = Math.floor(count);
  const half = count % 1 >= 0.5;
  return (
    <span style={{ fontSize: 13, letterSpacing: 1 }}>
      {Array.from({ length: max }).map((_, i) => {
        if (i < full) return <span key={i} style={{ color }}>★</span>;
        if (i === full && half) return <span key={i} style={{ color, opacity: 0.55 }}>★</span>;
        return <span key={i} style={{ color: "#ccc" }}>★</span>;
      })}
    </span>
  );
}

function StatBar({ label, value }) {
  const pct = Math.min((value / 99) * 100, 100);
  const clr = value >= 90 ? "#3498db" : value >= 80 ? "#1abc9c" : value >= 70 ? "#f1c40f" : value >= 60 ? "#95a5a6" : "#e74c3c";
  return (
    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:5 }}>
      <span style={{ fontSize:11, fontWeight:600, color:"#7a8a9e", width:"min(140px,38%)", flexShrink:0 }}>{label}</span>
      <div style={{ flex:1, height:4, background:"#e8eef6", borderRadius:99, overflow:"hidden" }}>
        <div style={{ width: pct + "%", height:"100%", background:clr, borderRadius:99, transition:"width 0.4s ease" }} />
      </div>
      <span style={{ fontSize:11, fontWeight:800, color:clr, width:24, textAlign:"right", flexShrink:0 }}>{value}</span>
    </div>
  );
}

// ── Logo ─────────────────────────────────────────────────────────────────────
function VelvetLogo({ size = 80 }) {
  return <img src={VELVET_LOGO} alt="Velvet Kicks FC" width={size} height={size}
    style={{ borderRadius: "50%", objectFit: "cover" }} />;
}

// ── Opening Screen ────────────────────────────────────────────────────────────
function OpeningScreen({ onDone }) {
  const [msgIndex, setMsgIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const total = 1800, iv = 20; let elapsed = 0;
    const t = setInterval(() => {
      elapsed += iv;
      setProgress(Math.min((elapsed / total) * 100, 100));
      setMsgIndex(Math.min(Math.floor((elapsed / total) * LOADING_MESSAGES.length), LOADING_MESSAGES.length - 1));
      if (elapsed >= total) { clearInterval(t); setTimeout(onDone, 200); }
    }, iv);
    return () => clearInterval(t);
  }, [onDone]);
  return (
    <div style={S.darkWrap}>
      <div style={S.decCircle}/><div style={S.decLine}/>
      <div style={S.openingContent}>
        <div style={{ filter: "drop-shadow(0 0 28px rgba(100,160,255,0.5))", marginBottom: 8 }}>
          <VelvetLogo size={108}/>
        </div>
        <h1 style={S.openingTitle}>VELVET KICKS</h1>
        <p style={S.openingMsg}>{LOADING_MESSAGES[msgIndex]}</p>
        <div style={S.progressTrack}><div style={{ ...S.progressBar, width: progress + "%" }}/></div>
        <p style={S.progressNum}>{Math.floor(progress)}%</p>
      </div>
    </div>
  );
}

// ── Entrance Screen ───────────────────────────────────────────────────────────
function EntranceScreen({ onEnter }) {
  const [hover, setHover] = useState(false);
  return (
    <div style={S.darkWrap}>
      <div style={S.decCircle}/><div style={S.decLine}/>
      <div style={S.entranceContent}>
        <div style={{ filter: "drop-shadow(0 0 32px rgba(100,160,255,0.5))" }}>
          <VelvetLogo size={130}/>
        </div>
        <div style={{ textAlign: "center" }}>
          <h1 style={S.openingTitle}>VELVET KICKS</h1>
          <p style={S.entranceSub}>Football Club Control Interface</p>
          <div style={S.titleUnderline}/>
        </div>
        <div style={S.clubStats}>
          {[["Season","2025/26"],["League","Premier Division"],["Rank","#3"]].map(([k,v])=>(
            <div key={k} style={S.statChip}>
              <span style={S.statKey}>{k}</span>
              <span style={S.statVal}>{v}</span>
            </div>
          ))}
        </div>
        <button style={{ ...S.enterBtn, ...(hover ? S.enterBtnHover : {}) }}
          onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onClick={onEnter}>
          ENTER CLUB
        </button>
      </div>
    </div>
  );
}

// ── Player Card (expanded) ────────────────────────────────────────────────────
function PlayerCard({ p, onClose }) {
  const topStats = Object.entries(p.stats).sort((a,b)=>b[1]-a[1]).slice(0,2).map(([k])=>k);
  const PILL_COLORS = ["#b8d8f0","#d4c5f0"];

  return (
    <div style={S.sheetOverlay} onClick={onClose}>
      <div style={S.bottomSheet} onClick={e=>e.stopPropagation()}>

        {/* Drag Handle */}
        <div style={S.dragHandle}/>

        {/* ── Card (reference style) ── */}
        <div style={S.pcCard}>

          {/* Title row */}
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}>
            <span style={{ fontSize:18 }}>⭐</span>
            <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:20, letterSpacing:2, color:"#1a2e4a" }}>
              {p.name}
            </span>
            {p.number >= 12 && (
              <span style={{ background:"linear-gradient(135deg,#f97316,#fb923c)", color:"#fff",
                fontSize:9, fontWeight:800, padding:"2px 7px", borderRadius:99, letterSpacing:1,
                marginLeft:4 }}>SUPER SUB</span>
            )}
          </div>

          {/* Main info */}
          <div style={{ display:"flex", gap:16, marginBottom:12 }}>
            {/* Avatar */}
            <div style={S.pcAvatar}>
              {PLAYER_PHOTOS[p.number] ? (
                <img src={PLAYER_PHOTOS[p.number]} alt={p.name}
                  style={{ width:"100%", height:"100%", objectFit:"contain", objectPosition:"top center" }}/>
              ) : (
                <svg viewBox="0 0 90 90" fill="none" width="90" height="90">
                  <rect width="90" height="90" rx="12" fill="#d0dce8"/>
                  <circle cx="45" cy="33" r="18" fill="#a4b8cc"/>
                  <ellipse cx="45" cy="78" rx="26" ry="20" fill="#a4b8cc"/>
                </svg>
              )}
            </div>

            {/* Info column */}
            <div style={{ flex:1, display:"flex", flexDirection:"column", gap:8, justifyContent:"center" }}>
              {/* Rating circle */}
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <div style={S.pcRating}>{p.ovr}</div>
                <div style={{ fontSize:10, color:"#5a7a9e", fontWeight:700, letterSpacing:1 }}>OVERALL</div>
              </div>
              {/* Club */}
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <span style={S.pcInfoIcon}>🛡️</span>
                <span style={S.pcInfoText}>Velvet Kicks FC</span>
              </div>
              {/* Position */}
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <span style={S.pcInfoIcon}>⚽</span>
                <span style={S.pcInfoText}>{p.pos}
                  <span style={{ color:"#8a9abf", fontWeight:500 }}> — {p.alt}</span>
                </span>
              </div>
              {/* Nationality */}
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <span style={S.pcInfoIcon}>{p.flag}</span>
                <span style={S.pcInfoText}>{p.nationality}</span>
              </div>
            </div>
          </div>

          {/* Strength pills */}
          <div style={{ display:"flex", gap:8, marginBottom:12 }}>
            {topStats.map((k,i)=>(
              <div key={k} style={{ ...S.pcPill, background: PILL_COLORS[i] }}>
                {ABILITY_LABELS[k]||k}
              </div>
            ))}
          </div>

          {/* Stats strip */}
          <div style={S.pcStatsStrip}>
            {[["Kaki",p.foot],["Tinggi",p.height],["Usia",p.age],["Gaji",p.salary],["Nilai",p.value]].map(([lbl,val])=>(
              <div key={lbl} style={S.pcStatCell}>
                <div style={S.pcStatLabel}>{lbl}</div>
                <div style={{ ...S.pcStatVal, color: lbl==="Nilai" ? "#1a9e5a" : lbl==="Gaji" ? "#1a2e4a" : "#1a2e4a",
                  fontSize: lbl==="Nilai"||lbl==="Gaji" ? 11 : 14 }}>
                  {val}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Scrollable content ── */}
        <div style={S.pcScroll}>

          {/* Ability — 3 sections, single column full width */}
          {[
            { label:"ATTACKING", color:"#e74c3c", keys:["ATK_AWR","BALL_CTL","DRI","TIGHT_POS","LOW_PAS","LOFT_PAS","FIN","HED","SET_PC","CURL"] },
            { label:"DEFENDING", color:"#27ae60", keys:["DEF_AWR","DEF_ENG","TAC","AGG","GK","CATCH","CLEAR","REF","REACH"] },
            { label:"ATHLETIC",  color:"#3498db", keys:["SPD","ACC","KCK_PWR","JMP","PHY","BAL","STA"] },
          ].map(section => (
            <div key={section.label} style={{ marginBottom:16 }}>
              <div style={{ ...S.sectionLabel, color: section.color, borderBottom:`1px solid ${section.color}33`, paddingBottom:4, marginBottom:8 }}>
                {section.label}
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
                {section.keys.map(k => (
                  <StatBar key={k} label={ABILITY_LABELS[k]||k} value={p.stats[k] ?? 0}/>
                ))}
              </div>
            </div>
          ))}

          {/* Weak Foot / Skill / Stamina / Work Rate row */}
          <div style={{ display:"flex", gap:8, marginBottom:16, flexWrap:"wrap" }}>
            {[["Weak Foot",p.weakFoot,"#f1c40f","stars"],["Skill Moves",p.skillMoves,"#3b82f6","stars"],["Stamina",p.stamina,"#e74c3c","stars"],["Work Rate",p.workRate,"#2ecc71","text"]].map(([lbl,val,clr,type])=>(
              <div key={lbl} style={{ flex:1, minWidth:76, background:"#f8faff", borderRadius:8, padding:"8px 10px" }}>
                <div style={{ fontSize:9, color:"#8a9abf", fontWeight:700, letterSpacing:1.5, textTransform:"uppercase", marginBottom:5 }}>{lbl}</div>
                {type==="stars"
                  ? (val > 0 ? <Stars count={val} color={clr}/> : <span style={{color:"#ccc",fontSize:12}}>N/A</span>)
                  : (val ? <span style={{ color:clr, fontSize:12, fontWeight:800 }}>{val}</span> : <span style={{color:"#ccc",fontSize:12}}>N/A</span>)
                }
              </div>
            ))}
          </div>

          {/* Traits */}
          <div style={{ marginBottom:16 }}>
            <div style={S.sectionLabel}>TRAITS</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
              {p.traits.map(t=>(
                <span key={t} style={{ background:"#eef2ff", color:"#3b5bdb", fontSize:11,
                  fontWeight:600, padding:"3px 10px", borderRadius:99, border:"1px solid #c5d0fa" }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Aura */}
          <div style={{ background:"linear-gradient(135deg,#f8f9fa,#eef2ff)", borderRadius:10,
            padding:"12px 14px", borderLeft:`3px solid ${p.posColor}`, marginBottom:20 }}>
            <div style={{ fontSize:9, fontWeight:800, color:"#7a8a9e", letterSpacing:2.5, marginBottom:5,
              textTransform:"uppercase" }}>Aura</div>
            <div style={{ fontSize:13, color:"#2d3748", fontStyle:"italic", lineHeight:1.5 }}>"{p.aura}"</div>
          </div>
        </div>

        <button onClick={onClose} style={S.closeBtn}>✕ CLOSE</button>
      </div>
    </div>
  );
}


const ABILITY_LABELS = {
  // Attacking
  ATK_AWR:"Attacking Awareness", BALL_CTL:"Ball Control", DRI:"Dribbling",
  TIGHT_POS:"Tight Possession", LOW_PAS:"Low Pass", LOFT_PAS:"Lofted Pass",
  FIN:"Finishing", HED:"Heading", SET_PC:"Set Piece Taking", CURL:"Curl",
  // Defending
  DEF_AWR:"Defensive Awareness", DEF_ENG:"Defensive Engagement", TAC:"Tackling",
  AGG:"Aggression", GK:"Goalkeeping", CATCH:"Catching", CLEAR:"Clearing",
  REF:"Reflexes", REACH:"Reach",
  // Athletic
  SPD:"Speed", ACC:"Acceleration", KCK_PWR:"Kicking Power",
  JMP:"Jumping", PHY:"Physical Contact", BAL:"Balance", STA:"Stamina",
};

function PlayerSmallCard({ p, onSelect, isBench=false }) {
  return (
    <div onClick={()=>onSelect(p)} style={{
      background:"#fff", borderRadius:14, padding:"14px 16px",
      border:"1.5px solid #e8eef6", cursor:"pointer",
      transition:"all 0.15s", boxShadow:"0 2px 10px rgba(0,0,0,0.06)",
    }}
      onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow=`0 8px 24px ${p.posColor}33`;}}
      onMouseLeave={e=>{e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow="0 2px 10px rgba(0,0,0,0.06)";}}>

      {/* Top row: avatar + pos + ovr */}
      <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:10 }}>
        {/* Avatar */}
        <div style={{ position:"relative" }}>
          <div style={{
            width:48, height:48, borderRadius:"50%",
            background:`linear-gradient(135deg, ${p.posColor}22, ${p.posColor}44)`,
            border:`2px solid ${p.posColor}66`,
            display:"flex", alignItems:"center", justifyContent:"center",
            overflow:"hidden",
          }}>
            {PLAYER_PHOTOS[p.number] ? (
              <img src={PLAYER_PHOTOS[p.number]} alt={p.name}
                style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top" }}/>
            ) : (
              <svg viewBox="0 0 48 48" fill="none" width="48" height="48">
                <circle cx="24" cy="18" r="9" fill={p.posColor} opacity="0.6"/>
                <ellipse cx="24" cy="40" rx="14" ry="11" fill={p.posColor} opacity="0.5"/>
              </svg>
            )}
          </div>
          {isBench && (
            <span style={{
              position:"absolute", bottom:-4, left:"50%", transform:"translateX(-50%)",
              background:"linear-gradient(135deg,#f97316,#fb923c)", color:"#fff",
              fontSize:7, fontWeight:800, padding:"1px 5px", borderRadius:99,
              whiteSpace:"nowrap", letterSpacing:0.5,
            }}>SUB</span>
          )}
        </div>

        {/* Right: pos badge + ovr */}
        <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:4 }}>
          <div style={{ background:p.posColor, color:"#fff", fontSize:11, fontWeight:700,
            padding:"3px 10px", borderRadius:99, letterSpacing:1 }}>{p.pos}</div>
          <div style={{ display:"flex", alignItems:"center", gap:3 }}>
            <span style={{ fontSize:9, color:"#8a9abf", fontWeight:700, letterSpacing:1 }}>OVR</span>
            <span style={{ fontSize:15, fontWeight:900, color:
              p.ovr>=88?"#1abc9c": p.ovr>=86?"#3498db": p.ovr>=84?"#f39c12":"#8a9abf"
            }}>{p.ovr}</span>
          </div>
        </div>
      </div>

      {/* Name + archetype */}
      <div style={{ fontWeight:800, fontSize:13, color:"#1a2e4a", marginBottom:2, lineHeight:1.2 }}>{p.name}</div>
      <div style={{ fontSize:10, color:"#8a9abf", marginBottom:8 }}>{p.archetype}</div>

      {/* Height + weak foot */}
      <div style={{ display:"flex", gap:10, fontSize:11, marginBottom:10 }}>
        <span style={{ color:"#7a8a9e" }}>↑ {p.height}</span>
        <span style={{ color:"#f1c40f", fontSize:12 }}>{"★".repeat(p.weakFoot)}</span>
      </div>

      {/* Ability — top 3 position-relevant stats */}
      <div style={{ borderTop:"1px solid #f0f4ff", paddingTop:8 }}>
        <div style={{ fontSize:8, fontWeight:800, color:"#b0bcd4", letterSpacing:2, marginBottom:6, textTransform:"uppercase" }}>
          Ability
        </div>
        {(()=>{
          const pos = p.pos;
          const isGK  = pos === "GK";
          const isDef = ["CB","LB","RB"].includes(pos);
          const isMid = ["CM","CDM","CAM","LM","RM"].includes(pos);
          const relevantKeys = isGK
            ? ["REF","CATCH","REACH","GK","CLEAR"]
            : isDef
            ? ["DEF_AWR","DEF_ENG","TAC","SPD","PHY"]
            : isMid
            ? ["BALL_CTL","LOW_PAS","LOFT_PAS","DRI","DEF_AWR"]
            : ["FIN","DRI","ATK_AWR","CURL","SPD"]; // ATT
          const top3 = relevantKeys
            .map(k => [k, p.stats[k] ?? 0])
            .sort((a,b) => b[1]-a[1])
            .slice(0,3);
          return top3.map(([k,v])=>(
            <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:11, marginBottom:4 }}>
              <span style={{ color:"#8a9abf" }}>{ABILITY_LABELS[k]||k}</span>
              <span style={{ fontWeight:800, color: v>=93?"#1abc9c":v>=88?"#3498db":"#f39c12" }}>{v}</span>
            </div>
          ));
        })()}
      </div>
    </div>
  );
}


// ── Player Mood / Condition ───────────────────────────────────────────────────
const PLAYER_MOOD = {
  2:"Good", 10:"Good", 11:"Good", 18:"Good",
};
function getMood(num) {
  return PLAYER_MOOD[num] || "Great";
}
const MOOD_ICON  = { Great:"⬆️", Good:"↗️", Meh:"➡️", "Not Good":"↘️", Terrible:"⬇️" };
const MOOD_COLOR = { Great:"#1abc9c", Good:"#2ecc71", Meh:"#f39c12", "Not Good":"#e67e22", Terrible:"#e74c3c" };


// ── Tactical Board ────────────────────────────────────────────────────────────
const BENCH_NUMS = [12,13,14,15,16,17,18,19,20,21,22];


// ── Formation Definitions ─────────────────────────────────────────────────────
const FORMATIONS = [
  {
    id:"433-atk", label:"4-3-3", sub:"Attacking", desc:"1 CAM + 2 CM",
    players:[
      { id:0,  x:50, y:88, playerNum:11 },
      { id:1,  x:12, y:70, playerNum:7  },
      { id:2,  x:33, y:70, playerNum:9  },
      { id:3,  x:67, y:70, playerNum:10 },
      { id:4,  x:88, y:70, playerNum:8  },
      { id:5,  x:18, y:50, playerNum:5  },
      { id:6,  x:50, y:46, playerNum:4  },
      { id:7,  x:82, y:50, playerNum:6  },
      { id:8,  x:15, y:24, playerNum:3  },
      { id:9,  x:50, y:18, playerNum:1  },
      { id:10, x:85, y:24, playerNum:2  },
    ]
  },
  {
    id:"433-def", label:"4-3-3", sub:"Defensive", desc:"1 CDM + 2 CM",
    players:[
      { id:0,  x:50, y:88, playerNum:11 },
      { id:1,  x:12, y:70, playerNum:7  },
      { id:2,  x:33, y:70, playerNum:9  },
      { id:3,  x:67, y:70, playerNum:10 },
      { id:4,  x:88, y:70, playerNum:8  },
      { id:5,  x:18, y:58, playerNum:5  },
      { id:6,  x:50, y:64, playerNum:4  },
      { id:7,  x:82, y:58, playerNum:6  },
      { id:8,  x:15, y:24, playerNum:3  },
      { id:9,  x:50, y:18, playerNum:1  },
      { id:10, x:85, y:24, playerNum:2  },
    ]
  },
  {
    id:"433-bal", label:"4-3-3", sub:"Balanced", desc:"3 CM",
    players:[
      { id:0,  x:50, y:88, playerNum:11 },
      { id:1,  x:12, y:70, playerNum:7  },
      { id:2,  x:33, y:70, playerNum:9  },
      { id:3,  x:67, y:70, playerNum:10 },
      { id:4,  x:88, y:70, playerNum:8  },
      { id:5,  x:18, y:52, playerNum:5  },
      { id:6,  x:50, y:54, playerNum:4  },
      { id:7,  x:82, y:52, playerNum:6  },
      { id:8,  x:15, y:24, playerNum:3  },
      { id:9,  x:50, y:18, playerNum:1  },
      { id:10, x:85, y:24, playerNum:2  },
    ]
  },
  {
    id:"442", label:"4-4-2", sub:"Classic", desc:"2 Strikers",
    players:[
      { id:0,  x:50, y:88, playerNum:11 },
      { id:1,  x:12, y:70, playerNum:7  },
      { id:2,  x:33, y:70, playerNum:9  },
      { id:3,  x:67, y:70, playerNum:10 },
      { id:4,  x:88, y:70, playerNum:8  },
      { id:5,  x:12, y:48, playerNum:5  },
      { id:6,  x:37, y:48, playerNum:4  },
      { id:7,  x:63, y:48, playerNum:6  },
      { id:8,  x:88, y:48, playerNum:3  },
      { id:9,  x:35, y:22, playerNum:1  },
      { id:10, x:65, y:22, playerNum:2  },
    ]
  },
  {
    id:"451", label:"4-5-1", sub:"Defensive", desc:"Wide midfield",
    players:[
      { id:0,  x:50, y:88, playerNum:11 },
      { id:1,  x:12, y:68, playerNum:7  },
      { id:2,  x:33, y:68, playerNum:9  },
      { id:3,  x:67, y:68, playerNum:10 },
      { id:4,  x:88, y:68, playerNum:8  },
      { id:5,  x:10, y:48, playerNum:5  },
      { id:6,  x:30, y:50, playerNum:4  },
      { id:7,  x:50, y:52, playerNum:6  },
      { id:8,  x:70, y:50, playerNum:3  },
      { id:9,  x:90, y:48, playerNum:2  },
      { id:10, x:50, y:20, playerNum:1  },
    ]
  },
  {
    id:"352", label:"3-5-2", sub:"Wing-backs", desc:"3 Defenders",
    players:[
      { id:0,  x:50, y:88, playerNum:11 },
      { id:1,  x:25, y:72, playerNum:7  },
      { id:2,  x:50, y:72, playerNum:9  },
      { id:3,  x:75, y:72, playerNum:10 },
      { id:4,  x:10, y:52, playerNum:8  },
      { id:5,  x:30, y:52, playerNum:5  },
      { id:6,  x:50, y:50, playerNum:4  },
      { id:7,  x:70, y:52, playerNum:6  },
      { id:8,  x:90, y:52, playerNum:3  },
      { id:9,  x:35, y:22, playerNum:1  },
      { id:10, x:65, y:22, playerNum:2  },
    ]
  },
  {
    id:"532", label:"5-3-2", sub:"Ultra Defensive", desc:"5 Defenders",
    players:[
      { id:0,  x:50, y:88, playerNum:11 },
      { id:1,  x:10, y:70, playerNum:7  },
      { id:2,  x:27, y:72, playerNum:9  },
      { id:3,  x:50, y:73, playerNum:10 },
      { id:4,  x:73, y:72, playerNum:8  },
      { id:5,  x:90, y:70, playerNum:3  },
      { id:6,  x:25, y:50, playerNum:5  },
      { id:7,  x:50, y:50, playerNum:4  },
      { id:8,  x:75, y:50, playerNum:6  },
      { id:9,  x:35, y:22, playerNum:1  },
      { id:10, x:65, y:22, playerNum:2  },
    ]
  },
  {
    id:"4231", label:"4-2-3-1", sub:"Modern", desc:"Double pivot",
    players:[
      { id:0,  x:50, y:88, playerNum:11 },
      { id:1,  x:12, y:70, playerNum:7  },
      { id:2,  x:33, y:70, playerNum:9  },
      { id:3,  x:67, y:70, playerNum:10 },
      { id:4,  x:88, y:70, playerNum:8  },
      { id:5,  x:35, y:60, playerNum:5  },
      { id:6,  x:65, y:60, playerNum:6  },
      { id:7,  x:15, y:38, playerNum:3  },
      { id:8,  x:50, y:36, playerNum:4  },
      { id:9,  x:85, y:38, playerNum:2  },
      { id:10, x:50, y:18, playerNum:1  },
    ]
  },
];

const INITIAL_PLAYERS = FORMATIONS[0].players.map(p=>({...p, role:"starter"}));


const INITIAL_BENCH = [
  { id:11, x:50, y:50, playerNum:12, role:"bench" },
  { id:12, x:50, y:50, playerNum:13, role:"bench" },
  { id:13, x:50, y:50, playerNum:14, role:"bench" },
  { id:14, x:50, y:50, playerNum:15, role:"bench" },
  { id:15, x:50, y:50, playerNum:16, role:"bench" },
  { id:16, x:50, y:50, playerNum:17, role:"bench" },
  { id:17, x:50, y:50, playerNum:18, role:"bench" },
  { id:18, x:50, y:50, playerNum:19, role:"bench" },
  { id:19, x:50, y:50, playerNum:20, role:"bench" },
  { id:20, x:50, y:50, playerNum:21, role:"bench" },
  { id:21, x:50, y:50, playerNum:22, role:"bench" },
];


// ── Zone detection: returns the most appropriate position label for (x%, y%) ──
function getZonePosition(x, y) {
  // y=0 → top (attack), y=100 → bottom (GK)
  if (y >= 82) return "GK";

  if (y >= 68) {
    // Defense line
    if (x < 25)  return "LB";
    if (x > 75)  return "RB";
    return "CB";
  }

  if (y >= 58) {
    // Defensive mid line
    if (x < 20)  return "LM";
    if (x > 80)  return "RM";
    return "CDM";
  }

  if (y >= 45) {
    // Central mid
    if (x < 20)  return "LM";
    if (x > 80)  return "RM";
    return "CM";
  }

  if (y >= 30) {
    // Attacking mid
    if (x < 22)  return "LM";
    if (x > 78)  return "RM";
    return "CAM";
  }

  // Attack zone (y < 30)
  if (x < 28)  return "LW";
  if (x > 72)  return "RW";
  // Inside/outside penalty box — top penalty box ≈ y < 18
  if (y <= 18) return "ST";
  return "CF";
}

const POS_LINE = {
  GK:  ["GK"],
  DEF: ["CB","LB","RB"],
  MID: ["CM","CAM","CDM","LM","RM"],
  ATT: ["ST","CF","LW","RW"],
};
function getLine(pos) {
  for (const [line, list] of Object.entries(POS_LINE)) {
    if (list.includes(pos)) return line;
  }
  return "UNKNOWN";
}
function calcOvrPenalty(playerNum, slotPos) {
  const allP = [...STARTING_XI, ...BENCH];
  const p = allP.find(pl=>pl.number===playerNum);
  if (!p) return 0;
  const mainPos = p.pos.trim();
  const altList = p.alt.split("/").map(s=>s.trim()).filter(Boolean);
  if (mainPos===slotPos || altList.includes(slotPos)) return 0;
  const pLine = getLine(mainPos);
  const sLine = getLine(slotPos);
  if (sLine==="GK" || pLine==="GK") return -20;
  if (pLine===sLine) return -4;
  const order = ["DEF","MID","ATT"];
  const pi = order.indexOf(pLine), si = order.indexOf(sLine);
  if (pi===-1||si===-1) return -15;
  if (Math.abs(pi-si)===1) return -12;
  return -15;
}
function getEffectiveOvr(playerNum, slotPos) {
  const allP = [...STARTING_XI,...BENCH];
  const p = allP.find(pl=>pl.number===playerNum);
  if (!p) return 0;
  return p.ovr + calcOvrPenalty(playerNum, slotPos);
}

const SHORT_NAMES = {
  1:"VIOLET",2:"CHIEF",3:"KATYA",4:"SERENA",5:"ELENA",
  6:"GRACE",7:"ESPER.",8:"ODETTE",9:"KARINA",10:"VALDIS",
  11:"ARLECC.",12:"2B",13:"ALBEDO",14:"ELYSIA",
  15:"K.SARA",16:"RITA",17:"CLORINDE",18:"ARTORIA",
  19:"TRACER",20:"ESDEATH",21:"YUMEKO",22:"D.VA",
};
const POS_COLORS = {
  GK:"#8e44ad", CB:"#27ae60", LB:"#27ae60", RB:"#27ae60",
  CDM:"#2980b9", CM:"#f39c12", CAM:"#f39c12", LM:"#f39c12", RM:"#f39c12",
  LW:"#e74c3c", RW:"#e74c3c", ST:"#e74c3c", CF:"#e74c3c",
};

// ── Player Info Popup (long-press) ────────────────────────────────────────────
function PlayerPopup({ player, onClose, isBench }) {
  const allP = [...STARTING_XI, ...BENCH];
  const p = allP.find(pl => pl.number === player.playerNum);
  if (!p) return null;
  const photo = PLAYER_PHOTOS[player.playerNum];
  // Bench players show their natural position with no OVR penalty
  const zone = isBench ? p.pos.trim() : getZonePosition(player.x, player.y);
  const ovr = isBench ? p.ovr : getEffectiveOvr(player.playerNum, zone);
  const penalty = isBench ? 0 : calcOvrPenalty(player.playerNum, zone);
  const mood = getMood(player.playerNum);
  const posColor = POS_COLORS[zone] || p.posColor || "#aaa";
  const ovrColor = penalty===0?"#1abc9c":penalty>=-5?"#f39c12":penalty>=-12?"#e67e22":"#e74c3c";

  const topStats = Object.entries(p.stats).slice(0, 4);

  return (
    <div
      onClick={onClose}
      style={{
        position:"fixed", inset:0,
        zIndex:200,
        display:"flex", alignItems:"center", justifyContent:"center",
        background:"rgba(0,0,0,0.45)",
        backdropFilter:"blur(3px)",
        animation:"popupFadeIn 0.12s ease-out",
      }}
    >
      <div
        onClick={e=>e.stopPropagation()}
        style={{
          background:"linear-gradient(160deg,#0f1f14 0%,#142b1a 100%)",
          border:`1.5px solid ${posColor}55`,
          borderRadius:16,
          padding:"20px 20px 16px",
          width:"min(300px,90vw)",
          boxShadow:`0 12px 40px rgba(0,0,0,0.7), 0 0 0 1px ${posColor}22`,
          animation:"popupSlideUp 0.15s ease-out",
        }}
      >
        {/* Top row: photo + core info */}
        <div style={{ display:"flex", gap:12, marginBottom:12 }}>
          {/* Photo */}
          <div style={{
            width:72, height:72, borderRadius:"50%", flexShrink:0,
            border:`2px solid ${posColor}`,
            overflow:"hidden",
            boxShadow:`0 0 14px ${posColor}55`,
          }}>
            {photo ? (
              <img src={photo} alt={p.name} width={72} height={72}
                style={{objectFit:"cover",objectPosition:"top center",width:"100%",height:"100%"}}/>
            ) : (
              <svg viewBox="0 0 72 72" fill="none" width="100%" height="100%">
                <circle cx="36" cy="26" r="14" fill={posColor} opacity="0.6"/>
                <ellipse cx="36" cy="60" rx="22" ry="16" fill={posColor} opacity="0.5"/>
              </svg>
            )}
          </div>

          {/* Name + pos + OVR */}
          <div style={{ flex:1, display:"flex", flexDirection:"column", justifyContent:"center", gap:3 }}>
            <div style={{
              fontFamily:"'Bebas Neue',sans-serif",
              fontSize:15, letterSpacing:1.5, color:"#e8f5e9",
              lineHeight:1.1,
            }}>{p.name}</div>
            <div style={{ display:"flex", alignItems:"center", gap:5 }}>
              <span style={{
                background:`${posColor}cc`, color:"#fff",
                fontSize:9, fontWeight:800, padding:"1px 7px", borderRadius:99,
              }}>{zone}</span>
              <span style={{ fontSize:11, fontWeight:900, color:ovrColor }}>
                {ovr}
                {penalty!==0 && <span style={{ fontSize:8, color:"rgba(255,100,100,0.7)", marginLeft:2 }}>{penalty}</span>}
              </span>
              <span style={{ fontSize:8, color:"rgba(255,255,255,0.3)" }}>OVR</span>
            </div>
            {/* Mood */}
            <div style={{ display:"flex", alignItems:"center", gap:4, marginTop:1 }}>
              <span style={{ fontSize:11 }}>{MOOD_ICON[mood]}</span>
              <span style={{ fontSize:9, fontWeight:700, color:MOOD_COLOR[mood] }}>{mood}</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height:1, background:"rgba(255,255,255,0.08)", marginBottom:10 }}/>

        {/* Attributes */}
        <div style={{ marginBottom:8 }}>
          <div style={{ fontSize:8, fontWeight:800, color:"rgba(255,255,255,0.3)", letterSpacing:2, marginBottom:6, textTransform:"uppercase" }}>Ability</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"3px 10px" }}>
            {topStats.map(([k,v])=>{
              const pct = Math.min((v/99)*100, 100);
              const barColor = v>=93?"#1abc9c":v>=88?"#3498db":"#f39c12";
              return (
                <div key={k}>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:9, marginBottom:2 }}>
                    <span style={{ color:"rgba(255,255,255,0.5)" }}>{ABILITY_LABELS[k]||k}</span>
                    <span style={{ fontWeight:800, color:barColor }}>{v}</span>
                  </div>
                  <div style={{ height:3, background:"rgba(255,255,255,0.1)", borderRadius:99, overflow:"hidden" }}>
                    <div style={{ width:`${pct}%`, height:"100%", background:barColor, borderRadius:99 }}/>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer: weak foot / skill / stamina */}
        <div style={{ display:"flex", justifyContent:"space-between", background:"rgba(255,255,255,0.04)", borderRadius:8, padding:"6px 10px" }}>
          {[
            ["Weak Foot", "★".repeat(Math.floor(p.weakFoot))],
            ["Skill",     "★".repeat(Math.floor(p.skillMoves))],
            ["Stamina",   "★".repeat(Math.floor(p.stamina))],
          ].map(([label, stars])=>(
            <div key={label} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
              <div style={{ fontSize:7, color:"rgba(255,255,255,0.35)", letterSpacing:0.8, textTransform:"uppercase" }}>{label}</div>
              <div style={{ fontSize:9, color:"#f1c40f", letterSpacing:1 }}>{stars}</div>
            </div>
          ))}
        </div>

        {/* Close hint */}
        <div style={{ textAlign:"center", marginTop:8, fontSize:8, color:"rgba(255,255,255,0.2)" }}>
          tap anywhere to close
        </div>
      </div>
    </div>
  );
}


function PlayerTokenFree({ player, isDragging, isSwapTarget, onPointerDown, isCracking, resetPhase, isSubTarget }) {
  const allP = [...STARTING_XI,...BENCH];
  const pData = allP.find(p=>p.number===player.playerNum);
  const photo = PLAYER_PHOTOS[player.playerNum];
  const zone = getZonePosition(player.x, player.y);
  const penalty = calcOvrPenalty(player.playerNum, zone);
  const effOvr = getEffectiveOvr(player.playerNum, zone);
  const posColor = POS_COLORS[zone]||"#aaa";
  const size = 48;
  const ovrColor = penalty===0?"#1abc9c":penalty>=-5?"#f39c12":penalty>=-12?"#e67e22":"#e74c3c";

  // During bounce: apply a squash transform offset (tiny translateY down + scaleY squeeze)
  const isBouncing = resetPhase==="bounce";
  const isFlying   = resetPhase==="fly";
  const dispX = player.x;
  const dispY = player.y;

  // Outer wrapper position + slide transition
  const outerTransition = isDragging ? "none"
    : isFlying   ? "left 0.3s cubic-bezier(.25,.46,.15,1.4), top 0.3s cubic-bezier(.25,.46,.15,1.4)"
    : "opacity 0.15s";

  // Avatar bounce: squash down then release, done via CSS animation class
  const avatarAnimation = isBouncing ? "tokenBounce 0.14s ease-in-out"
    : isCracking ? "tokenCrack 0.22s ease-out forwards"
    : "none";

  return (
    <div
      onPointerDown={(e) => {
        // Fix 1: capture pointer on the token element itself so pointermove
        // fires reliably on the pitch even when cursor leaves the token
        e.currentTarget.setPointerCapture(e.pointerId);
        onPointerDown(e);
      }}
      style={{
        position:"absolute",
        left:`calc(${dispX}% - ${(size+24)/2}px)`,
        top:`calc(${dispY}% - ${size/2+20}px)`,
        width:size+24,
        display:"flex", flexDirection:"column", alignItems:"center",
        cursor: isDragging ? "grabbing" : isSubTarget ? "pointer" : "grab",
        userSelect:"none", touchAction:"none",
        opacity: isDragging ? 0.5 : 1,
        transition: outerTransition,
        zIndex: isDragging ? 50 : 2,
        pointerEvents:"all",
      }}
    >
      {/* OVR badge */}
      <div style={{
        marginBottom:2, background:"rgba(0,0,0,0.78)",
        borderRadius:99, padding:"1px 6px",
        display:"flex", alignItems:"center", gap:3,
      }}>
        <span style={{ fontSize:9, fontWeight:900, color:ovrColor }}>{effOvr}</span>
        {penalty!==0 && <span style={{ fontSize:8, color:"rgba(255,100,100,0.7)" }}>{penalty}</span>}
      </div>

      {/* Avatar wrapper — bounce + crack animations happen here */}
      <div style={{ position:"relative", flexShrink:0, animation: avatarAnimation }}>
        {/* Sub-target pulse ring — shown when a bench player is selected */}
        {isSubTarget && !isSwapTarget && (
          <div style={{
            position:"absolute", inset:-6, borderRadius:"50%",
            border:"2px dashed rgba(255,180,0,0.75)",
            animation:"swapPulse 0.9s ease-in-out infinite",
            pointerEvents:"none", zIndex:15,
          }}/>
        )}

        {/* Swap rings */}
        {isSwapTarget && (<>
          <div style={{
            position:"absolute", inset:-8, borderRadius:"50%",
            background:"radial-gradient(circle, rgba(255,220,50,0.22) 0%, transparent 70%)",
            animation:"swapPulse 0.7s ease-in-out infinite",
            pointerEvents:"none", zIndex:18,
          }}/>
          <div style={{
            position:"absolute", inset:-5, borderRadius:"50%",
            border:"2.5px dashed rgba(255,220,50,0.95)",
            boxShadow:"0 0 10px rgba(255,220,50,0.7), 0 0 20px rgba(255,220,50,0.35)",
            animation:"swapRing 0.45s linear infinite",
            pointerEvents:"none", zIndex:20,
          }}/>
        </>)}

        {/* Crack overlay — pseudo-like overlay on top of avatar */}
        {isCracking && (
          <div style={{
            position:"absolute", inset:0, borderRadius:"50%",
            background:"radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(255,220,100,0.3) 40%, transparent 70%)",
            animation:"crackFlash 0.22s ease-out forwards",
            pointerEvents:"none", zIndex:30,
          }}/>
        )}

        {/* Avatar circle */}
        <div style={{
          width:size, height:size, borderRadius:"50%",
          border: isSwapTarget ? "2.5px solid #ffdc32" : `2.5px solid ${posColor}`,
          overflow:"hidden", background:"rgba(255,255,255,0.1)",
          boxShadow: isDragging
            ? `0 0 20px ${posColor}cc, 0 4px 12px rgba(0,0,0,0.5)`
            : isSwapTarget
              ? "0 0 16px rgba(255,220,50,0.8)"
              : `0 0 8px ${posColor}55, 0 2px 6px rgba(0,0,0,0.4)`,
          transition:"box-shadow 0.15s, border-color 0.15s",
        }}>
          {photo ? (
            <img src={photo} alt={SHORT_NAMES[player.playerNum]||""} width={size} height={size}
              style={{objectFit:"cover",objectPosition:"top center",width:"100%",height:"100%"}}/>
          ) : (
            <svg viewBox="0 0 48 48" fill="none" width="100%" height="100%">
              <circle cx="24" cy="18" r="10" fill={posColor} opacity="0.7"/>
              <ellipse cx="24" cy="40" rx="14" ry="11" fill={posColor} opacity="0.6"/>
            </svg>
          )}
        </div>
      </div>{/* end avatar wrapper */}

      {/* Position zone badge */}
      <div style={{
        marginTop:2, background:`${posColor}cc`,
        color:"#fff", fontSize:7.5, fontWeight:900, letterSpacing:0.8,
        padding:"1px 5px", borderRadius:99, textAlign:"center",
      }}>
        {zone}
      </div>

      {/* Name */}
      <div style={{
        marginTop:1, background:"rgba(0,0,0,0.72)",
        color:"#fff", fontSize:8, fontWeight:800, letterSpacing:0.4,
        padding:"1px 5px", borderRadius:99, whiteSpace:"nowrap",
        border:`1px solid ${posColor}44`,
      }}>
        {SHORT_NAMES[player.playerNum]||""}
      </div>
    </div>
  );
}


function BenchTokenSmall({ number, isSelected, onClick, onLongPress }) {
  const allP = [...STARTING_XI,...BENCH];
  const player = allP.find(p=>p.number===number);
  const photo = PLAYER_PHOTOS[number];
  const size = 36;
  const posColor = player?.posColor||"#aaa";
  const timerRef = useRef(null);
  const startPos = useRef({ x:0, y:0 });
  const movedRef = useRef(false);
  const TAP_MOVE_THRESHOLD = 8; // px — ignore small touch jitter so taps register reliably

  const getXY = (e) => ({
    x: e.clientX ?? e.touches?.[0]?.clientX ?? 0,
    y: e.clientY ?? e.touches?.[0]?.clientY ?? 0,
  });

  const handleDown = (e) => {
    movedRef.current = false;
    startPos.current = getXY(e);
    timerRef.current = setTimeout(() => {
      onLongPress && onLongPress();
      timerRef.current = null;
    }, 500);
  };

  const handleUp = (e) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
      if (!movedRef.current) onClick && onClick();
    }
  };

  const handleMove = (e) => {
    const { x, y } = getXY(e);
    const dist = Math.hypot(x - startPos.current.x, y - startPos.current.y);
    if (dist > TAP_MOVE_THRESHOLD) {
      movedRef.current = true;
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  // Finger fully leaving the token is a stronger signal — cancel outright
  const handleLeave = () => {
    movedRef.current = true;
    clearTimeout(timerRef.current);
    timerRef.current = null;
  };

  return (
    <div
      onPointerDown={handleDown}
      onPointerUp={handleUp}
      onPointerLeave={handleLeave}
      onPointerMove={handleMove}
      style={{
        display:"flex", flexDirection:"column", alignItems:"center", gap:2,
        cursor:"pointer", userSelect:"none", touchAction:"none",
        transform: isSelected ? "scale(1.15)" : "scale(1)",
        transition:"transform 0.15s",
      }}
    >
      <div style={{
        width:size, height:size, borderRadius:"50%",
        border: isSelected ? `2px solid rgba(255,180,0,0.95)` : `1.5px solid ${posColor}88`,
        overflow:"hidden", background:"rgba(255,255,255,0.07)",
        boxShadow: isSelected
          ? `0 0 10px rgba(255,180,0,0.7), 0 0 20px rgba(255,180,0,0.3)`
          : `0 0 5px ${posColor}33`,
        transition:"box-shadow 0.15s, border 0.15s",
      }}>
        {photo ? (
          <img src={photo} alt={SHORT_NAMES[number]} width={size} height={size}
            style={{objectFit:"cover",objectPosition:"top center",width:"100%",height:"100%"}}/>
        ) : (
          <svg viewBox="0 0 36 36" fill="none" width="100%" height="100%">
            <circle cx="18" cy="13" r="7" fill={posColor} opacity="0.6"/>
            <ellipse cx="18" cy="30" rx="11" ry="9" fill={posColor} opacity="0.5"/>
          </svg>
        )}
      </div>
      <div style={{
        background: isSelected ? "rgba(255,180,0,0.85)" : "rgba(0,0,0,0.65)",
        color: isSelected ? "#000" : "rgba(255,255,255,0.75)",
        fontSize:7, fontWeight:800, padding:"1px 4px", borderRadius:99,
        letterSpacing:0.4, whiteSpace:"nowrap",
        transition:"background 0.15s",
      }}>{SHORT_NAMES[number]}</div>
    </div>
  );
}

function TacticalBoard({ onBack, ctx }) {
  const [formation, setFormation] = useState(FORMATIONS[0]);
  const [showFormationModal, setShowFormationModal] = useState(false);
  const getInitialPlayers = (f) => [
    ...f.players.map(p=>({...p, role:"starter"})),
    ...INITIAL_BENCH,
  ];
  const [players, setPlayers] = useState(getInitialPlayers(FORMATIONS[0]));
  const [dragging, setDragging] = useState(null);
  const [swapTargetId, setSwapTargetId] = useState(null);
  const [changed, setChanged] = useState(false);
  const [resetPhase, setResetPhase] = useState(null);
  const [crackIds, setCrackIds] = useState([]);
  const [subMode, setSubMode] = useState(null);
  const [popupPlayer, setPopupPlayer] = useState(null);
  const [benchPopupNum, setBenchPopupNum] = useState(null);
  const longPressTimer = useRef(null);
  const SNAP_THRESHOLD = 7;
  const pitchEl = useRef(null);

  // ── Refs that mirror state — needed so native event listeners (useEffect)
  //    always see the latest values without being re-registered each render
  const draggingRef   = useRef(null);
  const playersRef    = useRef(players);
  const swapTargetRef = useRef(null);
  const subModeRef    = useRef(null);

  useEffect(() => { playersRef.current  = players;     }, [players]);
  useEffect(() => { draggingRef.current = dragging;    }, [dragging]);
  useEffect(() => { swapTargetRef.current = swapTargetId; }, [swapTargetId]);
  useEffect(() => { subModeRef.current  = subMode;     }, [subMode]);

  // ── Native pointer event handlers attached directly to the pitch DOM node.
  //    This avoids React's synthetic event system which can swallow or
  //    delay pointer/touch events — critical for reliable drag on web apps.
  useEffect(() => {
    const pitch = pitchEl.current;
    if (!pitch) return;

    const getXY = (e) => {
      const rect = pitch.getBoundingClientRect();
      const clientX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
      const clientY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
      return [
        ((clientX - rect.left) / rect.width)  * 100,
        ((clientY - rect.top)  / rect.height) * 100,
      ];
    };

    const onMove = (e) => {
      const drag = draggingRef.current;
      if (!drag) return;
      e.preventDefault();
      clearTimeout(longPressTimer.current);
      const [px, py] = getXY(e);
      const rawX = Math.min(96, Math.max(4, px - drag.offsetX));
      const rawY = Math.min(96, Math.max(4, py - drag.offsetY));

      setPlayers(prev => {
        let nearest = null, minDist = Infinity;
        prev.forEach(p => {
          if (p.id === drag.id || p.role !== "starter") return;
          const dist = Math.hypot(p.x - rawX, p.y - rawY);
          if (dist < minDist) { minDist = dist; nearest = p; }
        });
        const inSnap = nearest && minDist < SNAP_THRESHOLD;
        const newSwap = inSnap ? nearest.id : null;
        setSwapTargetId(newSwap);
        swapTargetRef.current = newSwap;
        const snapX = inSnap ? nearest.x : rawX;
        const snapY = inSnap ? nearest.y : rawY;
        return prev.map(p => p.id === drag.id ? {...p, x:snapX, y:snapY} : p);
      });
    };

    const onUp = (e) => {
      clearTimeout(longPressTimer.current);
      const drag = draggingRef.current;
      if (!drag) {
        // No drag active — tap on empty pitch cancels sub mode
        if (subModeRef.current) setSubMode(null);
        return;
      }
      const swap = swapTargetRef.current;
      if (swap !== null) {
        setPlayers(prev => {
          const next = prev.map(p=>({...p}));
          const tgt = next.find(p=>p.id===swap);
          if (tgt) { tgt.x = drag.origX; tgt.y = drag.origY; }
          return next;
        });
      }
      setChanged(true);
      setSwapTargetId(null);
      setDragging(null);
      draggingRef.current = null;
      swapTargetRef.current = null;
    };

    // Use { passive:false } so e.preventDefault() works on touch devices
    pitch.addEventListener("pointermove",  onMove, { passive:false });
    pitch.addEventListener("pointerup",    onUp);
    // Do NOT use pointerleave to end drag — pointer capture keeps events
    // flowing even when pointer leaves the pitch rect, so leave is harmless.
    // Only cancel on pointercancel (e.g. phone call interruption).
    pitch.addEventListener("pointercancel", onUp);

    return () => {
      pitch.removeEventListener("pointermove",   onMove);
      pitch.removeEventListener("pointerup",     onUp);
      pitch.removeEventListener("pointercancel", onUp);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // intentionally empty — handlers read state via refs

  const handlePointerDown = (id, e) => {
    e.preventDefault();
    clearTimeout(longPressTimer.current);
    longPressTimer.current = setTimeout(() => {
      const pl = playersRef.current.find(p=>p.id===id);
      if (pl) { setPopupPlayer(pl); setDragging(null); draggingRef.current = null; }
    }, 500);

    const pitch = pitchEl.current;
    if (!pitch) return;
    const rect = pitch.getBoundingClientRect();
    const clientX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    const clientY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
    const px = ((clientX - rect.left) / rect.width)  * 100;
    const py = ((clientY - rect.top)  / rect.height) * 100;
    const player = playersRef.current.find(p=>p.id===id);
    const dragData = { id, offsetX: px - player.x, offsetY: py - player.y,
                       origX: player.x, origY: player.y };
    setDragging(dragData);
    draggingRef.current = dragData;
  };

  // Kept as no-ops on the JSX element — real handling is via native listeners above
  const handlePointerMove = () => {};
  const handlePointerUp   = () => {};

  const handleFormationChange = (f) => {
    setFormation(f);
    // Keep current player<->slot mapping; just move starter slots to new positions
    // Preserve which playerNum is in which slot index (0..10)
    setPlayers(prev => {
      const starters = prev.filter(p=>p.role==="starter").sort((a,b)=>a.id-b.id);
      const bench    = prev.filter(p=>p.role==="bench");
      const newStarters = f.players.map((slot, i) => ({
        ...slot,
        playerNum: starters[i]?.playerNum ?? slot.playerNum,
        role:"starter",
      }));
      return [...newStarters, ...bench];
    });
    setShowFormationModal(false);
    setChanged(true);
  };

  const handleBenchClick = (benchId) => {
    // Toggle: clicking same bench player cancels sub mode
    setSubMode(prev => prev === benchId ? null : benchId);
  };

  const handleStarterClickForSub = (starterId) => {
    if (!subMode) return;
    const benchPlayer = players.find(p => p.id === subMode);
    const starterPlayer = players.find(p => p.id === starterId);
    if (!benchPlayer || !starterPlayer) return;

    setPlayers(prev => prev.map(p => {
      // Slots (id) are structural — 0-10 always starter, 11-21 always bench.
      // A substitution swaps which playerNum occupies each slot, so slot ids
      // never drift and can't collide after a later formation change.
      if (p.id === starterId) {
        return { ...p, playerNum: benchPlayer.playerNum };
      }
      if (p.id === subMode) {
        return { ...p, playerNum: starterPlayer.playerNum };
      }
      return p;
    }));
    setSubMode(null);
    setChanged(true);
  };

  const handleReset = () => {
    if (resetPhase) return; // prevent double-trigger
    // Phase 1: bounce — squash transform via CSS animation (140ms)
    setResetPhase("bounce");

    // Phase 2: fly to formation positions (start at 140ms, duration 300ms)
    // Fix 5: use setFormation callback pattern to read latest formation, avoiding stale closure
    setTimeout(() => {
      setResetPhase("fly");
      setFormation(currentFormation => {
        setPlayers(getInitialPlayers(currentFormation));
        return currentFormation;
      });
    }, 140);

    // Phase 3: crack flash when they land (~140 + 300 = 440ms)
    setTimeout(() => {
      setResetPhase("crack");
      // Fix 6: use current starters' ids, not the stale INITIAL_PLAYERS constant,
      // so crack animation works correctly even after substitutions
      setPlayers(currentPlayers => {
        setCrackIds(currentPlayers.filter(p=>p.role==="starter").map(p=>p.id));
        return currentPlayers;
      });
    }, 440);

    // Phase 4: clean up (crack lasts 220ms → done at ~660ms)
    setTimeout(() => {
      setResetPhase(null);
      setCrackIds([]);
      setSwapTargetId(null);
      setSubMode(null);
      setChanged(false);
    }, 680);
  };

  return (
    <div style={{ minHeight:"100vh", width:"100%", maxWidth:"100vw", background:"#0b1a0d", display:"flex", flexDirection:"column", overflow:"hidden",
      touchAction:"none", // prevent browser scroll from interfering with drag on mobile
    }}>

      {/* Header */}
      <div style={{
        background:"linear-gradient(180deg,#081510 0%,#0d1f10 100%)",
        borderBottom:"1px solid rgba(255,255,255,0.08)",
        padding:"10px 14px 8px", flexShrink:0,
      }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:8 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <button onClick={onBack} style={{
              padding:"5px 12px", border:"1px solid rgba(255,255,255,0.2)",
              borderRadius:8, background:"transparent", color:"rgba(255,255,255,0.7)",
              fontSize:12, fontWeight:600, cursor:"pointer",
            }}>← Back</button>
            <VelvetLogo size={30}/>
            <div>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:15, letterSpacing:3, color:"#e0f0e0" }}>TACTICAL BOARD</div>
              <div style={{ fontSize:8.5, color:"rgba(255,255,255,0.4)", letterSpacing:2, textTransform:"uppercase" }}>{formation.label} {formation.sub} — {formation.desc}</div>
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            {changed && (
              <button onClick={handleReset} style={{
                padding:"4px 10px", border:"1px solid rgba(255,100,100,0.4)",
                borderRadius:8, background:"rgba(255,80,80,0.1)", color:"rgba(255,160,160,0.9)",
                fontSize:11, fontWeight:700, cursor:"pointer",
              }}>↺ Reset</button>
            )}
            {/* Formation button */}
            <button
              onClick={()=>setShowFormationModal(true)}
              style={{
                padding:"4px 12px", borderRadius:20,
                background:"rgba(255,255,255,0.08)",
                border:"1px solid rgba(255,255,255,0.25)",
                color:"#e0f0e0", cursor:"pointer",
                display:"flex", flexDirection:"column", alignItems:"center",
              }}
            >
              <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:14, letterSpacing:2 }}>
                {formation.label}
              </span>
              <span style={{ fontSize:8.5, color:"rgba(255,255,255,0.5)", letterSpacing:1 }}>
                {formation.sub}
              </span>
            </button>
          </div>
        </div>

        {/* Penalty legend */}
        <div style={{ display:"flex", gap:10, marginBottom:8, alignItems:"center" }}>
          <span style={{ fontSize:8.5, color:"rgba(255,255,255,0.3)", letterSpacing:1.5, textTransform:"uppercase" }}>Penalty:</span>
          {[["Pos/Alt","#1abc9c","0"],["Same line","#f39c12","-4"],["Adj line","#e67e22","-12"],["Far line","#e74c3c","-15"],["vs GK","#c0392b","-20"]].map(([l,c,v])=>(
            <div key={l} style={{ display:"flex", alignItems:"center", gap:3, fontSize:8.5 }}>
              <span style={{ fontWeight:800, color:c }}>{v}</span>
              <span style={{ color:"rgba(255,255,255,0.35)" }}>{l}</span>
            </div>
          ))}
        </div>

        {/* Bench */}
        <div style={{
          background: subMode ? "rgba(255,180,0,0.08)" : "rgba(255,255,255,0.04)",
          borderRadius:10,
          border: subMode ? "1px solid rgba(255,180,0,0.4)" : "1px solid rgba(255,255,255,0.07)",
          padding:"7px 10px", display:"flex", alignItems:"center", gap:6,
          transition:"background 0.2s, border 0.2s",
        }}>
          <div style={{ fontSize:8, fontWeight:800, color: subMode ? "rgba(255,180,0,0.7)" : "rgba(255,255,255,0.3)", letterSpacing:2, textTransform:"uppercase", writingMode:"vertical-lr", transform:"rotate(180deg)", marginRight:2, flexShrink:0, transition:"color 0.2s" }}>
            {subMode ? "SUB?" : "BENCH"}
          </div>
          <div style={{ display:"flex", gap:10, flexWrap:"wrap", alignItems:"flex-start" }}>
            {players.filter(p=>p.role==="bench").map(p=>(
              <BenchTokenSmall
                key={p.id}
                number={p.playerNum}
                isSelected={subMode===p.id}
                onClick={()=>handleBenchClick(p.id)}
                onLongPress={()=>setBenchPopupNum(p.playerNum)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Pitch */}
      <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", padding:"10px 8px 12px" }}>
        <div
          ref={pitchEl}
          style={{
            position:"relative",
            width:"min(92vw, 420px)",
            aspectRatio:"0.64",
            background:"linear-gradient(180deg,#1a5c28 0%,#1e6b2e 40%,#1a5c28 80%,#174f23 100%)",
            borderRadius:12,
            border:"2px solid rgba(255,255,255,0.12)",
            boxShadow:"0 8px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)",
            cursor: dragging ? "grabbing" : "default",
            touchAction:"none",
          }}
        >
          {/* Pitch markings */}
          <div style={{ position:"absolute", inset:11, border:"1.5px solid rgba(255,255,255,0.32)", borderRadius:3, pointerEvents:"none" }}/>
          <div style={{ position:"absolute", left:11, right:11, top:"50%", height:1.5, background:"rgba(255,255,255,0.32)", pointerEvents:"none" }}/>
          <div style={{ position:"absolute", left:"50%", top:"50%", transform:"translate(-50%,-50%)", width:"22%", aspectRatio:"1", borderRadius:"50%", border:"1.5px solid rgba(255,255,255,0.32)", pointerEvents:"none" }}/>
          <div style={{ position:"absolute", left:"50%", top:"50%", transform:"translate(-50%,-50%)", width:5, height:5, borderRadius:"50%", background:"rgba(255,255,255,0.55)", pointerEvents:"none" }}/>
          <div style={{ position:"absolute", left:"22%", right:"22%", top:11, height:"18%", border:"1.5px solid rgba(255,255,255,0.32)", borderTop:"none", pointerEvents:"none" }}/>
          <div style={{ position:"absolute", left:"36%", right:"36%", top:11, height:"8%", border:"1.5px solid rgba(255,255,255,0.32)", borderTop:"none", pointerEvents:"none" }}/>
          <div style={{ position:"absolute", left:"50%", top:"14%", transform:"translateX(-50%)", width:4, height:4, borderRadius:"50%", background:"rgba(255,255,255,0.5)", pointerEvents:"none" }}/>
          <div style={{ position:"absolute", left:"22%", right:"22%", bottom:11, height:"18%", border:"1.5px solid rgba(255,255,255,0.32)", borderBottom:"none", pointerEvents:"none" }}/>
          <div style={{ position:"absolute", left:"36%", right:"36%", bottom:11, height:"8%", border:"1.5px solid rgba(255,255,255,0.32)", borderBottom:"none", pointerEvents:"none" }}/>
          <div style={{ position:"absolute", left:"50%", bottom:"14%", transform:"translateX(-50%)", width:4, height:4, borderRadius:"50%", background:"rgba(255,255,255,0.5)", pointerEvents:"none" }}/>
          {[10,20,30,40,50,60,70,80,90].map(p=>(
            <div key={p} style={{ position:"absolute", top:`${p-5}%`, left:0, right:0, height:"5%", background:p%2===0?"rgba(255,255,255,0.025)":"transparent", pointerEvents:"none" }}/>
          ))}

          {/* Players */}
          {players.filter(p=>p.role==="starter").map(player=>(
            <PlayerTokenFree
              key={player.id}
              player={player}
              isDragging={dragging?.id===player.id}
              isSwapTarget={swapTargetId===player.id}
              isCracking={crackIds.includes(player.id)}
              resetPhase={resetPhase}
              isSubTarget={!!subMode}
              onPointerDown={(e)=>{
                if (subMode) { handleStarterClickForSub(player.id); }
                else { handlePointerDown(player.id, e); }
              }}
            />
          ))}
        </div>
      </div>
      {/* Long-press player info popup — on-pitch players */}
      {popupPlayer && (
        <PlayerPopup
          player={popupPlayer}
          onClose={()=>setPopupPlayer(null)}
        />
      )}
      {/* Long-press bench player popup */}
      {benchPopupNum && (
        <PlayerPopup
          player={{ playerNum: benchPopupNum, x:50, y:50 }}
          onClose={()=>setBenchPopupNum(null)}
          isBench={true}
        />
      )}

      {/* ── Formation Modal ── */}
      {showFormationModal && (
        <div
          onClick={()=>setShowFormationModal(false)}
          style={{
            position:"fixed", inset:0, zIndex:300,
            background:"rgba(0,0,0,0.6)", backdropFilter:"blur(4px)",
            display:"flex", alignItems:"center", justifyContent:"center",
          }}
        >
          <div
            onClick={e=>e.stopPropagation()}
            style={{
              background:"linear-gradient(160deg,#0f1f14,#142b1a)",
              border:"1px solid rgba(255,255,255,0.12)",
              borderRadius:16, padding:"20px 20px 16px",
              width:"min(320px,92vw)", maxHeight:"80vh", overflowY:"auto",
              boxShadow:"0 16px 48px rgba(0,0,0,0.7)",
            }}
          >
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:18, letterSpacing:3, color:"#e0f0e0", marginBottom:14, textAlign:"center" }}>
              SELECT FORMATION
            </div>
            <div style={{ display:"grid", gap:8 }}>
              {FORMATIONS.map(f=>(
                <button
                  key={f.id}
                  onClick={()=>handleFormationChange(f)}
                  style={{
                    display:"flex", alignItems:"center", justifyContent:"space-between",
                    padding:"10px 14px", borderRadius:10, cursor:"pointer",
                    background: formation.id===f.id ? "rgba(30,107,46,0.55)" : "rgba(255,255,255,0.05)",
                    border: formation.id===f.id ? "1.5px solid #2ecc71" : "1px solid rgba(255,255,255,0.1)",
                    transition:"all 0.15s",
                  }}
                >
                  <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-start", gap:2 }}>
                    <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:16, letterSpacing:2, color:"#e0f0e0" }}>
                      {f.label}
                    </span>
                    <span style={{ fontSize:9, color:"rgba(255,255,255,0.45)", letterSpacing:1 }}>
                      {f.desc}
                    </span>
                  </div>
                  <span style={{
                    background:"rgba(255,255,255,0.1)", color:"rgba(255,255,255,0.7)",
                    fontSize:9, fontWeight:800, padding:"2px 8px", borderRadius:99, letterSpacing:1,
                  }}>
                    {f.sub}
                  </span>
                </button>
              ))}
            </div>
            <div style={{ textAlign:"center", marginTop:12, fontSize:9, color:"rgba(255,255,255,0.25)" }}>
              tap outside to close
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



// ── Club Dashboard ────────────────────────────────────────────────────────────
// ── Club Dashboard Data ───────────────────────────────────────────────────────
const CLUB_DATA = {
  name: "Velvet Kicks FC",
  league: "Sky Bet League One",
  season: "2025/26",
  manager: "Violet Valencia",
  stadium: "Siren's Nest",
  capacity: 35000,
  transferBudget: 25000000,
  weeklyWageBill: 720000,
  squadValue: 485000000,
  matchweek: 20,
  position: 1,
  points: 43,
  played: 20, won: 13, drawn: 4, lost: 3,
  goalsFor: 41, goalsAgainst: 18,
  cleanSheets: 8,
  form: ["W","W","D","W","L"],
  formDetails: [
    { result:"W", opponent:"Bolton W",     score:"3-1", home:true  },
    { result:"W", opponent:"Cardiff City", score:"2-0", home:false },
    { result:"D", opponent:"Luton Town",   score:"1-1", home:true  },
    { result:"W", opponent:"Stockport Co", score:"4-2", home:false },
    { result:"L", opponent:"Wrexham",      score:"0-1", home:true  },
  ],
  topScorers: [
    { name:"Chief", num:2,  goals:14, assists:5 },
    { name:"Katya",       num:3,  goals:9,  assists:7 },
    { name:"Violet",       num:1,  goals:7,  assists:4 },
  ],
  topAssists: [
    { name:"Serena",       num:4,  assists:9, goals:3 },
    { name:"Grace",        num:6,  assists:7, goals:2 },
    { name:"Elena",        num:5,  assists:5, goals:1 },
  ],
};

const LEAGUE_TABLE = [
  { pos:1,  name:"Velvet Kicks FC",  p:20, w:13, d:4, l:3, gf:41, ga:18, gd:23, pts:43, velvet:true },
  { pos:2,  name:"Bolton Wanderers", p:20, w:13, d:3, l:4, gf:38, ga:20, gd:18, pts:42 },
  { pos:3,  name:"Cardiff City",     p:20, w:12, d:4, l:4, gf:35, ga:22, gd:13, pts:40 },
  { pos:4,  name:"Wrexham",          p:20, w:11, d:5, l:4, gf:33, ga:21, gd:12, pts:38 },
  { pos:5,  name:"Stockport County", p:20, w:11, d:4, l:5, gf:30, ga:24, gd:6,  pts:37 },
  { pos:6,  name:"Huddersfield T.",  p:20, w:10, d:5, l:5, gf:29, ga:23, gd:6,  pts:35 },
  { pos:7,  name:"Luton Town",       p:20, w:10, d:4, l:6, gf:31, ga:27, gd:4,  pts:34 },
  { pos:8,  name:"Reading",          p:20, w:9,  d:6, l:5, gf:28, ga:25, gd:3,  pts:33 },
  { pos:9,  name:"Plymouth Argyle",  p:20, w:9,  d:4, l:7, gf:27, ga:26, gd:1,  pts:31 },
  { pos:10, name:"Blackpool",        p:20, w:8,  d:6, l:6, gf:24, ga:24, gd:0,  pts:30 },
  { pos:11, name:"Leyton Orient",    p:20, w:8,  d:5, l:7, gf:26, ga:28, gd:-2, pts:29 },
  { pos:12, name:"Peterborough Utd", p:20, w:7,  d:6, l:7, gf:25, ga:27, gd:-2, pts:27 },
];

const FORM_COLOR = { W:"#27ae60", D:"#f39c12", L:"#e74c3c" };
const FORM_BG    = { W:"rgba(39,174,96,0.12)", D:"rgba(243,156,18,0.12)", L:"rgba(231,76,60,0.12)" };

function fmtMoney(n) {
  if (n >= 1e9) return "£" + (n/1e9).toFixed(2) + "B";
  if (n >= 1e6) return "£" + (n/1e6).toFixed(1) + "M";
  if (n >= 1e3) return "£" + Math.round(n/1e3) + "K";
  return "£" + n;
}

function DashCard({ children, style }) {
  return (
    <div style={{
      background:"#fff", borderRadius:14,
      border:"1.5px solid #e8eef6",
      boxShadow:"0 2px 12px rgba(0,0,0,0.05)",
      padding:"16px", ...style,
    }}>
      {children}
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ fontSize:9, fontWeight:800, color:"#b0bcd4", letterSpacing:2.5, textTransform:"uppercase", marginBottom:10 }}>
      {children}
    </div>
  );
}

function PlayerStatRow({ player, statKey, rank }) {
  const allP = [...STARTING_XI, ...BENCH];
  const p = allP.find(pl=>pl.number===player.num);
  const photo = PLAYER_PHOTOS[player.num];
  const posColor = p?.posColor || "#aaa";
  const size = 38;
  const medals = ["🥇","🥈","🥉"];
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
      <span style={{ width:18, textAlign:"center", fontSize:14 }}>{medals[rank]||rank+1}</span>
      <div style={{
        width:size, height:size, borderRadius:"50%", flexShrink:0,
        border:`2px solid ${posColor}88`, overflow:"hidden", background:`${posColor}22`,
      }}>
        {photo ? (
          <img src={photo} width={size} height={size}
            style={{objectFit:"cover",objectPosition:"top center",width:"100%",height:"100%"}}/>
        ) : (
          <svg viewBox="0 0 38 38" fill="none" width="100%" height="100%">
            <circle cx="19" cy="14" r="7" fill={posColor} opacity="0.6"/>
            <ellipse cx="19" cy="32" rx="12" ry="9" fill={posColor} opacity="0.5"/>
          </svg>
        )}
      </div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:12, fontWeight:800, color:"#1a2e4a", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
          {player.name}
        </div>
        <div style={{ fontSize:10, color:"#8a9abf" }}>
          <span style={{ color:"#e74c3c", fontWeight:700 }}>{player.goals}G</span>
          {"  "}
          <span style={{ color:"#3498db", fontWeight:700 }}>{player.assists}A</span>
        </div>
      </div>
      <div style={{
        background: statKey==="goals" ? "linear-gradient(135deg,#e74c3c,#c0392b)" : "linear-gradient(135deg,#3498db,#2980b9)",
        color:"#fff", fontFamily:"'Bebas Neue',sans-serif",
        fontSize:22, letterSpacing:1,
        width:42, height:42, borderRadius:10,
        display:"flex", alignItems:"center", justifyContent:"center",
        flexShrink:0, boxShadow:"0 2px 8px rgba(0,0,0,0.15)",
      }}>
        {player[statKey]}
      </div>
    </div>
  );
}

function ClubModal({ onClose }) {
  const d = CLUB_DATA;
  const INFO = {
    founded:     "2019",
    nickname:    "The Sirens",
    colors:      "Navy & Silver",
    ground:      "Siren's Nest, Cambridge",
    owner:       "Violet Valencia",
    president:   "Violet Valencia",
    trophies: [
      { icon:"🏆", name:"EFL League Two",    year:"2024/25", detail:"Champions" },
      { icon:"🥇", name:"League Two Playoff", year:"2023/24", detail:"Runner-up" },
    ],
    objectives: [
      { icon:"🎯", text:"Win League One Title", status:"on-track" },
      { icon:"📈", text:"Qualify for Championship", status:"on-track" },
      { icon:"💰", text:"Increase Squad Value 20%", status:"progressing" },
      { icon:"⚽", text:"50+ Goals This Season", status:"progressing" },
    ],
    social: [
      { label:"Followers", value:"142K", icon:"📱" },
      { label:"Fan Rating", value:"9.2", icon:"⭐" },
      { label:"Match Rating", value:"8.7", icon:"📺" },
    ],
  };

  const statusColors = {
    "on-track":    { bg:"rgba(39,174,96,0.12)",  text:"#27ae60",  badge:"✅" },
    "progressing": { bg:"rgba(243,156,18,0.10)",  text:"#e67e22",  badge:"🔄" },
    "at-risk":     { bg:"rgba(231,76,60,0.10)",   text:"#e74c3c",  badge:"⚠️" },
  };

  return (
    <div
      onClick={onClose}
      style={{
        position:"fixed", inset:0, zIndex:400,
        background:"rgba(0,0,0,0.55)", backdropFilter:"blur(5px)",
        display:"flex", alignItems:"center", justifyContent:"center",
        padding:"16px",
      }}
    >
      <div
        onClick={e=>e.stopPropagation()}
        style={{
          background:"#fff",
          borderRadius:20,
          width:"min(420px,100%)",
          maxHeight:"85vh",
          overflow:"hidden",
          display:"flex", flexDirection:"column",
          boxShadow:"0 24px 80px rgba(13,41,82,0.35)",
        }}
      >
        {/* Modal Header */}
        <div style={{
          background:"linear-gradient(135deg,#0d2952 0%,#1a5c9a 100%)",
          padding:"18px 18px 16px",
          display:"flex", alignItems:"center", gap:14, flexShrink:0,
        }}>
          <VelvetLogo size={56}/>
          <div style={{ flex:1 }}>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:22, letterSpacing:3, color:"#fff" }}>
              {d.name}
            </div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.55)", letterSpacing:1.5 }}>
              FOUNDED {INFO.founded} · "{INFO.nickname}"
            </div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.7)", marginTop:4, letterSpacing:0.5 }}>
              🎨 {INFO.colors}
            </div>
          </div>
          <button onClick={onClose} style={{
            width:32, height:32, borderRadius:"50%",
            background:"rgba(255,255,255,0.15)", border:"none",
            color:"#fff", fontSize:16, cursor:"pointer",
            display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0,
          }}>✕</button>
        </div>

        {/* Social stats strip */}
        <div style={{
          background:"linear-gradient(90deg,#0d2952,#1a5c9a)",
          padding:"8px 18px",
          display:"flex", justifyContent:"space-around",
        }}>
          {INFO.social.map(s=>(
            <div key={s.label} style={{ textAlign:"center" }}>
              <div style={{ fontSize:16, marginBottom:1 }}>{s.icon}</div>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:15, color:"#fff", letterSpacing:1 }}>{s.value}</div>
              <div style={{ fontSize:8, color:"rgba(255,255,255,0.45)", letterSpacing:1, textTransform:"uppercase" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Scrollable body */}
        <div style={{ overflowY:"auto", padding:"16px 18px 20px" }}>

          {/* Club Info */}
          <div style={{ marginBottom:16 }}>
            <div style={{ fontSize:9, fontWeight:800, color:"#b0bcd4", letterSpacing:2.5, textTransform:"uppercase", marginBottom:10 }}>
              Club Info
            </div>
            {[
              { label:"Ground",    value:INFO.ground },
              { label:"Manager / Owner", value:d.manager },
              { label:"President", value:INFO.president },
              { label:"League",    value:d.league },
              { label:"Season",    value:d.season },
            ].map(item=>(
              <div key={item.label} style={{
                display:"flex", justifyContent:"space-between", alignItems:"center",
                padding:"7px 10px", borderRadius:8,
                background:"#f8faff", marginBottom:4,
              }}>
                <span style={{ fontSize:11, color:"#8a9abf", fontWeight:600 }}>{item.label}</span>
                <span style={{ fontSize:11, fontWeight:800, color:"#1a2e4a" }}>{item.value}</span>
              </div>
            ))}
          </div>

          {/* Trophy Cabinet */}
          <div style={{ marginBottom:16 }}>
            <div style={{ fontSize:9, fontWeight:800, color:"#b0bcd4", letterSpacing:2.5, textTransform:"uppercase", marginBottom:10 }}>
              Trophy Cabinet
            </div>
            {INFO.trophies.map((t,i)=>(
              <div key={i} style={{
                display:"flex", alignItems:"center", gap:12,
                padding:"10px 12px", borderRadius:10,
                background:"linear-gradient(135deg,rgba(241,196,15,0.08),rgba(241,196,15,0.04))",
                border:"1px solid rgba(241,196,15,0.25)",
                marginBottom:6,
              }}>
                <span style={{ fontSize:22 }}>{t.icon}</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:12, fontWeight:900, color:"#1a2e4a" }}>{t.name}</div>
                  <div style={{ fontSize:10, color:"#8a9abf" }}>{t.detail}</div>
                </div>
                <div style={{
                  background:"rgba(241,196,15,0.2)", color:"#b7950b",
                  fontSize:10, fontWeight:800, padding:"2px 8px", borderRadius:99,
                }}>{t.year}</div>
              </div>
            ))}
          </div>

          {/* Season Objectives */}
          <div style={{ marginBottom:4 }}>
            <div style={{ fontSize:9, fontWeight:800, color:"#b0bcd4", letterSpacing:2.5, textTransform:"uppercase", marginBottom:10 }}>
              Season Objectives
            </div>
            {INFO.objectives.map((obj,i)=>{
              const s = statusColors[obj.status];
              return (
                <div key={i} style={{
                  display:"flex", alignItems:"center", gap:10,
                  padding:"9px 12px", borderRadius:10,
                  background:s.bg, marginBottom:6,
                }}>
                  <span style={{ fontSize:18 }}>{obj.icon}</span>
                  <span style={{ flex:1, fontSize:12, fontWeight:700, color:"#1a2e4a" }}>{obj.text}</span>
                  <span style={{ fontSize:14 }}>{s.badge}</span>
                </div>
              );
            })}
          </div>

        </div>

        {/* Footer */}
        <div style={{
          padding:"10px 18px", borderTop:"1px solid #e8eef6",
          textAlign:"center", fontSize:9, color:"#b0bcd4", letterSpacing:1, flexShrink:0,
        }}>
          TAP OUTSIDE TO CLOSE
        </div>
      </div>
    </div>
  );
}

function ClubDashboard({ onBack, ctx }) {
  const d = ctx ? ctx.save.clubData : CLUB_DATA;
  const gd = d.goalsFor - d.goalsAgainst;
  const winPct = Math.round((d.won/d.played)*100);
  const [showClubModal, setShowClubModal] = useState(false);

  return (
    <div style={{ minHeight:"100vh", width:"100%", maxWidth:"100vw", background:"linear-gradient(160deg,#f0f4ff 0%,#e8f0fa 100%)", display:"flex", flexDirection:"column" }}>

      {/* ── Header ── */}
      <div style={{
        background:"linear-gradient(135deg,#0d2952 0%,#1a5c9a 100%)",
        padding:"14px 16px 14px", flexShrink:0,
        boxShadow:"0 4px 24px rgba(13,41,82,0.35)",
      }}>
        {/* Top row */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <button onClick={onBack} style={{
              padding:"5px 12px", border:"1px solid rgba(255,255,255,0.3)",
              borderRadius:8, background:"transparent", color:"rgba(255,255,255,0.8)",
              fontSize:12, fontWeight:600, cursor:"pointer",
            }}>← Back</button>
            {/* Clickable club identity → opens ClubModal */}
            <div
              onClick={()=>setShowClubModal(true)}
              style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer",
                padding:"4px 10px 4px 4px", borderRadius:12,
                background:"rgba(255,255,255,0.07)",
                border:"1px solid rgba(255,255,255,0.15)",
                transition:"background 0.15s",
              }}
            >
              <VelvetLogo size={36}/>
              <div>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:19, letterSpacing:3, color:"#fff", lineHeight:1 }}>
                  {d.name}
                </div>
                <div style={{ fontSize:8.5, color:"rgba(255,255,255,0.55)", letterSpacing:1.5, textTransform:"uppercase" }}>
                  {d.league} · {d.season} · <span style={{ color:"rgba(255,255,255,0.7)" }}>ℹ️ Info</span>
                </div>
              </div>
            </div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:9, color:"rgba(255,255,255,0.45)", letterSpacing:1, textTransform:"uppercase" }}>Head Coach</div>
            <div style={{ fontSize:13, fontWeight:800, color:"#fff" }}>{d.manager}</div>
          </div>
        </div>

        {/* Stat pills */}
        <div style={{ display:"flex", gap:6 }}>
          {[
            { label:"League One", value:`#${d.position}`, accent:"#f1c40f", icon:"🏆" },
            { label:`GW ${d.matchweek}`,  value:d.points + " pts", accent:"#3498db", icon:"📅" },
            { label:"W/D/L",   value:`${d.won}/${d.drawn}/${d.lost}`, accent:"#27ae60", icon:"📊" },
            { label:"Goals",   value:`${d.goalsFor}–${d.goalsAgainst}`, accent:"#e74c3c", icon:"⚽" },
            { label:"CS",      value:d.cleanSheets, accent:"#9b59b6", icon:"🧤" },
          ].map(item=>(
            <div key={item.label} style={{
              flex:1, background:"rgba(255,255,255,0.10)", borderRadius:10,
              padding:"7px 8px", textAlign:"center",
              border:"1px solid rgba(255,255,255,0.12)",
            }}>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:16, color:item.accent, letterSpacing:0.5, lineHeight:1 }}>
                {item.value}
              </div>
              <div style={{ fontSize:7.5, color:"rgba(255,255,255,0.45)", letterSpacing:0.8, marginTop:2, textTransform:"uppercase" }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scrollable body ── */}
      <div style={{ flex:1, overflowY:"auto", padding:"14px 14px 24px" }}>

        {/* Row 1: Form + Win% */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:10 }}>

          {/* Recent Form */}
          <DashCard>
            <SectionLabel>Recent Form</SectionLabel>
            <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
              {d.formDetails.map((f,i)=>(
                <div key={i} style={{
                  display:"flex", alignItems:"center", gap:8,
                  padding:"5px 8px", borderRadius:8,
                  background:FORM_BG[f.result],
                }}>
                  <div style={{
                    width:22, height:22, borderRadius:6,
                    background:FORM_COLOR[f.result], color:"#fff",
                    fontWeight:900, fontSize:12,
                    display:"flex", alignItems:"center", justifyContent:"center",
                    flexShrink:0,
                  }}>{f.result}</div>
                  <div style={{ flex:1, fontSize:10, fontWeight:600, color:"#1a2e4a", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                    {f.home ? "vs" : "@"} {f.opponent}
                  </div>
                  <div style={{ fontSize:11, fontWeight:900, color:FORM_COLOR[f.result] }}>
                    {f.score}
                  </div>
                </div>
              ))}
            </div>
          </DashCard>

          {/* Win % + Clean sheets */}
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            <DashCard style={{ textAlign:"center", flex:"none" }}>
              <SectionLabel>Win Rate</SectionLabel>
              <div style={{ position:"relative", display:"inline-flex", alignItems:"center", justifyContent:"center" }}>
                <svg width={80} height={80} viewBox="0 0 80 80">
                  <circle cx={40} cy={40} r={32} fill="none" stroke="#e8eef6" strokeWidth={8}/>
                  <circle cx={40} cy={40} r={32} fill="none"
                    stroke="url(#winGrad)" strokeWidth={8}
                    strokeDasharray={`${2*Math.PI*32*winPct/100} ${2*Math.PI*32*(1-winPct/100)}`}
                    strokeLinecap="round" transform="rotate(-90 40 40)"
                  />
                  <defs>
                    <linearGradient id="winGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#27ae60"/>
                      <stop offset="100%" stopColor="#1abc9c"/>
                    </linearGradient>
                  </defs>
                  <text x={40} y={44} textAnchor="middle"
                    style={{ fontSize:18, fontWeight:900, fill:"#1a2e4a", fontFamily:"Bebas Neue" }}>
                    {winPct}%
                  </text>
                </svg>
              </div>
              <div style={{ fontSize:10, color:"#8a9abf", marginTop:4 }}>{d.won} wins in {d.played} games</div>
            </DashCard>
            <DashCard style={{ textAlign:"center", flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
              <SectionLabel>Clean Sheets</SectionLabel>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:44, color:"#9b59b6", lineHeight:1, letterSpacing:2 }}>
                {d.cleanSheets}
              </div>
              <div style={{ fontSize:10, color:"#8a9abf" }}>in {d.played} matches</div>
            </DashCard>
          </div>
        </div>

        {/* Row 2: Stadium + Finance */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:10 }}>
          <DashCard>
            <SectionLabel>🏟️ Stadium</SectionLabel>
            <div style={{ fontSize:15, fontWeight:900, color:"#1a2e4a", marginBottom:6 }}>{d.stadium}</div>
            <div style={{ display:"flex", alignItems:"baseline", gap:4, marginBottom:4 }}>
              <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:28, color:"#1a5c9a", letterSpacing:1 }}>
                {(d.capacity/1000).toFixed(0)}K
              </span>
              <span style={{ fontSize:11, color:"#8a9abf" }}>capacity</span>
            </div>
            <div style={{ height:4, background:"#e8eef6", borderRadius:99, overflow:"hidden" }}>
              <div style={{ width:"82%", height:"100%", background:"linear-gradient(90deg,#1a5c9a,#3498db)", borderRadius:99 }}/>
            </div>
            <div style={{ fontSize:9, color:"#b0bcd4", marginTop:4 }}>Avg attendance: 28,700</div>
          </DashCard>

          <DashCard>
            <SectionLabel>💰 Finances</SectionLabel>
            <div style={{ marginBottom:8 }}>
              <div style={{ fontSize:9, color:"#b0bcd4", letterSpacing:1, textTransform:"uppercase", marginBottom:2 }}>Transfer Budget</div>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:22, color:"#27ae60", letterSpacing:1 }}>
                {fmtMoney(d.transferBudget)}
              </div>
            </div>
            <div style={{ height:1, background:"#f0f4ff", marginBottom:8 }}/>
            <div style={{ display:"flex", justifyContent:"space-between" }}>
              <div>
                <div style={{ fontSize:9, color:"#b0bcd4", letterSpacing:1, textTransform:"uppercase", marginBottom:2 }}>Wage Bill</div>
                <div style={{ fontSize:13, fontWeight:800, color:"#1a2e4a" }}>{fmtMoney(d.weeklyWageBill)}<span style={{ fontSize:9, color:"#8a9abf", fontWeight:500 }}>/wk</span></div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:9, color:"#b0bcd4", letterSpacing:1, textTransform:"uppercase", marginBottom:2 }}>Squad Value</div>
                <div style={{ fontSize:13, fontWeight:800, color:"#1a2e4a" }}>{fmtMoney(d.squadValue)}</div>
              </div>
            </div>
          </DashCard>
        </div>

        {/* Row 3: Top Scorers + Assists */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:10 }}>
          <DashCard>
            <SectionLabel>⚽ Top Scorers</SectionLabel>
            {d.topScorers.map((p,i)=>(
              <PlayerStatRow key={p.num} player={p} statKey="goals" rank={i}/>
            ))}
          </DashCard>
          <DashCard>
            <SectionLabel>🎯 Top Assists</SectionLabel>
            {d.topAssists.map((p,i)=>(
              <PlayerStatRow key={p.num} player={p} statKey="assists" rank={i}/>
            ))}
          </DashCard>
        </div>

        {/* Row 4: League Table */}
        <DashCard>
          <SectionLabel>📊 League One — Matchweek {d.matchweek}</SectionLabel>
          {/* Header */}
          <div style={{ display:"grid", gridTemplateColumns:"22px 1fr 26px 52px 30px 30px", gap:4, padding:"4px 6px 6px", borderBottom:"1.5px solid #e8eef6" }}>
            {["#","Club","P","W/D/L","GD","Pts"].map(h=>(
              <div key={h} style={{ fontSize:8.5, fontWeight:800, color:"#b0bcd4", letterSpacing:1, textAlign:h==="#"||h==="Club"?"left":"center" }}>{h}</div>
            ))}
          </div>
          {(ctx ? ctx.save.leagueTable : LEAGUE_TABLE).map(row=>(
            <div key={row.pos} style={{
              display:"grid", gridTemplateColumns:"22px 1fr 26px 52px 30px 30px", gap:4,
              padding:"5px 6px",
              background: row.velvet ? "linear-gradient(135deg,rgba(26,92,154,0.08),rgba(26,92,154,0.04))" : "transparent",
              borderRadius: row.velvet ? 8 : 0,
              borderLeft: row.velvet ? "3px solid #1a5c9a" : row.pos<=2 ? "3px solid #27ae60" : row.pos<=6 ? "3px solid #f39c12" : "3px solid transparent",
              marginBottom:1,
            }}>
              <div style={{ fontSize:11, fontWeight:700, color:row.pos<=2?"#27ae60":row.pos<=6?"#f39c12":"#8a9abf", alignSelf:"center" }}>
                {row.pos}
              </div>
              <div style={{ fontSize:11, fontWeight:row.velvet?900:600, color:row.velvet?"#1a3a6a":"#1a2e4a", alignSelf:"center", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                {row.velvet?"🔵 ":""}{row.name}
              </div>
              <div style={{ fontSize:11, color:"#8a9abf", textAlign:"center", alignSelf:"center" }}>{row.p}</div>
              <div style={{ fontSize:10, color:"#8a9abf", textAlign:"center", alignSelf:"center" }}>{row.w}/{row.d}/{row.l}</div>
              <div style={{ fontSize:11, fontWeight:700, color:row.gd>0?"#27ae60":row.gd<0?"#e74c3c":"#8a9abf", textAlign:"center", alignSelf:"center" }}>
                {row.gd>0?"+":""}{row.gd}
              </div>
              <div style={{ fontSize:12, fontWeight:900, color:row.velvet?"#1a5c9a":"#1a2e4a", textAlign:"center", alignSelf:"center" }}>
                {row.pts}
              </div>
            </div>
          ))}
          {/* Legend */}
          <div style={{ padding:"8px 6px 0", borderTop:"1px solid #e8eef6", marginTop:4, display:"flex", gap:14, flexWrap:"wrap" }}>
            {[
              { color:"#27ae60", label:"Auto Promotion (Top 2)" },
              { color:"#f39c12", label:"Playoffs (3–6)" },
            ].map(item=>(
              <div key={item.label} style={{ display:"flex", alignItems:"center", gap:5, fontSize:9, color:"#b0bcd4" }}>
                <div style={{ width:10, height:10, borderRadius:2, background:item.color }}/>
                {item.label}
              </div>
            ))}
          </div>
        </DashCard>

        <div style={{ height:16 }}/>
      </div>

      {/* Club Info Modal */}
      {showClubModal && <ClubModal onClose={()=>setShowClubModal(false)}/>}
    </div>
  );
}


function SquadRoster({ onBack, ctx }) {
  const [selected, setSelected] = useState(null);
  const [tab, setTab] = useState("xi");
  const squad = ctx ? ctx.save.squad : [...STARTING_XI, ...BENCH];
  const xi    = squad.filter(p => p.number <= 11);
  const bench = squad.filter(p => p.number > 11);
  const PAD = "clamp(12px, 4vw, 28px)";

  const legend = (
    <div style={{ display:"flex", gap:10, marginBottom:14, flexWrap:"wrap", alignItems:"center" }}>
      {[["GK","#8e44ad"],["DEF","#27ae60"],["MID","#f39c12"],["ATT","#e74c3c"]].map(([l,c])=>(
        <div key={l} style={{ display:"flex", alignItems:"center", gap:5, fontSize:11, color:"#7a8a9e" }}>
          <div style={{ width:9, height:9, borderRadius:2, background:c, flexShrink:0 }}/>{l}
        </div>
      ))}
      <div style={{ marginLeft:"auto", fontSize:11, color:"#aab5c8" }}>Tap card for full stats</div>
    </div>
  );

  return (
    /* 100dvh = exact viewport height on mobile browsers (no address bar overflow) */
    <div style={{ ...S.homeWrap, height:"100dvh", minHeight:"unset", overflow:"hidden" }}>
      {/* Header */}
      <header style={S.header}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <button onClick={onBack} style={S.backBtn}>← Back</button>
          <VelvetLogo size={32}/>
          <div>
            <div style={S.headerTitle}>SQUAD ROSTER</div>
            <div style={S.headerSub}>Velvet Kicks FC — Season 2025/26</div>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:8, flexShrink:0 }}>
          <div style={S.liveBadge}>● LIVE</div>
          <div style={{ ...S.seasonTag, background:"#f0e8fa", color:"#7a3a9a", border:"1px solid #d8c8f0", fontSize:10 }}>
            4-3-3
          </div>
        </div>
      </header>

      {/* Tabs — responsive horizontal padding */}
      <div style={{ display:"flex", gap:0, padding:`12px ${PAD} 0`, borderBottom:"1px solid #dde6f6", flexShrink:0 }}>
        {[["xi","Starting XI (11)"],["bench","Super Subs (11)"]].map(([id,label])=>(
          <button key={id} onClick={()=>setTab(id)} style={{
            padding:"8px clamp(10px,3vw,20px)", border:"none", background:"transparent", cursor:"pointer",
            fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:13,
            color: tab===id ? "#7a3a9a" : "#8a9abf",
            borderBottom: tab===id ? "2px solid #7a3a9a" : "2px solid transparent",
            transition:"all 0.15s", whiteSpace:"nowrap",
          }}>{label}</button>
        ))}
      </div>

      {/* Scrollable grid area — flex:1 + overflowY:auto confines scrolling here */}
      {tab === "xi" && (
        <div style={{ flex:1, overflowY:"auto", padding:`14px ${PAD}`, boxSizing:"border-box" }}>
          {legend}
          {/* min(160px,45%) ensures 2 cols even on 360px screens */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(160px,45%),1fr))", gap:12 }}>
            {xi.map(p => <PlayerSmallCard key={p.number} p={p} onSelect={setSelected}/>)}
          </div>
        </div>
      )}
      {tab === "bench" && (
        <div style={{ flex:1, overflowY:"auto", padding:`14px ${PAD}`, boxSizing:"border-box" }}>
          {legend}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(160px,45%),1fr))", gap:12 }}>
            {bench.map(p => <PlayerSmallCard key={p.number} p={p} onSelect={setSelected} isBench={true}/>)}
          </div>
        </div>
      )}

      {selected && <PlayerCard p={selected} onClose={()=>setSelected(null)}/>}
    </div>
  );
}


// ── Staff Data ────────────────────────────────────────────────────────────────
const STAFF_PHOTOS = {
  evelyn   : "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Staf%20Velvet%20Kicks/Evelyn-chevalier.webp",
  samus    : "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Staf%20Velvet%20Kicks/Samu-aran.webp",
  fuhua    : "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Staf%20Velvet%20Kicks/Fu-Hua.webp",
  raven    : "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Staf%20Velvet%20Kicks/raven-natasha.jpg",
  bayonetta: "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Staf%20Velvet%20Kicks/Bayonneta.jpg",
  ada      : "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Staf%20Velvet%20Kicks/Ada-wong.webp",
  mercy    : "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Staf%20Velvet%20Kicks/Mercy.webp",
  lara     : "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Staf%20Velvet%20Kicks/Lara%20croft.jpg",
  jingliu  : "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Staf%20Velvet%20Kicks/Jingliu.webp",
  mai      : "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Staf%20Velvet%20Kicks/Mai-shiranui.jpg",
};

const STAFF_DATA = [
  {
    id: "evelyn", name: "EVELYN CHEVALIER", role: "Asisten Coach",
    age: "28", nationality: "French", flag: "🇫🇷",
    accentColor: "#4A9EFF",
    quote: "There's no such thing as a perfect plan. Only a perfect execution.",
    philosophy: "Details are everything. One small gap can destroy it all.",
    attributes: { "Tactical IQ":91, "Leadership":89, "Komunikasi":93, "Detail Orientasi":96, "Man Management":92 },
    specialization: { "Motivasi":91, "Adaptasi Cepat":94, "Pressing":86, "Lapangan Terbuka":90, "Eksekusi Rencana":95 },
    favoritePlayers: [4, 12, 15, 9, 13],
  },
  {
    id: "samus", name: "SAMUS ARAN", role: "Fitness Coach",
    age: "31*", nationality: "Human / Federation Citizen", flag: "🌌",
    accentColor: "#F97316",
    quote: "Your body is your weapon. If you don't take care of it, you've already lost before the whistle blows.",
    philosophy: "Physical condition isn't preparation — it's the foundation of everything.",
    attributes: { "Kondisi Fisik":97, "Program Latihan":94, "Pemulihan":88, "Ketahanan Mental":96, "Disiplin":98 },
    specialization: { "Injury Prevention":93, "Nutrition Knowledge":86, "Load Management":92, "Sprint Recovery":91 },
    favoritePlayers: [8, 5, 10, 19, 2],
  },
  {
    id: "fuhua", name: "FU HUA", role: "GK Coach",
    age: "25*", nationality: "Chinese / Shenzhou", flag: "🇨🇳",
    accentColor: "#FFD700",
    quote: "A good goalkeeper doesn't react. A good goalkeeper already knows.",
    philosophy: "Anticipation is everything. Reading the game before it happens is the highest art of a goalkeeper.",
    attributes: { "Analisis Teknis":96, "Teknik Kiper":92, "Komunikasi":80, "Detail Orientasi":97, "Pengalaman":99 },
    specialization: { "Shot Stopping Analysis":95, "Distribution Coaching":88, "Positioning Theory":97, "Reflexes Training":94 },
    favoritePlayers: [11, 20, 9, 10, 12],
  },
  {
    id: "raven", name: "RAVEN / NATASHA", role: "Defensive Coach",
    age: "~28", nationality: "Romanian", flag: "🇷🇴",
    accentColor: "#22C55E",
    quote: "The best defense isn't a wall. The best defense is making sure they never get there.",
    philosophy: "Pressing and organization are one thing — they cannot be separated.",
    attributes: { "Organisasi Pertahanan":93, "Pressing":91, "Membaca Permainan":95, "Disiplin Taktis":94, "Pengalaman Lapangan":97 },
    specialization: { "High Line Management":88, "Aerial Organization":90, "Counter Press Timing":94, "Transition Defense":96 },
    favoritePlayers: [10, 9, 7, 5, 16],
  },
  {
    id: "bayonetta", name: "BAYONETTA", role: "Attacking Coach",
    age: "32*", nationality: "Umbran / British", flag: "🇬🇧",
    accentColor: "#C084FC",
    quote: "Being boring is a sin. If you don't make the crowd stand up, you haven't really played.",
    philosophy: "Football is art. Winning with style is always better than just winning.",
    attributes: { "Kreativitas Serangan":96, "Finishing":94, "Flair":99, "Kepercayaan Diri":98, "Improvisasi":97 },
    specialization: { "Movement Coaching":95, "Combination Play":93, "Width & Depth":91, "Transition Attack":96 },
    favoritePlayers: [2, 17, 21, 22, 3],
  },
  {
    id: "ada", name: "ADA WONG", role: "Staff Analyst",
    age: "31*", nationality: "Chinese-American", flag: "🇺🇸",
    accentColor: "#EF4444",
    quote: "The best opponent is the one who thinks they already know you.",
    philosophy: "Information is power. The one who knows more always wins.",
    attributes: { "Analisis Lawan":97, "Intelijen":98, "Detail Orientasi":95, "Adaptasi":94, "Kerahasiaan":99 },
    specialization: { "Set Piece Analysis":91, "Video Analysis":96, "Opponent Weakness ID":98, "Real Time Adaptation":95 },
    favoritePlayers: [3, 4, 6, 10, 14],
  },
  {
    id: "mercy", name: "MERCY", role: "Team Doctor",
    age: "27*", nationality: "Swiss", flag: "🇨🇭",
    accentColor: "#38BDF8",
    quote: "No victory is worth it if your players can't stand afterwards.",
    philosophy: "Health isn't a second priority — health is the prerequisite for everything.",
    attributes: { "Diagnosis":95, "Penanganan Cedera":97, "Pemulihan":94, "Kondisi Mental":92, "Dedikasi":98 },
    specialization: { "Surgery":93, "Sports Medicine":96, "Psychological Support":91, "Return to Play Protocol":95 },
    favoritePlayers: [1, 22, 19, 14, 21],
  },
  {
    id: "lara", name: "LARA CROFT", role: "Chief Scout",
    age: "22*", nationality: "British", flag: "🇬🇧",
    accentColor: "#A78BFA",
    quote: "Real talent doesn't wait in places everyone already knows. You have to go find it.",
    philosophy: "The best players aren't necessarily the most famous — they're the ones yet to be discovered.",
    attributes: { "Observasi Lapangan":97, "Networking":89, "Membaca Potensi":95, "Adaptasi":96, "Pengalaman":93 },
    specialization: { "Talent Identification":95, "Opposition Scouting":92, "Field Assessment":97, "Risk Evaluation":91 },
    favoritePlayers: [19, 17, 22, 7, 18],
  },
  {
    id: "jingliu", name: "JINGLIU", role: "Mental Coach",
    age: "29*", nationality: "Xianzhou Cangcheng", flag: "⚔️",
    accentColor: "#818CF8",
    quote: "You don't need to be perfect. You just need to not break first.",
    philosophy: "Mental strength isn't about having no fear — it's about still standing despite it.",
    attributes: { "Empati":88, "Membaca Psikologi":96, "Ketenangan":97, "Pengalaman Trauma":99, "Wibawa":95 },
    specialization: { "Crisis Management":96, "Performance Psychology":93, "Resilience Building":97, "Focus Training":94 },
    favoritePlayers: [21, 2, 6, 10, 19],
  },
  {
    id: "mai", name: "MAI SHIRANUI", role: "Media Officer / PR",
    age: "26*", nationality: "Japanese", flag: "🇯🇵",
    accentColor: "#FB7185",
    quote: "Anyone can win. But not everyone can make the world care.",
    philosophy: "Image is power. Velvet Kicks isn't just a team — it's a brand.",
    attributes: { "Karisma":99, "Public Presence":97, "Komunikasi":91, "Adaptasi Media":89, "Networking":93 },
    specialization: { "Press Conference":92, "Social Media":95, "Brand Management":90, "Crisis PR":86 },
    favoritePlayers: [2, 1, 17, 3, 22],
  },
];

// ── Manager Profile ─────────────────────────────────────────────────────────
const MP_LINE_COLOR = { GK:"#FFD700", DEF:"#4A9EFF", MID:"#B06EFF", FWD:"#FF4E6A" };
const MP_POS_LINE   = { GK:"GK", CB:"DEF", RB:"DEF", LB:"DEF", CDM:"DEF", CM:"MID", CAM:"MID", LM:"MID", RM:"MID", LW:"FWD", RW:"FWD", ST:"FWD", CF:"FWD" };
function mpGetPosLineColor(pos) { return MP_LINE_COLOR[MP_POS_LINE[pos] || "MID"] || "#aaa"; }

const MANAGER_DATA = {
  name: "VIOLET VALENCIA",
  title: "Head Manager",
  club: "Velvet Kicks FC",
  dob: "Berlin, 7 January 2000",
  nationality: "🇩🇪 German",
  tacticalStyle: "Possession Game",
  founder: "Founder · Velvet Kicks FC",
  careerStart: "2025",
  season: "2025/26",
  license: "UEFA Pro License",
  clubOrigin: "Built from the ground up in Cambridge, England",
  politicalPower: "International Influence",
  clubValuation: "£25M",
  boardConfidence: "100%",
  stadium: "Siren's Nest",
  stadiumLocation: "Cambridge, England",
  philosophy: "Fluid, high-press football built on trust and calculated chaos. Valencia demands total commitment -- every player must be tactically literate and emotionally resilient. She builds squads, not lineups.",
  preferredFormation: "4-3-3",
  attributes: { "Tactical IQ": 96, "Leadership": 91, "Player Dev.": 88, "Mind Games": 94, "Authority": 98 },
  trustedCoreNums: [4, 1, 10, 11, 2],
  tacticalStyles: {
    "Possession Game": 90, "Long Ball": 59, "Long Ball Counter": 59,
    "Quick Counter": 90, "Out Wide": 59, "Gegenpressing": 59,
    "Wing Play": 90, "Direct Play": 90,
  },
  traits: ["High Press", "Positional Fluidity", "Youth Trust", "Data-Driven"],
  quote: "The pitch is a canvas. I don't pick players -- I compose movements.",
};

const MP_PLAYER_EXTENDED = {
  4:  { personality: "Calm Visionary" },
  1:  { personality: "Gentle Ghost" },
  10: { personality: "Stoic Enforcer" },
  11: { personality: "Cold & Calculated" },
  2:  { personality: "Manipulative Predator" },
};

const TC_PHOTOS = [
  PLAYER_PHOTOS[4],
  PLAYER_PHOTOS[1],
  PLAYER_PHOTOS[10],
  PLAYER_PHOTOS[11],
  PLAYER_PHOTOS[2],
];

// ── Staff Card ────────────────────────────────────────────────────────────────
function StaffCard({ s, onSelect }) {
  const top3 = Object.entries(s.attributes).sort((a,b) => b[1]-a[1]).slice(0,3);
  const photo = STAFF_PHOTOS[s.id];
  return (
    <div onClick={() => onSelect(s)}
      style={{
        display:"flex", alignItems:"stretch", borderRadius:16, overflow:"hidden",
        background:"linear-gradient(160deg,rgba(28,30,38,0.99),rgba(14,16,24,1))",
        border:`1px solid ${s.accentColor}28`,
        boxShadow:`0 0 0 1px ${s.accentColor}15, 0 8px 28px rgba(0,0,0,0.7)`,
        cursor:"pointer", transition:"all 0.18s",
        minHeight:110,
      }}
      onMouseEnter={e => { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow=`0 0 0 1px ${s.accentColor}40, 0 12px 36px rgba(0,0,0,0.8), 0 0 20px ${s.accentColor}18`; }}
      onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow=`0 0 0 1px ${s.accentColor}15, 0 8px 28px rgba(0,0,0,0.7)`; }}
    >
      {/* Photo — skewed left panel */}
      <div style={{
        width:88, flexShrink:0, position:"relative", overflow:"hidden",
        clipPath:"polygon(0 0, 88% 0, 100% 100%, 0 100%)",
        background:`linear-gradient(160deg,${s.accentColor}22,rgba(8,10,18,0.95))`,
      }}>
        {photo
          ? <img src={photo} alt={s.name} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center top" }}/>
          : <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <svg viewBox="0 0 88 110" fill="none" width="88" height="110">
                <circle cx="44" cy="38" r="22" fill={s.accentColor} opacity="0.18"/>
                <ellipse cx="44" cy="95" rx="30" ry="22" fill={s.accentColor} opacity="0.12"/>
                <circle cx="44" cy="38" r="16" fill={s.accentColor} opacity="0.22"/>
              </svg>
            </div>
        }
        {/* Accent strip bottom */}
        <div style={{ position:"absolute", bottom:0, left:0, right:0, height:3, background:`linear-gradient(90deg,${s.accentColor},${s.accentColor}44)` }}/>
      </div>

      {/* Info — right panel */}
      <div style={{ flex:1, padding:"11px 13px 10px", display:"flex", flexDirection:"column", justifyContent:"space-between", minWidth:0 }}>
        {/* Name + role */}
        <div>
          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:13, fontWeight:900, letterSpacing:1.5, color:"#f1f5f9", textTransform:"uppercase", lineHeight:1.1, marginBottom:3 }}>
            {s.name}
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            <span style={{ background:`${s.accentColor}22`, border:`1px solid ${s.accentColor}50`, borderRadius:4, padding:"1px 7px", fontSize:8, fontWeight:900, color:s.accentColor, letterSpacing:1, textTransform:"uppercase" }}>
              {s.role}
            </span>
            <span style={{ fontSize:9, color:"#374151" }}>{s.flag} {s.age}</span>
          </div>
        </div>

        {/* Top 3 attributes */}
        <div style={{ marginTop:8 }}>
          <div style={{ fontSize:7, fontWeight:900, letterSpacing:2.5, color:"#374151", textTransform:"uppercase", marginBottom:5 }}>Attributes</div>
          {top3.map(([label, val]) => (
            <div key={label} style={{ display:"flex", alignItems:"center", gap:6, marginBottom:3 }}>
              <span style={{ fontSize:9, color:"#6b7280", flex:1, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{label}</span>
              <div style={{ width:48, height:3, borderRadius:99, background:"rgba(255,255,255,0.06)", overflow:"hidden" }}>
                <div style={{ width:`${val}%`, height:"100%", borderRadius:99, background:`linear-gradient(90deg,${s.accentColor}88,${s.accentColor})` }}/>
              </div>
              <span style={{ fontSize:9, fontWeight:900, color:val>=96?"#4ade80":val>=90?"#60a5fa":s.accentColor, minWidth:18, textAlign:"right" }}>{val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Staff Detail Sheet ────────────────────────────────────────────────────────
function StaffSheet({ s, onClose }) {
  const photo = STAFF_PHOTOS[s.id];
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.85)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center", padding:"16px" }}
      onClick={onClose}>
      <div style={{ width:"100%", maxWidth:480, maxHeight:"min(92dvh, 800px)", minHeight:300, background:"linear-gradient(180deg,#0f1117 0%,#13151d 60%,#0d0f14 100%)", borderRadius:20, overflow:"hidden", display:"flex", flexDirection:"column", boxShadow:`0 0 80px ${s.accentColor}33, 0 24px 80px rgba(0,0,0,0.9)`, border:`1px solid ${s.accentColor}22` }}
        onClick={e => e.stopPropagation()}>

        {/* Accent top bar */}
        <div style={{ height:3, background:`linear-gradient(90deg,transparent,${s.accentColor},${s.accentColor}88,transparent)`, flexShrink:0 }}/>

        {/* Close button top-right */}
        <div style={{ display:"flex", justifyContent:"flex-end", padding:"10px 14px 0", flexShrink:0 }}>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,0.06)", border:`1px solid rgba(255,255,255,0.1)`, borderRadius:8, color:"#6b7280", fontSize:12, fontWeight:700, letterSpacing:1.5, padding:"5px 12px", cursor:"pointer", fontFamily:"'Barlow Condensed',sans-serif" }}>
            ✕ CLOSE
          </button>
        </div>

        {/* Scrollable content */}
        <div style={{ overflowY:"auto", flex:1, paddingBottom:24 }}>

          {/* ── Hero: large photo centered ── */}
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", padding:"16px 20px 20px" }}>
            {/* Photo */}
            <div style={{ width:140, height:210, borderRadius:16, overflow:"hidden", border:`2px solid ${s.accentColor}55`, background:`linear-gradient(160deg,${s.accentColor}18,rgba(8,10,18,0.95))`, boxShadow:`0 0 40px ${s.accentColor}44, 0 8px 32px rgba(0,0,0,0.6)`, marginBottom:16, flexShrink:0 }}>
              {photo
                ? <img src={photo} alt={s.name} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center top" }}/>
                : <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:48 }}>👤</div>
              }
            </div>

            {/* Name & role */}
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:26, fontWeight:900, letterSpacing:3, color:"#f1f5f9", textTransform:"uppercase", lineHeight:1.1, textAlign:"center", textShadow:`0 0 20px ${s.accentColor}66` }}>{s.name}</div>
            <div style={{ fontSize:10, fontWeight:900, color:s.accentColor, letterSpacing:3, textTransform:"uppercase", marginTop:6, textAlign:"center" }}>{s.role}</div>

            {/* Nationality & age chips */}
            <div style={{ display:"flex", gap:8, marginTop:10 }}>
              <span style={{ fontSize:10, color:"#9ca3af", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:99, padding:"3px 12px" }}>{s.flag} {s.nationality}</span>
              <span style={{ fontSize:10, color:"#9ca3af", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:99, padding:"3px 12px" }}>Age {s.age}</span>
            </div>

            {/* Quote & Philosophy */}
            {s.quote && (
              <div style={{ marginTop:18, padding:"0 4px", width:"100%" }}>
                <div style={{ background:`linear-gradient(135deg,${s.accentColor}12,${s.accentColor}06)`, border:`1px solid ${s.accentColor}30`, borderLeft:`3px solid ${s.accentColor}`, borderRadius:"0 10px 10px 0", padding:"12px 14px", marginBottom:10 }}>
                  <div style={{ fontSize:11, color:"#e2e8f0", fontStyle:"italic", lineHeight:1.6, textAlign:"left" }}>"{s.quote}"</div>
                </div>
                {s.philosophy && (
                  <div style={{ display:"flex", gap:8, alignItems:"flex-start" }}>
                    <div style={{ fontSize:8, fontWeight:900, letterSpacing:2, color:s.accentColor, textTransform:"uppercase", marginTop:2, flexShrink:0 }}>Philosophy</div>
                    <div style={{ width:1, alignSelf:"stretch", background:`${s.accentColor}33`, flexShrink:0 }}/>
                    <div style={{ fontSize:11, color:"#6b7280", lineHeight:1.6, textAlign:"left" }}>{s.philosophy}</div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Divider */}
          <div style={{ height:1, background:`linear-gradient(90deg,transparent,${s.accentColor}44,transparent)`, margin:"0 20px 20px" }}/>

          {/* Attributes */}
          <div style={{ padding:"0 20px", marginBottom:20 }}>
            <div style={{ fontSize:8, fontWeight:900, letterSpacing:3, color:s.accentColor, textTransform:"uppercase", marginBottom:12, display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ flex:1, height:1, background:`linear-gradient(90deg,${s.accentColor}44,transparent)` }}/>
              ATTRIBUTES
              <div style={{ flex:1, height:1, background:`linear-gradient(270deg,${s.accentColor}44,transparent)` }}/>
            </div>
            {Object.entries(s.attributes).map(([label, val]) => {
              const pct = Math.round((val / 100) * 100);
              const color = val >= 95 ? "#FFFF00" : val >= 90 ? "#FFD700" : val >= 85 ? "#B06EFF" : "#4A9EFF";
              const glowColor = val >= 95 ? "#FFFF0099" : val >= 90 ? "#FFD70099" : val >= 85 ? "#B06EFF99" : "#4A9EFF99";
              return (
                <div key={label} style={{ marginBottom:10 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:5 }}>
                    <span style={{ fontSize:9, fontWeight:900, letterSpacing:1.5, textTransform:"uppercase", color:"#9ca3af", fontFamily:"'Barlow Condensed',sans-serif" }}>{label}</span>
                    <span style={{ fontSize:18, fontWeight:900, lineHeight:1, color, fontFamily:"'Barlow Condensed',sans-serif", textShadow:`0 0 10px ${glowColor}` }}>{val}</span>
                  </div>
                  <div style={{ height:6, borderRadius:4, background:"rgba(0,0,0,0.55)", border:"1px solid rgba(255,255,255,0.06)", overflow:"visible", position:"relative" }}>
                    <div style={{ position:"absolute", top:0, left:0, bottom:0, width:`${pct}%`, borderRadius:4, background:`linear-gradient(90deg,${color}55 0%,${color}cc 40%,${color}ff 75%,#ffffff88 92%,${color}cc 100%)`, boxShadow:`0 0 6px ${glowColor},0 0 14px ${glowColor}60` }}>
                      <div style={{ position:"absolute", top:0, left:"12%", right:"12%", height:"45%", background:"linear-gradient(180deg,rgba(255,255,255,0.35),transparent)", borderRadius:"4px 4px 0 0", pointerEvents:"none" }}/>
                      <div style={{ position:"absolute", right:-3, top:"50%", transform:"translateY(-50%)", width:8, height:8, borderRadius:"50%", background:color, boxShadow:`0 0 6px 2px ${color},0 0 14px 4px ${glowColor}`, border:"1.5px solid rgba(255,255,255,0.7)" }}/>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Specialization */}
          <div style={{ padding:"0 20px" }}>
            <div style={{ fontSize:8, fontWeight:900, letterSpacing:3, color:"#9ca3af", textTransform:"uppercase", marginBottom:12, display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ flex:1, height:1, background:"linear-gradient(90deg,rgba(156,163,175,0.3),transparent)" }}/>
              SPESIALISASI
              <div style={{ flex:1, height:1, background:"linear-gradient(270deg,rgba(156,163,175,0.3),transparent)" }}/>
            </div>
            {Object.entries(s.specialization).map(([label, val]) => {
              const numVal = typeof val === "number" ? val : parseFloat(val);
              const pct = Math.round((numVal / 100) * 100);
              const color = numVal >= 95 ? "#FFFF00" : numVal >= 90 ? "#FFD700" : numVal >= 85 ? "#B06EFF" : "#4A9EFF";
              const glowColor = numVal >= 95 ? "#FFFF0099" : numVal >= 90 ? "#FFD70099" : numVal >= 85 ? "#B06EFF99" : "#4A9EFF99";
              return (
                <div key={label} style={{ marginBottom:10 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:5 }}>
                    <span style={{ fontSize:9, fontWeight:900, letterSpacing:1.5, textTransform:"uppercase", color:"#9ca3af", fontFamily:"'Barlow Condensed',sans-serif" }}>{label}</span>
                    <span style={{ fontSize:18, fontWeight:900, lineHeight:1, color, fontFamily:"'Barlow Condensed',sans-serif", textShadow:`0 0 10px ${glowColor}` }}>{val}</span>
                  </div>
                  <div style={{ height:6, borderRadius:4, background:"rgba(0,0,0,0.55)", border:"1px solid rgba(255,255,255,0.06)", overflow:"visible", position:"relative" }}>
                    <div style={{ position:"absolute", top:0, left:0, bottom:0, width:`${pct}%`, borderRadius:4, background:`linear-gradient(90deg,${color}55 0%,${color}cc 40%,${color}ff 75%,#ffffff88 92%,${color}cc 100%)`, boxShadow:`0 0 6px ${glowColor},0 0 14px ${glowColor}60` }}>
                      <div style={{ position:"absolute", top:0, left:"12%", right:"12%", height:"45%", background:"linear-gradient(180deg,rgba(255,255,255,0.35),transparent)", borderRadius:"4px 4px 0 0", pointerEvents:"none" }}/>
                      <div style={{ position:"absolute", right:-3, top:"50%", transform:"translateY(-50%)", width:8, height:8, borderRadius:"50%", background:color, boxShadow:`0 0 6px 2px ${color},0 0 14px 4px ${glowColor}`, border:"1.5px solid rgba(255,255,255,0.7)" }}/>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Divider */}
          <div style={{ height:1, background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)", margin:"20px 20px 20px" }}/>

          {/* Favorite Players */}
          {s.favoritePlayers && s.favoritePlayers.length > 0 && (() => {
            const allPlayers = [...STARTING_XI, ...BENCH];
            const favs = s.favoritePlayers.map(num => allPlayers.find(p => p.number === num)).filter(Boolean);
            const rankLabels = ["★ First Pick", "★ Key Player", "◈ Core", "◈ Trusted", "· Reliable"];
            return (
              <div style={{ padding:"0 20px", marginBottom:20 }}>
                <div style={{ fontSize:8, fontWeight:900, letterSpacing:3, color:s.accentColor, textTransform:"uppercase", marginBottom:12, display:"flex", alignItems:"center", gap:8 }}>
                  <div style={{ flex:1, height:1, background:`linear-gradient(90deg,${s.accentColor}44,transparent)` }}/>
                  FAVORITE PLAYERS
                  <div style={{ flex:1, height:1, background:`linear-gradient(270deg,${s.accentColor}44,transparent)` }}/>
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
                  {favs.map((p, idx) => {
                    const ringColor = p.posColor || s.accentColor;
                    const rank = rankLabels[idx] || "· Reliable";
                    return (
                      <div key={p.number} style={{ display:"flex", alignItems:"center", gap:10, background:`linear-gradient(90deg,${ringColor}0d,rgba(255,255,255,0.015))`, border:`1px solid ${ringColor}22`, borderRadius:10, padding:"8px 10px" }}>
                        <div style={{ width:20, flexShrink:0, textAlign:"center", fontSize:11, fontWeight:900, color: idx === 0 ? "#FFD700" : "#374151" }}>{idx + 1}</div>
                        <div style={{ width:36, height:36, borderRadius:"50%", flexShrink:0, border:`2px solid ${ringColor}60`, overflow:"hidden", background:`radial-gradient(circle at 35% 35%,${ringColor}25,rgba(8,12,22,0.9))` }}>
                          {PLAYER_PHOTOS[p.number]
                            ? <img src={PLAYER_PHOTOS[p.number]} alt={p.name} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center 15%" }}/>
                            : <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>👤</div>
                          }
                        </div>
                        <div style={{ flex:1, minWidth:0 }}>
                          <div style={{ fontSize:11, fontWeight:900, color:"#f1f5f9", letterSpacing:.8, textTransform:"uppercase", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{p.name}</div>
                          <div style={{ fontSize:8, color:"#4b5563", marginTop:1, fontStyle:"italic" }}>{p.archetype}</div>
                        </div>
                        <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:3, flexShrink:0 }}>
                          <span style={{ background:`linear-gradient(135deg,${ringColor}30,${ringColor}14)`, border:`1px solid ${ringColor}55`, borderRadius:4, padding:"1.5px 7px", fontSize:8, fontWeight:900, color:ringColor, letterSpacing:1 }}>{p.pos}</span>
                          <span style={{ fontSize:7.5, color: idx === 0 ? "#FFD700" : "#374151", letterSpacing:.5 }}>{rank}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}

function ManagerAttrBar({ label, value }) {
  const pct = Math.round((value / 100) * 100);
  const color = value >= 95 ? "#FFFF00" : value >= 90 ? "#FFD700" : value >= 85 ? "#B06EFF" : "#4A9EFF";
  const glowColor = value >= 95 ? "#FFFF0099" : value >= 90 ? "#FFD70099" : value >= 85 ? "#B06EFF99" : "#4A9EFF99";
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:5 }}>
        <span style={{ fontSize:9, fontWeight:900, letterSpacing:1.5, textTransform:"uppercase", color:"#9ca3af", fontFamily:"'Barlow Condensed',sans-serif" }}>{label}</span>
        <span style={{ fontSize:18, fontWeight:900, lineHeight:1, color, fontFamily:"'Barlow Condensed',sans-serif", textShadow:`0 0 10px ${glowColor}` }}>{value}</span>
      </div>
      <div style={{ height:6, borderRadius:4, background:"rgba(0,0,0,0.55)", border:"1px solid rgba(255,255,255,0.06)", overflow:"visible", position:"relative" }}>
        <div style={{ position:"absolute", top:0, left:0, bottom:0, width:`${pct}%`, borderRadius:4, background:`linear-gradient(90deg,${color}55 0%,${color}cc 40%,${color}ff 75%,#ffffff88 92%,${color}cc 100%)`, boxShadow:`0 0 6px ${glowColor},0 0 14px ${glowColor}60` }}>
          <div style={{ position:"absolute", top:0, left:"12%", right:"12%", height:"45%", background:"linear-gradient(180deg,rgba(255,255,255,0.35),transparent)", borderRadius:"4px 4px 0 0", pointerEvents:"none" }}/>
          <div style={{ position:"absolute", right:-3, top:"50%", transform:"translateY(-50%)", width:8, height:8, borderRadius:"50%", background:color, boxShadow:`0 0 6px 2px ${color},0 0 14px 4px ${glowColor}`, border:"1.5px solid rgba(255,255,255,0.7)" }}/>
        </div>
      </div>
    </div>
  );
}

function ManagerProfile({ onBack, ctx }) {
  const m = ctx ? ctx.save.managerData : MANAGER_DATA;
  const allPlayers = ctx ? ctx.save.squad : [...STARTING_XI, ...BENCH];
  const trusted = m.trustedCoreNums
    .map(num => allPlayers.find(p => p.number === num))
    .filter(Boolean);
  const [tab, setTab] = useState("profile"); // "profile" | "staf"
  const [selectedStaff, setSelectedStaff] = useState(null);

  return (
    <div style={{
      height:"100dvh", width:"100%", maxWidth:"100vw",
      background:"linear-gradient(180deg,#16181e 0%,#111318 100%)",
      fontFamily:"'Barlow Condensed',sans-serif",
      display:"flex", flexDirection:"column",
      overflow:"hidden", // prevent any horizontal bleed
    }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;700;900&display=swap');`}</style>

      {/* Header */}
      <div style={{ padding:"14px 12px 10px", background:"rgba(6,10,20,0.82)", backdropFilter:"blur(24px)", borderBottom:"1px solid rgba(255,255,255,0.05)", position:"sticky", top:0, zIndex:10 }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 2px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <button onClick={onBack} style={{ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.10)", borderRadius:8, color:"#9ca3af", fontSize:16, width:32, height:32, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontFamily:"'Barlow Condensed',sans-serif" }}>‹</button>
            <div>
              <div style={{ fontSize:20, fontWeight:900, letterSpacing:3, textTransform:"uppercase", color:"#f1f5f9", lineHeight:1 }}>MANAGER</div>
              <div style={{ fontSize:8.5, color:"#374151", letterSpacing:2.5, marginTop:3 }}>VELVET KICKS FC · {m.season}</div>
            </div>
          </div>
          <div style={{ background:"linear-gradient(135deg,#FFD70022,#FFD70008)", border:"1px solid #FFD70030", borderRadius:8, padding:"4px 10px", textAlign:"center" }}>
            <div style={{ fontSize:7, color:"#FFD700", letterSpacing:2, fontWeight:900 }}>HEAD MANAGER</div>
            <div style={{ fontSize:6, color:"#374151", letterSpacing:1 }}>VELVET KICKS FC</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", gap:0, borderBottom:"1px solid rgba(255,255,255,0.06)", background:"rgba(6,10,20,0.6)", flexShrink:0 }}>
        {[["profile","👤 Profile"],["staf","🧑‍💼 Staf"]].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{
            flex:1, padding:"11px 0", border:"none", background:"transparent", cursor:"pointer",
            fontFamily:"'Barlow Condensed',sans-serif", fontWeight:900, fontSize:13, letterSpacing:2,
            color: tab===id ? "#FFD700" : "#374151",
            borderBottom: tab===id ? "2px solid #FFD700" : "2px solid transparent",
            transition:"all 0.15s", textTransform:"uppercase",
          }}>{label}</button>
        ))}
      </div>

      {/* ── PROFILE TAB ── */}
      {tab === "profile" && (
      <div style={{ flex:1, overflowY:"auto", padding:"12px clamp(10px,4vw,16px) 32px", boxSizing:"border-box" }}>
        <div style={{ maxWidth:480, margin:"0 auto", display:"flex", flexDirection:"column", gap:10 }}>

        {/* IDENTITY CARD */}
        <div style={{ background:"linear-gradient(160deg,rgba(28,30,38,0.99) 0%,rgba(18,20,28,1) 100%)", border:"1px solid rgba(255,255,255,0.09)", borderRadius:16, overflow:"hidden", boxShadow:"0 0 0 1px rgba(255,220,0,0.12),0 0 40px rgba(255,220,0,0.07),0 20px 56px rgba(0,0,0,0.9)" }}>

          {/* Top accent bar — German flag strip */}
          <div style={{ display:"flex", height:3 }}>
            <div style={{ flex:1, background:"linear-gradient(90deg,transparent,#1a1a1a,#111)" }}/>
            <div style={{ flex:1, background:"linear-gradient(90deg,#cc0000,#ff2222,#cc0000)", boxShadow:"0 0 8px #ff000066" }}/>
            <div style={{ flex:1, background:"linear-gradient(90deg,#e8c000,#FFFF00,#e8c000)", boxShadow:"0 0 8px #ffff0066" }}/>
          </div>

          {/* Card label row */}
          <div style={{ padding:"10px 14px 0", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <div style={{ display:"flex", alignItems:"center", gap:7 }}>
              <div style={{ width:3, height:14, background:"linear-gradient(180deg,#FFD700,#e8a000)", borderRadius:2 }}/>
              <span style={{ fontSize:7.5, fontWeight:900, letterSpacing:3, textTransform:"uppercase", color:"#FFD700" }}>IDENTIFICATION CARD</span>
            </div>
            <span style={{ fontSize:7, color:"#2d3748", letterSpacing:1.5, fontWeight:700 }}>VELVET KICKS FC</span>
          </div>

          {/* ── Main ID row: Photo LEFT · Identity RIGHT ── */}
          <div style={{ display:"flex", gap:0, padding:"10px 14px 0", alignItems:"stretch" }}>

            {/* LEFT — Photo 2:3 */}
            <div style={{ flexShrink:0, width:90, aspectRatio:"2/3", position:"relative" }}>
              {/* Shimmer border wrapper */}
              <style>{`
                @keyframes borderSpin {
                  0%   { transform: rotate(0deg); }
                  100% { transform: rotate(360deg); }
                }
                @keyframes borderPulse {
                  0%,100% { opacity:0.7; }
                  50%     { opacity:1; }
                }
              `}</style>
              {/* Spinning conic gradient border — behind photo */}
              <div style={{
                position:"absolute", inset:-2, borderRadius:12, zIndex:0, overflow:"hidden",
              }}>
                <div style={{
                  position:"absolute",
                  inset:"-100%",
                  background:"conic-gradient(from 0deg, transparent 0deg, #FFD700 60deg, #ffffff 90deg, #FFD700 120deg, transparent 180deg, rgba(255,220,0,0.3) 240deg, #e8a000 300deg, transparent 360deg)",
                  animation:"borderSpin 3s linear infinite",
                }}/>
              </div>
              {/* Inner mask */}
              <div style={{
                position:"absolute", inset:1.5, borderRadius:10, background:"#0e1018", zIndex:1,
              }}/>
              {/* Photo */}
              <div style={{
                width:90, aspectRatio:"2/3", borderRadius:10, overflow:"hidden",
                boxShadow:"0 0 20px rgba(255,220,0,0.25),0 0 40px rgba(255,220,0,0.10)",
                position:"relative", zIndex:2,
              }}>
                <img src={"https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Staf%20Velvet%20Kicks/Manager-Violet-Valencia.jpg"} alt="Violet Valencia" style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", objectPosition:"center top", borderRadius:8 }} />
              </div>
              {/* Gold star badge */}
              <div style={{ position:"absolute", top:-5, right:-5, background:"linear-gradient(135deg,#FFD700,#e8a000)", borderRadius:"50%", width:20, height:20, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, boxShadow:"0 0 8px rgba(255,200,0,0.6)", border:"1.5px solid rgba(255,255,255,0.15)", zIndex:3 }}>⭐</div>
            </div>

            {/* Vertical divider */}
            <div style={{ width:1, background:"linear-gradient(180deg,transparent,rgba(255,220,0,0.25),rgba(255,220,0,0.15),transparent)", margin:"0 12px", flexShrink:0 }}/>

            {/* RIGHT — Identity fields */}
            <div style={{ flex:1, minWidth:0, display:"flex", flexDirection:"column", justifyContent:"center", gap:0 }}>

              {/* Divider top */}
              <div style={{ height:1, background:"linear-gradient(90deg,rgba(255,220,0,0.20),transparent)", marginBottom:7 }}/>

              {/* Field list */}
              {[
                { label:"Name",         val:m.name },
                { label:"Gender",       val:"Female" },
                { label:"Age",          val:"25" },
                { label:"Date of Birth",val:m.dob },
                { label:"Nationality",  val:m.nationality },
                { label:"Position",     val:m.founder },
                { label:"Role",         val:m.title },
                { label:"Status",       val:"Single, Open Relationship" },
                { label:"Career Start", val:m.careerStart },
              ].map(({ label, val }, i, arr) => (
                <div key={label}>
                  <div style={{ display:"flex", alignItems:"baseline", padding:"3.5px 0" }}>
                    <span style={{ fontSize:8, fontWeight:700, color:"#6b7280", flexShrink:0, width:76, lineHeight:1.4 }}>{label}</span>
                    <span style={{ fontSize:8, fontWeight:700, color:"#6b7280", flexShrink:0, marginRight:6 }}>:</span>
                    <span style={{ fontSize:8.5, fontWeight:700, color:"#e2e8f0", letterSpacing:.1, lineHeight:1.4 }}>{val}</span>
                  </div>
                  {i < arr.length - 1 && <div style={{ height:"0.5px", background:"rgba(255,255,255,0.04)" }}/>}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom section — Quote + Traits */}
          <div style={{ margin:"12px 14px 0" }}>
            <div style={{ height:1, background:"linear-gradient(90deg,transparent,rgba(255,220,0,0.20),rgba(204,0,0,0.15),transparent)", marginBottom:10 }}/>
            <div style={{ background:"rgba(0,0,0,0.22)", border:"1px solid rgba(255,255,255,0.05)", borderLeft:"2.5px solid rgba(255,220,0,0.45)", borderRadius:"0 8px 8px 0", padding:"7px 11px", marginBottom:10 }}>
              <div style={{ fontSize:8.5, color:"#7a8394", lineHeight:1.65, fontStyle:"italic" }}>"{m.quote}"</div>
            </div>
            <div style={{ display:"flex", gap:5, flexWrap:"wrap", paddingBottom:14 }}>
              {m.traits.map(t => (
                <span key={t} style={{ background:"linear-gradient(135deg,rgba(255,220,0,0.10),rgba(255,220,0,0.03))", border:"1px solid rgba(255,220,0,0.28)", borderRadius:6, padding:"3px 9px", fontSize:8, fontWeight:700, color:"#c9a020", letterSpacing:.3 }}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* UEFA PRO LICENSE */}
        <div style={{ position:"relative", borderRadius:16, overflow:"hidden", boxShadow:"0 0 0 1px rgba(255,255,255,0.10),0 0 40px rgba(0,180,255,0.18),0 0 80px rgba(120,60,255,0.12),0 16px 48px rgba(0,0,0,0.85)" }}>
          {/* Animated glow keyframes */}
          <style>{`
            @keyframes licenseGlow {
              0%,100% { opacity:0.7; transform:scale(1); }
              50%      { opacity:1;   transform:scale(1.04); }
            }
            @keyframes licenseShimmer {
              0%   { transform:translateX(-100%) skewX(-20deg); }
              100% { transform:translateX(300%)  skewX(-20deg); }
            }
            @keyframes holoPulse {
              0%,100% { opacity:0.35; }
              50%      { opacity:0.65; }
            }
          `}</style>

          {/* Deep background */}
          <div style={{ background:"linear-gradient(135deg,#080c18 0%,#0d1020 40%,#0a0e1c 70%,#060810 100%)", padding:"16px 16px 14px" }}>

            {/* Top shimmer bar */}
            <div style={{ position:"relative", height:2, borderRadius:1, background:"linear-gradient(90deg,transparent 0%,#00b4ff 30%,#7c3aed 60%,#00b4ff 80%,transparent 100%)", marginBottom:14, overflow:"hidden", boxShadow:"0 0 12px rgba(0,180,255,0.6),0 0 24px rgba(124,58,237,0.4)" }}>
              <div style={{ position:"absolute", top:0, left:0, width:"40%", height:"100%", background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.9),transparent)", animation:"licenseShimmer 2.8s ease-in-out infinite" }}/>
            </div>

            {/* Header row */}
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                {/* UEFA emblem */}
                <div style={{ position:"relative", width:44, height:44, flexShrink:0 }}>
                  <div style={{ position:"absolute", inset:0, borderRadius:"50%", background:"linear-gradient(135deg,#1a237e,#283593)", border:"2px solid rgba(0,180,255,0.5)", boxShadow:"0 0 14px rgba(0,180,255,0.5),0 0 30px rgba(0,180,255,0.25),inset 0 0 10px rgba(0,100,200,0.3)" }}/>
                  <div style={{ position:"absolute", inset:0, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>⚽</div>
                  <div style={{ position:"absolute", inset:-2, borderRadius:"50%", border:"1px solid rgba(0,180,255,0.3)", animation:"holoPulse 2.2s ease-in-out infinite" }}/>
                </div>
                <div>
                  <div style={{ fontSize:7, fontWeight:900, letterSpacing:3, color:"rgba(0,180,255,0.7)", textTransform:"uppercase", marginBottom:2 }}>OFFICIAL CERTIFICATION</div>
                  <div style={{ fontSize:20, fontWeight:900, letterSpacing:2, color:"#ffffff", lineHeight:1, textShadow:"0 0 20px rgba(0,180,255,0.7),0 0 40px rgba(124,58,237,0.5)" }}>{m.license.split(" ")[0]}</div>
                </div>
              </div>
              {/* PRO badge */}
              <div style={{ position:"relative" }}>
                <div style={{ background:"linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb)", borderRadius:10, padding:"6px 14px", boxShadow:"0 0 16px rgba(124,58,237,0.7),0 0 32px rgba(124,58,237,0.3)", border:"1px solid rgba(255,255,255,0.15)" }}>
                  <div style={{ fontSize:18, fontWeight:900, letterSpacing:3, color:"#ffffff", lineHeight:1, textShadow:"0 0 12px rgba(255,255,255,0.6)" }}>{m.license.split(" ")[1]}</div>
                  <div style={{ fontSize:6, color:"rgba(255,255,255,0.6)", letterSpacing:2, textAlign:"center", marginTop:1 }}>{m.license.split(" ")[2]}</div>
                </div>
                <div style={{ position:"absolute", inset:-1, borderRadius:11, border:"1px solid rgba(124,58,237,0.5)", animation:"holoPulse 1.8s ease-in-out infinite" }}/>
              </div>
            </div>

            {/* Holographic divider */}
            <div style={{ height:1, background:"linear-gradient(90deg,transparent,rgba(0,180,255,0.4),rgba(124,58,237,0.6),rgba(0,180,255,0.4),transparent)", marginBottom:12, boxShadow:"0 0 8px rgba(0,180,255,0.3)" }}/>

            {/* License details row */}
            <div style={{ display:"flex", gap:8, marginBottom:12 }}>
              {[
                { label:"HOLDER", val:m.name },
                { label:"ISSUED BY", val:"UEFA · Berlin" },
                { label:"VALID", val:`${m.careerStart} – Present` },
              ].map(({ label, val }) => (
                <div key={label} style={{ flex:1, background:"rgba(0,180,255,0.04)", border:"1px solid rgba(0,180,255,0.14)", borderRadius:8, padding:"7px 9px" }}>
                  <div style={{ fontSize:6, fontWeight:900, letterSpacing:1.5, color:"rgba(0,180,255,0.5)", textTransform:"uppercase", marginBottom:3 }}>{label}</div>
                  <div style={{ fontSize:9, fontWeight:700, color:"#cbd5e1", letterSpacing:.2 }}>{val}</div>
                </div>
              ))}
            </div>

            {/* Stars row */}
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
              <div style={{ display:"flex", gap:4 }}>
                {[...Array(5)].map((_, i) => (
                  <div key={i} style={{ fontSize:13, filter:"drop-shadow(0 0 4px rgba(0,180,255,0.9)) drop-shadow(0 0 8px rgba(124,58,237,0.6))", animation:`licenseGlow ${1.5 + i * 0.2}s ease-in-out infinite` }}>★</div>
                ))}
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                <div style={{ width:18, height:18, borderRadius:4, background:"linear-gradient(135deg,rgba(0,180,255,0.2),rgba(124,58,237,0.2))", border:"1px solid rgba(0,180,255,0.3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:9 }}>✓</div>
                <span style={{ fontSize:7.5, fontWeight:700, color:"rgba(0,180,255,0.7)", letterSpacing:1 }}>HIGHEST COACHING QUALIFICATION</span>
              </div>
            </div>

            {/* Bottom shimmer bar */}
            <div style={{ height:1.5, borderRadius:1, background:"linear-gradient(90deg,transparent,rgba(124,58,237,0.5),rgba(0,180,255,0.7),rgba(124,58,237,0.5),transparent)", marginTop:12, boxShadow:"0 0 10px rgba(0,180,255,0.35)" }}/>
          </div>
        </div>

        {/* TACTICAL PHILOSOPHY */}
        <div style={{ background:"linear-gradient(160deg,rgba(35,37,42,0.98) 0%,rgba(22,24,30,0.99) 100%)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:14, padding:"0 16px 14px", boxShadow:"0 0 0 1px rgba(176,110,255,0.10),0 8px 28px rgba(0,0,0,0.65)", overflow:"hidden" }}>
          <div style={{ display:"flex", height:2, margin:"0 -16px 14px", overflow:"hidden" }}>
            <div style={{ flex:1, background:"#1a1a1a" }}/><div style={{ flex:1, background:"#ff2222", boxShadow:"0 0 6px #ff000066" }}/><div style={{ flex:1, background:"#FFFF00", boxShadow:"0 0 6px #ffff0066" }}/>
          </div>
          <div style={{ fontSize:8, fontWeight:900, letterSpacing:3, textTransform:"uppercase", color:"#B06EFF", display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
            <div style={{ flex:1, height:1, background:"linear-gradient(90deg,#B06EFF50,transparent)" }}/>
            TACTICAL PHILOSOPHY
            <div style={{ flex:1, height:1, background:"linear-gradient(270deg,#B06EFF50,transparent)" }}/>
          </div>
          <div style={{ fontSize:11, color:"#9ca3af", lineHeight:1.75, letterSpacing:.2 }}>{m.philosophy}</div>
          <div style={{ marginTop:12, display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ fontSize:8, color:"#374151", letterSpacing:2, textTransform:"uppercase" }}>PREFERRED</span>
            <span style={{ background:"linear-gradient(135deg,rgba(176,110,255,0.22),rgba(176,110,255,0.08))", border:"1.5px solid #B06EFF60", borderRadius:6, padding:"3px 12px", fontSize:14, fontWeight:900, color:"#B06EFF", letterSpacing:2 }}>{m.preferredFormation}</span>
          </div>
        </div>

        {/* ATTRIBUTES */}
        <div style={{ background:"linear-gradient(160deg,rgba(35,37,42,0.98) 0%,rgba(22,24,30,0.99) 100%)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:14, padding:"0 16px 14px", boxShadow:"0 0 0 1px rgba(255,220,0,0.10),0 8px 28px rgba(0,0,0,0.65)", overflow:"hidden" }}>
          <div style={{ display:"flex", height:2, margin:"0 -16px 14px", overflow:"hidden" }}>
            <div style={{ flex:1, background:"#1a1a1a" }}/><div style={{ flex:1, background:"#ff2222", boxShadow:"0 0 6px #ff000066" }}/><div style={{ flex:1, background:"#FFFF00", boxShadow:"0 0 6px #ffff0066" }}/>
          </div>
          <div style={{ fontSize:8, fontWeight:900, letterSpacing:3, textTransform:"uppercase", color:"#FFFF00", display:"flex", alignItems:"center", gap:8, marginBottom:14, textShadow:"0 0 10px rgba(255,255,0,0.4)" }}>
            <div style={{ flex:1, height:1, background:"linear-gradient(90deg,#FFFF0050,transparent)" }}/>
            ATTRIBUTES
            <div style={{ flex:1, height:1, background:"linear-gradient(270deg,#FFFF0050,transparent)" }}/>
          </div>
          {Object.entries(m.attributes).map(([label, value]) => (
            <ManagerAttrBar key={label} label={label} value={value} />
          ))}
        </div>

        {/* TACTICAL STYLE */}
        <div style={{ background:"linear-gradient(160deg,rgba(35,37,42,0.98) 0%,rgba(22,24,30,0.99) 100%)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:14, padding:"0 16px 14px", boxShadow:"0 0 0 1px rgba(255,80,80,0.08),0 8px 28px rgba(0,0,0,0.65)", overflow:"hidden" }}>
          <div style={{ display:"flex", height:2, margin:"0 -16px 14px", overflow:"hidden" }}>
            <div style={{ flex:1, background:"#1a1a1a" }}/><div style={{ flex:1, background:"#ff2222", boxShadow:"0 0 6px #ff000066" }}/><div style={{ flex:1, background:"#FFFF00", boxShadow:"0 0 6px #ffff0066" }}/>
          </div>
          <div style={{ fontSize:8, fontWeight:900, letterSpacing:3, textTransform:"uppercase", color:"#FF6B6B", display:"flex", alignItems:"center", gap:8, marginBottom:14, textShadow:"0 0 10px rgba(255,80,80,0.4)" }}>
            <div style={{ flex:1, height:1, background:"linear-gradient(90deg,#FF6B6B50,transparent)" }}/>
            TACTICAL STYLE
            <div style={{ flex:1, height:1, background:"linear-gradient(270deg,#FF6B6B50,transparent)" }}/>
          </div>
          {Object.entries(m.tacticalStyles).map(([label, value]) => {
            const isHigh = value >= 80;
            const color = isHigh ? "#FFD700" : "#FF4E4E";
            const glowColor = isHigh ? "#FFD70099" : "#FF4E4E99";
            const pct = value;
            return (
              <div key={label} style={{ marginBottom:10 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:5 }}>
                  <span style={{ fontSize:9, fontWeight:900, letterSpacing:1.5, textTransform:"uppercase", color:"#9ca3af", fontFamily:"'Barlow Condensed',sans-serif" }}>{label}</span>
                  <span style={{ fontSize:18, fontWeight:900, lineHeight:1, color, fontFamily:"'Barlow Condensed',sans-serif", textShadow:`0 0 10px ${glowColor}` }}>{value}</span>
                </div>
                <div style={{ height:6, borderRadius:4, background:"rgba(0,0,0,0.55)", border:"1px solid rgba(255,255,255,0.06)", overflow:"visible", position:"relative" }}>
                  <div style={{ position:"absolute", top:0, left:0, bottom:0, width:`${pct}%`, borderRadius:4, background:`linear-gradient(90deg,${color}55 0%,${color}cc 40%,${color}ff 75%,#ffffff88 92%,${color}cc 100%)`, boxShadow:`0 0 6px ${glowColor},0 0 14px ${glowColor}60` }}>
                    <div style={{ position:"absolute", top:0, left:"12%", right:"12%", height:"45%", background:"linear-gradient(180deg,rgba(255,255,255,0.35),transparent)", borderRadius:"4px 4px 0 0", pointerEvents:"none" }}/>
                    <div style={{ position:"absolute", right:-3, top:"50%", transform:"translateY(-50%)", width:8, height:8, borderRadius:"50%", background:color, boxShadow:`0 0 6px 2px ${color},0 0 14px 4px ${glowColor}`, border:"1.5px solid rgba(255,255,255,0.7)" }}/>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* TRUSTED CORE */}
        <div style={{ background:"linear-gradient(160deg,rgba(74,158,255,0.08) 0%,rgba(4,7,13,0.99) 100%)", border:"1px solid rgba(74,158,255,0.18)", borderRadius:14, padding:"14px 16px", boxShadow:"0 0 0 1px rgba(74,158,255,0.12),0 0 24px rgba(74,158,255,0.10),0 8px 28px rgba(0,0,0,0.65)" }}>
          <div style={{ fontSize:8, fontWeight:900, letterSpacing:3, textTransform:"uppercase", color:"#4A9EFF", display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
            <div style={{ flex:1, height:1, background:"linear-gradient(90deg,#4A9EFF40,transparent)" }}/>
            TRUSTED CORE
            <div style={{ flex:1, height:1, background:"linear-gradient(270deg,#4A9EFF40,transparent)" }}/>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
            {trusted.map((p, idx) => {
              const ringColor = mpGetPosLineColor(p.pos);
              const ext = MP_PLAYER_EXTENDED[p.number] || {};
              const rank = ["★ First Pick","★ Key Player","◈ Core","◈ Trusted","· Reliable"][idx] || "· Reliable";
              const emoji = ["🎯","🌸","🛡️","🧤","⚡"][idx];
              return (
                <div key={p.number} style={{ display:"flex", alignItems:"center", gap:10, background:`linear-gradient(90deg,${ringColor}0d,rgba(255,255,255,0.015))`, border:`1px solid ${ringColor}22`, borderRadius:10, padding:"8px 10px" }}>
                  <div style={{ width:20, flexShrink:0, textAlign:"center", fontSize:11, fontWeight:900, color:idx===0?"#FFD700":"#374151" }}>{idx+1}</div>
                  <div style={{ width:36, height:36, borderRadius:"50%", flexShrink:0, border:`2px solid ${ringColor}60`, overflow:"hidden", background:`radial-gradient(circle at 35% 35%,${ringColor}25,rgba(8,12,22,0.9))`, position:"relative" }}>
                    <img src={TC_PHOTOS[idx]} alt={p.name} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center 15%" }} />
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:11, fontWeight:900, color:"#f1f5f9", letterSpacing:.8, textTransform:"uppercase", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{p.name}</div>
                    <div style={{ fontSize:8, color:"#4b5563", marginTop:1, fontStyle:"italic" }}>{ext.personality || ""}</div>
                  </div>
                  <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:3, flexShrink:0 }}>
                    <span style={{ background:`linear-gradient(135deg,${ringColor}30,${ringColor}14)`, border:`1px solid ${ringColor}55`, borderRadius:4, padding:"1.5px 7px", fontSize:8, fontWeight:900, color:ringColor, letterSpacing:1 }}>{p.pos}</span>
                    <span style={{ fontSize:7.5, color:idx===0?"#FFD700":"#374151", letterSpacing:.5 }}>{rank}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
      </div>
      )} {/* end profile tab */}

      {/* ── STAF TAB ── */}
      {tab === "staf" && (
        <div style={{ flex:1, overflowY:"auto", padding:"14px clamp(10px,4vw,16px) 32px", boxSizing:"border-box", width:"100%" }}>
          <div style={{ maxWidth:480, margin:"0 auto" }}>
          <div style={{ fontSize:8, fontWeight:900, letterSpacing:3, color:"#374151", textTransform:"uppercase", marginBottom:12, textAlign:"center" }}>
            {STAFF_DATA.length} Staff Members · Velvet Kicks FC
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {STAFF_DATA.map(s => (
              <StaffCard key={s.id} s={s} onSelect={setSelectedStaff}/>
            ))}
          </div>
          </div>
        </div>
      )}

      {/* Staff detail sheet */}
      {selectedStaff && <StaffSheet s={selectedStaff} onClose={() => setSelectedStaff(null)}/>}

    </div>
  );
}


// ── Player Statistics Data ────────────────────────────────────────────────────
const PLAYER_STAT_DATA = [
  // ── STARTING XI – ATTACK ──
  { num:2,  name:"Chief",   pos:"RW",  group:"Attack",    app:49, goals:30, assists:10, cc:67, sot:89, mvp:14, rating:9.4, yc:4, rc:0, badges:["⭐ Top Scorer","⭐ Best Rating"] },
  { num:1,  name:"Violet Valeria Valencia", pos:"ST", group:"Attack",  app:49, goals:23, assists:7,  cc:41, sot:74, mvp:9,  rating:9.1, yc:2, rc:0, badges:[] },
  { num:3,  name:"Katya",          pos:"LW",  group:"Attack",   app:49, goals:15, assists:12, cc:58, sot:43, mvp:7,  rating:8.7, yc:2, rc:0, badges:[] },
  { num:4,  name:"Serena",          pos:"CAM", group:"Attack",   app:49, goals:8,  assists:19, cc:81, sot:24, mvp:8,  rating:8.9, yc:1, rc:0, badges:["⭐ Top Assist","⭐ Highest CC"] },
  // ── MIDFIELD ──
  { num:5,  name:"Elena",           pos:"CM",  group:"Midfield", app:49, goals:7,  assists:8,  cc:34, tkl:3.1, mvp:3, rating:null, yc:3, rc:0, badges:[] },
  { num:6,  name:"Grace Byrne",   pos:"CM",  group:"Midfield", app:49, goals:5,  assists:7,  cc:29, tkl:4.2, mvp:2, rating:null, yc:5, rc:1, badges:[] },
  // ── DEFENSE ──
  { num:8,  name:"Odette",            pos:"RB",  group:"Defense",  app:49, goals:3,  assists:7,  cc:22, tkl:4.8, mvp:1, rating:null, yc:6, rc:0, badges:[] },
  { num:7,  name:"Esperanza De La Fuente", pos:"LB",  group:"Defense",  app:49, goals:4,  assists:6,  cc:20, tkl:5.1, mvp:2, rating:null, yc:4, rc:1, badges:[] },
  { num:9,  name:"Karina Lavigne",   pos:"CB",  group:"Defense",  app:49, goals:3,  assists:2,  cc:8,  tkl:5.7, mvp:2, rating:null, yc:4, rc:0, badges:["⭐ 18 Clean Sheets"] },
  { num:10, name:"Valdis",         pos:"CB",  group:"Defense",  app:49, goals:2,  assists:1,  cc:5,  tkl:5.5, mvp:1, rating:null, yc:5, rc:0, badges:["⭐ 18 Clean Sheets"] },
  // ── GOALKEEPER ──
  { num:11, name:"Emma",      pos:"GK",  group:"GK",       app:49, goals:2,  conceded:24, saves:138, cs:18, savePct:"85.2%", penSave:3, mvp:3, rating:8.6, yc:3, rc:0, badges:["⭐ GK Cetak Gol"] },
  // ── SUPER SUB ──
  { num:18, name:"Artoria",         pos:"CF",  group:"Super Sub", app:30, goals:10, assists:4, mvp:3, yc:3, rc:0, badges:[] },
  { num:17, name:"Clorinde",        pos:"ST",  group:"Super Sub", app:30, goals:7,  assists:3, mvp:2, yc:2, rc:0, badges:[] },
  { num:14, name:"Elysia",          pos:"CM",  group:"Super Sub", app:30, goals:3,  assists:6, mvp:1, yc:1, rc:0, badges:[] },
  { num:16, name:"Rita Rossweisse", pos:"CB", group:"Super Sub", app:30, goals:1,  assists:2, mvp:0, yc:2, rc:0, badges:[] },
  { num:12, name:"2B",              pos:"CM",  group:"Super Sub", app:30, goals:4,  assists:5, mvp:1, yc:2, rc:0, badges:[] },
  { num:13, name:"Albedo",          pos:"CB",  group:"Super Sub", app:28, goals:1,  assists:1, mvp:0, yc:2, rc:0, badges:[] },
  { num:15, name:"Kujou Sara",      pos:"RB/LB", group:"Super Sub", app:28, goals:2, assists:4, mvp:0, yc:2, rc:0, badges:[] },
  { num:19, name:"Tracer",           pos:"LB",    group:"Super Sub", app:20, goals:0, assists:2, mvp:0, yc:1, rc:0, badges:[] },
  { num:20, name:"Esdeath",          pos:"GK",    group:"Super Sub", app:10, goals:0, assists:0, mvp:0, yc:0, rc:0, badges:[] },
  { num:21, name:"Yumeko Jabami",    pos:"CAM",   group:"Super Sub", app:18, goals:2, assists:3, mvp:0, yc:2, rc:0, badges:[] },
  { num:22, name:"D.Va",             pos:"CF",    group:"Super Sub", app:22, goals:3, assists:2, mvp:1, yc:1, rc:0, badges:[] },
];

// ── Player Statistics Data 2026/27 ───────────────────────────────────────────
const PLAYER_STAT_DATA_2627 = [
  // ── ATTACK ──
  { num:2,  name:"Chief",    pos:"RW",  group:"Attack",    app:46, goals:40, assists:4,  cc:78,  sot:112, mvp:17, rating:9.7, yc:0, rc:0, badges:["⭐ Top Scorer","⭐ LEGENDARY","⭐ Best Rating"] },
  { num:1,  name:"Violet Valeria Valencia", pos:"ST", group:"Attack",   app:46, goals:20, assists:7,  cc:44,  sot:68,  mvp:8,  rating:8.9, yc:0, rc:0, badges:[] },
  { num:3,  name:"Katya",           pos:"LW",  group:"Attack",   app:46, goals:29, assists:2,  cc:51,  sot:84,  mvp:9,  rating:9.2, yc:0, rc:0, badges:["⭐ World Class"] },
  { num:4,  name:"Serena",           pos:"CAM", group:"Attack",   app:46, goals:6,  assists:28, cc:94,  sot:19,  mvp:7,  rating:9.3, yc:0, rc:0, badges:["⭐ Top Assist","⭐ World Class","⭐ Highest CC"] },
  // ── MIDFIELD ──
  { num:5,  name:"Elena",            pos:"CM",  group:"Midfield", app:46, goals:4,  assists:5,  cc:31,  tkl:3.3, mvp:2,  rating:8.0, yc:0, rc:0, badges:[] },
  { num:6,  name:"Grace Byrne",    pos:"CM",  group:"Midfield", app:46, goals:7,  assists:9,  cc:36,  tkl:4.1, mvp:3,  rating:8.3, yc:0, rc:0, badges:[] },
  // ── DEFENSE ──
  { num:8,  name:"Odette",             pos:"RB",  group:"Defense",  app:46, goals:1,  assists:15, cc:28,  tkl:4.6, mvp:2,  rating:8.2, yc:0, rc:0, badges:[] },
  { num:7,  name:"Esperanza De La Fuente",  pos:"LB",  group:"Defense",  app:46, goals:0,  assists:4,  cc:18,  tkl:5.3, mvp:1,  rating:7.8, yc:0, rc:0, badges:[] },
  { num:9,  name:"Karina Lavigne",    pos:"CB",  group:"Defense",  app:46, goals:2,  assists:4,  cc:7,   tkl:5.9, mvp:1,  rating:8.4, yc:0, rc:0, badges:["⭐ 20 Clean Sheets"] },
  { num:10, name:"Valdis",          pos:"CB",  group:"Defense",  app:46, goals:2,  assists:4,  cc:6,   tkl:5.6, mvp:1,  rating:8.2, yc:0, rc:0, badges:["⭐ 20 Clean Sheets"] },
  // ── GK ──
  { num:11, name:"Emma",       pos:"GK",  group:"GK",       app:46, goals:2, conceded:23, saves:144, cs:20, savePct:"86.2%", penSave:4, mvp:4, rating:8.8, yc:0, rc:0, badges:["⭐ GK Cetak Gol","⭐ Elite"] },
  // ── SUPER SUB ──
  { num:18, name:"Artoria",          pos:"CF",  group:"Super Sub", app:28, goals:3, assists:0, cc:14, mvp:2, rating:7.8, yc:0, rc:0, badges:[] },
  { num:14, name:"Elysia",           pos:"CM",  group:"Super Sub", app:30, goals:1, assists:3, cc:19, mvp:1, rating:7.5, yc:0, rc:0, badges:[] },
  { num:16, name:"Rita Rossweisse",  pos:"CB", group:"Super Sub", app:30, goals:1, assists:2, cc:8,  mvp:0, rating:7.2, yc:0, rc:0, badges:[] },
  { num:15, name:"Kujou Sara",       pos:"RB/LB", group:"Super Sub", app:28, goals:0, assists:3, cc:11, mvp:0, rating:7.3, yc:0, rc:0, badges:[] },
  { num:13, name:"Albedo",           pos:"CB",  group:"Super Sub", app:28, goals:3, assists:4, cc:6,  mvp:1, rating:7.6, yc:0, rc:0, badges:[] },
  { num:17, name:"Clorinde",         pos:"ST",  group:"Super Sub", app:28, goals:7, assists:0, cc:16, mvp:3, rating:8.1, yc:0, rc:0, badges:[] },
  { num:12, name:"2B",               pos:"CM",  group:"Super Sub", app:30, goals:1, assists:1, cc:15, mvp:1, rating:7.4, yc:0, rc:0, badges:[] },
];

const MVP_LEADERBOARD_2627 = [
  { num:2,  name:"Chief",      mvp:17 },
  { num:3,  name:"Katya",            mvp:9  },
  { num:1,  name:"Violet Valeria Valencia", mvp:8  },
  { num:4,  name:"Serena",            mvp:7  },
  { num:11, name:"Emma",        mvp:4  },
  { num:6,  name:"Grace Byrne",     mvp:3  },
  { num:17, name:"Clorinde",          mvp:3  },
  { num:5,  name:"Elena",             mvp:2  },
  { num:8,  name:"Odette",              mvp:2  },
  { num:18, name:"Artoria",           mvp:2  },
  { num:7,  name:"Esperanza De La Fuente",   mvp:1  },
  { num:9,  name:"Karina Lavigne",     mvp:1  },
  { num:10, name:"Valdis",           mvp:1  },
  { num:14, name:"Elysia",            mvp:1  },
  { num:13, name:"Albedo",            mvp:1  },
  { num:12, name:"2B",                mvp:1  },
];

const RATING_TIERS_2627 = [
  { tier:"LEGENDARY",  range:"9.5+",  color:"#b7950b", bg:"rgba(241,196,15,0.10)", border:"rgba(241,196,15,0.35)", players:"Chief" },
  { tier:"WORLD CLASS",range:"9.0+",  color:"#8e44ad", bg:"rgba(142,68,173,0.07)", border:"rgba(142,68,173,0.25)", players:"Serena, Katya" },
  { tier:"ELITE",      range:"8.5+",  color:"#1a5c9a", bg:"rgba(26,92,154,0.07)",  border:"rgba(26,92,154,0.22)",  players:"Violet Valeria Valencia, Emma" },
  { tier:"VERY GOOD",  range:"8.0+",  color:"#27ae60", bg:"rgba(39,174,96,0.06)",  border:"rgba(39,174,96,0.2)",   players:"Karina Lavigne, Grace, Odette, Valdis, Elena, Clorinde" },
  { tier:"GOOD",       range:"7.5+",  color:"#f39c12", bg:"rgba(243,156,18,0.06)", border:"rgba(243,156,18,0.2)",  players:"Esperanza, Artoria, Albedo" },
  { tier:"SOLID",      range:"7.0+",  color:"#8a9abf", bg:"rgba(138,154,191,0.06)",border:"rgba(138,154,191,0.2)", players:"Elysia, 2B, Kujou Sara, Rita" },
];

function PlayerStatCard2627({ p, rank }) {
  const photo = PLAYER_PHOTOS[p.num];
  const posColor = POS_COLOR_MAP[p.pos] || "#8a9abf";
  const isGK = p.group === "GK";
  const medals = ["🥇","🥈","🥉"];

  return (
    <div style={{
      background:"#fff", borderRadius:16,
      border:"1.5px solid #e8eef6",
      overflow:"hidden",
      boxShadow:"0 2px 12px rgba(0,0,0,0.06)",
      display:"flex", flexDirection:"column",
    }}>
      {/* Photo — square */}
      <div style={{ position:"relative", width:"100%", paddingTop:"100%", background:`linear-gradient(160deg,${posColor}22,${posColor}08)` }}>
        <div style={{ position:"absolute", inset:0 }}>
          {photo ? (
            <img src={photo} alt={p.name} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top center" }}/>
          ) : (
            <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <svg viewBox="0 0 100 100" fill="none" width="60%" height="60%">
                <circle cx="50" cy="35" r="22" fill={posColor} opacity="0.35"/>
                <ellipse cx="50" cy="85" rx="34" ry="24" fill={posColor} opacity="0.28"/>
              </svg>
            </div>
          )}
        </div>
        {/* Rank badge */}
        {rank <= 3 ? (
          <div style={{ position:"absolute", top:8, left:8, fontSize:20, lineHeight:1, filter:"drop-shadow(0 1px 3px rgba(0,0,0,0.3))" }}>{medals[rank-1]}</div>
        ) : (
          <div style={{ position:"absolute", top:8, left:8, background:"rgba(0,0,0,0.55)", color:"#fff", fontSize:10, fontWeight:800, padding:"2px 7px", borderRadius:99, letterSpacing:0.5 }}>#{rank}</div>
        )}
        {/* Pos badge */}
        <div style={{ position:"absolute", top:8, right:8, background:posColor, color:"#fff", fontSize:10, fontWeight:800, padding:"3px 9px", borderRadius:99, letterSpacing:0.8, boxShadow:"0 2px 6px rgba(0,0,0,0.25)" }}>{p.pos}</div>
        {/* Rating badge */}
        {p.rating && (
          <div style={{ position:"absolute", bottom:8, right:8, background:"linear-gradient(135deg,#0d2952,#1a5c9a)", color:"#f1c40f", fontFamily:"'Bebas Neue',sans-serif", fontSize:18, letterSpacing:1, padding:"3px 10px", borderRadius:8, boxShadow:"0 2px 8px rgba(0,0,0,0.3)" }}>{p.rating}</div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding:"10px 12px 12px", flex:1 }}>
        <div style={{ fontWeight:800, fontSize:13, color:"#1a2e4a", lineHeight:1.2, marginBottom:4 }}>{p.name}</div>
        {p.badges.length > 0 && (
          <div style={{ display:"flex", flexWrap:"wrap", gap:3, marginBottom:6 }}>
            {p.badges.map((b,i) => (
              <span key={i} style={{ fontSize:8.5, fontWeight:700, color:"#7a3a9a", background:"#f0e8fa", border:"1px solid #d8c8f0", padding:"1px 6px", borderRadius:99 }}>{b}</span>
            ))}
          </div>
        )}
        {isGK ? (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"3px 8px" }}>
            {[["App",p.app],["Goals",p.goals],["Conceded",p.conceded],["Saves",p.saves],["CS",p.cs],["Save%",p.savePct],["Pen Save",p.penSave],["MVP",p.mvp]].map(([l,v])=>(
              <div key={l} style={{ display:"flex", justifyContent:"space-between", borderBottom:"1px solid #f0f4ff", paddingBottom:2 }}>
                <span style={{ fontSize:9, color:"#8a9abf", fontWeight:600 }}>{l}</span>
                <span style={{ fontSize:10, fontWeight:800, color:"#1a2e4a" }}>{v}</span>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"3px 8px" }}>
            {[
              ["App", p.app],
              ["Goals", p.goals],
              ["Assists", p.assists],
              ["CC", p.cc],
              ...(p.tkl !== undefined ? [["Tkl/G", p.tkl]] : [["SoT", p.sot]]),
              ["MVP", p.mvp],
            ].map(([l,v])=>(
              <div key={l} style={{ display:"flex", justifyContent:"space-between", borderBottom:"1px solid #f0f4ff", paddingBottom:2 }}>
                <span style={{ fontSize:9, color:"#8a9abf", fontWeight:600 }}>{l}</span>
                <span style={{ fontSize:10, fontWeight:800, color: l==="Goals"?"#e74c3c": l==="Assists"?"#3498db":"#1a2e4a" }}>{v}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── SEASON 2027/28 PLAYER STAT ───────────────────────────────────────────────
const PLAYER_STAT_DATA_2728 = [
  // ── ATTACK ──
  { num:1,  name:"Violet Valeria Valencia", pos:"ST",  group:"Attack",    app:42, goals:23, assists:6,  cc:38,  sot:71,  mvp:9,  rating:8.9, yc:4, rc:0, badges:["⭐ Top Scorer #2 PL","⭐ World Class"] },
  { num:2,  name:"Chief",      pos:"RW",  group:"Attack",    app:42, goals:18, assists:7,  cc:52,  sot:64,  mvp:8,  rating:8.7, yc:6, rc:1, badges:["⭐ World Class"] },
  { num:3,  name:"Katya",            pos:"LW",  group:"Attack",    app:42, goals:18, assists:5,  cc:44,  sot:59,  mvp:7,  rating:8.6, yc:5, rc:1, badges:["⭐ World Class","⭐ RC Pertama Karir"] },
  { num:4,  name:"Serena",            pos:"CAM", group:"Attack",    app:42, goals:4,  assists:13, cc:71,  sot:14,  mvp:6,  rating:8.8, yc:2, rc:0, badges:["⭐ Top Assist Tim","⭐ World Class","⭐ Highest CC"] },
  // ── MIDFIELD ──
  { num:5,  name:"Elena",             pos:"CM",  group:"Midfield",  app:42, goals:3,  assists:4,  cc:27,  tkl:3.4, mvp:2,  rating:7.8, yc:4, rc:0, badges:[] },
  { num:6,  name:"Grace Byrne",     pos:"CM",  group:"Midfield",  app:42, goals:2,  assists:5,  cc:24,  tkl:4.0, mvp:1,  rating:7.7, yc:6, rc:0, badges:[] },
  // ── DEFENSE ──
  { num:8,  name:"Odette",              pos:"RB",  group:"Defense",   app:42, goals:1,  assists:8,  cc:19,  tkl:4.5, mvp:1,  rating:7.9, yc:7, rc:0, badges:[] },
  { num:7,  name:"Esperanza De La Fuente",   pos:"LB",  group:"Defense",   app:42, goals:1,  assists:3,  cc:14,  tkl:5.1, mvp:1,  rating:7.7, yc:8, rc:0, badges:[] },
  { num:9,  name:"Karina Lavigne",     pos:"CB",  group:"Defense",   app:42, goals:1,  assists:2,  cc:5,   tkl:5.8, mvp:1,  rating:8.1, yc:5, rc:0, badges:[] },
  { num:10, name:"Valdis",           pos:"CB",  group:"Defense",   app:42, goals:1,  assists:1,  cc:4,   tkl:5.4, mvp:0,  rating:7.8, yc:6, rc:1, badges:["⭐ RC Pertama Karir"] },
  // ── GK ──
  { num:11, name:"Emma",        pos:"GK",  group:"GK",        app:42, goals:1, conceded:28, saves:121, cs:13, savePct:"81.2%", penSave:2, mvp:2, rating:8.2, yc:3, rc:0, badges:["⭐ GK Cetak Gol","⭐ Elite"] },
  // ── SUPER SUB ──
  { num:18, name:"Artoria Pendragon", pos:"CF",    group:"Super Sub", app:28, goals:3, assists:1, cc:10, mvp:1, rating:7.5, yc:2, rc:0, badges:[] },
  { num:17, name:"Clorinde",          pos:"ST",    group:"Super Sub", app:28, goals:4, assists:1, cc:11, mvp:1, rating:7.8, yc:3, rc:0, badges:[] },
  { num:14, name:"Elysia",            pos:"CM",    group:"Super Sub", app:30, goals:1, assists:2, cc:13, mvp:0, rating:7.3, yc:1, rc:0, badges:[] },
  { num:16, name:"Rita Rossweisse",   pos:"CB",   group:"Super Sub", app:30, goals:0, assists:1, cc:5,  mvp:0, rating:7.0, yc:4, rc:0, badges:[] },
  { num:12, name:"2B",                pos:"CM",    group:"Super Sub", app:30, goals:1, assists:2, cc:11, mvp:0, rating:7.2, yc:2, rc:0, badges:[] },
  { num:13, name:"Albedo",            pos:"CB",    group:"Super Sub", app:28, goals:1, assists:1, cc:3,  mvp:0, rating:7.3, yc:2, rc:0, badges:[] },
  { num:15, name:"Kujou Sara",        pos:"RB/LB", group:"Super Sub", app:28, goals:0, assists:2, cc:8,  mvp:0, rating:7.1, yc:3, rc:0, badges:[] },
];

const MVP_LEADERBOARD_2728 = [
  { num:1,  name:"Violet Valeria Valencia", mvp:9 },
  { num:2,  name:"Chief",      mvp:8 },
  { num:3,  name:"Katya",            mvp:7 },
  { num:4,  name:"Serena",            mvp:6 },
  { num:11, name:"Emma",        mvp:2 },
  { num:5,  name:"Elena",             mvp:2 },
  { num:8,  name:"Odette",              mvp:1 },
  { num:7,  name:"Esperanza De La Fuente",   mvp:1 },
  { num:9,  name:"Karina Lavigne",     mvp:1 },
  { num:6,  name:"Grace Byrne",     mvp:1 },
  { num:18, name:"Artoria Pendragon", mvp:1 },
  { num:17, name:"Clorinde",          mvp:1 },
  { num:10, name:"Valdis",           mvp:0 },
  { num:14, name:"Elysia",            mvp:0 },
  { num:16, name:"Rita Rossweisse",   mvp:0 },
  { num:15, name:"Kujou Sara",        mvp:0 },
  { num:13, name:"Albedo",            mvp:0 },
  { num:12, name:"2B",                mvp:0 },
];

const RATING_TIERS_2728 = [
  { tier:"WORLD CLASS", range:"8.5+",  color:"#8e44ad", bg:"rgba(142,68,173,0.07)", border:"rgba(142,68,173,0.25)", players:"Violet Valeria Valencia, Serena, Chief, Katya" },
  { tier:"ELITE",       range:"8.0+",  color:"#1a5c9a", bg:"rgba(26,92,154,0.07)",  border:"rgba(26,92,154,0.22)",  players:"Emma, Karina Lavigne" },
  { tier:"VERY GOOD",   range:"7.5+",  color:"#27ae60", bg:"rgba(39,174,96,0.06)",  border:"rgba(39,174,96,0.2)",   players:"Odette, Elena, Valdis, Grace Byrne, Esperanza, Clorinde" },
  { tier:"GOOD",        range:"7.0+",  color:"#f39c12", bg:"rgba(243,156,18,0.06)", border:"rgba(243,156,18,0.2)",  players:"Artoria Pendragon, Albedo, Elysia, 2B, Kujou Sara, Rita" },
];

function PlayerStatScreen2728({ onBack }) {
  const groups = ["Attack","Midfield","Defense","GK","Super Sub"];
  let rankCounter = 0;
  const maxMVP = MVP_LEADERBOARD_2728.filter(r => r.mvp > 0)[0]?.mvp || 1;

  return (
    <div style={S.homeWrap}>
      <header style={S.header}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={onBack} style={S.backBtn}>← Back</button>
          <VelvetLogo size={38}/>
          <div>
            <div style={S.headerTitle}>PLAYER STATISTIC</div>
            <div style={S.headerSub}>Velvet Kicks FC — Musim 2027/28</div>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={S.liveBadge}>● FINAL</div>
          <div style={S.seasonTag}>Premier League · 42 Laga</div>
        </div>
      </header>

      {/* Top 5 rating strip */}
      <div style={{ background:"linear-gradient(135deg,#0d2952 0%,#1a5c9a 60%,#8e44ad 100%)", padding:"10px 16px", flexShrink:0, display:"flex", gap:6, overflowX:"auto" }}>
        <div style={{ fontSize:9, fontWeight:800, color:"rgba(255,255,255,0.45)", letterSpacing:2, textTransform:"uppercase", alignSelf:"center", marginRight:4, whiteSpace:"nowrap" }}>Top Rating</div>
        {[{name:"Violet",rating:"8.9",num:1},{name:"Serena",rating:"8.8",num:4},{name:"Chief",rating:"8.7",num:2},{name:"Katya",rating:"8.6",num:3},{name:"Emma",rating:"8.2",num:11}].map((p,i)=>(
          <div key={p.num} style={{ background:"rgba(255,255,255,0.10)", borderRadius:10, padding:"5px 10px", display:"flex", alignItems:"center", gap:7, border:"1px solid rgba(255,255,255,0.12)", flexShrink:0 }}>
            <span style={{ fontSize:12 }}>{["🥇","🥈","🥉","4️⃣","5️⃣"][i]}</span>
            <span style={{ fontSize:11, fontWeight:700, color:"rgba(255,255,255,0.85)" }}>{p.name}</span>
            <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:17, color:"#f1c40f", letterSpacing:0.5 }}>{p.rating}</span>
          </div>
        ))}
      </div>

      <div style={{ flex:1, overflowY:"auto", padding:"14px 14px 28px" }}>

        {/* Player cards by group */}
        {groups.map(group => {
          const players = PLAYER_STAT_DATA_2728.filter(p => p.group === group);
          if (!players.length) return null;
          const cfg = GROUP_CONFIG[group];
          return (
            <div key={group} style={{ marginBottom:20 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
                <div style={{ height:2, flex:"0 0 12px", background:cfg.color, borderRadius:99 }}/>
                <div style={{ fontSize:11, fontWeight:800, color:cfg.color, letterSpacing:2, textTransform:"uppercase" }}>{cfg.label}</div>
                <div style={{ flex:1, height:1, background:cfg.color+"33" }}/>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                {players.map(p => { rankCounter++; return <PlayerStatCard2627 key={p.num} p={p} rank={rankCounter}/>; })}
              </div>
            </div>
          );
        })}

        {/* MVP Leaderboard */}
        <div style={{ marginBottom:20 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
            <div style={{ height:2, flex:"0 0 12px", background:"#f39c12", borderRadius:99 }}/>
            <div style={{ fontSize:11, fontWeight:800, color:"#f39c12", letterSpacing:2, textTransform:"uppercase" }}>🏅 MVP Leaderboard</div>
            <div style={{ flex:1, height:1, background:"#f39c1233" }}/>
          </div>
          <div style={{ background:"#fff", borderRadius:14, border:"1.5px solid #e8eef6", overflow:"hidden", boxShadow:"0 2px 8px rgba(0,0,0,0.05)" }}>
            {MVP_LEADERBOARD_2728.map((row, i) => {
              const photo = PLAYER_PHOTOS[row.num];
              const barW = row.mvp > 0 ? Math.round((row.mvp / maxMVP) * 100) : 0;
              const medals = ["🥇","🥈","🥉"];
              return (
                <div key={row.num} style={{ display:"flex", alignItems:"center", gap:10, padding:"7px 12px", background: i%2===0?"#fff":"#fafbff", borderBottom:"1px solid #f0f4ff" }}>
                  <span style={{ width:20, fontSize:i<3?16:11, textAlign:"center", fontWeight:700, color:"#8a9abf", flexShrink:0 }}>{i<3?medals[i]:i+1}</span>
                  <div style={{ width:32, height:32, borderRadius:"50%", flexShrink:0, overflow:"hidden", border:"1.5px solid #e8eef6", background:"#f0f4ff" }}>
                    {photo ? <img src={photo} alt={row.name} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top center" }}/> :
                      <svg viewBox="0 0 32 32" fill="none" width="100%" height="100%"><circle cx="16" cy="12" r="6" fill="#b0bcd4" opacity="0.6"/><ellipse cx="16" cy="28" rx="10" ry="7" fill="#b0bcd4" opacity="0.5"/></svg>}
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:11, fontWeight:800, color:"#1a2e4a", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{row.name}</div>
                    <div style={{ marginTop:3, height:5, background:"#f0f4ff", borderRadius:99, overflow:"hidden" }}>
                      <div style={{ width:barW+"%", height:"100%", background: i===0?"linear-gradient(90deg,#f1c40f,#e67e22)": i===1?"linear-gradient(90deg,#b0bcd4,#8a9abf)": i===2?"linear-gradient(90deg,#cd7f32,#b06020)":"linear-gradient(90deg,#1a5c9a,#3498db)", borderRadius:99, transition:"width 0.4s" }}/>
                    </div>
                  </div>
                  <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:18, color: i===0?"#f39c12":i===1?"#8a9abf":i===2?"#cd7f32":"#1a2e4a", letterSpacing:0.5, flexShrink:0 }}>{row.mvp > 0 ? row.mvp+"x" : "—"}</div>
                </div>
              );
            })}
            <div style={{ padding:"6px 12px", background:"#f8faff", fontSize:9, color:"#b0bcd4", textAlign:"center", letterSpacing:0.5 }}>Total MVP dibagikan: 38 (1 per pertandingan)</div>
          </div>
        </div>

        {/* Rating Tiers */}
        <div style={{ marginBottom:20 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
            <div style={{ height:2, flex:"0 0 12px", background:"#8e44ad", borderRadius:99 }}/>
            <div style={{ fontSize:11, fontWeight:800, color:"#8e44ad", letterSpacing:2, textTransform:"uppercase" }}>⭐ Kategori Rating</div>
            <div style={{ flex:1, height:1, background:"#8e44ad33" }}/>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
            {RATING_TIERS_2728.map(t => (
              <div key={t.tier} style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 12px", borderRadius:10, background:t.bg, border:`1px solid ${t.border}` }}>
                <div style={{ flexShrink:0 }}>
                  <div style={{ fontSize:10, fontWeight:900, color:t.color, letterSpacing:1 }}>{t.tier}</div>
                  <div style={{ fontSize:9, color:t.color+"99", fontWeight:600 }}>{t.range}</div>
                </div>
                <div style={{ width:1, height:28, background:t.border, flexShrink:0 }}/>
                <div style={{ fontSize:11, color:"#1a2e4a", fontWeight:600 }}>{t.players}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

function PlayerStatScreen2627({ onBack }) {
  const groups = ["Attack","Midfield","Defense","GK","Super Sub"];
  let rankCounter = 0;
  const maxMVP = MVP_LEADERBOARD_2627[0].mvp;

  return (
    <div style={S.homeWrap}>
      <header style={S.header}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={onBack} style={S.backBtn}>← Back</button>
          <VelvetLogo size={38}/>
          <div>
            <div style={S.headerTitle}>PLAYER STATISTIC</div>
            <div style={S.headerSub}>Velvet Kicks FC — Musim 2026/27</div>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={S.liveBadge}>● FINAL</div>
          <div style={S.seasonTag}>Championship · 52 Laga</div>
        </div>
      </header>

      {/* Top 5 rating strip */}
      <div style={{ background:"linear-gradient(135deg,#0d2952 0%,#1a5c9a 60%,#b7950b 100%)", padding:"10px 16px", flexShrink:0, display:"flex", gap:6, overflowX:"auto" }}>
        <div style={{ fontSize:9, fontWeight:800, color:"rgba(255,255,255,0.45)", letterSpacing:2, textTransform:"uppercase", alignSelf:"center", marginRight:4, whiteSpace:"nowrap" }}>Top Rating</div>
        {[{name:"Chief",rating:"9.7",num:2},{name:"Serena",rating:"9.3",num:4},{name:"Katya",rating:"9.2",num:3},{name:"Violet",rating:"8.9",num:1},{name:"Emma",rating:"8.8",num:11}].map((p,i)=>(
          <div key={p.num} style={{ background:"rgba(255,255,255,0.10)", borderRadius:10, padding:"5px 10px", display:"flex", alignItems:"center", gap:7, border:"1px solid rgba(255,255,255,0.12)", flexShrink:0 }}>
            <span style={{ fontSize:12 }}>{["🥇","🥈","🥉","4️⃣","5️⃣"][i]}</span>
            <span style={{ fontSize:11, fontWeight:700, color:"rgba(255,255,255,0.85)" }}>{p.name}</span>
            <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:17, color:"#f1c40f", letterSpacing:0.5 }}>{p.rating}</span>
          </div>
        ))}
      </div>

      <div style={{ flex:1, overflowY:"auto", padding:"14px 14px 28px" }}>

        {/* Player cards by group */}
        {groups.map(group => {
          const players = PLAYER_STAT_DATA_2627.filter(p => p.group === group);
          if (!players.length) return null;
          const cfg = GROUP_CONFIG[group];
          return (
            <div key={group} style={{ marginBottom:20 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
                <div style={{ height:2, flex:"0 0 12px", background:cfg.color, borderRadius:99 }}/>
                <div style={{ fontSize:11, fontWeight:800, color:cfg.color, letterSpacing:2, textTransform:"uppercase" }}>{cfg.label}</div>
                <div style={{ flex:1, height:1, background:cfg.color+"33" }}/>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                {players.map(p => { rankCounter++; return <PlayerStatCard2627 key={p.num} p={p} rank={rankCounter}/>; })}
              </div>
            </div>
          );
        })}

        {/* MVP Leaderboard */}
        <div style={{ marginBottom:20 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
            <div style={{ height:2, flex:"0 0 12px", background:"#f39c12", borderRadius:99 }}/>
            <div style={{ fontSize:11, fontWeight:800, color:"#f39c12", letterSpacing:2, textTransform:"uppercase" }}>🏅 MVP Leaderboard</div>
            <div style={{ flex:1, height:1, background:"#f39c1233" }}/>
          </div>
          <div style={{ background:"#fff", borderRadius:14, border:"1.5px solid #e8eef6", overflow:"hidden", boxShadow:"0 2px 8px rgba(0,0,0,0.05)" }}>
            {MVP_LEADERBOARD_2627.map((row, i) => {
              const photo = PLAYER_PHOTOS[row.num];
              const barW = Math.round((row.mvp / maxMVP) * 100);
              const medals = ["🥇","🥈","🥉"];
              return (
                <div key={row.num} style={{ display:"flex", alignItems:"center", gap:10, padding:"7px 12px", background: i%2===0?"#fff":"#fafbff", borderBottom:"1px solid #f0f4ff" }}>
                  <span style={{ width:20, fontSize:i<3?16:11, textAlign:"center", fontWeight:700, color:"#8a9abf", flexShrink:0 }}>{i<3?medals[i]:i+1}</span>
                  <div style={{ width:32, height:32, borderRadius:"50%", flexShrink:0, overflow:"hidden", border:"1.5px solid #e8eef6", background:"#f0f4ff" }}>
                    {photo ? <img src={photo} alt={row.name} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top center" }}/> :
                      <svg viewBox="0 0 32 32" fill="none" width="100%" height="100%"><circle cx="16" cy="12" r="6" fill="#b0bcd4" opacity="0.6"/><ellipse cx="16" cy="28" rx="10" ry="7" fill="#b0bcd4" opacity="0.5"/></svg>}
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:11, fontWeight:800, color:"#1a2e4a", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{row.name}</div>
                    <div style={{ marginTop:3, height:5, background:"#f0f4ff", borderRadius:99, overflow:"hidden" }}>
                      <div style={{ width:barW+"%", height:"100%", background: i===0?"linear-gradient(90deg,#f1c40f,#e67e22)": i===1?"linear-gradient(90deg,#b0bcd4,#8a9abf)": i===2?"linear-gradient(90deg,#cd7f32,#b06020)":"linear-gradient(90deg,#1a5c9a,#3498db)", borderRadius:99, transition:"width 0.4s" }}/>
                    </div>
                  </div>
                  <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:18, color: i===0?"#f39c12":i===1?"#8a9abf":i===2?"#cd7f32":"#1a2e4a", letterSpacing:0.5, flexShrink:0 }}>{row.mvp}x</div>
                </div>
              );
            })}
            <div style={{ padding:"6px 12px", background:"#f8faff", fontSize:9, color:"#b0bcd4", textAlign:"center", letterSpacing:0.5 }}>Total MVP dibagikan: 46 (1 per pertandingan)</div>
          </div>
        </div>

        {/* Rating Tiers */}
        <div style={{ marginBottom:20 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
            <div style={{ height:2, flex:"0 0 12px", background:"#8e44ad", borderRadius:99 }}/>
            <div style={{ fontSize:11, fontWeight:800, color:"#8e44ad", letterSpacing:2, textTransform:"uppercase" }}>⭐ Kategori Rating</div>
            <div style={{ flex:1, height:1, background:"#8e44ad33" }}/>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
            {RATING_TIERS_2627.map(t => (
              <div key={t.tier} style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 12px", borderRadius:10, background:t.bg, border:`1px solid ${t.border}` }}>
                <div style={{ flexShrink:0 }}>
                  <div style={{ fontSize:10, fontWeight:900, color:t.color, letterSpacing:1 }}>{t.tier}</div>
                  <div style={{ fontSize:9, color:t.color+"99", fontWeight:600 }}>{t.range}</div>
                </div>
                <div style={{ width:1, height:28, background:t.border, flexShrink:0 }}/>
                <div style={{ fontSize:11, color:"#1a2e4a", fontWeight:600 }}>{t.players}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}


const GROUP_CONFIG = {
  "Attack":    { label:"⚔️ Attack",    color:"#e74c3c", bg:"#fdecea" },
  "Midfield":  { label:"🔷 Midfield",  color:"#f39c12", bg:"#fff8e1" },
  "Defense":   { label:"🛡️ Defense",  color:"#27ae60", bg:"#e8f5ee" },
  "GK":        { label:"🧤 Goalkeeper", color:"#8e44ad", bg:"#f5eaff" },
  "Super Sub": { label:"⚡ Super Sub", color:"#f97316", bg:"#fff3e0" },
};

const POS_COLOR_MAP = {
  ST:"#e74c3c", CF:"#e74c3c", LW:"#e74c3c", RW:"#e74c3c",
  CAM:"#f39c12", CM:"#f39c12", CDM:"#2980b9",
  RB:"#27ae60", LB:"#27ae60", CB:"#27ae60", "RB/LB":"#27ae60",
  GK:"#8e44ad",
};

// ── Full-screen Player Detail ─────────────────────────────────────────────────
// ── Stat Bar Thresholds (per match, League One context) ───────────────────────
const STAT_THRESHOLDS = {
  // Shooting
  goals:       { wc:0.55, good:0.32, avg:0.15, lb:false },
  penGoals:    { wc:0.12, good:0.06, avg:0.02, lb:false },
  shots:       { wc:2.8,  good:1.8,  avg:1.0,  lb:false },
  sot:         { wc:1.6,  good:1.0,  avg:0.5,  lb:false },
  topSpeed:    { wc:34,   good:31,   avg:28,   lb:false, raw:true },
  // Passing
  assists:     { wc:0.28, good:0.16, avg:0.07, lb:false },
  keyPass:     { wc:1.4,  good:0.9,  avg:0.4,  lb:false },
  throughBall: { wc:0.35, good:0.2,  avg:0.08, lb:false },
  cc:          { wc:1.8,  good:1.1,  avg:0.5,  lb:false },
  bigChance:   { wc:0.55, good:0.30, avg:0.12, lb:false },
  pasAcc:      { wc:85,   good:74,   avg:63,   lb:false, raw:true },
  sucCross:    { wc:0.45, good:0.25, avg:0.08, lb:false },
  crosses:     { wc:1.4,  good:0.8,  avg:0.3,  lb:false },
  longBalls:   { wc:0.75, good:0.45, avg:0.18, lb:false },
  // Possession
  sucDri:      { wc:2.8,  good:1.8,  avg:0.9,  lb:false },
  touches:     { wc:42,   good:32,   avg:22,   lb:false },
  dispossessed:{ wc:0.8,  good:1.3,  avg:2.0,  lb:true  },
  recoveries:  { wc:2.4,  good:1.6,  avg:0.9,  lb:false },
  duelWon:     { wc:4.8,  good:3.2,  avg:1.8,  lb:false },
  // Defending
  tkl:         { wc:1.1,  good:0.7,  avg:0.35, lb:false },
  intercept:   { wc:0.45, good:0.28, avg:0.12, lb:false },
  clearance:   { wc:0.8,  good:0.45, avg:0.18, lb:false },
  blocks:      { wc:0.28, good:0.17, avg:0.07, lb:false },
  aerialsWon:  { wc:1.4,  good:0.8,  avg:0.35, lb:false },
  defContrib:  { wc:1.4,  good:0.9,  avg:0.45, lb:false },
  // GK
  saves:       { wc:3.2,  good:2.2,  avg:1.3,  lb:false },
  penSave:     { wc:0.1,  good:0.05, avg:0.01, lb:false },
  cs:          { wc:0.45, good:0.3,  avg:0.15, lb:false },
  conceded:    { wc:0.35, good:0.55, avg:0.85, lb:true  },
  // Discipline
  mvp:         { wc:0.18, good:0.09, avg:0.04, lb:false },
  yc:          { wc:0.06, good:0.12, avg:0.22, lb:true  },
  rc:          { wc:0,    good:0.01, avg:0.025, lb:true  },
  fouls:       { wc:0.55, good:0.95, avg:1.5,  lb:true  },
  offside:     { wc:0.55, good:0.38, avg:0.18, lb:true  },
};

function getStatTier(key, rawVal, app) {
  const t = STAT_THRESHOLDS[key];
  if (!t || rawVal == null) return null;
  const val = t.raw ? rawVal : rawVal / (app || 1);
  let tier, color;
  if (!t.lb) {
    if (val >= t.wc)       { tier="World Class"; color="#00c97a"; }
    else if (val >= t.good){ tier="Good";        color="#3b9eff"; }
    else if (val >= t.avg) { tier="Average";     color="#f5a623"; }
    else                   { tier="Poor";        color="#ff4d5e"; }
  } else {
    if (val <= t.wc)       { tier="World Class"; color="#00c97a"; }
    else if (val <= t.good){ tier="Good";        color="#3b9eff"; }
    else if (val <= t.avg) { tier="Average";     color="#f5a623"; }
    else                   { tier="Poor";        color="#ff4d5e"; }
  }
  // Bar width 0–100%
  let pct;
  if (!t.lb) {
    pct = Math.min(100, (val / (t.wc * 1.3)) * 100);
  } else {
    const worst = t.avg * 2.2;
    pct = Math.max(0, Math.min(100, ((worst - val) / (worst - t.wc)) * 100));
  }
  return { tier, color, pct };
}

function PlayerDetailScreen({ p, onBack }) {
  const photo    = PLAYER_PHOTOS[p.num];
  const posColor = POS_COLOR_MAP[p.pos] || "#8a9abf";
  const allPlayers = [...STARTING_XI, ...BENCH];
  const pData    = allPlayers.find(pl => pl.number === p.num);
  const isGK     = p.group === "GK";

  const StatRow = ({ label, value, accent, statKey, rawVal }) => {
    const tierInfo = statKey ? getStatTier(statKey, rawVal ?? value, p.app) : null;
    return (
      <div style={{
        padding:"9px 0", borderBottom:"1px solid rgba(255,255,255,0.06)",
      }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom: tierInfo ? 6 : 0 }}>
          <span style={{ fontSize:12.5, color:"rgba(255,255,255,0.5)", fontWeight:500 }}>{label}</span>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            {tierInfo && (
              <span style={{
                fontSize:9, fontWeight:700, letterSpacing:0.8,
                color: tierInfo.color, textTransform:"uppercase",
                background:`${tierInfo.color}18`, padding:"2px 7px", borderRadius:99,
                border:`1px solid ${tierInfo.color}33`,
              }}>{tierInfo.tier}</span>
            )}
            <span style={{
              fontSize:14, fontWeight:800,
              color: accent || tierInfo?.color || "#fff",
              background: "rgba(255,255,255,0.06)",
              padding:"2px 12px", borderRadius:99, minWidth:40, textAlign:"center",
            }}>{value ?? "—"}</span>
          </div>
        </div>
        {tierInfo && (
          <div style={{ height:4, background:"rgba(255,255,255,0.07)", borderRadius:99, overflow:"hidden" }}>
            <div style={{
              height:"100%", borderRadius:99,
              width:`${tierInfo.pct}%`,
              background:`linear-gradient(90deg, ${tierInfo.color}99, ${tierInfo.color})`,
              transition:"width 0.6s cubic-bezier(0.16,1,0.3,1)",
            }}/>
          </div>
        )}
      </div>
    );
  };

  const SectionTitle = ({ emoji, label, color }) => (
    <div style={{
      display:"flex", alignItems:"center", gap:10,
      margin:"24px 0 4px",
    }}>
      <span style={{ fontSize:16 }}>{emoji}</span>
      <span style={{
        fontFamily:"'Barlow Condensed',sans-serif",
        fontWeight:900, fontSize:15, letterSpacing:2,
        textTransform:"uppercase", color,
      }}>{label}</span>
      <div style={{ flex:1, height:1, background:`${color}44`, marginLeft:4 }}/>
    </div>
  );

  return (
    <div style={{
      height:"100dvh", width:"100%", maxWidth:"100vw",
      background:"#0d1117",
      display:"flex", flexDirection:"column",
      overflow:"hidden",
    }}>

      {/* ── Sticky header ── */}
      <div style={{
        flexShrink:0, display:"flex", alignItems:"center", gap:12,
        padding:"12px 16px",
        background:"rgba(13,17,23,0.96)",
        borderBottom:`1px solid ${posColor}33`,
        backdropFilter:"blur(8px)",
      }}>
        <button onClick={onBack} style={{
          background:"rgba(255,255,255,0.08)", border:"none",
          borderRadius:10, padding:"6px 12px",
          color:"rgba(255,255,255,0.7)", fontSize:13, fontWeight:700,
          cursor:"pointer", flexShrink:0,
        }}>← Back</button>
        <div style={{
          flex:1, fontFamily:"'Barlow Condensed',sans-serif",
          fontWeight:900, fontSize:16, color:"#fff",
          textTransform:"uppercase", letterSpacing:0.5,
          overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap",
        }}>{p.name}</div>
        <div style={{
          background:posColor, color:"#fff",
          fontSize:11, fontWeight:800, padding:"4px 10px",
          borderRadius:99, letterSpacing:1, flexShrink:0,
        }}>{p.pos}</div>
      </div>

      {/* ── Scrollable content ── */}
      <div style={{ flex:1, overflowY:"auto" }}>

        {/* Hero photo banner */}
        <div style={{
          position:"relative", width:"100%",
          background:`linear-gradient(180deg, ${posColor}22 0%, #0d1117 100%)`,
          display:"flex", flexDirection:"column", alignItems:"center",
          paddingTop:24, paddingBottom:0,
        }}>
          {/* Photo */}
          <div style={{
            width:160, height:180, borderRadius:20, overflow:"hidden",
            border:`2px solid ${posColor}55`,
            boxShadow:`0 8px 40px ${posColor}44`,
            background:`${posColor}18`,
            flexShrink:0,
          }}>
            {photo ? (
              <img src={photo} alt={p.name}
                style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top center" }}/>
            ) : (
              <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <svg viewBox="0 0 100 100" fill="none" width="60%">
                  <circle cx="50" cy="35" r="22" fill={posColor} opacity="0.5"/>
                  <ellipse cx="50" cy="85" rx="34" ry="24" fill={posColor} opacity="0.4"/>
                </svg>
              </div>
            )}
          </div>

          {/* Name + identity */}
          <div style={{ textAlign:"center", padding:"16px 20px 0", width:"100%" }}>
            <div style={{
              fontFamily:"'Barlow Condensed',sans-serif",
              fontWeight:900, fontSize:26, color:"#fff",
              textTransform:"uppercase", letterSpacing:1, lineHeight:1.1,
              marginBottom:6,
            }}>{p.name}</div>

            <div style={{ display:"flex", justifyContent:"center", gap:8, flexWrap:"wrap", marginBottom:12 }}>
              {pData?.age && <span style={{ fontSize:11, color:"rgba(255,255,255,0.5)", fontWeight:600 }}>Age {pData.age}</span>}
              {pData?.height && <span style={{ fontSize:11, color:"rgba(255,255,255,0.5)", fontWeight:600 }}>· {pData.height}</span>}
              {pData?.foot && <span style={{ fontSize:11, color:"rgba(255,255,255,0.5)", fontWeight:600 }}>· {pData.foot} foot</span>}
              {pData?.nationality && <span style={{ fontSize:11, color:"rgba(255,255,255,0.5)", fontWeight:600 }}>· {pData.flag} {pData.nationality}</span>}
            </div>

            {/* Pos + archetype */}
            <div style={{ fontSize:12, color:posColor, fontWeight:700, letterSpacing:1, marginBottom:16 }}>
              {p.pos}{pData?.alt ? ` · ${pData.alt}` : ""}
              {pData?.archetype ? <span style={{ color:"rgba(255,255,255,0.35)", fontWeight:500 }}> — {pData.archetype}</span> : ""}
            </div>

            {/* Rating + aura row */}
            <div style={{ display:"flex", justifyContent:"center", gap:10, marginBottom:20, flexWrap:"wrap" }}>
              {p.rating && (
                <div style={{
                  background:"linear-gradient(135deg,#0d2952,#1a5c9a)",
                  borderRadius:10, padding:"6px 16px",
                  display:"flex", alignItems:"center", gap:8,
                }}>
                  <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:28, color:"#f1c40f", letterSpacing:1, lineHeight:1 }}>{p.rating}</span>
                  <span style={{ fontSize:9, color:"rgba(255,255,255,0.5)", fontWeight:700, letterSpacing:1 }}>AVG<br/>RATING</span>
                </div>
              )}
            </div>

            {/* Aura pill */}
            {pData?.aura && (
              <div style={{
                background:"rgba(255,255,255,0.04)", border:`1px solid ${posColor}33`,
                borderRadius:12, padding:"10px 16px", marginBottom:8,
                fontSize:12, color:"rgba(255,255,255,0.55)",
                fontStyle:"italic", lineHeight:1.5, textAlign:"left",
              }}>
                "{pData.aura}"
              </div>
            )}
          </div>

          {/* Gradient fade into content */}
          <div style={{ height:32, width:"100%", background:"linear-gradient(180deg,transparent,#0d1117)" }}/>
        </div>

        {/* ── Stat sections ── */}
        <div style={{ padding:"0 20px 48px" }}>

          {/* ⚽ Shooting */}
          <SectionTitle emoji="⚽" label="Shooting" color="#e74c3c"/>
          <StatRow label="Matches Played" value={p.app}/>
          <StatRow label="Goals" value={p.goals} accent="#e74c3c" statKey="goals"/>
          <StatRow label="Penalty Goals" value={p.penGoals} statKey="penGoals"/>
          <StatRow label="Shots" value={p.shots} statKey="shots"/>
          <StatRow label="Shot on Target" value={p.sot} statKey="sot"/>
          <StatRow label="Top Speed" value={p.topSpeed ? `${p.topSpeed} km/h` : null} statKey="topSpeed" rawVal={p.topSpeed}/>

          {/* 🎯 Passing */}
          <SectionTitle emoji="🎯" label="Passing" color="#3498db"/>
          <StatRow label="Assists" value={p.assists} accent="#3498db" statKey="assists"/>
          <StatRow label="Key Pass" value={p.keyPass} statKey="keyPass"/>
          <StatRow label="Through Ball" value={p.throughBall} statKey="throughBall"/>
          <StatRow label="Chances Created" value={p.cc} statKey="cc"/>
          <StatRow label="Big Chance Created" value={p.bigChance} statKey="bigChance"/>
          <StatRow label="Passing Accuracy" value={p.pasAcc ? `${p.pasAcc}%` : null} statKey="pasAcc" rawVal={p.pasAcc}/>
          <StatRow label="Successful Crosses" value={p.sucCross} statKey="sucCross"/>
          <StatRow label="Crosses" value={p.crosses} statKey="crosses"/>
          <StatRow label="Long Balls" value={p.longBalls} statKey="longBalls"/>

          {/* 🔄 Possession */}
          <SectionTitle emoji="🔄" label="Possession" color="#f39c12"/>
          <StatRow label="Successful Dribbles" value={p.sucDri} statKey="sucDri"/>
          <StatRow label="Touches" value={p.touches} statKey="touches"/>
          <StatRow label="Dispossessed" value={p.dispossessed} statKey="dispossessed"/>
          <StatRow label="Ball Recoveries" value={p.recoveries} statKey="recoveries"/>
          <StatRow label="Duel Won" value={p.duelWon} statKey="duelWon"/>

          {/* 🛡️ Defending */}
          <SectionTitle emoji="🛡️" label="Defending" color="#27ae60"/>
          <StatRow label="Tackles" value={p.tkl} statKey="tkl"/>
          <StatRow label="Interceptions" value={p.intercept} statKey="intercept"/>
          <StatRow label="Clearances" value={p.clearance} statKey="clearance"/>
          <StatRow label="Blocks" value={p.blocks} statKey="blocks"/>
          <StatRow label="Aerials Won" value={p.aerialsWon} statKey="aerialsWon"/>
          <StatRow label="Defensive Contribution" value={p.defContrib} statKey="defContrib"/>
          <StatRow label="Recoveries" value={p.recoveries} statKey="recoveries"/>
          {isGK && <>
            <StatRow label="Saves" value={p.saves} accent="#27ae60" statKey="saves"/>
            <StatRow label="Penalty Saves" value={p.penSave} statKey="penSave"/>
            <StatRow label="Clean Sheets" value={p.cs} accent="#27ae60" statKey="cs"/>
            <StatRow label="Goals Against" value={p.conceded} accent="#e74c3c" statKey="conceded"/>
            <StatRow label="Save %" value={p.savePct ? `${p.savePct}%` : null}/>
          </>}

          {/* 📋 Discipline */}
          <SectionTitle emoji="📋" label="Discipline" color="#8e44ad"/>
          <StatRow label="MVP Awards" value={p.mvp} accent="#f39c12" statKey="mvp"/>
          <StatRow label="Yellow Cards" value={p.yc} accent={p.yc > 0 ? "#f39c12" : null} statKey="yc"/>
          <StatRow label="Red Cards" value={p.rc} accent={p.rc > 0 ? "#e74c3c" : null} statKey="rc"/>
          <StatRow label="Fouls Committed" value={p.fouls} statKey="fouls"/>
          <StatRow label="Offsides" value={p.offside} statKey="offside"/>

          <div style={{ marginTop:20, fontSize:10, color:"rgba(255,255,255,0.2)", textAlign:"center" }}>
            Season 2025/26 · All Competitions · Velvet Kicks FC
          </div>
        </div>
      </div>
    </div>
  );
}

function PlayerStatCard({ p, rank, onSelect }) {
  const photo    = PLAYER_PHOTOS[p.num];
  const posColor = POS_COLOR_MAP[p.pos] || "#8a9abf";
  const isGK  = p.group === "GK";
  const isSub = p.group === "Super Sub";
  const medals = ["🥇","🥈","🥉"];

  return (
    <div
      onClick={() => onSelect(p)}
      style={{
        background:"#fff", borderRadius:16,
        border:"1.5px solid #e8eef6",
        overflow:"hidden",
        boxShadow:"0 2px 12px rgba(0,0,0,0.06)",
        display:"flex", flexDirection:"column",
        cursor:"pointer",
        transition:"transform 0.12s, box-shadow 0.12s",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 6px 20px rgba(0,0,0,0.13)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow="0 2px 12px rgba(0,0,0,0.06)"; }}
    >
      {/* Photo */}
      <div style={{ position:"relative", width:"100%", paddingTop:"100%", background:`linear-gradient(160deg,${posColor}22,${posColor}08)` }}>
        <div style={{ position:"absolute", inset:0 }}>
          {photo ? (
            <img src={photo} alt={p.name}
              style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top center" }}/>
          ) : (
            <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <svg viewBox="0 0 100 100" fill="none" width="60%" height="60%">
                <circle cx="50" cy="35" r="22" fill={posColor} opacity="0.35"/>
                <ellipse cx="50" cy="85" rx="34" ry="24" fill={posColor} opacity="0.28"/>
              </svg>
            </div>
          )}
        </div>
        {rank <= 3 ? (
          <div style={{ position:"absolute", top:8, left:8, fontSize:20, lineHeight:1, filter:"drop-shadow(0 1px 3px rgba(0,0,0,0.3))" }}>{medals[rank-1]}</div>
        ) : (
          <div style={{ position:"absolute", top:8, left:8, background:"rgba(0,0,0,0.55)", color:"#fff", fontSize:10, fontWeight:800, padding:"2px 7px", borderRadius:99, letterSpacing:0.5 }}>#{rank}</div>
        )}
        <div style={{ position:"absolute", top:8, right:8, background:posColor, color:"#fff", fontSize:10, fontWeight:800, padding:"3px 9px", borderRadius:99, letterSpacing:0.8, boxShadow:"0 2px 6px rgba(0,0,0,0.25)" }}>{p.pos}</div>
        {p.rating && (
          <div style={{ position:"absolute", bottom:8, right:8, background:"linear-gradient(135deg,#0d2952,#1a5c9a)", color:"#f1c40f", fontFamily:"'Bebas Neue',sans-serif", fontSize:18, letterSpacing:1, padding:"3px 10px", borderRadius:8, boxShadow:"0 2px 8px rgba(0,0,0,0.3)" }}>{p.rating}</div>
        )}
        <div style={{ position:"absolute", bottom:8, left:8, background:"rgba(0,0,0,0.45)", color:"rgba(255,255,255,0.75)", fontSize:8, fontWeight:700, padding:"2px 6px", borderRadius:99 }}>TAP</div>
      </div>

      {/* Info */}
      <div style={{ padding:"10px 12px 12px", flex:1 }}>
        <div style={{ fontWeight:800, fontSize:13, color:"#1a2e4a", lineHeight:1.2, marginBottom:4 }}>{p.name}</div>
        {p.badges?.length > 0 && (
          <div style={{ display:"flex", flexWrap:"wrap", gap:3, marginBottom:6 }}>
            {p.badges.map((b,i) => (
              <span key={i} style={{ fontSize:9, fontWeight:700, color:"#7a3a9a", background:"#f0e8fa", border:"1px solid #d8c8f0", padding:"1px 6px", borderRadius:99 }}>{b}</span>
            ))}
          </div>
        )}
        {/* Mini stat preview */}
        {isGK ? (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"3px 8px" }}>
            {[["App",p.app],["Conceded",p.conceded],["Saves",p.saves],["CS",p.cs]].map(([lbl,val]) => (
              <div key={lbl} style={{ display:"flex", justifyContent:"space-between", borderBottom:"1px solid #f0f4ff", paddingBottom:2 }}>
                <span style={{ fontSize:9, color:"#8a9abf", fontWeight:600 }}>{lbl}</span>
                <span style={{ fontSize:10, fontWeight:800, color:"#1a2e4a" }}>{val ?? "—"}</span>
              </div>
            ))}
          </div>
        ) : isSub ? (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"3px 8px" }}>
            {[["Goals",p.goals],["Assists",p.assists],["MVP",p.mvp],["YC/RC",`${p.yc}/${p.rc}`]].map(([lbl,val]) => (
              <div key={lbl} style={{ display:"flex", justifyContent:"space-between", borderBottom:"1px solid #f0f4ff", paddingBottom:2 }}>
                <span style={{ fontSize:9, color:"#8a9abf", fontWeight:600 }}>{lbl}</span>
                <span style={{ fontSize:10, fontWeight:800, color: lbl==="YC/RC"&&p.rc>0?"#e74c3c":"#1a2e4a" }}>{val}</span>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"3px 8px" }}>
            {[["App",p.app],["Goals",p.goals],["Assists",p.assists],["CC",p.cc],
              ...(p.tkl !== undefined ? [["Tkl/G",p.tkl]] : [["SoT",p.sot]]),
              ["MVP",p.mvp],["YC",p.yc],["RC",p.rc]].map(([lbl,val]) => (
              <div key={lbl} style={{ display:"flex", justifyContent:"space-between", borderBottom:"1px solid #f0f4ff", paddingBottom:2 }}>
                <span style={{ fontSize:9, color:"#8a9abf", fontWeight:600 }}>{lbl}</span>
                <span style={{ fontSize:10, fontWeight:800, color: lbl==="RC"&&val>0?"#e74c3c":lbl==="Goals"?"#e74c3c":lbl==="Assists"?"#3498db":"#1a2e4a" }}>{val ?? "—"}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function PlayerStatScreen({ onBack }) {
  const groups = ["Attack", "Midfield", "Defense", "GK", "Super Sub"];
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  let rankCounter = 0;

  // When a card is tapped → show full-screen detail
  if (selectedPlayer) {
    return <PlayerDetailScreen p={selectedPlayer} onBack={() => setSelectedPlayer(null)}/>;
  }

  return (
    <div style={S.homeWrap}>
      {/* Header */}
      <header style={S.header}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={onBack} style={S.backBtn}>← Back</button>
          <VelvetLogo size={38}/>
          <div>
            <div style={S.headerTitle}>PLAYER STATISTIC</div>
            <div style={S.headerSub}>Velvet Kicks FC — Season 2025/26</div>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={S.liveBadge}>● LIVE</div>
          <div style={S.seasonTag}>All 46 Matches</div>
        </div>
      </header>

      {/* Top ratings strip */}
      <div style={{ background:"linear-gradient(135deg,#0d2952,#1a5c9a)", padding:"10px 16px", flexShrink:0, display:"flex", gap:6, overflowX:"auto" }}>
        <div style={{ fontSize:9, fontWeight:800, color:"rgba(255,255,255,0.45)", letterSpacing:2, textTransform:"uppercase", alignSelf:"center", marginRight:4, whiteSpace:"nowrap" }}>Top Rating</div>
        {[
          { name:"Chief", rating:"9.4", num:2 },
          { name:"Violet",  rating:"9.1", num:1 },
          { name:"Serena",  rating:"8.9", num:4 },
          { name:"Katya",  rating:"8.7", num:3 },
          { name:"Emma", rating:"8.6", num:11 },
        ].map((p, i) => (
          <div key={p.num} style={{ background:"rgba(255,255,255,0.10)", borderRadius:10, padding:"5px 10px", display:"flex", alignItems:"center", gap:7, border:"1px solid rgba(255,255,255,0.12)", flexShrink:0 }}>
            <span style={{ fontSize:12 }}>{["🥇","🥈","🥉","4️⃣","5️⃣"][i]}</span>
            <span style={{ fontSize:11, fontWeight:700, color:"rgba(255,255,255,0.85)" }}>{p.name}</span>
            <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:17, color:"#f1c40f", letterSpacing:0.5 }}>{p.rating}</span>
          </div>
        ))}
      </div>

      {/* Scrollable grid */}
      <div style={{ flex:1, overflowY:"auto", padding:"14px 14px 28px" }}>
        {groups.map(group => {
          const players = PLAYER_STAT_DATA.filter(p => p.group === group);
          if (!players.length) return null;
          const cfg = GROUP_CONFIG[group];
          return (
            <div key={group} style={{ marginBottom:20 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
                <div style={{ height:2, flex:"0 0 12px", background:cfg.color, borderRadius:99 }}/>
                <div style={{ fontSize:11, fontWeight:800, color:cfg.color, letterSpacing:2, textTransform:"uppercase" }}>{cfg.label}</div>
                <div style={{ flex:1, height:1, background:cfg.color+"33" }}/>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                {players.map(p => {
                  rankCounter++;
                  return <PlayerStatCard key={p.num} p={p} rank={rankCounter} onSelect={setSelectedPlayer}/>;
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


// ── Club Statistics Data ──────────────────────────────────────────────────────
const CLUB_STAT_COMPETITIONS = [
  { name:"League One",  mp:46, w:38, d:6, l:2, gf:112, ga:24, gd:"+88", pts:120 },
  { name:"FA Cup",      mp:1,  w:0,  d:0, l:1, gf:1,   ga:2,  gd:"-1",  pts:null },
  { name:"Carabao Cup", mp:3,  w:2,  d:0, l:1, gf:5,   ga:3,  gd:"+2",  pts:null },
  { name:"TOTAL",       mp:50, w:40, d:6, l:4, gf:118, ga:29, gd:"+89", pts:null, isTotal:true },
];

const CLUB_STAT_HOME_AWAY = [
  { label:"Kandang", emoji:"🏠", mp:23, w:21, d:1, l:1, gf:62, ga:9,  gd:"+53" },
  { label:"Tandang", emoji:"✈️", mp:23, w:17, d:5, l:1, gf:50, ga:15, gd:"+35" },
];

function StatSection({ title, children }) {
  return (
    <div style={{ marginBottom:16 }}>
      <div style={{
        display:"flex", alignItems:"center", gap:8, marginBottom:10,
      }}>
        <div style={{ height:2, flex:"0 0 10px", background:"#1a5c9a", borderRadius:99 }}/>
        <div style={{ fontSize:10, fontWeight:800, color:"#1a5c9a", letterSpacing:2, textTransform:"uppercase" }}>
          {title}
        </div>
        <div style={{ flex:1, height:1, background:"#dde6f6" }}/>
      </div>
      {children}
    </div>
  );
}

function StatRow({ label, value, accent, highlight }) {
  return (
    <div style={{
      display:"flex", justifyContent:"space-between", alignItems:"center",
      padding:"6px 10px", borderRadius:8,
      background: highlight ? "linear-gradient(135deg,rgba(26,92,154,0.07),rgba(26,92,154,0.03))" : "#f8faff",
      marginBottom:3,
      border: highlight ? "1px solid rgba(26,92,154,0.15)" : "1px solid transparent",
    }}>
      <span style={{ fontSize:12, color:"#6a8abf", fontWeight:600 }}>{label}</span>
      <span style={{ fontSize:12, fontWeight:800, color: accent || "#1a2e4a" }}>{value}</span>
    </div>
  );
}

function ClubStatScreen({ onBack }) {
  return (
    <div style={S.homeWrap}>
      {/* Header */}
      <header style={S.header}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={onBack} style={S.backBtn}>← Back</button>
          <VelvetLogo size={38}/>
          <div>
            <div style={S.headerTitle}>CLUB STATISTIC</div>
            <div style={S.headerSub}>Velvet Kicks FC — Musim 2025/26</div>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={S.liveBadge}>● LIVE</div>
          <div style={S.seasonTag}>All Competitions</div>
        </div>
      </header>

      {/* Champion banner */}
      <div style={{
        background:"linear-gradient(135deg,#0d2952 0%,#1a5c9a 60%,#b7950b 100%)",
        padding:"14px 18px",
        display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0,
      }}>
        <div>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:20, letterSpacing:3, color:"#f1c40f", lineHeight:1 }}>
            🏆 JUARA LIGA ONE 2025-2026
          </div>
          <div style={{ fontSize:10, color:"rgba(255,255,255,0.6)", letterSpacing:1.5, marginTop:3 }}>
            Manajer: Violet Valencia · "Mendominasi dari awal hingga akhir musim"
          </div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:36, color:"#f1c40f", lineHeight:1, letterSpacing:1 }}>120</div>
          <div style={{ fontSize:9, color:"rgba(255,255,255,0.5)", letterSpacing:1.5, textTransform:"uppercase" }}>Poin</div>
        </div>
      </div>

      {/* Scrollable content */}
      <div style={{ flex:1, overflowY:"auto", padding:"14px 14px 28px" }}>

        {/* Kompetisi table */}
        <StatSection title="Kompetisi">
          <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", overflow:"hidden", boxShadow:"0 2px 8px rgba(0,0,0,0.05)" }}>
            {/* Header row */}
            <div style={{ display:"grid", gridTemplateColumns:"2fr 0.6fr 0.6fr 0.6fr 0.6fr 0.7fr 0.7fr 0.7fr 0.7fr", gap:2, background:"#f0f4ff", padding:"6px 10px", borderBottom:"1px solid #e8eef6" }}>
              {["Kompetisi","MP","W","D","L","GF","GA","GD","Pts"].map(h => (
                <div key={h} style={{ fontSize:9, fontWeight:800, color:"#7a8a9e", letterSpacing:1, textAlign: h==="Kompetisi"?"left":"center" }}>{h}</div>
              ))}
            </div>
            {CLUB_STAT_COMPETITIONS.map((row, i) => (
              <div key={i} style={{
                display:"grid", gridTemplateColumns:"2fr 0.6fr 0.6fr 0.6fr 0.6fr 0.7fr 0.7fr 0.7fr 0.7fr", gap:2,
                padding:"7px 10px",
                background: row.isTotal ? "linear-gradient(135deg,rgba(26,92,154,0.08),rgba(26,92,154,0.03))" : i%2===0?"#fff":"#fafbff",
                borderLeft: row.isTotal ? "3px solid #1a5c9a" : "3px solid transparent",
                borderTop: row.isTotal ? "1px solid #dde6f6" : "none",
                fontWeight: row.isTotal ? 900 : 600,
              }}>
                <div style={{ fontSize:11, color: row.isTotal?"#1a3a6a":"#1a2e4a", alignSelf:"center" }}>
                  {row.isTotal ? "📊 " : row.name==="League One" ? "🏆 " : row.name==="Carabao Cup" ? "🏆 " : "🏴 "}{row.name}
                </div>
                {[row.mp, row.w, row.d, row.l, row.gf, row.ga, row.gd, row.pts??"-"].map((v,j) => (
                  <div key={j} style={{
                    fontSize:11, textAlign:"center", alignSelf:"center",
                    color: j===1?"#27ae60": j===3?"#e74c3c": j===6? (String(v).startsWith("+")?"#27ae60":"#e74c3c") : "#1a2e4a",
                    fontWeight: row.isTotal?900:700,
                  }}>{v}</div>
                ))}
              </div>
            ))}
          </div>
        </StatSection>

        {/* Performa Keseluruhan */}
        <StatSection title="Performa Keseluruhan">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:8 }}>
            {[
              { label:"Total Laga",   value:"50",    accent:"#1a2e4a" },
              { label:"Menang",       value:"40 (80.0%)", accent:"#27ae60" },
              { label:"Seri",         value:"6 (12.0%)",  accent:"#f39c12" },
              { label:"Kalah",        value:"4 (8.0%)",   accent:"#e74c3c" },
            ].map(item => (
              <div key={item.label} style={{ background:"#fff", borderRadius:10, padding:"10px 12px", border:"1.5px solid #e8eef6", textAlign:"center" }}>
                <div style={{ fontSize:9, fontWeight:700, color:"#8a9abf", letterSpacing:1.5, textTransform:"uppercase", marginBottom:4 }}>{item.label}</div>
                <div style={{ fontSize:14, fontWeight:900, color:item.accent }}>{item.value}</div>
              </div>
            ))}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8 }}>
            {[
              { label:"Total Gol",    value:"118",   accent:"#e74c3c" },
              { label:"Kebobolan",    value:"29",    accent:"#8a9abf" },
              { label:"Selisih Gol",  value:"+89",   accent:"#27ae60" },
              { label:"Gol/Match",    value:"2.36",  accent:"#f39c12" },
              { label:"Kebobolan/M",  value:"0.58",  accent:"#8a9abf" },
              { label:"Clean Sheet",  value:"18",    accent:"#8e44ad" },
            ].map(item => (
              <div key={item.label} style={{ background:"#fff", borderRadius:10, padding:"10px 8px", border:"1.5px solid #e8eef6", textAlign:"center" }}>
                <div style={{ fontSize:8.5, fontWeight:700, color:"#8a9abf", letterSpacing:1.5, textTransform:"uppercase", marginBottom:4 }}>{item.label}</div>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:22, color:item.accent, letterSpacing:1, lineHeight:1 }}>{item.value}</div>
              </div>
            ))}
          </div>
        </StatSection>

        {/* Kandang & Tandang */}
        <StatSection title="Rekor Kandang & Tandang (League One)">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
            {CLUB_STAT_HOME_AWAY.map(row => (
              <div key={row.label} style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", padding:"12px", boxShadow:"0 2px 8px rgba(0,0,0,0.04)" }}>
                <div style={{ fontSize:13, fontWeight:800, color:"#1a2e4a", marginBottom:8 }}>{row.emoji} {row.label}</div>
                {[["MP",row.mp,"#1a2e4a"],["W",row.w,"#27ae60"],["D",row.d,"#f39c12"],["L",row.l,"#e74c3c"],["GF",row.gf,"#e74c3c"],["GA",row.ga,"#8a9abf"],["GD",row.gd,"#1a9e5a"]].map(([l,v,c])=>(
                  <div key={l} style={{ display:"flex", justifyContent:"space-between", borderBottom:"1px solid #f0f4ff", padding:"3px 0" }}>
                    <span style={{ fontSize:10, color:"#8a9abf", fontWeight:600 }}>{l}</span>
                    <span style={{ fontSize:11, fontWeight:800, color:c }}>{v}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ marginTop:8, background:"rgba(26,92,154,0.06)", border:"1px solid rgba(26,92,154,0.18)", borderRadius:8, padding:"8px 12px", fontSize:11, color:"#1a3a6a", fontWeight:700 }}>
            ★ Kandang terkuat di Liga — hanya 1 kekalahan sepanjang musim
          </div>
        </StatSection>

        {/* FA Cup */}
        <StatSection title="FA Cup">
          <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", padding:"12px" }}>
            {[
              ["Babak","Round 3 (Gugur)"],
              ["Lawan","Arsenal FC"],
              ["Hasil","Kalah 1-2", "#e74c3c"],
              ["Pencetak Gol","Chief (1 gol)","#e74c3c"],
              ["Catatan","Penampilan heroik vs tim Premier League"],
            ].map(([l,v,c])=>(
              <div key={l} style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", borderBottom:"1px solid #f0f4ff", padding:"5px 0", gap:8 }}>
                <span style={{ fontSize:11, color:"#8a9abf", fontWeight:600, flexShrink:0 }}>{l}</span>
                <span style={{ fontSize:11, fontWeight:700, color:c||"#1a2e4a", textAlign:"right" }}>{v}</span>
              </div>
            ))}
          </div>
        </StatSection>

        {/* Carabao Cup */}
        <StatSection title="Carabao Cup 2025-2026">
          <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", padding:"12px" }}>
            {[
              ["Babak Masuk","Babak 1"],
              ["Babak Gugur","Babak 3"],
              ["Lawan Babak 3","Newcastle United"],
              ["Hasil","Kalah 0-2","#e74c3c"],
              ["Pencapaian","Gugur Babak 3 (ketemu tim PL)"],
              ["Top Scorer","Chief — 2 gol","#e74c3c"],
              ["Top Assist","Serena — 2 assist","#3498db"],
            ].map(([l,v,c])=>(
              <div key={l} style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", borderBottom:"1px solid #f0f4ff", padding:"5px 0", gap:8 }}>
                <span style={{ fontSize:11, color:"#8a9abf", fontWeight:600, flexShrink:0 }}>{l}</span>
                <span style={{ fontSize:11, fontWeight:700, color:c||"#1a2e4a", textAlign:"right" }}>{v}</span>
              </div>
            ))}
            <div style={{ marginTop:8, display:"flex", flexDirection:"column", gap:4 }}>
              {[
                ["Babak 1","Menang 2-0 vs Exeter City","#27ae60"],
                ["Babak 2","Menang 3-1 vs Coventry City","#27ae60"],
                ["Babak 3","Kalah 0-2 vs Newcastle United","#e74c3c"],
              ].map(([r,h,c])=>(
                <div key={r} style={{ display:"flex", justifyContent:"space-between", padding:"4px 8px", borderRadius:6, background:"#f8faff" }}>
                  <span style={{ fontSize:10, color:"#8a9abf", fontWeight:600 }}>{r}</span>
                  <span style={{ fontSize:10, fontWeight:800, color:c }}>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </StatSection>

        {/* Rekor Beruntun */}
        <StatSection title="Rekor Beruntun">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6 }}>
            {[
              { label:"Win Streak Terpanjang",     value:"14",  sub:"pertandingan beruntun", accent:"#27ae60" },
              { label:"Unbeaten Terpanjang",        value:"21",  sub:"pertandingan beruntun", accent:"#1a5c9a" },
              { label:"Seri Terpanjang",            value:"2",   sub:"pertandingan beruntun", accent:"#f39c12" },
              { label:"Kekalahan Terpanjang",       value:"1",   sub:"tidak pernah 2x berturut", accent:"#e74c3c" },
            ].map(item => (
              <div key={item.label} style={{ background:"#fff", borderRadius:10, padding:"10px 12px", border:"1.5px solid #e8eef6" }}>
                <div style={{ fontSize:8.5, fontWeight:700, color:"#8a9abf", letterSpacing:1, textTransform:"uppercase", marginBottom:4 }}>{item.label}</div>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:28, color:item.accent, lineHeight:1, letterSpacing:1 }}>{item.value}</div>
                <div style={{ fontSize:9, color:"#b0bcd4", marginTop:3 }}>{item.sub}</div>
              </div>
            ))}
          </div>
        </StatSection>

        {/* Serangan & Pertahanan in 2 cols */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:16 }}>
          {/* Serangan */}
          <div>
            <div style={{ fontSize:10, fontWeight:800, color:"#e74c3c", letterSpacing:2, textTransform:"uppercase", marginBottom:8, display:"flex", alignItems:"center", gap:6 }}>
              <div style={{ width:10, height:2, background:"#e74c3c", borderRadius:99 }}/> Serangan
            </div>
            <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", padding:"10px" }}>
              {[
                ["Total Gol","118","#e74c3c"],
                ["Open Play","89","#1a2e4a"],
                ["Set Piece","14","#f39c12"],
                ["Penalti","8","#8e44ad"],
                ["Bunuh Diri Lawan","2","#8a9abf"],
                ["SoT/Match","14.2","#3498db"],
                ["CC/Match","18.7","#1a5c9a"],
                ["Big Chances/M","6.1","#27ae60"],
                ["BC Converted","61.4%","#27ae60"],
              ].map(([l,v,c])=>(
                <div key={l} style={{ display:"flex", justifyContent:"space-between", borderBottom:"1px solid #f0f4ff", padding:"4px 0" }}>
                  <span style={{ fontSize:9.5, color:"#8a9abf", fontWeight:600 }}>{l}</span>
                  <span style={{ fontSize:10, fontWeight:800, color:c }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Pertahanan */}
          <div>
            <div style={{ fontSize:10, fontWeight:800, color:"#27ae60", letterSpacing:2, textTransform:"uppercase", marginBottom:8, display:"flex", alignItems:"center", gap:6 }}>
              <div style={{ width:10, height:2, background:"#27ae60", borderRadius:99 }}/> Pertahanan
            </div>
            <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", padding:"10px" }}>
              {[
                ["Kebobolan","26","#e74c3c"],
                ["Clean Sheet","18","#8e44ad"],
                ["Pen Ditepis","3","#1a5c9a"],
                ["Kebobolan/M","0.55","#8a9abf"],
                ["Saves Total","138","#3498db"],
                ["Save%","85.2%","#27ae60"],
                ["Tackle/Match","24.3","#f39c12"],
                ["Interception/M","18.6","#1a9e5a"],
              ].map(([l,v,c])=>(
                <div key={l} style={{ display:"flex", justifyContent:"space-between", borderBottom:"1px solid #f0f4ff", padding:"4px 0" }}>
                  <span style={{ fontSize:9.5, color:"#8a9abf", fontWeight:600 }}>{l}</span>
                  <span style={{ fontSize:10, fontWeight:800, color:c }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Disiplin */}
        <StatSection title="Statistik Disiplin">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:8 }}>
            {[
              { label:"Yellow Card",   value:"64",   accent:"#f1c40f", bg:"#fff8e1" },
              { label:"Red Card",      value:"3",    accent:"#e74c3c", bg:"#fdecea" },
              { label:"Pelanggaran/M", value:"11.2", accent:"#8a9abf", bg:"#f8faff" },
              { label:"Offside/M",     value:"2.1",  accent:"#3498db", bg:"#eaf4ff" },
            ].map(item => (
              <div key={item.label} style={{ background:item.bg, borderRadius:10, padding:"10px 8px", border:"1.5px solid #e8eef6", textAlign:"center" }}>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:26, color:item.accent, lineHeight:1, letterSpacing:1 }}>{item.value}</div>
                <div style={{ fontSize:8, fontWeight:700, color:"#8a9abf", letterSpacing:1, textTransform:"uppercase", marginTop:4 }}>{item.label}</div>
              </div>
            ))}
          </div>
        </StatSection>

        {/* Top Performers */}
        <StatSection title="Top Performer Klub">
          <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", overflow:"hidden" }}>
            {[
              { label:"🥅 Top Scorer Liga",       value:"Chief",    sub:"30 Liga + 2 Carabao = 32 gol" },
              { label:"🏆 Top Scorer Carabao Cup", value:"Chief",    sub:"2 gol" },
              { label:"🎯 Top Assist Liga",        value:"Serena",          sub:"19 assist" },
              { label:"🎯 Top Assist Carabao Cup", value:"Serena",          sub:"2 assist" },
              { label:"⭐ Most MVP",               value:"Chief",    sub:"14x Man of the Match" },
              { label:"📊 Best Rating",            value:"Chief",    sub:"Rating 9.4" },
              { label:"🧤 Best GK",                value:"Emma",      sub:"138 Saves · 18 CS" },
              { label:"😇 Most Disciplined",       value:"Serena",          sub:"1 YC · 0 RC" },
              { label:"📅 Most Appearances",       value:"Starting XI",     sub:"49/49 semua kompetisi" },
            ].map((row, i) => (
              <div key={i} style={{
                display:"flex", justifyContent:"space-between", alignItems:"center",
                padding:"8px 12px",
                background: i%2===0?"#fff":"#fafbff",
                borderBottom:"1px solid #f0f4ff",
              }}>
                <span style={{ fontSize:11, color:"#6a8abf", fontWeight:600 }}>{row.label}</span>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:11, fontWeight:900, color:"#1a2e4a" }}>{row.value}</div>
                  <div style={{ fontSize:9, color:"#b0bcd4" }}>{row.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </StatSection>

        {/* Penghargaan */}
        <StatSection title="Penghargaan Klub">
          <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
            {[
              { icon:"🏆", title:"Liga One Champions 2025-2026",  sub:"Juara dengan 120 poin",                                accent:"#b7950b", bg:"rgba(241,196,15,0.07)", border:"rgba(241,196,15,0.3)" },
              { icon:"🥇", title:"Top Scorer Liga",               sub:"Chief — 30 gol",                               accent:"#e74c3c", bg:"rgba(231,76,60,0.05)",  border:"rgba(231,76,60,0.2)" },
              { icon:"🥇", title:"Top Assist Liga",               sub:"Serena — 19 assist",                                  accent:"#3498db", bg:"rgba(52,152,219,0.05)", border:"rgba(52,152,219,0.2)" },
              { icon:"🥇", title:"Best XI Liga One",              sub:"Chief, Violet, Serena, K.Lavigne, Emma",       accent:"#8e44ad", bg:"rgba(142,68,173,0.05)", border:"rgba(142,68,173,0.2)" },
              { icon:"⚽", title:"Gol FA Cup",                    sub:"Chief vs Arsenal",                             accent:"#27ae60", bg:"rgba(39,174,96,0.05)",  border:"rgba(39,174,96,0.2)" },
              { icon:"📋", title:"Carabao Cup",                   sub:"Gugur Babak 3 vs Newcastle United (0-2)",             accent:"#8a9abf", bg:"rgba(138,154,191,0.05)",border:"rgba(138,154,191,0.2)" },
            ].map((item, i) => (
              <div key={i} style={{
                display:"flex", alignItems:"center", gap:12,
                padding:"10px 14px", borderRadius:10,
                background:item.bg, border:`1px solid ${item.border}`,
              }}>
                <span style={{ fontSize:22, flexShrink:0 }}>{item.icon}</span>
                <div>
                  <div style={{ fontSize:12, fontWeight:800, color:"#1a2e4a" }}>{item.title}</div>
                  <div style={{ fontSize:10, color:"#8a9abf", marginTop:1 }}>{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </StatSection>

      </div>
    </div>
  );
}

// ── Club Statistics Data 2027/28 ──────────────────────────────────────────────
const CLUB_STAT_COMPETITIONS_2728 = [
  { name:"Premier League", mp:38, w:21, d:11, l:6, gf:56, ga:28, gd:"+28", pts:74 },
  { name:"FA Cup",         mp:4,  w:3,  d:0,  l:1, gf:11, ga:3,  gd:"+8",  pts:null },
  { name:"TOTAL",          mp:42, w:24, d:11, l:7, gf:67, ga:31, gd:"+36", pts:null, isTotal:true },
];

const CLUB_STAT_HOME_AWAY_2728 = [
  { label:"Kandang", emoji:"🏠", mp:19, w:12, d:5, l:2, gf:32, ga:11, gd:"+21" },
  { label:"Tandang", emoji:"✈️", mp:19, w:9,  d:6, l:4, gf:24, ga:17, gd:"+7"  },
];

function ClubStatScreen2728({ onBack }) {
  return (
    <div style={S.homeWrap}>
      <header style={S.header}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={onBack} style={S.backBtn}>← Back</button>
          <VelvetLogo size={38}/>
          <div>
            <div style={S.headerTitle}>CLUB STATISTIC</div>
            <div style={S.headerSub}>Velvet Kicks FC — Musim 2027/28</div>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={S.seasonTag}>All Competitions</div>
        </div>
      </header>

      {/* Runner-up banner */}
      <div style={{
        background:"linear-gradient(135deg,#0d2952 0%,#1a5c9a 50%,#8e44ad 100%)",
        padding:"14px 18px",
        display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0,
      }}>
        <div>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:20, letterSpacing:3, color:"#c0c0c0", lineHeight:1 }}>
            🥈 RUNNER-UP PREMIER LEAGUE 2027-2028
          </div>
          <div style={{ fontSize:10, color:"rgba(255,255,255,0.6)", letterSpacing:1.5, marginTop:3 }}>
            Manajer: Violet Valencia · "Tiga musim, tiga gelar berbeda — legenda sedang lahir!"
          </div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:36, color:"#c0c0c0", lineHeight:1, letterSpacing:1 }}>74</div>
          <div style={{ fontSize:9, color:"rgba(255,255,255,0.5)", letterSpacing:1.5, textTransform:"uppercase" }}>Poin</div>
        </div>
      </div>

      <div style={{ flex:1, overflowY:"auto", padding:"14px 14px 28px" }}>

        {/* Kompetisi table */}
        <StatSection title="Kompetisi">
          <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", overflow:"hidden", boxShadow:"0 2px 8px rgba(0,0,0,0.05)" }}>
            <div style={{ display:"grid", gridTemplateColumns:"2fr 0.6fr 0.6fr 0.6fr 0.6fr 0.7fr 0.7fr 0.7fr 0.7fr", gap:2, background:"#f0f4ff", padding:"6px 10px", borderBottom:"1px solid #e8eef6" }}>
              {["Kompetisi","MP","W","D","L","GF","GA","GD","Pts"].map(h => (
                <div key={h} style={{ fontSize:9, fontWeight:800, color:"#7a8a9e", letterSpacing:1, textAlign: h==="Kompetisi"?"left":"center" }}>{h}</div>
              ))}
            </div>
            {CLUB_STAT_COMPETITIONS_2728.map((row, i) => (
              <div key={i} style={{
                display:"grid", gridTemplateColumns:"2fr 0.6fr 0.6fr 0.6fr 0.6fr 0.7fr 0.7fr 0.7fr 0.7fr", gap:2,
                padding:"7px 10px",
                background: row.isTotal ? "linear-gradient(135deg,rgba(26,92,154,0.08),rgba(26,92,154,0.03))" : i%2===0?"#fff":"#fafbff",
                borderLeft: row.isTotal ? "3px solid #1a5c9a" : "3px solid transparent",
                borderTop: row.isTotal ? "1px solid #dde6f6" : "none",
                fontWeight: row.isTotal ? 900 : 600,
              }}>
                <div style={{ fontSize:11, color: row.isTotal?"#1a3a6a":"#1a2e4a", alignSelf:"center" }}>
                  {row.isTotal ? "📊 " : row.name==="Premier League" ? "🏴󠁧󠁢󠁥󠁮󠁧󠁿 " : "🏴 "}{row.name}
                </div>
                {[row.mp, row.w, row.d, row.l, row.gf, row.ga, row.gd, row.pts??"-"].map((v,j) => (
                  <div key={j} style={{
                    fontSize:11, textAlign:"center", alignSelf:"center",
                    color: j===1?"#27ae60": j===3?"#e74c3c": j===6?(String(v).startsWith("+")?"#27ae60":"#e74c3c"):"#1a2e4a",
                    fontWeight: row.isTotal?900:700,
                  }}>{v}</div>
                ))}
              </div>
            ))}
          </div>
        </StatSection>

        {/* Performa Keseluruhan */}
        <StatSection title="Performa Keseluruhan">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:8 }}>
            {[
              { label:"Total Laga",   value:"42",          accent:"#1a2e4a" },
              { label:"Menang",       value:"24 (57.1%)",  accent:"#27ae60" },
              { label:"Seri",         value:"11 (26.2%)",  accent:"#f39c12" },
              { label:"Kalah",        value:"7 (16.7%)",   accent:"#e74c3c" },
            ].map(item => (
              <div key={item.label} style={{ background:"#fff", borderRadius:10, padding:"10px 12px", border:"1.5px solid #e8eef6", textAlign:"center" }}>
                <div style={{ fontSize:9, fontWeight:700, color:"#8a9abf", letterSpacing:1.5, textTransform:"uppercase", marginBottom:4 }}>{item.label}</div>
                <div style={{ fontSize:14, fontWeight:900, color:item.accent }}>{item.value}</div>
              </div>
            ))}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8 }}>
            {[
              { label:"Total Gol",   value:"67",   accent:"#e74c3c" },
              { label:"Kebobolan",   value:"31",   accent:"#8a9abf" },
              { label:"Selisih Gol", value:"+36",  accent:"#27ae60" },
              { label:"Gol/Match",   value:"1.60", accent:"#f39c12" },
              { label:"Kebobolan/M", value:"0.74", accent:"#8a9abf" },
              { label:"Clean Sheet", value:"13",   accent:"#8e44ad" },
            ].map(item => (
              <div key={item.label} style={{ background:"#fff", borderRadius:10, padding:"10px 8px", border:"1.5px solid #e8eef6", textAlign:"center" }}>
                <div style={{ fontSize:8.5, fontWeight:700, color:"#8a9abf", letterSpacing:1.5, textTransform:"uppercase", marginBottom:4 }}>{item.label}</div>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:22, color:item.accent, letterSpacing:1, lineHeight:1 }}>{item.value}</div>
              </div>
            ))}
          </div>
        </StatSection>

        {/* Kandang & Tandang */}
        <StatSection title="Rekor Kandang & Tandang (Premier League)">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
            {CLUB_STAT_HOME_AWAY_2728.map(row => (
              <div key={row.label} style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", padding:"12px", boxShadow:"0 2px 8px rgba(0,0,0,0.04)" }}>
                <div style={{ fontSize:13, fontWeight:800, color:"#1a2e4a", marginBottom:8 }}>{row.emoji} {row.label}</div>
                {[["MP",row.mp,"#1a2e4a"],["W",row.w,"#27ae60"],["D",row.d,"#f39c12"],["L",row.l,"#e74c3c"],["GF",row.gf,"#e74c3c"],["GA",row.ga,"#8a9abf"],["GD",row.gd,"#1a9e5a"]].map(([l,v,c])=>(
                  <div key={l} style={{ display:"flex", justifyContent:"space-between", borderBottom:"1px solid #f0f4ff", padding:"3px 0" }}>
                    <span style={{ fontSize:10, color:"#8a9abf", fontWeight:600 }}>{l}</span>
                    <span style={{ fontSize:11, fontWeight:800, color:c }}>{v}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ marginTop:8, background:"rgba(26,92,154,0.06)", border:"1px solid rgba(26,92,154,0.18)", borderRadius:8, padding:"8px 12px", fontSize:11, color:"#1a3a6a", fontWeight:700 }}>
            ★ Kandang masih jadi benteng — tandang lebih menantang di PL
          </div>
        </StatSection>

        {/* FA Cup */}
        <StatSection title="FA Cup 2027-2028">
          <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", padding:"12px" }}>
            {[
              ["Babak Masuk","Round of 32 (32 Besar)"],
              ["Babak Gugur","Semi Final"],
              ["Lawan Semi Final","Liverpool FC"],
              ["Hasil Semi Final","Kalah 0-1","#e74c3c"],
              ["Pencapaian","Semi Finalis (2 musim beruntun!)","#b7950b"],
              ["Top Scorer FA Cup","Katya — 4 gol","#e74c3c"],
              ["Top Assist FA Cup","Serena — 4 assist","#3498db"],
            ].map(([l,v,c])=>(
              <div key={l} style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", borderBottom:"1px solid #f0f4ff", padding:"5px 0", gap:8 }}>
                <span style={{ fontSize:11, color:"#8a9abf", fontWeight:600, flexShrink:0 }}>{l}</span>
                <span style={{ fontSize:11, fontWeight:700, color:c||"#1a2e4a", textAlign:"right" }}>{v}</span>
              </div>
            ))}
            <div style={{ marginTop:8, display:"flex", flexDirection:"column", gap:4 }}>
              {[
                ["32 Besar","Menang vs Crystal Palace","#27ae60"],
                ["16 Besar","Menang vs Aston Villa","#27ae60"],
                ["8 Besar","Menang vs Southampton","#27ae60"],
                ["Semi Final","Kalah 0-1 vs Liverpool","#e74c3c"],
              ].map(([r,h,c])=>(
                <div key={r} style={{ display:"flex", justifyContent:"space-between", padding:"4px 8px", borderRadius:6, background:"#f8faff" }}>
                  <span style={{ fontSize:10, color:"#8a9abf", fontWeight:600 }}>{r}</span>
                  <span style={{ fontSize:10, fontWeight:800, color:c }}>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </StatSection>

        {/* Rekor Beruntun */}
        <StatSection title="Rekor Beruntun">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6 }}>
            {[
              { label:"Win Streak Terpanjang",  value:"7",  sub:"pertandingan beruntun",       accent:"#27ae60" },
              { label:"Unbeaten Terpanjang",     value:"14", sub:"pertandingan beruntun",       accent:"#1a5c9a" },
              { label:"Seri Terpanjang",         value:"3",  sub:"pertandingan beruntun",       accent:"#f39c12" },
              { label:"Kekalahan Terpanjang",    value:"2",  sub:"pertandingan berturut-turut", accent:"#e74c3c" },
            ].map(item => (
              <div key={item.label} style={{ background:"#fff", borderRadius:10, padding:"10px 12px", border:"1.5px solid #e8eef6" }}>
                <div style={{ fontSize:8.5, fontWeight:700, color:"#8a9abf", letterSpacing:1, textTransform:"uppercase", marginBottom:4 }}>{item.label}</div>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:28, color:item.accent, lineHeight:1, letterSpacing:1 }}>{item.value}</div>
                <div style={{ fontSize:9, color:"#b0bcd4", marginTop:3 }}>{item.sub}</div>
              </div>
            ))}
          </div>
        </StatSection>

        {/* Serangan & Pertahanan */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:16 }}>
          <div>
            <div style={{ fontSize:10, fontWeight:800, color:"#e74c3c", letterSpacing:2, textTransform:"uppercase", marginBottom:8, display:"flex", alignItems:"center", gap:6 }}>
              <div style={{ width:10, height:2, background:"#e74c3c", borderRadius:99 }}/> Serangan
            </div>
            <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", padding:"10px" }}>
              {[
                ["Total Gol","67","#e74c3c"],
                ["Open Play","51","#1a2e4a"],
                ["Set Piece","9","#f39c12"],
                ["Penalti","5","#8e44ad"],
                ["Bunuh Diri Lawan","2","#8a9abf"],
                ["SoT/Match","11.4","#3498db"],
                ["CC/Match","14.8","#1a5c9a"],
                ["Big Chances/M","4.7","#27ae60"],
                ["BC Converted","54.8%","#27ae60"],
              ].map(([l,v,c])=>(
                <div key={l} style={{ display:"flex", justifyContent:"space-between", borderBottom:"1px solid #f0f4ff", padding:"4px 0" }}>
                  <span style={{ fontSize:9.5, color:"#8a9abf", fontWeight:600 }}>{l}</span>
                  <span style={{ fontSize:10, fontWeight:800, color:c }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize:10, fontWeight:800, color:"#27ae60", letterSpacing:2, textTransform:"uppercase", marginBottom:8, display:"flex", alignItems:"center", gap:6 }}>
              <div style={{ width:10, height:2, background:"#27ae60", borderRadius:99 }}/> Pertahanan
            </div>
            <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", padding:"10px" }}>
              {[
                ["Kebobolan","31","#e74c3c"],
                ["Clean Sheet","13","#8e44ad"],
                ["Pen Ditepis","2","#1a5c9a"],
                ["Kebobolan/M","0.74","#8a9abf"],
                ["Saves Total","121","#3498db"],
                ["Save%","81.2%","#27ae60"],
                ["Tackle/Match","22.7","#f39c12"],
                ["Interception/M","17.1","#1a9e5a"],
              ].map(([l,v,c])=>(
                <div key={l} style={{ display:"flex", justifyContent:"space-between", borderBottom:"1px solid #f0f4ff", padding:"4px 0" }}>
                  <span style={{ fontSize:9.5, color:"#8a9abf", fontWeight:600 }}>{l}</span>
                  <span style={{ fontSize:10, fontWeight:800, color:c }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Disiplin */}
        <StatSection title="Statistik Disiplin">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:8 }}>
            {[
              { label:"Yellow Card",   value:"73",   accent:"#f1c40f", bg:"#fff8e1" },
              { label:"Red Card",      value:"3",    accent:"#e74c3c", bg:"#fdecea" },
              { label:"Pelanggaran/M", value:"12.4", accent:"#8a9abf", bg:"#f8faff" },
              { label:"Offside/M",     value:"2.3",  accent:"#3498db", bg:"#eaf4ff" },
            ].map(item => (
              <div key={item.label} style={{ background:item.bg, borderRadius:10, padding:"10px 8px", border:"1.5px solid #e8eef6", textAlign:"center" }}>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:26, color:item.accent, lineHeight:1, letterSpacing:1 }}>{item.value}</div>
                <div style={{ fontSize:8, fontWeight:700, color:"#8a9abf", letterSpacing:1, textTransform:"uppercase", marginTop:4 }}>{item.label}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop:8, background:"rgba(231,76,60,0.05)", border:"1px solid rgba(231,76,60,0.2)", borderRadius:8, padding:"8px 12px", fontSize:11, color:"#a93226", fontWeight:700 }}>
            ★ Premier League jauh lebih keras — YC naik 15, RC naik 1 vs musim lalu!
          </div>
          <div style={{ marginTop:6, background:"rgba(231,76,60,0.04)", border:"1px solid rgba(231,76,60,0.15)", borderRadius:8, padding:"7px 12px", fontSize:10, color:"#8a9abf", fontWeight:600 }}>
            RC: Chief · Katya · Valdis
          </div>
        </StatSection>

        {/* Top Performers */}
        <StatSection title="Top Performer Klub">
          <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", overflow:"hidden" }}>
            {[
              { label:"🥅 Top Scorer Liga",        value:"Violet Valeria Valencia", sub:"23 gol (Premier League)" },
              { label:"🏴 Top Scorer FA Cup",        value:"Katya",            sub:"4 gol" },
              { label:"🌍 Top Scorer Semua Komp.",   value:"Violet Valeria Valencia", sub:"25 gol total" },
              { label:"🎯 Top Assist Liga",          value:"Serena",            sub:"13 assist" },
              { label:"🎯 Top Assist FA Cup",        value:"Serena",            sub:"4 assist" },
              { label:"🌍 Top Assist Semua Komp.",   value:"Serena",            sub:"17 assist total" },
              { label:"⭐ Most MVP",                 value:"Violet Valeria Valencia", sub:"9x Man of the Match" },
              { label:"📊 Best Rating",              value:"Violet Valeria Valencia", sub:"Rating 8.9" },
              { label:"🧤 Best GK",                  value:"Emma",        sub:"121 Saves · 13 CS · 1 Gol" },
              { label:"😇 Most Disciplined",         value:"Serena",            sub:"2 YC · 0 RC" },
              { label:"📅 Most Appearances",         value:"Starting XI",       sub:"42/42 semua kompetisi" },
            ].map((row, i) => (
              <div key={i} style={{
                display:"flex", justifyContent:"space-between", alignItems:"center",
                padding:"8px 12px",
                background: i%2===0?"#fff":"#fafbff",
                borderBottom:"1px solid #f0f4ff",
              }}>
                <span style={{ fontSize:11, color:"#6a8abf", fontWeight:600 }}>{row.label}</span>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:11, fontWeight:900, color:"#1a2e4a" }}>{row.value}</div>
                  <div style={{ fontSize:9, color:"#b0bcd4" }}>{row.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </StatSection>

        {/* Perbandingan Musim */}
        <StatSection title="Perbandingan Musim">
          <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", overflow:"hidden" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1.4fr 1fr 1fr 1fr", background:"#f0f4ff", padding:"6px 10px", borderBottom:"1px solid #e8eef6" }}>
              {["Statistik","25/26 (L1)","26/27 (Champ)","27/28 (PL)"].map(h=>(
                <div key={h} style={{ fontSize:9, fontWeight:800, color:"#7a8a9e", letterSpacing:1 }}>{h}</div>
              ))}
            </div>
            {[
              ["Pertandingan","50","52","42","↓"],
              ["Menang %","80.0%","90.4%","57.1% ↓","↓"],
              ["Gol Dicetak","118","133","67 ↓","↓"],
              ["Kebobolan","29","26","31 ↑","↑"],
              ["Selisih Gol","+89","+107","+36 ↓","↓"],
              ["Clean Sheet","18","20","13 ↓","↓"],
              ["Poin Liga","120","129","74 ↓","↓"],
              ["Top Scorer","FC (30)","FC (40)","VE (23)","—"],
              ["Top Assist","Serena (19)","Serena (28)","Serena (13)","—"],
              ["FA Cup","R3","Semi Final","Semi Final","="],
              ["Gol/Match","2.36","2.56","1.60 ↓","↓"],
              ["YC / RC","64 / 3","58 / 2","73 / 3 ↑","↑"],
            ].map(([label,v1,v2,v3,arrow], i)=>(
              <div key={label} style={{ display:"grid", gridTemplateColumns:"1.4fr 1fr 1fr 1fr", padding:"6px 10px", background:i%2===0?"#fff":"#fafbff", borderBottom:"1px solid #f0f4ff" }}>
                <span style={{ fontSize:10, color:"#6a8abf", fontWeight:600 }}>{label}</span>
                <span style={{ fontSize:10, fontWeight:700, color:"#8a9abf" }}>{v1}</span>
                <span style={{ fontSize:10, fontWeight:700, color:"#8a9abf" }}>{v2}</span>
                <span style={{ fontSize:10, fontWeight:800, color: arrow==="↑"?"#e74c3c":arrow==="↓"?"#e74c3c":arrow==="="?"#f39c12":"#1a2e4a" }}>{v3}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop:8, display:"flex", flexDirection:"column", gap:6 }}>
            <div style={{ background:"rgba(26,92,154,0.06)", border:"1px solid rgba(26,92,154,0.18)", borderRadius:8, padding:"8px 12px", fontSize:11, color:"#1a3a6a", fontWeight:700 }}>
              ★ Wajar turun — ini debut di Premier League, kasta tertinggi!
            </div>
            <div style={{ background:"rgba(39,174,96,0.06)", border:"1px solid rgba(39,174,96,0.2)", borderRadius:8, padding:"8px 12px", fontSize:11, color:"#1a5c3a", fontWeight:700 }}>
              ★ Serena konsisten Top Assist 3 musim berturut-turut!
            </div>
            <div style={{ background:"rgba(142,68,173,0.06)", border:"1px solid rgba(142,68,173,0.2)", borderRadius:8, padding:"8px 12px", fontSize:11, color:"#6a1a9a", fontWeight:700 }}>
              ★ FA Cup Semi Final 2 musim beruntun — pencapaian luar biasa!
            </div>
          </div>
        </StatSection>

        {/* Penghargaan */}
        <StatSection title="Penghargaan Klub">
          <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
            {[
              { icon:"🥈", title:"Runner-up Premier League 2027-2028",  sub:"74 poin — debut luar biasa di kasta tertinggi", accent:"#8a9abf", bg:"rgba(192,192,192,0.08)", border:"rgba(192,192,192,0.3)" },
              { icon:"🥇", title:"Top Scorer Liga",                      sub:"Violet Valeria Valencia — 23 gol",                   accent:"#e74c3c", bg:"rgba(231,76,60,0.05)",  border:"rgba(231,76,60,0.2)" },
              { icon:"🥇", title:"Top Assist Liga & Semua Kompetisi",    sub:"Serena — 13 liga + 4 FA Cup = 17 total",       accent:"#3498db", bg:"rgba(52,152,219,0.05)", border:"rgba(52,152,219,0.2)" },
              { icon:"🥇", title:"Top Scorer FA Cup",                    sub:"Katya — 4 gol",                               accent:"#e74c3c", bg:"rgba(231,76,60,0.05)",  border:"rgba(231,76,60,0.2)" },
              { icon:"🥇", title:"Best GK",                              sub:"Emma — 121 Saves · 13 CS · 1 Gol",      accent:"#8e44ad", bg:"rgba(142,68,173,0.05)", border:"rgba(142,68,173,0.2)" },
              { icon:"🌟", title:"FA Cup Semi Finalis",                   sub:"Gugur vs Liverpool 0-1",                       accent:"#27ae60", bg:"rgba(39,174,96,0.05)",  border:"rgba(39,174,96,0.2)" },
              { icon:"⚡", title:"Momen Ikonik",                         sub:"Gol sundulan Emma di menit akhir!",      accent:"#f39c12", bg:"rgba(243,156,18,0.05)", border:"rgba(243,156,18,0.2)" },
            ].map((item, i) => (
              <div key={i} style={{
                display:"flex", alignItems:"center", gap:12,
                padding:"10px 14px", borderRadius:10,
                background:item.bg, border:`1px solid ${item.border}`,
              }}>
                <span style={{ fontSize:22, flexShrink:0 }}>{item.icon}</span>
                <div>
                  <div style={{ fontSize:12, fontWeight:800, color:"#1a2e4a" }}>{item.title}</div>
                  <div style={{ fontSize:10, color:"#8a9abf", marginTop:1 }}>{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </StatSection>

      </div>
    </div>
  );
}

// ── Club Statistics Data 2026/27 ──────────────────────────────────────────────
const CLUB_STAT_COMPETITIONS_2627 = [
  { name:"Championship", mp:46, w:42, d:3, l:1,  gf:119, ga:23, gd:"+96",  pts:129 },
  { name:"FA Cup",       mp:6,  w:5,  d:0, l:1,  gf:14,  ga:3,  gd:"+11",  pts:null },
  { name:"TOTAL",        mp:52, w:47, d:3, l:2,  gf:133, ga:26, gd:"+107", pts:null, isTotal:true },
];

const CLUB_STAT_HOME_AWAY_2627 = [
  { label:"Kandang", emoji:"🏠", mp:23, w:22, d:1, l:0, gf:67, ga:8,  gd:"+59" },
  { label:"Tandang", emoji:"✈️", mp:23, w:20, d:2, l:1, gf:52, ga:15, gd:"+37" },
];

function ClubStatScreen2627({ onBack }) {
  return (
    <div style={S.homeWrap}>
      <header style={S.header}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={onBack} style={S.backBtn}>← Back</button>
          <VelvetLogo size={38}/>
          <div>
            <div style={S.headerTitle}>CLUB STATISTIC</div>
            <div style={S.headerSub}>Velvet Kicks FC — Musim 2026/27</div>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={S.seasonTag}>All Competitions</div>
        </div>
      </header>

      {/* Champion banner */}
      <div style={{
        background:"linear-gradient(135deg,#0d2952 0%,#1a5c9a 60%,#b7950b 100%)",
        padding:"14px 18px",
        display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0,
      }}>
        <div>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:20, letterSpacing:3, color:"#f1c40f", lineHeight:1 }}>
            🏆 JUARA CHAMPIONSHIP 2026-2027
          </div>
          <div style={{ fontSize:10, color:"rgba(255,255,255,0.6)", letterSpacing:1.5, marginTop:3 }}>
            Manajer: Violet Valencia · "Dua musim, dua gelar — Premier League menanti!"
          </div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:36, color:"#f1c40f", lineHeight:1, letterSpacing:1 }}>129</div>
          <div style={{ fontSize:9, color:"rgba(255,255,255,0.5)", letterSpacing:1.5, textTransform:"uppercase" }}>Poin</div>
        </div>
      </div>

      <div style={{ flex:1, overflowY:"auto", padding:"14px 14px 28px" }}>

        {/* Kompetisi table */}
        <StatSection title="Kompetisi">
          <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", overflow:"hidden", boxShadow:"0 2px 8px rgba(0,0,0,0.05)" }}>
            <div style={{ display:"grid", gridTemplateColumns:"2fr 0.6fr 0.6fr 0.6fr 0.6fr 0.7fr 0.7fr 0.7fr 0.7fr", gap:2, background:"#f0f4ff", padding:"6px 10px", borderBottom:"1px solid #e8eef6" }}>
              {["Kompetisi","MP","W","D","L","GF","GA","GD","Pts"].map(h => (
                <div key={h} style={{ fontSize:9, fontWeight:800, color:"#7a8a9e", letterSpacing:1, textAlign: h==="Kompetisi"?"left":"center" }}>{h}</div>
              ))}
            </div>
            {CLUB_STAT_COMPETITIONS_2627.map((row, i) => (
              <div key={i} style={{
                display:"grid", gridTemplateColumns:"2fr 0.6fr 0.6fr 0.6fr 0.6fr 0.7fr 0.7fr 0.7fr 0.7fr", gap:2,
                padding:"7px 10px",
                background: row.isTotal ? "linear-gradient(135deg,rgba(26,92,154,0.08),rgba(26,92,154,0.03))" : i%2===0?"#fff":"#fafbff",
                borderLeft: row.isTotal ? "3px solid #1a5c9a" : "3px solid transparent",
                borderTop: row.isTotal ? "1px solid #dde6f6" : "none",
                fontWeight: row.isTotal ? 900 : 600,
              }}>
                <div style={{ fontSize:11, color: row.isTotal?"#1a3a6a":"#1a2e4a", alignSelf:"center" }}>
                  {row.isTotal ? "📊 " : row.name==="Championship" ? "🏆 " : "🏴 "}{row.name}
                </div>
                {[row.mp, row.w, row.d, row.l, row.gf, row.ga, row.gd, row.pts??"-"].map((v,j) => (
                  <div key={j} style={{
                    fontSize:11, textAlign:"center", alignSelf:"center",
                    color: j===1?"#27ae60": j===3?"#e74c3c": j===6?(String(v).startsWith("+")?"#27ae60":"#e74c3c"):"#1a2e4a",
                    fontWeight: row.isTotal?900:700,
                  }}>{v}</div>
                ))}
              </div>
            ))}
          </div>
        </StatSection>

        {/* Performa Keseluruhan */}
        <StatSection title="Performa Keseluruhan">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:8 }}>
            {[
              { label:"Total Laga",   value:"52",         accent:"#1a2e4a" },
              { label:"Menang",       value:"47 (90.4%)", accent:"#27ae60" },
              { label:"Seri",         value:"3 (5.8%)",   accent:"#f39c12" },
              { label:"Kalah",        value:"2 (3.8%)",   accent:"#e74c3c" },
            ].map(item => (
              <div key={item.label} style={{ background:"#fff", borderRadius:10, padding:"10px 12px", border:"1.5px solid #e8eef6", textAlign:"center" }}>
                <div style={{ fontSize:9, fontWeight:700, color:"#8a9abf", letterSpacing:1.5, textTransform:"uppercase", marginBottom:4 }}>{item.label}</div>
                <div style={{ fontSize:14, fontWeight:900, color:item.accent }}>{item.value}</div>
              </div>
            ))}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8 }}>
            {[
              { label:"Total Gol",   value:"133",  accent:"#e74c3c" },
              { label:"Kebobolan",   value:"26",   accent:"#8a9abf" },
              { label:"Selisih Gol", value:"+107", accent:"#27ae60" },
              { label:"Gol/Match",   value:"2.56", accent:"#f39c12" },
              { label:"Kebobolan/M", value:"0.50", accent:"#8a9abf" },
              { label:"Clean Sheet", value:"20",   accent:"#8e44ad" },
            ].map(item => (
              <div key={item.label} style={{ background:"#fff", borderRadius:10, padding:"10px 8px", border:"1.5px solid #e8eef6", textAlign:"center" }}>
                <div style={{ fontSize:8.5, fontWeight:700, color:"#8a9abf", letterSpacing:1.5, textTransform:"uppercase", marginBottom:4 }}>{item.label}</div>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:22, color:item.accent, letterSpacing:1, lineHeight:1 }}>{item.value}</div>
              </div>
            ))}
          </div>
        </StatSection>

        {/* Kandang & Tandang */}
        <StatSection title="Rekor Kandang & Tandang (Championship)">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
            {CLUB_STAT_HOME_AWAY_2627.map(row => (
              <div key={row.label} style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", padding:"12px", boxShadow:"0 2px 8px rgba(0,0,0,0.04)" }}>
                <div style={{ fontSize:13, fontWeight:800, color:"#1a2e4a", marginBottom:8 }}>{row.emoji} {row.label}</div>
                {[["MP",row.mp,"#1a2e4a"],["W",row.w,"#27ae60"],["D",row.d,"#f39c12"],["L",row.l,"#e74c3c"],["GF",row.gf,"#e74c3c"],["GA",row.ga,"#8a9abf"],["GD",row.gd,"#1a9e5a"]].map(([l,v,c])=>(
                  <div key={l} style={{ display:"flex", justifyContent:"space-between", borderBottom:"1px solid #f0f4ff", padding:"3px 0" }}>
                    <span style={{ fontSize:10, color:"#8a9abf", fontWeight:600 }}>{l}</span>
                    <span style={{ fontSize:11, fontWeight:800, color:c }}>{v}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ marginTop:8, background:"rgba(26,92,154,0.06)", border:"1px solid rgba(26,92,154,0.18)", borderRadius:8, padding:"8px 12px", fontSize:11, color:"#1a3a6a", fontWeight:700 }}>
            ★ Kandang SEMPURNA — tidak pernah kalah di rumah sendiri!
          </div>
        </StatSection>

        {/* FA Cup */}
        <StatSection title="FA Cup 2026-2027">
          <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", padding:"12px" }}>
            {[
              ["Babak Masuk","Round of 32 (32 Besar)"],
              ["Babak Gugur","Semi Final"],
              ["Lawan Semi Final","Liverpool FC"],
              ["Hasil Semi Final","Kalah 0-1","#e74c3c"],
              ["Pencapaian","Semi Finalis ★ (Best FA Cup run)","#b7950b"],
              ["Top Scorer FA Cup","Chief — 5 gol","#e74c3c"],
              ["Top Assist FA Cup","Serena — 2 assist","#3498db"],
            ].map(([l,v,c])=>(
              <div key={l} style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", borderBottom:"1px solid #f0f4ff", padding:"5px 0", gap:8 }}>
                <span style={{ fontSize:11, color:"#8a9abf", fontWeight:600, flexShrink:0 }}>{l}</span>
                <span style={{ fontSize:11, fontWeight:700, color:c||"#1a2e4a", textAlign:"right" }}>{v}</span>
              </div>
            ))}
            <div style={{ marginTop:8, display:"flex", flexDirection:"column", gap:4 }}>
              {[["32 Besar","Menang","#27ae60"],["16 Besar","Menang","#27ae60"],["8 Besar","Menang","#27ae60"],["Semi Final","Kalah 0-1 vs Liverpool","#e74c3c"]].map(([r,h,c])=>(
                <div key={r} style={{ display:"flex", justifyContent:"space-between", padding:"4px 8px", borderRadius:6, background:"#f8faff" }}>
                  <span style={{ fontSize:10, color:"#8a9abf", fontWeight:600 }}>{r}</span>
                  <span style={{ fontSize:10, fontWeight:800, color:c }}>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </StatSection>

        {/* Rekor Beruntun */}
        <StatSection title="Rekor Beruntun">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6 }}>
            {[
              { label:"Win Streak Terpanjang",  value:"18", sub:"pertandingan beruntun",      accent:"#27ae60" },
              { label:"Unbeaten Terpanjang",     value:"27", sub:"pertandingan beruntun",      accent:"#1a5c9a" },
              { label:"Kekalahan Terpanjang",    value:"1",  sub:"tidak pernah 2x berturut",   accent:"#e74c3c" },
            ].map(item => (
              <div key={item.label} style={{ background:"#fff", borderRadius:10, padding:"10px 12px", border:"1.5px solid #e8eef6" }}>
                <div style={{ fontSize:8.5, fontWeight:700, color:"#8a9abf", letterSpacing:1, textTransform:"uppercase", marginBottom:4 }}>{item.label}</div>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:28, color:item.accent, lineHeight:1, letterSpacing:1 }}>{item.value}</div>
                <div style={{ fontSize:9, color:"#b0bcd4", marginTop:3 }}>{item.sub}</div>
              </div>
            ))}
          </div>
        </StatSection>

        {/* Serangan & Pertahanan */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:16 }}>
          <div>
            <div style={{ fontSize:10, fontWeight:800, color:"#e74c3c", letterSpacing:2, textTransform:"uppercase", marginBottom:8, display:"flex", alignItems:"center", gap:6 }}>
              <div style={{ width:10, height:2, background:"#e74c3c", borderRadius:99 }}/> Serangan
            </div>
            <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", padding:"10px" }}>
              {[
                ["Total Gol","133","#e74c3c"],
                ["Open Play","104","#1a2e4a"],
                ["Set Piece","17","#f39c12"],
                ["Penalti","8","#8e44ad"],
                ["Bunuh Diri Lawan","4","#8a9abf"],
                ["SoT/Match","15.8","#3498db"],
                ["CC/Match","20.1","#1a5c9a"],
                ["Big Chances/M","6.8","#27ae60"],
                ["BC Converted","63.2%","#27ae60"],
              ].map(([l,v,c])=>(
                <div key={l} style={{ display:"flex", justifyContent:"space-between", borderBottom:"1px solid #f0f4ff", padding:"4px 0" }}>
                  <span style={{ fontSize:9.5, color:"#8a9abf", fontWeight:600 }}>{l}</span>
                  <span style={{ fontSize:10, fontWeight:800, color:c }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize:10, fontWeight:800, color:"#27ae60", letterSpacing:2, textTransform:"uppercase", marginBottom:8, display:"flex", alignItems:"center", gap:6 }}>
              <div style={{ width:10, height:2, background:"#27ae60", borderRadius:99 }}/> Pertahanan
            </div>
            <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", padding:"10px" }}>
              {[
                ["Kebobolan","26","#e74c3c"],
                ["Clean Sheet","20","#8e44ad"],
                ["Pen Ditepis","4","#1a5c9a"],
                ["Kebobolan/M","0.50","#8a9abf"],
                ["Saves Total","144","#3498db"],
                ["Save%","86.2%","#27ae60"],
                ["Tackle/Match","25.1","#f39c12"],
                ["Interception/M","19.4","#1a9e5a"],
              ].map(([l,v,c])=>(
                <div key={l} style={{ display:"flex", justifyContent:"space-between", borderBottom:"1px solid #f0f4ff", padding:"4px 0" }}>
                  <span style={{ fontSize:9.5, color:"#8a9abf", fontWeight:600 }}>{l}</span>
                  <span style={{ fontSize:10, fontWeight:800, color:c }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Disiplin */}
        <StatSection title="Statistik Disiplin">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:8 }}>
            {[
              { label:"Yellow Card",   value:"58",   accent:"#f1c40f", bg:"#fff8e1" },
              { label:"Red Card",      value:"2",    accent:"#e74c3c", bg:"#fdecea" },
              { label:"Pelanggaran/M", value:"10.8", accent:"#8a9abf", bg:"#f8faff" },
              { label:"Offside/M",     value:"1.9",  accent:"#3498db", bg:"#eaf4ff" },
            ].map(item => (
              <div key={item.label} style={{ background:item.bg, borderRadius:10, padding:"10px 8px", border:"1.5px solid #e8eef6", textAlign:"center" }}>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:26, color:item.accent, lineHeight:1, letterSpacing:1 }}>{item.value}</div>
                <div style={{ fontSize:8, fontWeight:700, color:"#8a9abf", letterSpacing:1, textTransform:"uppercase", marginTop:4 }}>{item.label}</div>
              </div>
            ))}
          </div>
        </StatSection>

        {/* Top Performers */}
        <StatSection title="Top Performer Klub">
          <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", overflow:"hidden" }}>
            {[
              { label:"🥅 Top Scorer Liga",       value:"Chief",    sub:"40 gol (Championship)" },
              { label:"🏴 Top Scorer FA Cup",      value:"Chief",    sub:"5 gol" },
              { label:"🌍 Top Scorer Semua Komp.", value:"Chief",    sub:"45 gol total" },
              { label:"🎯 Top Assist Liga",        value:"Serena",          sub:"28 assist" },
              { label:"🎯 Top Assist FA Cup",      value:"Serena",          sub:"2 assist" },
              { label:"🌍 Top Assist Semua Komp.", value:"Serena",          sub:"30 assist total" },
              { label:"⭐ Most MVP",               value:"Chief",    sub:"17x Man of the Match" },
              { label:"📊 Best Rating",            value:"Chief",    sub:"Rating 9.7" },
              { label:"🧤 Best GK",                value:"Emma",      sub:"144 Saves · 20 CS" },
              { label:"😇 Most Disciplined",       value:"Serena & Elysia", sub:"1 YC · 0 RC" },
              { label:"📅 Most Appearances",       value:"Starting XI",     sub:"46/46 Liga" },
            ].map((row, i) => (
              <div key={i} style={{
                display:"flex", justifyContent:"space-between", alignItems:"center",
                padding:"8px 12px",
                background: i%2===0?"#fff":"#fafbff",
                borderBottom:"1px solid #f0f4ff",
              }}>
                <span style={{ fontSize:11, color:"#6a8abf", fontWeight:600 }}>{row.label}</span>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:11, fontWeight:900, color:"#1a2e4a" }}>{row.value}</div>
                  <div style={{ fontSize:9, color:"#b0bcd4" }}>{row.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </StatSection>

        {/* Perbandingan Musim */}
        <StatSection title="Perbandingan Musim">
          <div style={{ background:"#fff", borderRadius:12, border:"1.5px solid #e8eef6", overflow:"hidden" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1.4fr 1fr 1fr", background:"#f0f4ff", padding:"6px 10px", borderBottom:"1px solid #e8eef6" }}>
              {["Statistik","2025/26 (L1)","2026/27 (Champ)"].map(h=>(
                <div key={h} style={{ fontSize:9, fontWeight:800, color:"#7a8a9e", letterSpacing:1 }}>{h}</div>
              ))}
            </div>
            {[
              ["Pertandingan","50","52","↑"],
              ["Menang","40 (80.0%)","47 (90.4%)","↑"],
              ["Gol Dicetak","118","133","↑"],
              ["Kebobolan","29","26","↓"],
              ["Selisih Gol","+89","+107","↑"],
              ["Clean Sheet","18","20","↑"],
              ["Poin Liga","120","129","↑"],
              ["Top Scorer","FC 30","FC 40","↑"],
              ["Top Assist","Serena 19","Serena 28","↑"],
              ["FA Cup","Round 3","Semi Final","↑"],
            ].map(([label,v1,v2,arrow], i)=>(
              <div key={label} style={{ display:"grid", gridTemplateColumns:"1.4fr 1fr 1fr", padding:"6px 10px", background:i%2===0?"#fff":"#fafbff", borderBottom:"1px solid #f0f4ff" }}>
                <span style={{ fontSize:10, color:"#6a8abf", fontWeight:600 }}>{label}</span>
                <span style={{ fontSize:10, fontWeight:700, color:"#8a9abf" }}>{v1}</span>
                <span style={{ fontSize:10, fontWeight:800, color: arrow==="↑"?"#27ae60":arrow==="↓"?"#e74c3c":"#f39c12" }}>{v2} {arrow}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop:8, background:"rgba(39,174,96,0.06)", border:"1px solid rgba(39,174,96,0.2)", borderRadius:8, padding:"8px 12px", fontSize:11, color:"#1a5c3a", fontWeight:700 }}>
            ★ Velvet Kicks makin dominan — semua statistik meningkat!
          </div>
        </StatSection>

        {/* Penghargaan */}
        <StatSection title="Penghargaan Klub">
          <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
            {[
              { icon:"🏆", title:"Championship Champions 2026-2027",  sub:"Juara dengan 129 poin",           accent:"#b7950b", bg:"rgba(241,196,15,0.07)", border:"rgba(241,196,15,0.3)" },
              { icon:"🥇", title:"Top Scorer Liga",                   sub:"Chief — 40 gol",            accent:"#e74c3c", bg:"rgba(231,76,60,0.05)",  border:"rgba(231,76,60,0.2)" },
              { icon:"🥇", title:"Top Assist Liga",                   sub:"Serena — 28 assist",               accent:"#3498db", bg:"rgba(52,152,219,0.05)", border:"rgba(52,152,219,0.2)" },
              { icon:"🥇", title:"Best GK Liga",                      sub:"Emma — 144 Saves · 20 CS",  accent:"#8e44ad", bg:"rgba(142,68,173,0.05)", border:"rgba(142,68,173,0.2)" },
              { icon:"🥇", title:"Top Scorer FA Cup",                 sub:"Chief — 5 gol",             accent:"#e74c3c", bg:"rgba(231,76,60,0.05)",  border:"rgba(231,76,60,0.2)" },
              { icon:"🥇", title:"Top Assist FA Cup",                 sub:"Serena — 2 assist",                accent:"#3498db", bg:"rgba(52,152,219,0.05)", border:"rgba(52,152,219,0.2)" },
              { icon:"🌟", title:"FA Cup Semi Finalis",               sub:"Gugur vs Liverpool 0-1",           accent:"#27ae60", bg:"rgba(39,174,96,0.05)",  border:"rgba(39,174,96,0.2)" },
            ].map((item, i) => (
              <div key={i} style={{
                display:"flex", alignItems:"center", gap:12,
                padding:"10px 14px", borderRadius:10,
                background:item.bg, border:`1px solid ${item.border}`,
              }}>
                <span style={{ fontSize:22, flexShrink:0 }}>{item.icon}</span>
                <div>
                  <div style={{ fontSize:12, fontWeight:800, color:"#1a2e4a" }}>{item.title}</div>
                  <div style={{ fontSize:10, color:"#8a9abf", marginTop:1 }}>{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </StatSection>

      </div>
    </div>
  );
}

// ── Statistics ────────────────────────────────────────────────────────────────
const STATS_MENU_CARDS = [
  {
    id: "club-stat",
    label: "Club Statistic",
    desc: "Season performance, goals & league standings",
    color: "#9a1a3a",
    bg: "#fae8ed",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28">
        <rect x="3" y="10" width="4" height="11" rx="1"/>
        <rect x="10" y="5" width="4" height="16" rx="1"/>
        <rect x="17" y="2" width="4" height="19" rx="1"/>
        <line x1="2" y1="21" x2="22" y2="21"/>
      </svg>
    ),
  },
  {
    id: "player-stat",
    label: "Player Statistic",
    desc: "Individual ratings, goals, assists & attributes",
    color: "#1a5c9a",
    bg: "#e8f0fa",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28">
        <circle cx="12" cy="7" r="4"/>
        <path d="M4 20c0-4.4 3.6-8 8-8s8 3.6 8 8"/>
        <polyline points="16,13 18,16 22,12"/>
      </svg>
    ),
  },
];

const SEASONS = [
  { id:"2025-26", label:"Season 2025/26", sub:"League One",       live:true,  available:true  },
  { id:"2026-27", label:"Season 2026/27", sub:"Championship",     live:false, available:true  },
  { id:"2027-28", label:"Season 2027/28", sub:"Premier League",   live:false, available:true  },
];

const LEAGUE_LOGOS = {
  "League One": "",
  "Championship": "",
  "Premier League": "",
};


function SeasonPickerModal({ current, onSelect, onClose }) {
  return (
    <div
      onClick={onClose}
      style={{
        position:"fixed", inset:0, zIndex:500,
        background:"rgba(11,26,46,0.55)", backdropFilter:"blur(4px)",
        display:"flex", alignItems:"flex-start", justifyContent:"flex-end",
        padding:"70px 16px 0",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background:"#fff", borderRadius:16,
          width:"min(240px,85vw)",
          boxShadow:"0 16px 48px rgba(13,41,82,0.28)",
          overflow:"hidden",
          animation:"popupSlideUp 0.15s ease-out",
        }}
      >
        {/* Modal title */}
        <div style={{
          background:"linear-gradient(135deg,#0d2952,#1a5c9a)",
          padding:"12px 16px",
        }}>
          <div style={{ fontSize:10, fontWeight:800, color:"rgba(255,255,255,0.55)", letterSpacing:2, textTransform:"uppercase" }}>Pilih Musim</div>
          <div style={{ fontSize:13, fontWeight:700, color:"#fff", marginTop:2 }}>Velvet Kicks FC</div>
        </div>

        {/* Season list */}
        <div style={{ padding:"6px 0 8px" }}>
          {SEASONS.map(s => {
            const isSelected = s.id === current;
            return (
              <div
                key={s.id}
                onClick={() => s.available && onSelect(s.id)}
                style={{
                  display:"flex", alignItems:"center", gap:12,
                  padding:"10px 16px",
                  cursor: s.available ? "pointer" : "default",
                  background: isSelected ? "linear-gradient(135deg,rgba(26,92,154,0.10),rgba(26,92,154,0.04))" : "transparent",
                  borderLeft: isSelected ? "3px solid #1a5c9a" : "3px solid transparent",
                  opacity: s.available ? 1 : 0.5,
                  transition:"background 0.12s",
                }}
                onMouseEnter={e => { if(s.available && !isSelected) e.currentTarget.style.background="rgba(0,0,0,0.03)"; }}
                onMouseLeave={e => { if(!isSelected) e.currentTarget.style.background="transparent"; }}
              >
                {/* Icon */}
                <div style={{
                  width:36, height:36, borderRadius:8, flexShrink:0,
                  background:"transparent",
                  display:"flex", alignItems:"center", justifyContent:"center",
                  overflow:"hidden",
                }}>
                  {LEAGUE_LOGOS[s.sub]
                    ? <img src={LEAGUE_LOGOS[s.sub]} alt={s.sub} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                    : <span style={{ fontSize:14 }}>{s.live ? "🔴" : "🔒"}</span>
                  }
                </div>

                {/* Text */}
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:12, fontWeight:800, color: isSelected?"#1a3a6a":"#1a2e4a" }}>{s.label}</div>
                  <div style={{ fontSize:10, color:"#8a9abf", marginTop:1 }}>{s.sub}</div>
                </div>

                {/* Check or lock */}
                {isSelected && <span style={{ color:"#1a5c9a", fontSize:14 }}>✓</span>}
                {!s.available && <span style={{ fontSize:11, color:"#b0bcd4" }}>🔒</span>}
              </div>
            );
          })}
        </div>

        <div style={{ padding:"0 16px 10px", fontSize:9, color:"#c5d0e8", textAlign:"center", letterSpacing:0.5 }}>
          Tap di luar untuk menutup
        </div>
      </div>
    </div>
  );
}


// ── Hall of Fame ──────────────────────────────────────────────────────────────
function ComingSoonScreen({ title, onBack }) {
  return (
    <div style={S.homeWrap}>
      <header style={S.header}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={onBack} style={S.backBtn}>← Back</button>
          <VelvetLogo size={38}/>
          <div>
            <div style={S.headerTitle}>{title.toUpperCase()}</div>
            <div style={S.headerSub}>Velvet Kicks FC</div>
          </div>
        </div>
      </header>
      <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:14, padding:32 }}>
        <div style={{ fontSize:56 }}>🔒</div>
        <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:28, letterSpacing:4, color:"#b0bcd4" }}>COMING SOON</div>
        <div style={{ fontSize:13, color:"#c5d0e8", textAlign:"center", maxWidth:260, lineHeight:1.6 }}>
          Data untuk musim ini belum tersedia. Pantau terus perkembangan Velvet Kicks FC!
        </div>
      </div>
    </div>
  );
}

function StatisticsScreen({ onBack }) {
  const [active, setActive] = useState(null);
  const [subScreen, setSubScreen] = useState(null);
  const [season, setSeason] = useState("2025-26");
  const [showSeasonPicker, setShowSeasonPicker] = useState(false);

  const seasonInfo = SEASONS.find(s => s.id === season);
  const isLiveSeason = season === "2025-26";

  if (subScreen === "club-stat") {
    if (season === "2026-27") return <ClubStatScreen2627 onBack={() => setSubScreen(null)} />;
    if (season === "2027-28") return <ClubStatScreen2728 onBack={() => setSubScreen(null)} />;
    if (!isLiveSeason) return <ComingSoonScreen title="Club Statistic" onBack={() => setSubScreen(null)} />;
    return <ClubStatScreen onBack={() => setSubScreen(null)} />;
  }

  if (subScreen === "player-stat") {
    if (season === "2026-27") return <PlayerStatScreen2627 onBack={() => setSubScreen(null)} />;
    if (season === "2027-28") return <PlayerStatScreen2728 onBack={() => setSubScreen(null)} />;
    if (!isLiveSeason) return <ComingSoonScreen title="Player Statistic" onBack={() => setSubScreen(null)} />;
    return <PlayerStatScreen onBack={() => setSubScreen(null)} />;
  }

  return (
    <div style={S.homeWrap}>
      {/* Header */}
      <header style={S.header}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={onBack} style={S.backBtn}>← Back</button>
          <VelvetLogo size={38}/>
          <div>
            <div style={S.headerTitle}>STATISTICS</div>
            <div style={S.headerSub}>Performance Analytics</div>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={S.liveBadge}>● LIVE</div>
          {/* Season picker trigger */}
          <button
            onClick={() => setShowSeasonPicker(v => !v)}
            style={{
              ...S.seasonTag,
              cursor:"pointer", border:"1px solid #d0dcf6",
              display:"flex", alignItems:"center", gap:6,
              background: showSeasonPicker ? "#dde6f6" : "#eef2ff",
              transition:"background 0.12s",
            }}
          >
            <span>{seasonInfo.label}</span>
            <span style={{ fontSize:10, color:"#8a9abf" }}>▾</span>
          </button>
        </div>
      </header>

      {/* Hero strip */}
      <div style={S.heroStrip}>
        <div>
          <p style={{ color:"#f0ede5", fontWeight:700, fontSize:16, marginBottom:3 }}>Analytics Hub</p>
          <p style={{ color:"#8ab4f8", fontSize:13 }}>
            {seasonInfo.label} · {seasonInfo.sub}
          </p>
        </div>
        <div style={{ fontSize:32, opacity:0.25 }}>📊</div>
      </div>

      {/* Menu cards */}
      <div style={{ ...S.menuGrid, gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))" }}>
        {STATS_MENU_CARDS.map(card => (
          <div key={card.id} onClick={() => setSubScreen(card.id)}
            style={{
              ...S.menuCard,
              background: active===card.id ? card.color : "#fff",
              color: active===card.id ? "#fff" : "#1a2e22",
              transform: active===card.id ? "translateY(-4px)" : "translateY(0)",
              boxShadow: active===card.id ? `0 12px 32px ${card.color}44` : "0 2px 12px rgba(0,0,0,0.07)",
            }}
            onMouseEnter={() => setActive(card.id)}
            onMouseLeave={() => setActive(null)}
          >
            <div style={{
              ...S.cardIcon,
              background: active===card.id ? "rgba(255,255,255,0.18)" : card.bg,
              color: active===card.id ? "#fff" : card.color,
            }}>{card.icon}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700, fontSize:15 }}>{card.label}</div>
              <div style={{ fontSize:12, marginTop:2, fontWeight:500,
                color: active===card.id ? "rgba(255,255,255,0.7)" : "#8a9e8e" }}>{card.desc}</div>
            </div>
            <div style={{ fontSize:26, color: active===card.id ? "rgba(255,255,255,0.7)" : "#ccd6ce" }}>›</div>
          </div>
        ))}
      </div>

      <footer style={S.footer}>
        <span>Velvet Kicks FC © 2025/26</span>
        <span>v2.4.1 — Tactical Engine Ready</span>
      </footer>

      {/* Season picker modal */}
      {showSeasonPicker && (
        <SeasonPickerModal
          current={season}
          onSelect={id => { setSeason(id); setShowSeasonPicker(false); }}
          onClose={() => setShowSeasonPicker(false)}
        />
      )}
    </div>
  );
}


// ── SFX URLs ─────────────────────────────────────────────────────────────────
const SFX_URLS = {
  startWhistle    : "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Velvet%20Kicks%20SFX/start-whistle.mp3",
  ballKick        : "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Velvet%20Kicks%20SFX/ball-kick.mp3",
  netSwish        : "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Velvet%20Kicks%20SFX/net-swish.mp3",
  gkSave          : "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Velvet%20Kicks%20SFX/gk-save.mp3",
  fatigued        : "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Velvet%20Kicks%20SFX/fatigued.mp3",
  blockByWall     : "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Velvet%20Kicks%20SFX/block-by-wall.mp3",
  sessionOver     : "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Velvet%20Kicks%20SFX/Session%20over.mp3",
  takeABreath     : "https://owdzeyfhdqbnznidmobf.supabase.co/storage/v1/object/public/Velvet%20Kicks%20SFX/Shooter%20take%20a%20breath.mp3",
};

// ── SFX Hook ──────────────────────────────────────────────────────────────────
function useSFX() {
  const acRef      = useRef(null);
  const buffers    = useRef({});
  const activeRef  = useRef([]); // stoppable nodes

  function getAC() {
    if (!acRef.current) acRef.current = new (window.AudioContext || window.webkitAudioContext)();
    if (acRef.current.state === "suspended") acRef.current.resume();
    return acRef.current;
  }

  // Preload all SFX on first call
  const loadedRef = useRef(false);
  function preload() {
    if (loadedRef.current) return;
    loadedRef.current = true;
    const ac = getAC();
    Object.entries(SFX_URLS).forEach(([key, url]) => {
      fetch(url)
        .then(r => r.arrayBuffer())
        .then(buf => ac.decodeAudioData(buf))
        .then(decoded => { buffers.current[key] = decoded; })
        .catch(() => {});
    });
  }

  function playBuffer(key, volume = 1.0, stoppable = true) {
    const ac  = getAC();
    preload();
    const buf = buffers.current[key];
    if (!buf) return null;
    const src  = ac.createBufferSource();
    const gain = ac.createGain();
    src.buffer = buf;
    gain.gain.setValueAtTime(volume, ac.currentTime);
    src.connect(gain);
    gain.connect(ac.destination);
    src.start();
    if (stoppable) {
      const node = { src, gain };
      activeRef.current.push(node);
      src.onended = () => {
        activeRef.current = activeRef.current.filter(n => n !== node);
      };
    }
    return { src, gain };
  }

  function stopAll(fadeDuration = 150) {
    const ac    = getAC();
    const toStop = [...activeRef.current];
    activeRef.current = [];
    toStop.forEach(({ src, gain }) => {
      const now = ac.currentTime;
      gain.gain.setValueAtTime(gain.gain.value, now);
      gain.gain.linearRampToValueAtTime(0, now + fadeDuration / 1000);
      src.stop(now + fadeDuration / 1000 + 0.01);
    });
  }

  return {
    preload,
    stopAll,
    startWhistle  : () => playBuffer("startWhistle"),
    ballKick      : () => playBuffer("ballKick"),
    netSwish      : () => playBuffer("netSwish"),
    gkSave        : () => playBuffer("gkSave"),
    blockByWall   : () => playBuffer("blockByWall"),
    sessionOver   : () => playBuffer("sessionOver"),
    takeABreath   : () => playBuffer("takeABreath"),
    // Fatigued: not stoppable, plays naturally
    fatigued      : () => playBuffer("fatigued", 1.0, false),
  };
}

// ── Penalty Training Helpers ──────────────────────────────────────────────────

function ptResolveKick(shooter, keeper, zone, fatiguePen = 0, frustrationPen = 0) {
  // Map full player stats → penalty stats, with live fatigue/frustration applied
  const sh = {
    fin:  Math.max(0, (shooter.stats?.FIN    ?? shooter.fin  ?? 75) - fatiguePen),
    curl: Math.max(0, (shooter.stats?.CURL   ?? shooter.curl ?? 72) - Math.round(fatiguePen * 0.7)),
    kck:  shooter.stats?.KCK_PWR ?? shooter.kck ?? 80,
  };
  const gk = {
    ref:   Math.max(0, (keeper.stats?.REF   ?? keeper.ref   ?? 50) - frustrationPen),
    reach: keeper.stats?.REACH ?? keeper.reach ?? 50,
    catch: Math.max(0, (keeper.stats?.CATCH ?? keeper.catch ?? 50) - Math.round(frustrationPen * 0.6)),
  };
  // guessChance: elite keepers (REF 90+) read shots significantly better
  // REF 50 → ~34%, REF 75 → ~46%, REF 90 → ~54%, REF 99 → ~58%
  const guessChance  = 0.10 + (gk.ref / 99) * 0.48;
  const keeperDives  = Math.random() < guessChance ? zone : Math.floor(Math.random() * 6);
  const saveBase     = gk.ref * 0.4 + gk.reach * 0.35 + gk.catch * 0.25;
  const saveMod      = [8,-10,8,2,-14,2][zone];
  // saveCap scales with REF: average keeper ~0.88, elite (REF 95+) up to 0.96
  const saveCap      = Math.min(0.96, 0.78 + (gk.ref / 99) * 0.18);
  const saveProb     = Math.max(0.04, Math.min(saveCap, (saveBase + saveMod) / 100));
  const scoreBase    = sh.fin * 0.5 + sh.curl * 0.3 + sh.kck * 0.2;
  const scoreMod     = [6,-8,6,0,-12,0][zone];
  const scoreProb    = Math.max(0.30, Math.min(0.98, (scoreBase + scoreMod) / 100));
  let outcome, scored;
  if (keeperDives === zone && Math.random() < saveProb) {
    outcome = "SAVED"; scored = false;
  } else if (Math.random() > scoreProb) {
    const t = ["POST!", "OVER THE BAR!", "WIDE!"];
    outcome = t[Math.floor(Math.random()*3)]; scored = false;
  } else {
    outcome = "GOAL!"; scored = true;
  }
  return { outcome, scored, keeperDives, chosenZone: zone };
}


// ── Free Kick Resolve ─────────────────────────────────────────────────────────
function fkResolveKick(shooter, keeper, zone, fatiguePen = 0, frustrationPen = 0, fkPosition = null) {
  // ── Weak Foot Penalty ──
  // Left  position = uses right foot. Right position = uses left foot.
  // If the foot used is the weak foot, apply penalty based on weakFoot star rating.
  // 5★ → no penalty | 4★ → small | 3★ → moderate | 2★ → large | 1★ → very large
  const preferredFoot = shooter.foot ?? "R";           // "R" or "L"
  const footUsed      = fkPosition === "left" ? "R"    // Left pos → right foot
                      : fkPosition === "right" ? "L"   // Right pos → left foot
                      : preferredFoot;                  // no position picked → use strong foot
  const isWeakFoot    = footUsed !== preferredFoot;
  const weakFootStars = shooter.weakFoot ?? 3;
  // Penalty applied to CURL and SET_PC (accuracy-based stats)
  const weakFootPenMap = { 5: 0, 4: 8, 3: 18, 2: 30, 1: 42 };
  const weakFootPen    = isWeakFoot ? (weakFootPenMap[weakFootStars] ?? 18) : 0;

  const sh = {
    setpc: Math.max(0, (shooter.stats?.SET_PC ?? 72) - fatiguePen - weakFootPen),
    curl:  Math.max(0, (shooter.stats?.CURL   ?? 72) - Math.round(fatiguePen * 0.8) - weakFootPen),
    kck:   shooter.stats?.KCK_PWR ?? 80,
  };
  const gk = {
    ref:   Math.max(0, (keeper.stats?.REF   ?? 50) - frustrationPen),
    reach: keeper.stats?.REACH ?? 50,
    catch: Math.max(0, (keeper.stats?.CATCH ?? 50) - Math.round(frustrationPen * 0.6)),
  };

  // Wall block: zones 3,4,5 (low) harder to clear wall — 0=TopL,1=TopC,2=TopR,3=BotL,4=BotC,5=BotR
  // Curl stat reduces wall block chance: higher curl = better at bending around/over wall.
  // Base chances calibrated at Curl=72 (average). curlFactor shifts prob up or down per zone weight.
  const baseWallChance = [0.04, 0.08, 0.04, 0.18, 0.24, 0.18][zone];
  const curlFactor     = (sh.curl - 72) / 100; // positive = above avg, negative = below avg
  const zoneWallWeight = [0.6,   1.0,   0.6,  1.4,   1.8,  1.4][zone]; // low zones penalized more
  const wallBlockChance = Math.max(0.01, Math.min(0.55, baseWallChance - curlFactor * zoneWallWeight * 0.18));
  if (Math.random() < wallBlockChance) {
    return { outcome: "BLOCKED BY WALL!", scored: false, keeperDives: null, chosenZone: zone, wallBlock: true };
  }

  // FK harder than penalty — lower scoreBase, higher miss chance
  const scoreBase = sh.setpc * 0.45 + sh.curl * 0.35 + sh.kck * 0.2;
  const scoreMod  = [4, -10, 4, -2, -16, -2][zone]; // top corners easier, bottom centre hardest
  const scoreProb = Math.max(0.18, Math.min(0.88, (scoreBase + scoreMod) / 100));

  // Keeper guess chance lower on FK (ball curves)
  const guessChance = (gk.ref / 99) * 0.28;
  const keeperDives = Math.random() < guessChance ? zone : Math.floor(Math.random() * 6);

  const saveBase = gk.ref * 0.42 + gk.reach * 0.38 + gk.catch * 0.20;
  const saveMod  = [6, -12, 6, 2, -16, 2][zone];
  const saveProb = Math.max(0.03, Math.min(0.82, (saveBase + saveMod) / 100));

  let outcome, scored;
  if (keeperDives === zone && Math.random() < saveProb) {
    outcome = "SAVED"; scored = false;
  } else if (Math.random() > scoreProb) {
    const t = ["OVER THE BAR!", "WIDE LEFT!", "WIDE RIGHT!", "POST!"];
    outcome = t[Math.floor(Math.random() * t.length)]; scored = false;
  } else {
    outcome = "GOAL!"; scored = true;
  }
  return { outcome, scored, keeperDives, chosenZone: zone, wallBlock: false, isWeakFoot, weakFootPen, footUsed };
}

// ── FK Field ──────────────────────────────────────────────────────────────────
function FkField({ keeper, shooter, keeperDives, chosenZone, result, animPhase, ballFlying, runup, fkPosition }) {
  const keeperPhoto  = PLAYER_PHOTOS[keeper?.number];
  const shooterPhoto = PLAYER_PHOTOS[shooter?.number];
  const keeperColor  = "#9b59b6";
  const shooterColor = "#1a5c9a";

  // Shooter horizontal offset based on selected position
  // Left  → shooter stands to the left  of FK spot (~20% left)
  // Right → shooter stands to the right of FK spot (~20% right)
  const shooterLeftPct = fkPosition === "left" ? "33%" : fkPosition === "right" ? "67%" : "50%";

  // Keeper dives — same offsets as penalty
  const diveOffsets = [-50, 0, 50, -50, 0, 50];
  const kx = (ballFlying || animPhase === "done") && keeperDives != null ? diveOffsets[keeperDives] : 0;
  const ky = (ballFlying || animPhase === "done") && keeperDives != null ? (keeperDives <= 2 ? -5 : 5) : 0;

  // Ball: starts outside box (lower), flies to goal zones
  // viewBox 0 0 400 320 — taller than penalty
  // goal top y=1, box top y=22, ball start at y=210 (outside box)
  const ballTargets = [
    {x:152,y:7},{x:200,y:7},{x:248,y:7},   // top zones
    {x:152,y:18},{x:200,y:18},{x:248,y:18}, // bottom zones
  ];
  const ballStart = { x: 200, y: 210 };
  const ballPos = (ballFlying || animPhase === "done") && chosenZone != null
    ? ballTargets[chosenZone] : ballStart;

  const wallBlocked = result?.wallBlock;

  return (
    <div style={{ position:"relative", width:"100%", maxWidth:440, margin:"0 auto" }}>
      <svg viewBox="0 0 400 320" width="100%"
        style={{ display:"block", borderRadius:14, boxShadow:"0 8px 40px rgba(0,0,0,0.6)" }}>
        <rect x="0" y="0" width="400" height="320" fill="#1a6628" rx="10"/>
        {/* Grass stripes */}
        {[0,1,2,3,4,5].map(i=>(
          <rect key={i} x={i*67} y="0" width="67" height="320"
            fill={i%2===0?"rgba(0,0,0,0.07)":"transparent"}/>
        ))}
        {/* Goal net */}
        <rect x="138" y="1" width="124" height="22"
          fill="rgba(220,220,255,0.07)" stroke="rgba(255,255,255,0.95)" strokeWidth="2.5"/>
        {[1,2,3].map(i=>(
          <line key={i} x1={138+i*31} y1="2" x2={138+i*31} y2="23"
            stroke="rgba(255,255,255,0.28)" strokeWidth="0.8"/>
        ))}
        <line x1="138" y1="12" x2="262" y2="12" stroke="rgba(255,255,255,0.28)" strokeWidth="0.8"/>
        <rect x="138" y="1" width="124" height="2.5" fill="rgba(255,255,255,0.8)" rx="1"/>
        <rect x="138" y="1" width="3"   height="22" fill="rgba(255,255,255,0.85)" rx="0.5"/>
        <rect x="259" y="1" width="3"   height="22" fill="rgba(255,255,255,0.85)" rx="0.5"/>
        {/* Zone highlight */}
        {chosenZone != null && (() => {
          const zoneX = [138,169,200,138,169,200][chosenZone];
          const zoneY = [1,1,1,12,12,12][chosenZone];
          return <rect x={zoneX} y={zoneY} width="31" height="11"
            fill={result?.scored?"rgba(34,197,94,0.6)":result?.outcome==="SAVED"?"rgba(231,76,60,0.5)":"rgba(212,160,23,0.5)"}
            rx="1"/>;
        })()}
        {/* Small box */}
        <rect x="155" y="23" width="90" height="50"
          fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.72)" strokeWidth="1.5"/>
        {/* Penalty box */}
        <rect x="28" y="23" width="344" height="172"
          fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.78)" strokeWidth="2"/>
        {/* Penalty spot */}
        <circle cx="200" cy="145" r="3.5" fill="rgba(255,255,255,0.6)"/>
        {/* FK spot — outside box */}
        <circle cx="200" cy="210" r="4.5" fill="rgba(255,255,255,0.95)"/>
        {/* FK arc */}
        <path d="M 140 196 A 70 70 0 0 1 260 196" fill="none" stroke="rgba(255,255,255,0.72)" strokeWidth="1.5"/>
        {/* Side lines */}
        <path d="M 28 23 Q 46 23 46 41" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1.5"/>
        <path d="M 372 23 Q 354 23 354 41" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1.5"/>
        <line x1="1"   y1="23" x2="28"  y2="23" stroke="rgba(255,255,255,0.78)" strokeWidth="2"/>
        <line x1="372" y1="23" x2="399" y2="23" stroke="rgba(255,255,255,0.78)" strokeWidth="2"/>
        {/* Wall — 5 players inside penalty box */}
        {[160,175,190,205,220].map((wx, i) => (
          <g key={i}>
            <rect x={wx-8} y="155" width="16" height="20" rx="4"
              fill={wallBlocked && (ballFlying||animPhase==="done") ? "rgba(239,68,68,0.7)" : "rgba(255,255,255,0.18)"}
              stroke="rgba(255,255,255,0.4)" strokeWidth="0.8"/>
            <circle cx={wx} cy="150" r="6"
              fill={wallBlocked && (ballFlying||animPhase==="done") ? "rgba(239,68,68,0.6)" : "rgba(255,255,255,0.22)"}
              stroke="rgba(255,255,255,0.4)" strokeWidth="0.8"/>
          </g>
        ))}
        {/* FK distance label */}
        <text x="320" y="210" fontSize="8" fill="rgba(255,255,255,0.35)"
          fontFamily="sans-serif" textAnchor="middle">18–20 yds</text>
        {/* Ball */}
        <circle cx={ballPos.x} cy={ballPos.y} r="7.5" fill="white"
          style={{
            transition: ballFlying ? "cx 0.38s cubic-bezier(0.2,0.8,0.2,1),cy 0.38s cubic-bezier(0.2,0.8,0.2,1)" : "none",
            filter: ballFlying ? "drop-shadow(0 0 8px rgba(255,255,255,0.9))" : "drop-shadow(0 2px 5px rgba(0,0,0,0.7))",
          }}/>
        <circle cx={ballPos.x} cy={ballPos.y} r="3" fill="rgba(50,50,50,0.5)"
          style={{ transition: ballFlying ? "cx 0.38s cubic-bezier(0.2,0.8,0.2,1),cy 0.38s cubic-bezier(0.2,0.8,0.2,1)" : "none" }}/>
      </svg>

      {/* Keeper overlay */}
      <div style={{
        position:"absolute", left:"50%", top:"8%",
        transform:`translate(calc(-50% + ${kx}px), calc(-50% + ${ky}px))`,
        transition: ballFlying ? "transform 0.32s cubic-bezier(0.3,0.8,0.3,1)" : "none",
        display:"flex", flexDirection:"column", alignItems:"center", gap:2, pointerEvents:"none",
      }}>
        <div style={{ width:30, height:30, borderRadius:"50%", overflow:"hidden",
          border:`2.5px solid ${keeperColor}`, boxShadow:`0 0 12px ${keeperColor}88` }}>
          {keeperPhoto
            ? <img src={keeperPhoto} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top" }}/>
            : <div style={{ width:"100%", height:"100%", background:keeperColor, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:11, fontWeight:800 }}>{keeper?.name?.[0]}</div>}
        </div>
        <div style={{ fontSize:6, fontWeight:800, color:keeperColor,
          background:"rgba(0,0,0,0.82)", padding:"1px 5px", borderRadius:99, whiteSpace:"nowrap" }}>
          {keeper?.name?.split(" ")[0]}
        </div>
      </div>

      {/* Shooter overlay — below FK spot, shifts left/right per fkPosition */}
      <div style={{
        position:"absolute", left:shooterLeftPct, top:"72%",
        transform:`translate(-50%, calc(-50% + ${runup ? "14px" : "0px"}))`,
        transition: runup
          ? "transform 0.28s ease-in"
          : "transform 0.22s ease-out, left 0.3s cubic-bezier(0.34,1.56,0.64,1)",
        display:"flex", flexDirection:"column", alignItems:"center", gap:2, pointerEvents:"none",
      }}>
        <div style={{ width:36, height:36, borderRadius:"50%", overflow:"hidden",
          border:`2.5px solid ${shooterColor}`, boxShadow:`0 0 14px ${shooterColor}88` }}>
          {shooterPhoto
            ? <img src={shooterPhoto} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top" }}/>
            : <div style={{ width:"100%", height:"100%", background:shooterColor, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:13, fontWeight:800 }}>{shooter?.name?.[0]}</div>}
        </div>
        <div style={{ fontSize:6, fontWeight:800, color:shooterColor,
          background:"rgba(0,0,0,0.82)", padding:"1px 5px", borderRadius:99, whiteSpace:"nowrap" }}>
          {shooter?.name?.split(" ")[0]}
        </div>
      </div>
    </div>
  );
}

function PtField({ keeper, shooter, keeperDives, chosenZone, result, animPhase, ballFlying, runup }) {
  const keeperPhoto  = PLAYER_PHOTOS[keeper?.number];
  const shooterPhoto = PLAYER_PHOTOS[shooter?.number];
  const keeperColor  = "#9b59b6";
  const shooterColor = "#e74c3c";
  const diveOffsets  = [-50, 0, 50, -50, 0, 50];
  const kx = (ballFlying||animPhase==="done") && keeperDives!=null ? diveOffsets[keeperDives] : 0;
  const ky = (ballFlying||animPhase==="done") && keeperDives!=null ? (keeperDives<=2 ? -5 : 5) : 0;
  const ballTargets = [
    {x:155,y:7},{x:200,y:7},{x:245,y:7},
    {x:155,y:17},{x:200,y:17},{x:245,y:17},
  ];
  const ballPos = (ballFlying||animPhase==="done") && chosenZone!=null ? ballTargets[chosenZone] : {x:200,y:145};

  return (
    <div style={{ position:"relative", width:"100%", maxWidth:440, margin:"0 auto" }}>
      <svg viewBox="0 0 400 260" width="100%"
        style={{ display:"block", borderRadius:14, boxShadow:"0 8px 40px rgba(0,0,0,0.6)" }}>
        <rect x="0" y="0" width="400" height="260" fill="#1a6628" rx="10"/>
        {[0,1,2,3,4,5].map(i=>(
          <rect key={i} x={i*67} y="0" width="67" height="260"
            fill={i%2===0?"rgba(0,0,0,0.07)":"transparent"}/>
        ))}
        {/* Goal net */}
        <rect x="138" y="1" width="124" height="22"
          fill="rgba(220,220,255,0.07)" stroke="rgba(255,255,255,0.95)" strokeWidth="2.5"/>
        {[1,2,3].map(i=>(
          <line key={i} x1={138+i*31} y1="2" x2={138+i*31} y2="23"
            stroke="rgba(255,255,255,0.28)" strokeWidth="0.8"/>
        ))}
        <line x1="138" y1="12" x2="262" y2="12" stroke="rgba(255,255,255,0.28)" strokeWidth="0.8"/>
        <rect x="138" y="1" width="124" height="2.5" fill="rgba(255,255,255,0.8)" rx="1"/>
        <rect x="138" y="1" width="3" height="22" fill="rgba(255,255,255,0.85)" rx="0.5"/>
        <rect x="259" y="1" width="3" height="22" fill="rgba(255,255,255,0.85)" rx="0.5"/>
        {/* Zone highlight */}
        {chosenZone!=null && (()=>{
          const zoneX=[138,169,200,138,169,200][chosenZone];
          const zoneY=[1,1,1,12,12,12][chosenZone];
          return <rect x={zoneX} y={zoneY} width="31" height="11"
            fill={result?.scored?"rgba(34,197,94,0.6)":result?.outcome==="SAVED"?"rgba(231,76,60,0.5)":"rgba(212,160,23,0.5)"}
            rx="1"/>;
        })()}
        <rect x="155" y="23" width="90" height="50"
          fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.72)" strokeWidth="1.5"/>
        <rect x="28" y="23" width="344" height="172"
          fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.78)" strokeWidth="2"/>
        <circle cx="200" cy="145" r="4.5" fill="rgba(255,255,255,0.95)"/>
        <path d="M 140 196 A 70 70 0 0 1 260 196" fill="none" stroke="rgba(255,255,255,0.72)" strokeWidth="1.5"/>
        <path d="M 28 23 Q 46 23 46 41" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1.5"/>
        <path d="M 372 23 Q 354 23 354 41" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1.5"/>
        <line x1="1" y1="23" x2="28" y2="23" stroke="rgba(255,255,255,0.78)" strokeWidth="2"/>
        <line x1="372" y1="23" x2="399" y2="23" stroke="rgba(255,255,255,0.78)" strokeWidth="2"/>
        {/* Ball */}
        <circle cx={ballPos.x} cy={ballPos.y} r="7.5" fill="white"
          style={{
            transition: ballFlying?"cx 0.32s cubic-bezier(0.25,0.8,0.25,1),cy 0.32s cubic-bezier(0.25,0.8,0.25,1)":"none",
            filter: ballFlying?"drop-shadow(0 0 6px rgba(255,255,255,0.9))":"drop-shadow(0 2px 5px rgba(0,0,0,0.7))",
          }}/>
        <circle cx={ballPos.x} cy={ballPos.y} r="3" fill="rgba(50,50,50,0.5)"
          style={{ transition: ballFlying?"cx 0.32s cubic-bezier(0.25,0.8,0.25,1),cy 0.32s cubic-bezier(0.25,0.8,0.25,1)":"none" }}/>
      </svg>
      {/* Keeper overlay */}
      <div style={{
        position:"absolute", left:"50%", top:"10%",
        transform:`translate(calc(-50% + ${kx}px),calc(-50% + ${ky}px))`,
        transition: animPhase==="flying"?"transform 0.32s cubic-bezier(0.3,0.8,0.3,1)":"none",
        display:"flex", flexDirection:"column", alignItems:"center", gap:2, pointerEvents:"none",
      }}>
        <div style={{ width:32, height:32, borderRadius:"50%", overflow:"hidden",
          border:`2.5px solid ${keeperColor}`, boxShadow:`0 0 12px ${keeperColor}88` }}>
          {keeperPhoto
            ? <img src={keeperPhoto} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top" }}/>
            : <div style={{ width:"100%", height:"100%", background:keeperColor, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:12, fontWeight:800 }}>{keeper?.name?.[0]}</div>}
        </div>
        <div style={{ fontSize:6, fontWeight:800, color:keeperColor,
          background:"rgba(0,0,0,0.82)", padding:"1px 5px", borderRadius:99, whiteSpace:"nowrap" }}>
          {keeper?.name?.split(" ")[0]}
        </div>
      </div>
      {/* Shooter overlay */}
      <div style={{
        position:"absolute", left:"50%", top:"67%",
        transform:`translate(-50%, calc(-50% + ${runup ? "14px" : "0px"}))`,
        transition: runup ? "transform 0.28s ease-in" : "transform 0.22s ease-out",
        display:"flex", flexDirection:"column", alignItems:"center", gap:2, pointerEvents:"none",
      }}>
        <div style={{ width:38, height:38, borderRadius:"50%", overflow:"hidden",
          border:`2.5px solid ${shooterColor}`, boxShadow:`0 0 14px ${shooterColor}88` }}>
          {shooterPhoto
            ? <img src={shooterPhoto} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top" }}/>
            : <div style={{ width:"100%", height:"100%", background:shooterColor, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:14, fontWeight:800 }}>{shooter?.name?.[0]}</div>}
        </div>
        <div style={{ fontSize:6, fontWeight:800, color:shooterColor,
          background:"rgba(0,0,0,0.82)", padding:"1px 5px", borderRadius:99, whiteSpace:"nowrap" }}>
          {shooter?.name?.split(" ")[0]}
        </div>
      </div>
    </div>
  );
}

function PtZonePicker({ onPick, disabled }) {
  const [hov, setHov] = useState(null);
  const arrows = ["↖","↑","↗","↙","↓","↘"];
  const descs  = ["Top-L","Top-C","Top-R","Bot-L","Bot-C","Bot-R"];
  return (
    <div style={{ width:"100%", maxWidth:440 }}>
      <div style={{ fontSize:8, fontWeight:800, color:"rgba(255,255,255,0.35)",
        letterSpacing:2.5, textTransform:"uppercase", textAlign:"center", marginBottom:6 }}>
        {disabled ? "Waiting..." : "Pilih arah tembak"}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:4 }}>
        {[0,1,2,3,4,5].map(z => (
          <button key={z}
            onClick={() => !disabled && onPick(z)}
            onMouseEnter={() => setHov(z)}
            onMouseLeave={() => setHov(null)}
            style={{
              padding:"10px 4px 8px", borderRadius:10,
              border: hov===z&&!disabled ? "1.5px solid rgba(255,255,255,0.65)" : "1.5px solid rgba(255,255,255,0.12)",
              background: hov===z&&!disabled ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.055)",
              color: disabled ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.88)",
              cursor: disabled ? "not-allowed" : "pointer",
              transition:"all 0.12s",
              display:"flex", flexDirection:"column", alignItems:"center", gap:2,
            }}>
            <span style={{ fontSize:20, lineHeight:1 }}>{arrows[z]}</span>
            <span style={{ fontSize:7.5, fontWeight:700, letterSpacing:0.5, color:"rgba(255,255,255,0.45)" }}>{descs[z]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── FK Position Picker (Close Range FK only) ──────────────────────────────────
function FkPositionPicker({ fkPosition, onSelectPosition, onShoot, disabled }) {
  const canShoot = fkPosition !== null && !disabled;
  return (
    <div style={{ width:"100%", maxWidth:440, display:"flex", flexDirection:"column", alignItems:"center", gap:10 }}>
      {/* Label */}
      <div style={{ fontSize:8, fontWeight:800, color:"rgba(255,255,255,0.35)",
        letterSpacing:2.5, textTransform:"uppercase", textAlign:"center" }}>
        {disabled ? "Waiting..." : fkPosition ? `Position: ${fkPosition.toUpperCase()} — press Shoot` : "Pilih posisi free kick"}
      </div>
      {/* 3-column: Left pos · Shoot btn · Right pos */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr auto 1fr", gap:10, width:"100%", alignItems:"center" }}>
        {/* Left position */}
        <button
          onClick={() => !disabled && onSelectPosition("left")}
          style={{
            padding:"14px 8px", borderRadius:14,
            border: fkPosition==="left" ? "2px solid #f59e0b" : "1.5px solid rgba(255,255,255,0.12)",
            background: fkPosition==="left" ? "rgba(245,158,11,0.18)" : "rgba(255,255,255,0.055)",
            color: disabled ? "rgba(255,255,255,0.2)" : fkPosition==="left" ? "#f59e0b" : "rgba(255,255,255,0.75)",
            cursor: disabled ? "not-allowed" : "pointer",
            transition:"all 0.15s",
            display:"flex", flexDirection:"column", alignItems:"center", gap:5,
            boxShadow: fkPosition==="left" ? "0 0 16px rgba(245,158,11,0.3)" : "none",
          }}>
          <span style={{ fontSize:22 }}>⬅️</span>
          <span style={{ fontSize:8, fontWeight:800, letterSpacing:1.5, textTransform:"uppercase" }}>Left</span>
          <span style={{ fontSize:7, color:"rgba(255,255,255,0.3)", letterSpacing:0.5 }}>Right-foot curl</span>
        </button>

        {/* Shoot button */}
        <button
          onClick={() => canShoot && onShoot()}
          style={{
            width:72, height:72, borderRadius:"50%",
            border: canShoot ? "2.5px solid #22c55e" : "2px solid rgba(255,255,255,0.1)",
            background: canShoot
              ? "linear-gradient(135deg,#166534,#22c55e)"
              : "rgba(255,255,255,0.04)",
            color: canShoot ? "#fff" : "rgba(255,255,255,0.2)",
            cursor: canShoot ? "pointer" : "not-allowed",
            transition:"all 0.18s",
            display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:2,
            boxShadow: canShoot ? "0 0 24px rgba(34,197,94,0.5)" : "none",
            transform: canShoot ? "scale(1)" : "scale(0.92)",
            flexShrink: 0,
          }}>
          <span style={{ fontSize:20, lineHeight:1 }}>⚽</span>
          <span style={{ fontSize:7.5, fontWeight:800, letterSpacing:1.5 }}>SHOOT</span>
        </button>

        {/* Right position */}
        <button
          onClick={() => !disabled && onSelectPosition("right")}
          style={{
            padding:"14px 8px", borderRadius:14,
            border: fkPosition==="right" ? "2px solid #f59e0b" : "1.5px solid rgba(255,255,255,0.12)",
            background: fkPosition==="right" ? "rgba(245,158,11,0.18)" : "rgba(255,255,255,0.055)",
            color: disabled ? "rgba(255,255,255,0.2)" : fkPosition==="right" ? "#f59e0b" : "rgba(255,255,255,0.75)",
            cursor: disabled ? "not-allowed" : "pointer",
            transition:"all 0.15s",
            display:"flex", flexDirection:"column", alignItems:"center", gap:5,
            boxShadow: fkPosition==="right" ? "0 0 16px rgba(245,158,11,0.3)" : "none",
          }}>
          <span style={{ fontSize:22 }}>➡️</span>
          <span style={{ fontSize:8, fontWeight:800, letterSpacing:1.5, textTransform:"uppercase" }}>Right</span>
          <span style={{ fontSize:7, color:"rgba(255,255,255,0.3)", letterSpacing:0.5 }}>Left-foot curl</span>
        </button>
      </div>
    </div>
  );
}

function PtOutcomeBanner({ result }) {
  if (!result) return null;
  const isGoal  = result.outcome === "GOAL!";
  const isSaved = result.outcome === "SAVED";
  const isWall  = result.wallBlock;
  return (
    <div style={{
      padding:"11px 20px", borderRadius:12, textAlign:"center", width:"100%", maxWidth:440,
      background: isGoal  ? "linear-gradient(135deg,#166534,#22c55e)"
        : isSaved ? "linear-gradient(135deg,#7f1d1d,#ef4444)"
        : isWall  ? "linear-gradient(135deg,#1a1a2e,#374151)"
        : "linear-gradient(135deg,#78350f,#d97706)",
      boxShadow: isGoal ? "0 6px 24px rgba(34,197,94,0.45)"
        : isSaved ? "0 6px 24px rgba(239,68,68,0.4)"
        : isWall  ? "0 6px 24px rgba(0,0,0,0.5)"
        : "0 6px 24px rgba(217,119,6,0.4)",
      animation:"pop 0.22s cubic-bezier(0.34,1.56,0.64,1) both",
    }}>
      <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:32, letterSpacing:5, color:"#fff",
        textShadow:"0 2px 12px rgba(0,0,0,0.4)" }}>{result.outcome}</div>
      <div style={{ fontSize:11, color:"rgba(255,255,255,0.72)", letterSpacing:1, marginTop:1 }}>
        {isGoal ? "⚽ Back of the net!" : isSaved ? "🧤 Keeper makes the save!" : isWall ? "🧱 Wall blocks the shot!" : "😮 Off target!"}
      </div>
      {result.isWeakFoot && result.weakFootPen > 0 && (
        <div style={{ marginTop:6, fontSize:10, color:"rgba(255,200,100,0.9)", letterSpacing:0.8,
          background:"rgba(0,0,0,0.25)", borderRadius:6, padding:"3px 10px", display:"inline-block" }}>
          🦶 Weak foot ({result.footUsed === "L" ? "Left" : "Right"}) — accuracy −{result.weakFootPen}
        </div>
      )}
    </div>
  );
}

// ── Training Ground ──────────────────────────────────────────────────────────────

function TrainingGround({ onBack, ctx }) {
  const sfx = useSFX();
  const [notify, setNotify]                 = useState(null);
  const [drill, setDrill]                   = useState(null);
  const [shootMode, setShootMode]           = useState(null);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [selectedKeeper, setSelectedKeeper] = useState(null);
  const [phase, setPhase]                   = useState("lobby");

  // ── Penalty session state ──
  const [ptAnimPhase,   setPtAnimPhase]   = useState("idle");
  const [ptChosenZone,  setPtChosenZone]  = useState(null);
  const [ptKeeperDives, setPtKeeperDives] = useState(null);
  const [ptResult,      setPtResult]      = useState(null);
  const [ptHistory,     setPtHistory]     = useState([]);
  const [ptGoals,       setPtGoals]       = useState(0);
  const [ptSaves,       setPtSaves]       = useState(0);
  const [ptKicks,       setPtKicks]       = useState(0);
  const [ptSessionOver, setPtSessionOver] = useState(false); // true when stamina or focus hits 0
  const [ptSessionEndReason, setPtSessionEndReason] = useState(null); // "shooter" | "keeper"
  // ── Fatigue / frustration state ──
  const [ptShooterStamina, setPtShooterStamina] = useState(100);
  const [ptKeeperFocus,    setPtKeeperFocus]    = useState(100);
  const [ptBallFlying,     setPtBallFlying]     = useState(false);
  const [changeModal,      setChangeModal]      = useState(null); // null | "shooter" | "keeper"
  const [ptRunup,          setPtRunup]          = useState(false);
  const [fkPosition,       setFkPosition]       = useState(null); // "left" | "right"

  // Consecutive conceding streak from history tail
  function ptKeeperConcedingStreak(history) {
    let streak = 0;
    for (let i = history.length - 1; i >= 0; i--) {
      if (history[i].scored) streak++;
      else break;
    }
    return streak;
  }

  // Stamina starts dropping based on star rating:
  // 1★→kick 5, 2★→kick 6, 3★→kick 7, 4★→kick 8, 5★→kick 11
  function ptFatigueStart(baseStamina) {
    return 4 + baseStamina + (baseStamina === 5 ? 2 : 0);
  }
  function ptCalcStamina(kicks, baseStamina) {
    const start = ptFatigueStart(baseStamina);
    if (kicks < start) return 100;
    const resistance = 0.5 + (baseStamina / 5) * 0.5; // 0.6 (1★) → 1.0 (5★)
    const drop = ((kicks - (start - 1)) / (14 * resistance)) * 100;
    return Math.max(0, Math.round(100 - drop));
  }

  // Focus: starts at 100, drops -15 per conceded streak kick (after 3rd), recovers +8 per save (not instant)
  // We track it directly in state and mutate it per kick — no formula, just deltas.

  function ptHandlePick(zone) {
    if (ptAnimPhase !== "idle" || ptSessionOver) return;

    const baseStamina    = selectedPlayer?.stamina ?? 3;
    const concedStreak   = ptKeeperConcedingStreak(ptHistory);
    const frustrationPen = concedStreak >= 3 ? Math.min(15, (concedStreak - 2) * 5) : 0;

    const res = shootMode==="closeFK"
      ? fkResolveKick(selectedPlayer, selectedKeeper, zone, 0, frustrationPen, fkPosition)
      : ptResolveKick(selectedPlayer, selectedKeeper, zone, 0, frustrationPen);
    setPtChosenZone(zone);
    setPtKeeperDives(res.keeperDives);
    setPtAnimPhase("flying");
    setPtRunup(true);                                          // shooter mundur
    sfx.startWhistle();                                        // SFX: start whistle

    setTimeout(() => { setPtRunup(false); }, 730);             // shooter maju balik
    setTimeout(() => {
      setPtBallFlying(true);                                   // bola melesat
      sfx.ballKick();                                          // SFX: ball kick
    }, 950);

    setTimeout(() => {
      const newKicks = ptKicks + 1;
      const newHistory = [...ptHistory, res].slice(-12);

      // ── Stamina update ──
      const newStamina = ptCalcStamina(newKicks, baseStamina);

      // ── Focus update ── (slow recovery on save, drops on concede streak)
      const newStreak = ptKeeperConcedingStreak(newHistory);
      let newFocus;
      if (res.scored) {
        // conceded: drop focus, steeper the longer the streak
        const drop = newStreak >= 3 ? 15 : newStreak >= 2 ? 8 : 4;
        newFocus = Math.max(0, ptKeeperFocus - drop);
      } else {
        // saved or missed: recover slowly — +6 per non-goal, capped at 100
        newFocus = Math.min(100, ptKeeperFocus + 6);
      }

      const sessionEnded = newStamina <= 0 || newFocus <= 0;
      const endReason    = newStamina <= 0 ? "shooter" : newFocus <= 0 ? "keeper" : null;

      setPtResult(res);
      setPtAnimPhase("done");
      setPtHistory(newHistory);
      setPtKicks(newKicks);
      if (res.scored) setPtGoals(g => g + 1);
      if (res.outcome === "SAVED") setPtSaves(s => s + 1);
      setPtShooterStamina(newStamina);
      setPtKeeperFocus(newFocus);

      // ── Result SFX ──
      if (res.wallBlock) {
        sfx.blockByWall();
      } else if (res.outcome === "GOAL!") {
        sfx.netSwish();
      } else if (res.outcome === "SAVED") {
        sfx.gkSave();
      }
      // Fatigued: play once naturally if shooter just hit fatigue threshold
      if (newStamina < 100 && ptShooterStamina === 100) {
        sfx.fatigued();
      }

      if (sessionEnded) {
        setPtSessionOver(true);
        setPtSessionEndReason(endReason);
        sfx.sessionOver();
        sfx.takeABreath();
      }
    }, 1190);
  }

  function ptHandleNext() {
    if (ptSessionOver) return;
    sfx.stopAll();
    setPtAnimPhase("idle");
    setPtChosenZone(null);
    setPtKeeperDives(null);
    setPtResult(null);
    setPtBallFlying(false); setPtRunup(false);
    setFkPosition(null);
  }

  function ptHandleReset() {
    sfx.stopAll();
    setPtAnimPhase("idle");
    setPtChosenZone(null);
    setPtKeeperDives(null);
    setPtResult(null);
    setPtHistory([]); setPtGoals(0); setPtSaves(0); setPtKicks(0);
    setPtShooterStamina(100); setPtKeeperFocus(100);
    setPtSessionOver(false); setPtSessionEndReason(null);
    setPtBallFlying(false); setPtRunup(false);
    setFkPosition(null);
  }

  function ptStartFresh() {
    ptHandleReset();
  }

  const players = ctx?.save?.squad ?? [...STARTING_XI, ...BENCH];

  const drills = [
    { id:"shooting",  label:"Shooting",  emoji:"⚽", color:"#1a7a4a", available:true,  desc:"Shooting practice at goal" },
    { id:"passing",   label:"Passing",   emoji:"🎯", color:"#1a5c9a", available:false, desc:"Pass accuracy & vision" },
    { id:"dribbling", label:"Dribbling", emoji:"🌀", color:"#7a3a9a", available:false, desc:"Slalom & ball control" },
    { id:"tackle",    label:"Tackle",    emoji:"🛡️", color:"#9a1a1a", available:false, desc:"Pressing & defending" },
    { id:"fitness",   label:"Fitness",   emoji:"💪", color:"#9a5a1a", available:false, desc:"Stamina & conditioning" },
    { id:"setpiece",  label:"Set Piece", emoji:"🚩", color:"#1a6b5a", available:true,  desc:"Penalty & free kick training" },
    { id:"keeper",    label:"Keeper",    emoji:"🧤", color:"#3a3a9a", available:false, desc:"GK reflexes & positioning" },
    { id:"mental",    label:"Mental",    emoji:"🧠", color:"#6a1a7a", available:false, desc:"Focus & decision making" },
    { id:"match",     label:"Match Training", emoji:"🏟️", color:"#b8860b", available:false, desc:"Full squad match simulation" },
  ];

  const shootModes = [
    { id:"outsideBox", label:"Outside Box Shooting", emoji:"⚡", color:"#1a7a4a", desc:"20–30 yards · open play shot",     detail:"Strike from distance in open play." },
  ];

  const setPieceModes = [
    { id:"penalty",  label:"Penalty",        emoji:"🎯", color:"#c0392b", available:true,  desc:"12 yards · 1-on-1 vs keeper",   detail:"Direct penalty kick from the spot." },
    { id:"closeFK",  label:"Close Range FK", emoji:"🚩", color:"#1a5c9a", available:true,  desc:"18–20 yards · free kick",       detail:"Free kick just outside the box." },
    { id:"longFK",   label:"Long Range FK",  emoji:"💫", color:"#7a3a9a", available:false, desc:"25–30 yards · curler or power", detail:"Long-range free kick. Power or bend." },
  ];

  const activeDrill     = drills.find(d => d.id === drill);
  const activeShootMode = [...shootModes, ...setPieceModes].find(m => m.id === shootMode);

  const getShooters = () => players.filter(p => p.pos !== "GK");
  const getKeepers  = () => players.filter(p => p.pos === "GK" || ["CB","LB","RB"].includes(p.pos));

  const handleDrillTap = (d) => {
    if (!d.available) { setNotify(d.label); setTimeout(() => setNotify(null), 2000); return; }
    setDrill(d.id); setShootMode(null); setSelectedPlayer(null); setSelectedKeeper(null);
    if (d.id === "setpiece") setPhase("setPieceModeSelect");
    else setPhase("shootModeSelect");
  };

  const Shell = ({ title, sub, onBack: goBack, children }) => (
    <div style={{ minHeight:"100vh", background:"linear-gradient(145deg,#f0f5ff 0%,#eaf0fd 40%,#f5f0ff 100%)", display:"flex", flexDirection:"column" }}>
      <header style={S.header}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={goBack} style={S.backBtn}>← Back</button>
          <VelvetLogo size={38}/>
          <div>
            <div style={S.headerTitle}>{title}</div>
            <div style={S.headerSub}>{sub}</div>
          </div>
        </div>
      </header>
      {children}
    </div>
  );

  const PlayerGrid = ({ list, onSelect, highlightPos, highlightLabel }) => (
    <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, padding:"14px 20px", flex:1, overflowY:"auto" }}>
      {list.map(p => {
        const isRec = p.pos === highlightPos;
        const photo = PLAYER_PHOTOS[p.number] || null;
        return (
          <div key={p.name} onClick={() => onSelect(p)}
            style={{ display:"flex", flexDirection:"column", alignItems:"center", padding:"14px 6px 12px", borderRadius:16, background:"#fff", border:`1.5px solid ${isRec?"#f5a623":"#dde6f6"}`, cursor:"pointer", position:"relative", boxShadow:isRec?"0 4px 16px rgba(245,166,35,0.25)":"0 2px 8px rgba(0,0,0,0.05)" }}>
            {isRec && <div style={{ position:"absolute", top:6, right:6, fontSize:9, fontWeight:800, color:"#7a5a00", background:"#ffe082", padding:"1px 6px", borderRadius:6 }}>★ {highlightLabel}</div>}
            <div style={{ width:62, height:62, borderRadius:"50%", overflow:"hidden", border:`2px solid ${isRec?"#f5a623":"#dde6f6"}`, marginBottom:8, background:"#eef2ff", display:"flex", alignItems:"center", justifyContent:"center" }}>
              {photo ? <img src={photo} alt={p.name} style={{ width:"100%", height:"100%", objectFit:"cover" }}/> : <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:20, color:"#8ab4f8" }}>{p.name[0]}</div>}
            </div>
            <div style={{ fontSize:9, fontWeight:800, color:"#fff", background:"#1a5c9a", padding:"2px 7px", borderRadius:6, marginBottom:5, letterSpacing:1 }}>{p.pos}</div>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:11, letterSpacing:1.5, color:"#0b1a2e", textAlign:"center", lineHeight:1.2 }}>{p.name.split(" ")[0]}</div>
            <div style={{ fontSize:10, color:"#7a9abf", marginTop:3 }}>OVR {p.ovr ?? p.rating ?? "—"}</div>
          </div>
        );
      })}
    </div>
  );

  // LOBBY
  if (phase === "lobby") return (
    <Shell title="TRAINING GROUND" sub="Velvet Kicks FC" onBack={onBack}>
      <div style={{ margin:"20px 20px 0", padding:"16px 20px", background:"linear-gradient(120deg,#0b1a2e 0%,#1a3a6a 100%)", borderRadius:14, display:"flex", justifyContent:"space-between", alignItems:"center", boxShadow:"0 6px 24px rgba(11,26,46,0.2)" }}>
        <div>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:18, letterSpacing:3, color:"#f0ede5" }}>SELECT DRILL</div>
          <div style={{ fontSize:11, color:"#8ab4f8", marginTop:2 }}>2 active · 7 coming soon</div>
        </div>
        <div style={{ fontSize:32 }}>🏋️</div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, padding:"16px 20px", flex:1 }}>
        {drills.map(d => (
          <div key={d.id} onClick={() => handleDrillTap(d)}
            style={{ display:"flex", flexDirection:"column", alignItems:"center", padding:"18px 8px 14px", borderRadius:16, background:"#fff", border:`1.5px solid ${d.available?d.color+"55":"#dde6f6"}`, cursor:"pointer", opacity:d.available?1:0.72, position:"relative", boxShadow:d.available?`0 4px 16px ${d.color}22`:"0 2px 8px rgba(0,0,0,0.05)" }}>
            {d.available  && <div style={{ position:"absolute", top:8, right:8, width:7, height:7, borderRadius:"50%", background:"#1a7a4a" }}/>}
            {!d.available && <div style={{ position:"absolute", top:7, right:7, fontSize:8, fontWeight:800, color:"#9aaabf", background:"#f0f4fa", padding:"1px 5px", borderRadius:6 }}>SOON</div>}
            <div style={{ fontSize:34, marginBottom:8, filter:d.available?"none":"grayscale(40%)" }}>{d.emoji}</div>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:14, letterSpacing:2, color:d.available?d.color:"#9aaabf", textAlign:"center" }}>{d.label}</div>
            <div style={{ fontSize:9, color:"#b0bcd4", textAlign:"center", marginTop:3, lineHeight:1.4 }}>{d.desc}</div>
          </div>
        ))}
      </div>
      {notify && (
        <div style={{ position:"fixed", bottom:32, left:"50%", transform:"translateX(-50%)", background:"#1a2e4a", color:"#fff", padding:"10px 20px", borderRadius:20, fontSize:13, fontWeight:600, boxShadow:"0 4px 20px rgba(0,0,0,0.3)", zIndex:200, whiteSpace:"nowrap" }}>
          🔜 {notify} — Coming Soon!
        </div>
      )}
    </Shell>
  );

  // SHOOT MODE SELECT
  if (phase === "shootModeSelect") return (
    <Shell title="SHOOTING MODE" sub="⚽ Choose your training scenario" onBack={() => setPhase("lobby")}>
      <div style={{ padding:"16px 20px", flex:1, display:"flex", flexDirection:"column", gap:14 }}>
        {shootModes.map(m => (
          <div key={m.id} onClick={() => { setShootMode(m.id); setPhase("playerSelect"); }}
            style={{ display:"flex", alignItems:"center", gap:16, padding:"18px 20px", borderRadius:16, background:"#fff", border:`1.5px solid ${m.color}44`, cursor:"pointer", boxShadow:`0 4px 16px ${m.color}18` }}>
            <div style={{ width:56, height:56, borderRadius:"50%", background:`${m.color}18`, border:`2px solid ${m.color}55`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, flexShrink:0 }}>{m.emoji}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:17, letterSpacing:2, color:"#0b1a2e" }}>{m.label}</div>
              <div style={{ fontSize:11, color:m.color, fontWeight:700, marginTop:2 }}>{m.desc}</div>
              <div style={{ fontSize:11, color:"#9aaabf", marginTop:3 }}>{m.detail}</div>
            </div>
            <div style={{ fontSize:20, color:`${m.color}88`, flexShrink:0 }}>›</div>
          </div>
        ))}
      </div>
    </Shell>
  );

  // SET PIECE MODE SELECT
  if (phase === "setPieceModeSelect") return (
    <Shell title="SET PIECE MODE" sub="🚩 Choose your set piece scenario" onBack={() => setPhase("lobby")}>
      <div style={{ padding:"16px 20px", flex:1, display:"flex", flexDirection:"column", gap:14 }}>
        {setPieceModes.map(m => (
          <div key={m.id} onClick={() => { if (!m.available) { setNotify(m.label); setTimeout(() => setNotify(null), 2000); return; } setShootMode(m.id); setPhase("playerSelect"); }}
            style={{ display:"flex", alignItems:"center", gap:16, padding:"18px 20px", borderRadius:16, background:"#fff", border:`1.5px solid ${m.available ? m.color+"44" : "#dde6f6"}`, cursor:"pointer", opacity:m.available?1:0.72, boxShadow:m.available?`0 4px 16px ${m.color}18`:"0 2px 8px rgba(0,0,0,0.05)", position:"relative" }}>
            {!m.available && <div style={{ position:"absolute", top:10, right:14, fontSize:9, fontWeight:800, color:"#9aaabf", background:"#f0f4fa", padding:"2px 7px", borderRadius:6, letterSpacing:1 }}>SOON</div>}
            <div style={{ width:56, height:56, borderRadius:"50%", background:`${m.color}18`, border:`2px solid ${m.available ? m.color+"55" : "#dde6f6"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, flexShrink:0, filter:m.available?"none":"grayscale(40%)" }}>{m.emoji}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:17, letterSpacing:2, color:m.available?"#0b1a2e":"#9aaabf" }}>{m.label}</div>
              <div style={{ fontSize:11, color:m.available?m.color:"#b0bcd4", fontWeight:700, marginTop:2 }}>{m.desc}</div>
              <div style={{ fontSize:11, color:"#9aaabf", marginTop:3 }}>{m.detail}</div>
            </div>
            {m.available && <div style={{ fontSize:20, color:`${m.color}88`, flexShrink:0 }}>›</div>}
          </div>
        ))}
      </div>
      {notify && (
        <div style={{ position:"fixed", bottom:32, left:"50%", transform:"translateX(-50%)", background:"#1a2e4a", color:"#fff", padding:"10px 20px", borderRadius:20, fontSize:13, fontWeight:600, boxShadow:"0 4px 20px rgba(0,0,0,0.3)", zIndex:200, whiteSpace:"nowrap" }}>
          🔜 {notify} — Coming Soon!
        </div>
      )}
    </Shell>
  );

  // SHOOTER SELECT
  if (phase === "playerSelect") return (
    <Shell title="SELECT SHOOTER" sub={`${activeShootMode?.emoji} ${activeShootMode?.label} · ${getShooters().length} available`} onBack={() => setPhase(drill === "setpiece" ? "setPieceModeSelect" : "shootModeSelect")}>
      <div style={{ margin:"12px 20px 0", padding:"10px 16px", background:"linear-gradient(120deg,#0b1a2e,#1a3a6a)", borderRadius:12, display:"flex", alignItems:"center", gap:12 }}>
        <div style={{ fontSize:24 }}>{activeShootMode?.emoji}</div>
        <div>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:15, letterSpacing:2, color:"#f0ede5" }}>{activeShootMode?.label?.toUpperCase()}</div>
          <div style={{ fontSize:11, color:"#8ab4f8" }}>{activeShootMode?.desc}</div>
        </div>
      </div>
      <PlayerGrid list={getShooters()} onSelect={p => { setSelectedPlayer(p); setPhase("keeperSelect"); }} highlightPos={null} highlightLabel=""/>
    </Shell>
  );

  // KEEPER SELECT
  if (phase === "keeperSelect") return (
    <Shell title="SELECT KEEPER" sub={`Who will guard the goal? · ${getKeepers().length} available`} onBack={() => setPhase("playerSelect")}>
      <div style={{ margin:"12px 20px 0", padding:"10px 14px", background:"#fff8e1", borderRadius:10, border:"1px solid #ffe082", fontSize:12, color:"#7a5a00", display:"flex", alignItems:"center", gap:8 }}>
        <span style={{ fontSize:16 }}>⭐</span><span><strong>Emma</strong> is recommended as goalkeeper.</span>
      </div>
      <PlayerGrid list={getKeepers()} onSelect={p => { setSelectedKeeper(p); setPhase("summary"); }} highlightPos="GK" highlightLabel="REC"/>
    </Shell>
  );

  // SUMMARY
  if (phase === "summary" && selectedPlayer && selectedKeeper) {
    const PlayerCard = ({ player, role }) => {
      const photo = PLAYER_PHOTOS[player.number] || null;
      const isSh = role === "SHOOTER";
      return (
        <div style={{ flex:1, background:"#fff", borderRadius:18, padding:"20px 14px", boxShadow:"0 6px 24px rgba(11,26,46,0.10)", border:"1px solid #dde6f6", display:"flex", flexDirection:"column", alignItems:"center", gap:10 }}>
          <div style={{ fontSize:10, fontWeight:800, color:isSh?"#3b82f6":"#e55c5c", letterSpacing:2.5, textTransform:"uppercase" }}>{role}</div>
          <div style={{ width:72, height:72, borderRadius:"50%", overflow:"hidden", border:`3px solid ${isSh?"#3b82f6":"#e55c5c"}`, background:"#eef2ff", display:"flex", alignItems:"center", justifyContent:"center" }}>
            {photo ? <img src={photo} alt={player.name} style={{ width:"100%", height:"100%", objectFit:"cover" }}/> : <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:26, color:isSh?"#3b82f6":"#e55c5c" }}>{player.name[0]}</div>}
          </div>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:14, letterSpacing:2, color:"#0b1a2e", lineHeight:1.2 }}>{player.name}</div>
            <div style={{ marginTop:5, display:"flex", gap:6, justifyContent:"center" }}>
              <span style={{ fontSize:10, fontWeight:800, color:"#fff", background:"#1a5c9a", padding:"1px 8px", borderRadius:6 }}>{player.pos}</span>
              <span style={{ fontSize:10, fontWeight:700, color:"#5a7abf", background:"#eef2ff", padding:"1px 8px", borderRadius:6 }}>OVR {player.ovr ?? player.rating ?? "—"}</span>
            </div>
          </div>
        </div>
      );
    };
    return (
      <Shell title="READY TO TRAIN" sub="Confirm session" onBack={() => setPhase("keeperSelect")}>
        <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"24px 20px", gap:16 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 18px", background:`${activeShootMode?.color}18`, border:`1.5px solid ${activeShootMode?.color}55`, borderRadius:12 }}>
            <span style={{ fontSize:20 }}>{activeShootMode?.emoji}</span>
            <div>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:15, letterSpacing:2, color:"#0b1a2e" }}>{activeShootMode?.label}</div>
              <div style={{ fontSize:11, color:"#7a9abf" }}>{activeShootMode?.desc}</div>
            </div>
          </div>
          <div style={{ display:"flex", gap:12, width:"100%", maxWidth:360, alignItems:"stretch" }}>
            <PlayerCard player={selectedPlayer} role="SHOOTER"/>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:20, color:"#8ab4f8", letterSpacing:2 }}>VS</div>
            </div>
            <PlayerCard player={selectedKeeper} role="KEEPER"/>
          </div>
          <div style={{ width:"100%", maxWidth:360, background:"linear-gradient(120deg,#0b1a2e,#1a3a6a)", borderRadius:14, padding:"14px 20px", display:"flex", alignItems:"center", gap:14 }}>
            <div style={{ fontSize:30 }}>{activeDrill?.emoji}</div>
            <div>
              <div style={{ fontSize:10, color:"#8ab4f8", letterSpacing:2, textTransform:"uppercase" }}>Drill</div>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:18, letterSpacing:3, color:"#f0ede5" }}>{activeDrill?.label}</div>
              <div style={{ fontSize:11, color:"#8ab4f8", marginTop:1 }}>{activeDrill?.desc}</div>
            </div>
          </div>
          <button onClick={() => { ptStartFresh(); sfx.preload(); setPhase("game"); }}
            style={{ width:"100%", maxWidth:360, padding:"16px", borderRadius:14, border:"none", background:"linear-gradient(90deg,#1a7a4a,#22a86a)", color:"#fff", fontFamily:"'Bebas Neue',sans-serif", fontSize:22, letterSpacing:4, cursor:"pointer", boxShadow:"0 6px 20px rgba(26,122,74,0.4)" }}>
            ▶ START TRAINING
          </button>
        </div>
      </Shell>
    );
  }

  // GAME — Penalty Shootout (Full Interactive)
  if (phase === "game") {
    const baseStamina      = selectedPlayer?.stamina ?? 3;
    const concedStreak     = ptKeeperConcedingStreak(ptHistory);
    const frustrationPen   = concedStreak >= 3 ? Math.min(15, (concedStreak - 2) * 5) : 0;
    const shooterTired     = ptKicks >= ptFatigueStart(selectedPlayer?.stamina ?? 3) && ptShooterStamina < 100;
    const keeperFrustrated = concedStreak >= 3;

    // Live (degraded) stats for display — scale stat drop from stamina %
    const staminaDrop  = Math.max(0, 100 - ptShooterStamina); // 0 → 100
    const finDrop      = Math.round(staminaDrop * 0.25);  // fin drops up to -25
    const curlDrop     = Math.round(staminaDrop * 0.18);  // curl drops up to -18
    // Weak foot penalty for display — mirrors fkResolveKick logic
    const displayFoot        = fkPosition === "left" ? "R" : fkPosition === "right" ? "L" : (selectedPlayer?.foot ?? "R");
    const displayIsWeakFoot  = shootMode === "closeFK" && displayFoot !== (selectedPlayer?.foot ?? "R");
    const displayWeakFootPen = displayIsWeakFoot ? ({ 5:0, 4:8, 3:18, 2:30, 1:42 }[selectedPlayer?.weakFoot ?? 3] ?? 18) : 0;
    const ptShooterStats = {
      fin:     Math.max(0, (selectedPlayer?.stats?.FIN    ?? 75) - finDrop),
      setpc:   Math.max(0, (selectedPlayer?.stats?.SET_PC ?? 72) - displayWeakFootPen),
      curl:    Math.max(0, (selectedPlayer?.stats?.CURL   ?? 72) - curlDrop - displayWeakFootPen),
      kck:     selectedPlayer?.stats?.KCK_PWR ?? 80,
      stamina: Math.round(ptShooterStamina),
    };
    const focusDrop = Math.max(0, 100 - ptKeeperFocus);
    const refDrop   = Math.round(focusDrop * 0.20);
    const catchDrop = Math.round(focusDrop * 0.12);
    const ptKeeperStats = {
      gk:    selectedKeeper?.stats?.GK    ?? 50,
      catch: Math.max(0, (selectedKeeper?.stats?.CATCH ?? 50) - catchDrop),
      ref:   Math.max(0, (selectedKeeper?.stats?.REF   ?? 50) - refDrop),
      reach: selectedKeeper?.stats?.REACH ?? 50,
      clear: selectedKeeper?.stats?.CLEAR ?? 50,
    };
    const ptAccuracy = ptKicks > 0 ? Math.round((ptGoals / ptKicks) * 100) : 0;

    return (
      <div style={{
        minHeight:"100vh",
        background:"linear-gradient(165deg,#050c18 0%,#0a1a0c 45%,#050c18 100%)",
        display:"flex", flexDirection:"column",
        fontFamily:"'Bebas Neue',Georgia,sans-serif",
      }}>
        <style>{`
          @keyframes pop {
            from { transform:scale(0.82); opacity:0; }
            to   { transform:scale(1);   opacity:1; }
          }
        `}</style>

        {/* Header */}
        <header style={{
          display:"flex", alignItems:"center", justifyContent:"space-between",
          padding:"10px 16px",
          background:"rgba(255,255,255,0.035)",
          borderBottom:"1px solid rgba(255,255,255,0.07)",
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
              <button onClick={() => { ptHandleReset(); onBack(); }}
                style={{ padding:"3px 10px", border:"1px solid rgba(255,255,255,0.22)", borderRadius:7,
                  background:"rgba(255,255,255,0.08)", color:"rgba(255,255,255,0.75)", fontSize:10, fontWeight:700,
                  cursor:"pointer", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>🏠 Home</button>
              <button onClick={() => { ptHandleReset(); setPhase("summary"); }}
                style={{ padding:"3px 10px", border:"1px solid rgba(255,255,255,0.15)", borderRadius:7,
                  background:"transparent", color:"rgba(255,255,255,0.45)", fontSize:10, fontWeight:700,
                  cursor:"pointer", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>← Back</button>
            </div>
            <VelvetLogo size={28}/>
            <div>
              <div style={{ fontSize:15, letterSpacing:4, color:"#f0ede5" }}>
                {shootMode==="closeFK" ? "FREE KICK TRAINING" : "PENALTY TRAINING"}
              </div>
              <div style={{ fontSize:8, color:"rgba(255,255,255,0.35)", letterSpacing:2, textTransform:"uppercase" }}>
                {shootMode==="closeFK" ? "Close Range FK · Velvet Kicks FC" : "Shooting Drill · Velvet Kicks FC"}
              </div>
            </div>
          </div>
          {/* Score chips */}
          <div style={{ display:"flex", gap:6 }}>
            {[
              { val:ptGoals,         label:"Goals", bg:"rgba(34,197,94,0.12)",  border:"rgba(34,197,94,0.28)",  color:"#4ade80" },
              { val:ptKicks,         label:"Kicks", bg:"rgba(255,255,255,0.05)",border:"rgba(255,255,255,0.1)", color:"rgba(255,255,255,0.65)" },
              { val:ptSaves, label:"Saves", bg:"rgba(155,89,182,0.1)", border:"rgba(155,89,182,0.28)", color:"#c084fc" },
              { val:`${ptAccuracy}%`, label:"Rate", bg:"rgba(96,165,250,0.1)", border:"rgba(96,165,250,0.22)", color:"#60a5fa" },
            ].map(c=>(
              <div key={c.label} style={{ textAlign:"center", padding:"4px 9px",
                background:c.bg, border:`1px solid ${c.border}`, borderRadius:8 }}>
                <div style={{ fontSize:20, color:c.color, lineHeight:1 }}>{c.val}</div>
                <div style={{ fontSize:6.5, color:"rgba(255,255,255,0.3)", letterSpacing:1.5, textTransform:"uppercase" }}>{c.label}</div>
              </div>
            ))}
          </div>
        </header>

        {/* Matchup strip */}
        <div style={{ padding:"10px 14px 4px", display:"flex", alignItems:"center", gap:8 }}>
          {/* Shooter chip */}
          <div onClick={() => ptSessionOver && setChangeModal("shooter")}
            style={{ flex:1, display:"flex", alignItems:"center", gap:8, padding:"7px 10px",
            background:"rgba(231,76,60,0.08)", border:`1.5px solid ${ptSessionOver?"rgba(231,76,60,0.6)":"rgba(231,76,60,0.25)"}`,
            borderRadius:10, cursor:ptSessionOver?"pointer":"default",
            transition:"border-color 0.2s" }}>
            <div style={{ width:32, height:32, borderRadius:"50%", overflow:"hidden",
              border:"2px solid #e74c3c", flexShrink:0 }}>
              {PLAYER_PHOTOS[selectedPlayer?.number]
                ? <img src={PLAYER_PHOTOS[selectedPlayer?.number]} alt="" style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top" }}/>
                : <div style={{ width:"100%", height:"100%", background:"#e74c3c", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:12, fontWeight:800 }}>{selectedPlayer?.name?.[0]}</div>}
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontSize:9, fontWeight:800, color:"#e74c3c", letterSpacing:1.5, textTransform:"uppercase" }}>
                Shooter {ptSessionOver && <span style={{ opacity:0.7 }}>✎</span>}
              </div>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:11, letterSpacing:1.5, color:"#f0ede5",
                whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
                {selectedPlayer?.name?.split(" ")[0]}
              </div>
            </div>
          </div>
          <div style={{ fontSize:13, color:"rgba(255,255,255,0.25)", letterSpacing:2, flexShrink:0 }}>VS</div>
          {/* Keeper chip */}
          <div onClick={() => ptSessionOver && setChangeModal("keeper")}
            style={{ flex:1, display:"flex", alignItems:"center", gap:8, padding:"7px 10px",
            background:"rgba(155,89,182,0.08)", border:`1.5px solid ${ptSessionOver?"rgba(155,89,182,0.6)":"rgba(155,89,182,0.25)"}`,
            borderRadius:10, cursor:ptSessionOver?"pointer":"default",
            transition:"border-color 0.2s" }}>
            <div style={{ width:32, height:32, borderRadius:"50%", overflow:"hidden",
              border:"2px solid #9b59b6", flexShrink:0 }}>
              {PLAYER_PHOTOS[selectedKeeper?.number]
                ? <img src={PLAYER_PHOTOS[selectedKeeper?.number]} alt="" style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top" }}/>
                : <div style={{ width:"100%", height:"100%", background:"#9b59b6", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:12, fontWeight:800 }}>{selectedKeeper?.name?.[0]}</div>}
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontSize:9, fontWeight:800, color:"#9b59b6", letterSpacing:1.5, textTransform:"uppercase" }}>
                Keeper {ptSessionOver && <span style={{ opacity:0.7 }}>✎</span>}
              </div>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:11, letterSpacing:1.5, color:"#f0ede5",
                whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
                {selectedKeeper?.name?.split(" ")[0]}
              </div>
            </div>
          </div>
        </div>

        {/* Stat strips — Shooter & Keeper */}
        <div style={{ display:"flex", gap:8, padding:"0 14px 8px" }}>
          {/* Shooter stats */}
          <div style={{ flex:1, background:"rgba(231,76,60,0.06)", border:`1px solid ${shooterTired?"rgba(255,165,0,0.45)":"rgba(231,76,60,0.18)"}`, borderRadius:10, padding:"6px 8px", transition:"border-color 0.3s" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:5 }}>
              <div style={{ fontSize:7, fontWeight:800, color:"#e74c3c", letterSpacing:2, textTransform:"uppercase" }}>⚽ Shooter</div>
              {shooterTired && <div style={{ fontSize:6.5, fontWeight:800, color:"#f97316", background:"rgba(249,115,22,0.15)", padding:"1px 6px", borderRadius:99, letterSpacing:0.5 }}>😮‍💨 FATIGUED</div>}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:3 }}>
              {(shootMode==="closeFK" ? [
                { l:"Set Piece",  v:ptShooterStats.setpc, base: selectedPlayer?.stats?.SET_PC ?? 72 },
                { l:"Curl",       v:ptShooterStats.curl,  base: selectedPlayer?.stats?.CURL   ?? 72 },
                { l:"Kick Power", v:ptShooterStats.kck,   base: selectedPlayer?.stats?.KCK_PWR ?? 80 },
                { l:"Finishing",  v:ptShooterStats.fin,   base: selectedPlayer?.stats?.FIN    ?? 75 },
              ] : [
                { l:"Finishing",  v:ptShooterStats.fin,   base: selectedPlayer?.stats?.FIN    ?? 75 },
                { l:"Set Piece",  v:ptShooterStats.setpc, base: selectedPlayer?.stats?.SET_PC ?? 72 },
                { l:"Curl",       v:ptShooterStats.curl,  base: selectedPlayer?.stats?.CURL   ?? 72 },
                { l:"Kick Power", v:ptShooterStats.kck,   base: selectedPlayer?.stats?.KCK_PWR ?? 80 },
              ]).map(s=>{
                const degraded = s.v < s.base;
                return (
                  <div key={s.l} style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
                    background:"rgba(255,255,255,0.04)", borderRadius:5, padding:"3px 6px" }}>
                    <span style={{ fontSize:7, color:"rgba(255,255,255,0.38)", letterSpacing:0.5 }}>{s.l}</span>
                    <span style={{ fontSize:12, fontWeight:800, lineHeight:1,
                      color: degraded ? "#f97316" : "#e74c3c" }}>
                      {s.v}{degraded && <span style={{ fontSize:7, marginLeft:1, color:"#f97316" }}>▼</span>}
                    </span>
                  </div>
                );
              })}
            </div>
            {/* Stamina bar */}
            <div style={{ marginTop:6 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:3 }}>
                <span style={{ fontSize:7, color:"rgba(255,255,255,0.38)", letterSpacing:0.5 }}>Stamina</span>
                <span style={{ fontSize:10, fontWeight:800, color: ptShooterStamina > 60 ? "#4ade80" : ptShooterStamina > 30 ? "#fbbf24" : "#f87171", lineHeight:1 }}>
                  {Math.round(ptShooterStamina)}
                </span>
              </div>
              <div style={{ height:5, background:"rgba(255,255,255,0.08)", borderRadius:99, overflow:"hidden" }}>
                <div style={{
                  height:"100%", borderRadius:99, transition:"width 0.4s ease, background 0.4s ease",
                  width:`${ptShooterStamina}%`,
                  background: ptShooterStamina > 60 ? "#4ade80" : ptShooterStamina > 30 ? "#fbbf24" : "#f87171",
                }}/>
              </div>
            </div>
          </div>

          {/* Keeper stats */}
          <div style={{ flex:1, background:"rgba(155,89,182,0.06)", border:`1px solid ${keeperFrustrated?"rgba(239,68,68,0.45)":"rgba(155,89,182,0.18)"}`, borderRadius:10, padding:"6px 8px", transition:"border-color 0.3s" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:5 }}>
              <div style={{ fontSize:7, fontWeight:800, color:"#9b59b6", letterSpacing:2, textTransform:"uppercase" }}>🧤 Keeper</div>
              {keeperFrustrated && <div style={{ fontSize:6.5, fontWeight:800, color:"#f87171", background:"rgba(239,68,68,0.15)", padding:"1px 6px", borderRadius:99, letterSpacing:0.5 }}>😤 TILT x{concedStreak}</div>}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:3 }}>
              {[
                { l:"Goalkeeping", v:ptKeeperStats.gk,    base: selectedKeeper?.stats?.GK    ?? 50 },
                { l:"Catching",    v:ptKeeperStats.catch,  base: selectedKeeper?.stats?.CATCH ?? 50 },
                { l:"Reflex",      v:ptKeeperStats.ref,    base: selectedKeeper?.stats?.REF   ?? 50 },
                { l:"Reach",       v:ptKeeperStats.reach,  base: selectedKeeper?.stats?.REACH ?? 50 },
                { l:"Clearing",    v:ptKeeperStats.clear,  base: selectedKeeper?.stats?.CLEAR ?? 50 },
              ].map(s=>{
                const degraded = s.v < s.base;
                return (
                  <div key={s.l} style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
                    background:"rgba(255,255,255,0.04)", borderRadius:5, padding:"3px 6px" }}>
                    <span style={{ fontSize:7, color:"rgba(255,255,255,0.38)", letterSpacing:0.5 }}>{s.l}</span>
                    <span style={{ fontSize:12, fontWeight:800, lineHeight:1,
                      color: degraded ? "#f87171" : "#9b59b6" }}>
                      {s.v}{degraded && <span style={{ fontSize:7, marginLeft:1, color:"#f87171" }}>▼</span>}
                    </span>
                  </div>
                );
              })}
            </div>
            {/* Keeper focus bar */}
            <div style={{ marginTop:6 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:3 }}>
                <span style={{ fontSize:7, color:"rgba(255,255,255,0.38)", letterSpacing:0.5 }}>Focus</span>
                <span style={{ fontSize:10, fontWeight:800, color: ptKeeperFocus > 60 ? "#c084fc" : ptKeeperFocus > 30 ? "#fbbf24" : "#f87171", lineHeight:1 }}>
                  {Math.round(ptKeeperFocus)}
                </span>
              </div>
              <div style={{ height:5, background:"rgba(255,255,255,0.08)", borderRadius:99, overflow:"hidden" }}>
                <div style={{
                  height:"100%", borderRadius:99, transition:"width 0.4s ease, background 0.4s ease",
                  width:`${ptKeeperFocus}%`,
                  background: ptKeeperFocus > 60 ? "#c084fc" : ptKeeperFocus > 30 ? "#fbbf24" : "#f87171",
                }}/>
              </div>
            </div>
          </div>
        </div>

        {/* Field */}
        <div style={{ padding:"0 12px" }}>
          {shootMode==="closeFK" ? (
            <FkField
              keeper={selectedKeeper} shooter={selectedPlayer}
              keeperDives={ptKeeperDives} chosenZone={ptChosenZone}
              result={ptResult} animPhase={ptAnimPhase} ballFlying={ptBallFlying}
              runup={ptRunup} fkPosition={fkPosition}
            />
          ) : (
            <PtField
              keeper={selectedKeeper} shooter={selectedPlayer}
              keeperDives={ptKeeperDives} chosenZone={ptChosenZone}
              result={ptResult} animPhase={ptAnimPhase} ballFlying={ptBallFlying}
              runup={ptRunup}
            />
          )}
        </div>

        {/* Action zone */}
        <div style={{ padding:"10px 14px", display:"flex", flexDirection:"column", alignItems:"center", gap:10 }}>
          {ptSessionOver ? (
            /* ── Session Over Screen ── */
            <div style={{
              width:"100%", maxWidth:440, borderRadius:16, overflow:"hidden",
              background: ptSessionEndReason==="shooter"
                ? "linear-gradient(135deg,#1a0a00,#7c2d12)"
                : "linear-gradient(135deg,#0f0025,#4c1d95)",
              boxShadow: ptSessionEndReason==="shooter"
                ? "0 8px 32px rgba(239,68,68,0.4)"
                : "0 8px 32px rgba(139,92,246,0.4)",
              animation:"pop 0.3s cubic-bezier(0.34,1.56,0.64,1) both",
            }}>
              <div style={{ padding:"20px 20px 16px", textAlign:"center" }}>
                <div style={{ fontSize:40, marginBottom:8 }}>
                  {ptSessionEndReason==="shooter" ? "😮‍💨" : "😤"}
                </div>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:26, letterSpacing:4, color:"#fff",
                  textShadow:"0 2px 12px rgba(0,0,0,0.5)", marginBottom:4 }}>
                  {ptSessionEndReason==="shooter" ? "EXHAUSTED!" : "KEEPER MELTS DOWN!"}
                </div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.6)", lineHeight:1.5, fontFamily:"'DM Sans',sans-serif" }}>
                  {ptSessionEndReason==="shooter"
                    ? `${selectedPlayer?.name?.split(" ")[0]} kehabisan tenaga dan tidak bisa melanjutkan latihan.`
                    : `${selectedKeeper?.name?.split(" ")[0]} kehilangan fokus total setelah kebobolan beruntun.`}
                </div>
                {/* Session summary */}
                <div style={{ display:"flex", justifyContent:"center", gap:12, marginTop:14 }}>
                  {[
                    { label:"Goals",    val:ptGoals,                              color:"#4ade80" },
                    { label:"Kicks",    val:ptKicks,                              color:"rgba(255,255,255,0.65)" },
                    { label:"Accuracy", val:`${ptAccuracy}%`,                     color:"#60a5fa" },
                    { label:"Saves",    val:ptSaves, color:"#c084fc" },
                  ].map(c=>(
                    <div key={c.label} style={{ textAlign:"center" }}>
                      <div style={{ fontSize:22, fontFamily:"'Bebas Neue',sans-serif", color:c.color, lineHeight:1 }}>{c.val}</div>
                      <div style={{ fontSize:7, color:"rgba(255,255,255,0.35)", letterSpacing:1.5, textTransform:"uppercase", marginTop:2 }}>{c.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display:"flex", gap:0, borderTop:"1px solid rgba(255,255,255,0.1)" }}>
                <button onClick={ptHandleReset} style={{
                  flex:1, padding:"13px", border:"none", borderRight:"1px solid rgba(255,255,255,0.1)",
                  background:"rgba(255,255,255,0.08)", color:"rgba(255,255,255,0.8)",
                  fontFamily:"'Bebas Neue',sans-serif", fontSize:15, letterSpacing:2, cursor:"pointer",
                }}>🔄 NEW SESSION</button>
                <button onClick={() => { ptHandleReset(); onBack(); }} style={{
                  flex:1, padding:"13px", border:"none",
                  background:"rgba(255,255,255,0.04)", color:"rgba(255,255,255,0.45)",
                  fontFamily:"'Bebas Neue',sans-serif", fontSize:15, letterSpacing:2, cursor:"pointer",
                }}>🏠 HOME</button>
              </div>
            </div>
          ) : ptAnimPhase === "done" ? (
            <>
              <PtOutcomeBanner result={ptResult}/>
              <button onClick={ptHandleNext} style={{
                padding:"10px 36px", borderRadius:10, width:"100%", maxWidth:440,
                border:"1.5px solid rgba(255,255,255,0.18)",
                background:"rgba(255,255,255,0.07)", color:"rgba(255,255,255,0.82)",
                fontSize:18, letterSpacing:3, cursor:"pointer", fontFamily:"'Bebas Neue',sans-serif",
                transition:"background 0.12s",
              }}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.13)"}
              onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,0.07)"}>
                🔄  NEXT KICK
              </button>
            </>
          ) : (
            shootMode==="closeFK" ? (
              <FkPositionPicker
                fkPosition={fkPosition}
                onSelectPosition={pos => !ptSessionOver && ptAnimPhase==="idle" && setFkPosition(pos)}
                onShoot={() => {
                  if (!fkPosition || ptAnimPhase!=="idle" || ptSessionOver) return;
                  // Auto-pick zone from position:
                  // Left  → prefers top-right (2) or bot-right (5), curl away from wall
                  // Right → prefers top-left  (0) or bot-left  (3), curl away from wall
                  const leftZones  = [2, 5, 1]; // top-R, bot-R, top-C
                  const rightZones = [0, 3, 1]; // top-L, bot-L, top-C
                  const pool = fkPosition==="left" ? leftZones : rightZones;
                  const weights = [0.45, 0.35, 0.20]; // weighted random
                  const r = Math.random();
                  let zone = pool[2];
                  if (r < weights[0]) zone = pool[0];
                  else if (r < weights[0] + weights[1]) zone = pool[1];
                  ptHandlePick(zone);
                }}
                disabled={ptAnimPhase!=="idle"}
              />
            ) : (
              <PtZonePicker onPick={ptHandlePick} disabled={ptAnimPhase!=="idle"}/>
            )
          )}
        </div>

        {/* Change Player Modal */}
        {changeModal && (
          <div onClick={() => setChangeModal(null)}
            style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.65)", zIndex:300,
              display:"flex", alignItems:"flex-start", justifyContent:"center" }}>
            <div onClick={e => e.stopPropagation()}
              style={{ width:"100%", maxWidth:480, background:"#0d1f38",
                borderRadius:"0 0 16px 16px", boxShadow:"0 12px 48px rgba(0,0,0,0.7)",
                animation:"slideDown 0.28s cubic-bezier(0.34,1.2,0.64,1) both",
                maxHeight:"50vh", display:"flex", flexDirection:"column" }}>
              <style>{`@keyframes slideDown { from { transform:translateY(-100%); opacity:0; } to { transform:translateY(0); opacity:1; } }`}</style>
              {/* Modal header */}
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
                padding:"14px 18px 10px", borderBottom:"1px solid rgba(255,255,255,0.08)", flexShrink:0 }}>
                <div>
                  <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:16, letterSpacing:3,
                    color: changeModal==="shooter" ? "#e74c3c" : "#9b59b6" }}>
                    {changeModal==="shooter" ? "⚽ SELECT SHOOTER" : "🧤 SELECT KEEPER"}
                  </div>
                  <div style={{ fontSize:9, color:"rgba(255,255,255,0.35)", letterSpacing:1.5, marginTop:2 }}>
                    Pilih pemain · tekan New Session untuk mulai
                  </div>
                </div>
                <button onClick={() => setChangeModal(null)}
                  style={{ background:"rgba(255,255,255,0.08)", border:"none", borderRadius:8,
                    color:"rgba(255,255,255,0.5)", fontSize:16, width:30, height:30,
                    cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>✕</button>
              </div>
              {/* Player list */}
              <div style={{ overflowY:"auto", padding:"10px 14px 16px", display:"flex", flexDirection:"column", gap:8 }}>
                {(changeModal==="shooter" ? getShooters() : getKeepers()).map(p => {
                  const photo = PLAYER_PHOTOS[p.number];
                  const isSelected = changeModal==="shooter" ? p.number===selectedPlayer?.number : p.number===selectedKeeper?.number;
                  const color = changeModal==="shooter" ? "#e74c3c" : "#9b59b6";
                  return (
                    <div key={p.number} onClick={() => {
                        if (changeModal==="shooter") setSelectedPlayer(p);
                        else setSelectedKeeper(p);
                        setChangeModal(null);
                        // ptHandleReset() intentionally NOT called here —
                        // session resets only when user presses NEW SESSION
                      }}
                      style={{ display:"flex", alignItems:"center", gap:10, padding:"7px 10px",
                        borderRadius:12, background: isSelected ? `${color}22` : "rgba(255,255,255,0.04)",
                        border:`1.5px solid ${isSelected ? color+"88" : "rgba(255,255,255,0.08)"}`,
                        cursor:"pointer", transition:"all 0.15s" }}>
                      <div style={{ width:32, height:32, borderRadius:"50%", overflow:"hidden", flexShrink:0,
                        border:`2px solid ${isSelected ? color : "rgba(255,255,255,0.15)"}` }}>
                        {photo
                          ? <img src={photo} alt={p.name} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top" }}/>
                          : <div style={{ width:"100%", height:"100%", background:color, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:12, fontWeight:800 }}>{p.name[0]}</div>}
                      </div>
                      <div style={{ flex:1, minWidth:0 }}>
                        <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:13, letterSpacing:1.5,
                          color: isSelected ? color : "#f0ede5" }}>{p.name}</div>
                        <div style={{ display:"flex", gap:6, marginTop:3 }}>
                          <span style={{ fontSize:9, fontWeight:800, color:"#fff", background:"#1a5c9a",
                            padding:"1px 6px", borderRadius:4 }}>{p.pos}</span>
                          <span style={{ fontSize:9, color:"rgba(255,255,255,0.4)" }}>OVR {p.ovr ?? p.rating}</span>
                        </div>
                      </div>
                      {isSelected && <span style={{ fontSize:14, color, flexShrink:0 }}>✓</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* History */}
        <div style={{ padding:"0 14px 14px" }}>
          <div style={{ fontSize:7.5, fontWeight:800, color:"rgba(255,255,255,0.28)",
            letterSpacing:2.5, textTransform:"uppercase", textAlign:"center", marginBottom:6 }}>
            Session History
          </div>
          <div style={{ display:"flex", gap:5, justifyContent:"center", flexWrap:"wrap", minHeight:24 }}>
            {ptHistory.length === 0 && (
              <span style={{ fontSize:9, color:"rgba(255,255,255,0.2)", fontFamily:"'DM Sans',sans-serif" }}>
                No kicks yet — pilih posisi dan tembak!
              </span>
            )}
            {ptHistory.map((h,i)=>(
              <div key={i} style={{
                width:22, height:22, borderRadius:"50%",
                background: h.scored?"#22c55e":h.outcome==="SAVED"?"#ef4444":"#d97706",
                display:"flex", alignItems:"center", justifyContent:"center", fontSize:9,
                boxShadow: h.scored?"0 0 8px rgba(34,197,94,0.55)":"0 0 6px rgba(0,0,0,0.4)",
              }}>
                {h.scored ? "⚽" : h.outcome==="SAVED" ? "🧤" : "✗"}
              </div>
            ))}
          </div>
          {ptKicks >= 5 && (
            <div style={{ textAlign:"center", marginTop:8 }}>
              <button onClick={ptHandleReset} style={{
                fontSize:8.5, color:"rgba(255,255,255,0.28)", background:"transparent",
                border:"1px solid rgba(255,255,255,0.08)", borderRadius:6,
                padding:"3px 12px", cursor:"pointer", letterSpacing:1, fontFamily:"'DM Sans',sans-serif",
              }}>
                Reset Session
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}




// ── Gallery Screen ────────────────────────────────────────────────────────────
const GALLERY_STORAGE_KEY = "velvetkicks_gallery_v1";

function loadGallery() {
  try {
    const raw = localStorage.getItem(GALLERY_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function saveGallery(items) {
  try { localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(items)); } catch {}
}

const GALLERY_CATEGORIES = ["All", "Match Day", "Training", "Signing", "Celebration", "Behind the Scenes", "Random"];

function GalleryScreen({ onBack }) {
  const [photos, setPhotos] = useState(() => loadGallery());
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState(null); // index
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title:"", desc:"", category:"Match Day", src:"" });
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef();

  const filtered = activeCategory === "All" ? photos : photos.filter(p => p.category === activeCategory);

  function handleFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = e => setForm(f => ({ ...f, src: e.target.result }));
    reader.readAsDataURL(file);
  }

  function handleAdd() {
    if (!form.src) return;
    const next = [{ id: Date.now(), ...form, addedAt: new Date().toISOString() }, ...photos];
    setPhotos(next);
    saveGallery(next);
    setForm({ title:"", desc:"", category:"Match Day", src:"" });
    setShowAdd(false);
  }

  function handleDelete(id) {
    const next = photos.filter(p => p.id !== id);
    setPhotos(next);
    saveGallery(next);
    setLightbox(null);
  }

  const lb = lightbox !== null ? filtered[lightbox] : null;

  return (
    <div style={{ minHeight:"100vh", background:"#080c14", display:"flex", flexDirection:"column", fontFamily:"'DM Sans',sans-serif" }}>
      {/* Header */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"14px 16px",
        background:"rgba(255,255,255,0.03)", borderBottom:"1px solid rgba(255,255,255,0.07)", flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={onBack} style={{ background:"transparent", border:"1px solid rgba(255,255,255,0.15)",
            borderRadius:8, color:"rgba(255,255,255,0.6)", fontSize:12, fontWeight:600,
            padding:"5px 12px", letterSpacing:1 }}>← BACK</button>
          <div>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:20, letterSpacing:4, color:"#f0ede5" }}>GALLERY</div>
            <div style={{ fontSize:9, color:"rgba(255,255,255,0.3)", letterSpacing:2.5, textTransform:"uppercase" }}>Velvet Kicks Moments</div>
          </div>
        </div>
        <button onClick={() => setShowAdd(true)} style={{
          background:"linear-gradient(135deg,#7c3aed,#a855f7)", border:"none",
          borderRadius:10, color:"#fff", fontWeight:700, fontSize:12,
          padding:"8px 16px", letterSpacing:1, display:"flex", alignItems:"center", gap:6 }}>
          <span style={{ fontSize:16 }}>+</span> ADD PHOTO
        </button>
      </div>

      {/* Category Filter */}
      <div style={{ display:"flex", gap:8, padding:"12px 16px", overflowX:"auto",
        flexShrink:0, scrollbarWidth:"none" }}>
        {GALLERY_CATEGORIES.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)} style={{
            flexShrink:0, padding:"6px 14px", borderRadius:20, fontSize:11, fontWeight:700,
            letterSpacing:1, border:"1px solid",
            borderColor: activeCategory===cat ? "#a855f7" : "rgba(255,255,255,0.1)",
            background: activeCategory===cat ? "rgba(168,85,247,0.2)" : "transparent",
            color: activeCategory===cat ? "#c084fc" : "rgba(255,255,255,0.4)",
            transition:"all 0.15s" }}>
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Gallery — Magazine Horizontal Scroll Layout */}
      {filtered.length === 0 ? (
        <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center",
          justifyContent:"center", gap:16, color:"rgba(255,255,255,0.2)" }}>
          <div style={{ fontSize:48 }}>📷</div>
          <div style={{ fontSize:14, fontWeight:600, letterSpacing:2, textTransform:"uppercase" }}>No moments yet</div>
          <div style={{ fontSize:12 }}>Add your first photo to start the story</div>
        </div>
      ) : (
        <div style={{ flex:1, overflowY:"auto", padding:"12px 16px 24px" }}>
          {/* Featured — first photo full width */}
          {filtered[0] && (
            <div onClick={() => setLightbox(0)} style={{
              position:"relative", width:"100%", aspectRatio:"16/9", borderRadius:16,
              overflow:"hidden", cursor:"pointer", marginBottom:12,
              boxShadow:"0 24px 64px rgba(0,0,0,0.6)" }}>
              <img src={filtered[0].src} alt={filtered[0].title}
                style={{ width:"100%", height:"100%", objectFit:"cover", display:"block",
                  transition:"transform 0.4s ease" }}
                onMouseEnter={e => e.currentTarget.style.transform="scale(1.03)"}
                onMouseLeave={e => e.currentTarget.style.transform="scale(1)"} />
              <div style={{ position:"absolute", inset:0,
                background:"linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 50%)" }}/>
              <div style={{ position:"absolute", top:12, left:14 }}>
                <span style={{ background:"rgba(168,85,247,0.9)", color:"#fff", fontSize:9,
                  fontWeight:800, letterSpacing:2, padding:"3px 10px", borderRadius:20,
                  textTransform:"uppercase" }}>{filtered[0].category}</span>
              </div>
              <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"16px 20px" }}>
                <div style={{ fontSize:9, color:"rgba(255,255,255,0.5)", letterSpacing:2,
                  textTransform:"uppercase", marginBottom:4 }}>FEATURED</div>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:26,
                  letterSpacing:2, color:"#fff", lineHeight:1.1 }}>{filtered[0].title || "Untitled"}</div>
                {filtered[0].desc && (
                  <div style={{ fontSize:12, color:"rgba(255,255,255,0.65)", marginTop:4,
                    display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>
                    {filtered[0].desc}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Rest — 2 column grid with varying heights */}
          {filtered.length > 1 && (
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              {filtered.slice(1).map((photo, i) => {
                const tall = i % 5 === 1 || i % 5 === 4;
                return (
                  <div key={photo.id} onClick={() => setLightbox(i + 1)}
                    style={{ position:"relative", borderRadius:12, overflow:"hidden",
                      cursor:"pointer", aspectRatio: tall ? "3/4" : "4/3",
                      boxShadow:"0 8px 32px rgba(0,0,0,0.4)",
                      gridColumn: i % 7 === 3 ? "1 / -1" : "auto" }}>
                    <img src={photo.src} alt={photo.title}
                      style={{ width:"100%", height:"100%", objectFit:"cover", display:"block",
                        transition:"transform 0.3s ease" }}
                      onMouseEnter={e => e.currentTarget.style.transform="scale(1.05)"}
                      onMouseLeave={e => e.currentTarget.style.transform="scale(1)"} />
                    <div style={{ position:"absolute", inset:0,
                      background:"linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%)" }}/>
                    <div style={{ position:"absolute", top:8, left:10 }}>
                      <span style={{ background:"rgba(0,0,0,0.5)", backdropFilter:"blur(6px)",
                        color:"rgba(255,255,255,0.8)", fontSize:8, fontWeight:700,
                        letterSpacing:1.5, padding:"2px 8px", borderRadius:20,
                        textTransform:"uppercase", border:"1px solid rgba(255,255,255,0.1)" }}>
                        {photo.category}
                      </span>
                    </div>
                    <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"10px 12px" }}>
                      {photo.title && (
                        <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:15,
                          letterSpacing:1.5, color:"#fff", lineHeight:1.2,
                          display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>
                          {photo.title}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Lightbox */}
      {lb && (
        <div onClick={() => setLightbox(null)} style={{
          position:"fixed", inset:0, background:"rgba(0,0,0,0.95)", zIndex:200,
          display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
          <div onClick={e => e.stopPropagation()} style={{
            width:"min(92vw,800px)", display:"flex", flexDirection:"column", gap:0 }}>
            {/* Nav */}
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12, padding:"0 4px" }}>
              <div style={{ display:"flex", gap:10 }}>
                <button onClick={() => setLightbox(i => Math.max(0, i-1))}
                  disabled={lightbox===0}
                  style={{ background:"rgba(255,255,255,0.08)", border:"none", borderRadius:8,
                    color:"#fff", padding:"6px 14px", fontSize:18, opacity:lightbox===0?0.3:1 }}>‹</button>
                <button onClick={() => setLightbox(i => Math.min(filtered.length-1, i+1))}
                  disabled={lightbox===filtered.length-1}
                  style={{ background:"rgba(255,255,255,0.08)", border:"none", borderRadius:8,
                    color:"#fff", padding:"6px 14px", fontSize:18, opacity:lightbox===filtered.length-1?0.3:1 }}>›</button>
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <button onClick={() => handleDelete(lb.id)} style={{
                  background:"rgba(239,68,68,0.15)", border:"1px solid rgba(239,68,68,0.3)",
                  borderRadius:8, color:"#f87171", padding:"6px 14px", fontSize:12, fontWeight:600 }}>
                  Delete
                </button>
                <button onClick={() => setLightbox(null)} style={{
                  background:"rgba(255,255,255,0.08)", border:"none", borderRadius:8,
                  color:"rgba(255,255,255,0.6)", padding:"6px 14px", fontSize:18 }}>✕</button>
              </div>
            </div>
            {/* Image */}
            <div style={{ borderRadius:16, overflow:"hidden", maxHeight:"65vh" }}>
              <img src={lb.src} alt={lb.title}
                style={{ width:"100%", height:"100%", objectFit:"contain", display:"block",
                  maxHeight:"65vh", background:"#0a0a0a" }} />
            </div>
            {/* Info */}
            <div style={{ padding:"14px 4px 0" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
                <span style={{ background:"rgba(168,85,247,0.2)", color:"#c084fc", fontSize:10,
                  fontWeight:700, letterSpacing:1.5, padding:"3px 10px", borderRadius:20,
                  textTransform:"uppercase", border:"1px solid rgba(168,85,247,0.3)" }}>
                  {lb.category}
                </span>
                <span style={{ fontSize:10, color:"rgba(255,255,255,0.3)", letterSpacing:1 }}>
                  {new Date(lb.addedAt).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}
                </span>
                <span style={{ fontSize:10, color:"rgba(255,255,255,0.25)", marginLeft:"auto" }}>
                  {lightbox+1} / {filtered.length}
                </span>
              </div>
              {lb.title && (
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:22,
                  letterSpacing:2, color:"#f0ede5", lineHeight:1.2, marginBottom:6 }}>
                  {lb.title}
                </div>
              )}
              {lb.desc && (
                <div style={{ fontSize:13, color:"rgba(255,255,255,0.55)", lineHeight:1.6 }}>
                  {lb.desc}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Photo Modal */}
      {showAdd && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.85)", zIndex:300,
          display:"flex", alignItems:"flex-end" }}>
          <div style={{ width:"100%", background:"#111827", borderRadius:"20px 20px 0 0",
            padding:"20px 20px 32px", display:"flex", flexDirection:"column", gap:14,
            maxHeight:"90vh", overflowY:"auto" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:20, letterSpacing:3, color:"#f0ede5" }}>
                ADD MOMENT
              </div>
              <button onClick={() => { setShowAdd(false); setForm({ title:"", desc:"", category:"Match Day", src:"" }); }}
                style={{ background:"transparent", border:"none", color:"rgba(255,255,255,0.4)", fontSize:22 }}>✕</button>
            </div>

            {/* Upload Zone */}
            <div onDragOver={e => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={e => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
              onClick={() => fileRef.current?.click()}
              style={{ border:`2px dashed ${dragOver?"#a855f7":"rgba(255,255,255,0.12)"}`,
                borderRadius:14, minHeight:160, display:"flex", flexDirection:"column",
                alignItems:"center", justifyContent:"center", gap:10, cursor:"pointer",
                background: form.src ? "transparent" : "rgba(255,255,255,0.02)",
                position:"relative", overflow:"hidden", transition:"border-color 0.2s" }}>
              {form.src ? (
                <>
                  <img src={form.src} alt="preview"
                    style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover" }}/>
                  <div style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.4)",
                    display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <div style={{ background:"rgba(0,0,0,0.6)", borderRadius:8, padding:"6px 14px",
                      color:"#fff", fontSize:12, fontWeight:600 }}>Tap to change</div>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ fontSize:36 }}>📷</div>
                  <div style={{ fontSize:13, color:"rgba(255,255,255,0.4)", fontWeight:600 }}>
                    Tap to upload or drag & drop
                  </div>
                  <div style={{ fontSize:11, color:"rgba(255,255,255,0.2)" }}>JPG, PNG, WEBP</div>
                </>
              )}
              <input ref={fileRef} type="file" accept="image/*" style={{ display:"none" }}
                onChange={e => handleFile(e.target.files[0])} />
            </div>

            {/* Title */}
            <div>
              <div style={{ fontSize:10, fontWeight:700, letterSpacing:2, color:"rgba(255,255,255,0.4)",
                textTransform:"uppercase", marginBottom:6 }}>Title</div>
              <input value={form.title} onChange={e => setForm(f=>({...f,title:e.target.value}))}
                placeholder="e.g. First Goal of the Season"
                style={{ width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)",
                  borderRadius:10, padding:"10px 14px", color:"#f0ede5", fontSize:14,
                  outline:"none", boxSizing:"border-box", fontFamily:"'DM Sans',sans-serif" }} />
            </div>

            {/* Category */}
            <div>
              <div style={{ fontSize:10, fontWeight:700, letterSpacing:2, color:"rgba(255,255,255,0.4)",
                textTransform:"uppercase", marginBottom:6 }}>Category</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                {GALLERY_CATEGORIES.filter(c=>c!=="All").map(cat=>(
                  <button key={cat} onClick={() => setForm(f=>({...f,category:cat}))}
                    style={{ padding:"5px 12px", borderRadius:20, fontSize:11, fontWeight:700,
                      border:"1px solid", letterSpacing:1,
                      borderColor: form.category===cat ? "#a855f7" : "rgba(255,255,255,0.1)",
                      background: form.category===cat ? "rgba(168,85,247,0.2)" : "transparent",
                      color: form.category===cat ? "#c084fc" : "rgba(255,255,255,0.4)" }}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <div style={{ fontSize:10, fontWeight:700, letterSpacing:2, color:"rgba(255,255,255,0.4)",
                textTransform:"uppercase", marginBottom:6 }}>Description <span style={{opacity:0.5}}>(optional)</span></div>
              <textarea value={form.desc} onChange={e => setForm(f=>({...f,desc:e.target.value}))}
                placeholder="What happened here? Tell the story..."
                rows={3}
                style={{ width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)",
                  borderRadius:10, padding:"10px 14px", color:"#f0ede5", fontSize:13,
                  outline:"none", resize:"none", boxSizing:"border-box",
                  fontFamily:"'DM Sans',sans-serif", lineHeight:1.6 }} />
            </div>

            {/* Submit */}
            <button onClick={handleAdd} disabled={!form.src}
              style={{ padding:"14px", borderRadius:12, border:"none",
                background: form.src ? "linear-gradient(135deg,#7c3aed,#a855f7)" : "rgba(255,255,255,0.05)",
                color: form.src ? "#fff" : "rgba(255,255,255,0.25)",
                fontFamily:"'Bebas Neue',sans-serif", fontSize:18, letterSpacing:3,
                transition:"all 0.2s", cursor: form.src ? "pointer" : "not-allowed" }}>
              SAVE MOMENT
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Home Menu ─────────────────────────────────────────────────────────────────
const MENU_CARDS = [
  { id:"dashboard", label:"Club Dashboard", desc:"Overview & financials", color:"#1a5c9a", bg:"#e8f0fa",
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg> },
  { id:"tactical", label:"Tactical Board", desc:"Formation & strategy", color:"#1a7a4a", bg:"#e8f5ee",
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><circle cx="12" cy="12" r="9"/><line x1="12" y1="3" x2="12" y2="21"/><line x1="3" y1="12" x2="21" y2="12"/><ellipse cx="12" cy="12" rx="4" ry="9"/><circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none"/></svg> },
  { id:"squad", label:"Squad Roster", desc:"Players & transfers", color:"#7a3a9a", bg:"#f0e8fa",
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><circle cx="9" cy="7" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6"/><path d="M17 14c2 0 5 1 5 4"/></svg> },
  { id:"manager", label:"Manager Profile", desc:"Stats & reputation", color:"#9a5a1a", bg:"#faf0e8",
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg> },
  { id:"training", label:"Training Ground", desc:"Drills, fitness & mini games", color:"#1a6b5a", bg:"#e8f5f0",
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><path d="M6 4v16M18 4v16M6 12h12M3 8h3M18 8h3M3 16h3M18 16h3"/></svg> },
  { id:"statistics", label:"Statistics", desc:"Performance analytics", color:"#9a1a3a", bg:"#fae8ed",
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><polyline points="4,17 9,11 13,14 20,6"/><line x1="4" y1="21" x2="20" y2="21"/><line x1="4" y1="6" x2="4" y2="21"/></svg> },
  { id:"halloffame", label:"Hall of Fame", desc:"Legends & club history", color:"#8b6914", bg:"#fdf5e0",
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/></svg> },
  { id:"gallery", label:"Gallery", desc:"Club moments & memories", color:"#6b1a8a", bg:"#f5e8fa",
    icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21,15 16,10 5,21"/></svg> },
];

function HomeMenu({ onNavigate }) {
  const [active, setActive] = useState(null);
  return (
    <div style={S.homeWrap}>
      <header style={S.header}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <VelvetLogo size={42}/>
          <div>
            <div style={S.headerTitle}>VELVET KICKS</div>
            <div style={S.headerSub}>Club Control Interface</div>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={S.liveBadge}>● LIVE</div>
          <div style={S.seasonTag}>Season 2025/26</div>
        </div>
      </header>
      <div style={S.heroStrip}>
        <div>
          <p style={{ color:"#f0ede5", fontWeight:700, fontSize:16, marginBottom:3 }}>Good afternoon, Manager</p>
          <p style={{ color:"#8ab4f8", fontSize:13 }}>Select a module to begin your session.</p>
        </div>
        <div style={{ display:"flex", gap:28, marginRight:8 }}>
          {[["W","18","#4ade80"],["D","6","#fbbf24"],["L","4","#f87171"]].map(([l,v,c])=>(
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontSize:24, fontWeight:800, color:c, fontFamily:"'Bebas Neue',sans-serif", letterSpacing:1 }}>{v}</div>
              <div style={{ fontSize:10, color:"#8ab4f8", fontWeight:600, letterSpacing:1.5 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={S.menuGrid}>
        {MENU_CARDS.map(card=>(
          <div key={card.id} onClick={()=>onNavigate(card.id)}
            style={{ ...S.menuCard, background:active===card.id?card.color:"#fff",
              color:active===card.id?"#fff":"#1a2e22",
              transform:active===card.id?"translateY(-4px)":"translateY(0)",
              boxShadow:active===card.id?`0 12px 32px ${card.color}44`:"0 2px 12px rgba(0,0,0,0.07)" }}
            onMouseEnter={()=>setActive(card.id)} onMouseLeave={()=>setActive(null)}>
            <div style={{ ...S.cardIcon, background:active===card.id?"rgba(255,255,255,0.18)":card.bg,
              color:active===card.id?"#fff":card.color }}>{card.icon}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700, fontSize:15 }}>{card.label}</div>
              <div style={{ fontSize:12, marginTop:2, fontWeight:500,
                color:active===card.id?"rgba(255,255,255,0.7)":"#8a9e8e" }}>{card.desc}</div>
            </div>
            <div style={{ fontSize:26, color:active===card.id?"rgba(255,255,255,0.7)":"#ccd6ce" }}>›</div>
          </div>
        ))}
      </div>
      <footer style={S.footer}>
        <span>Velvet Kicks FC © 2025/26</span>
        <span>v2.4.1 — Tactical Engine Ready</span>
      </footer>
    </div>
  );
}

// ── localStorage System ───────────────────────────────────────────────────────
const STORAGE_KEY = "velvetkicks_v1";

// Default snapshot — pulled from hardcoded constants
function getDefaultSave() {
  return {
    clubData:    { ...CLUB_DATA },
    leagueTable: LEAGUE_TABLE.map(r => ({ ...r })),
    managerData: { ...MANAGER_DATA },
    squad:       [...STARTING_XI.map(p => ({ ...p })), ...BENCH.map(p => ({ ...p }))],
    savedAt:     null,
  };
}

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultSave();
    const parsed = JSON.parse(raw);
    // Merge with defaults to handle new fields added in updates
    const def = getDefaultSave();
    return {
      clubData:    { ...def.clubData,    ...parsed.clubData    },
      leagueTable: parsed.leagueTable   || def.leagueTable,
      managerData: { ...def.managerData, ...parsed.managerData },
      squad:       parsed.squad         || def.squad,
      savedAt:     parsed.savedAt       || null,
    };
  } catch {
    return getDefaultSave();
  }
}

function writeSave(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...data, savedAt: new Date().toISOString() }));
  } catch (e) {
    console.warn("VelvetKicks: localStorage write failed", e);
  }
}

// ── Root ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("opening");
  const [save, setSave] = useState(() => loadSave());

  // Generic updater — merges partial data and auto-saves
  const updateSave = (patch) => {
    setSave(prev => {
      const next = { ...prev, ...patch };
      writeSave(next);
      return next;
    });
  };

  const updateClub    = (patch) => updateSave({ clubData:    { ...save.clubData,    ...patch } });
  const updateManager = (patch) => updateSave({ managerData: { ...save.managerData, ...patch } });
  const updateLeague  = (table) => updateSave({ leagueTable: table });
  const updateSquad   = (squad) => updateSave({ squad });
  const resetSave     = ()      => { const d = getDefaultSave(); setSave(d); writeSave(d); };

  const ctx = { save, updateClub, updateManager, updateLeague, updateSquad, resetSave };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        body { font-family:'DM Sans',sans-serif; }
        button { cursor:pointer; font-family:'DM Sans',sans-serif; }
        ::-webkit-scrollbar { width:6px; } ::-webkit-scrollbar-track { background:#f0f4ff; }
        ::-webkit-scrollbar-thumb { background:#c5d0fa; border-radius:99px; }
        @keyframes swapRing {
          0%   { transform:rotate(0deg); }
          100% { transform:rotate(360deg); }
        }
        @keyframes swapPulse {
          0%,100% { transform:scale(1);   opacity:0.6; }
          50%     { transform:scale(1.2); opacity:1; }
        }
        @keyframes tokenBounce {
          0%   { transform:scaleY(1)   translateY(0); }
          35%  { transform:scaleY(0.72) translateY(7px); }
          65%  { transform:scaleY(1.1) translateY(-3px); }
          100% { transform:scaleY(1)   translateY(0); }
        }
        @keyframes tokenCrack {
          0%   { opacity:0.9; transform:scale(1.08); }
          40%  { opacity:0.7; transform:scale(1.04); }
          100% { opacity:0;   transform:scale(1); }
        }
        @keyframes crackFlash {
          0%   { opacity:0.8; }
          60%  { opacity:0.5; }
          100% { opacity:0; }
        }
        @keyframes popupFadeIn {
          from { opacity:0; }
          to   { opacity:1; }
        }
        @keyframes popupSlideUp {
          from { transform:translateY(16px) scale(0.95); opacity:0; }
          to   { transform:translateY(0)    scale(1);    opacity:1; }
        }
      `}</style>
      {screen==="opening"    && <OpeningScreen   onDone={()=>setScreen("entrance")}/>}
      {screen==="entrance"   && <EntranceScreen  onEnter={()=>setScreen("home")}/>}
      {screen==="home"       && <HomeMenu        onNavigate={s=>setScreen(["squad","tactical","dashboard","manager","statistics","training","halloffame","gallery"].includes(s)?s:"home")} ctx={ctx}/>}
      {screen==="squad"      && <SquadRoster     onBack={()=>setScreen("home")} ctx={ctx}/>}
      {screen==="dashboard"  && <ClubDashboard   onBack={()=>setScreen("home")} ctx={ctx}/>}
      {screen==="tactical"   && <TacticalBoard   onBack={()=>setScreen("home")} ctx={ctx}/>}
      {screen==="manager"    && <ManagerProfile  onBack={()=>setScreen("home")} ctx={ctx}/>}
      {screen==="statistics" && <StatisticsScreen onBack={()=>setScreen("home")} ctx={ctx}/>}
      {screen==="training"   && <TrainingGround  onBack={()=>setScreen("home")} ctx={ctx}/>}
      {screen==="halloffame" && <ComingSoonScreen title="Hall of Fame" onBack={()=>setScreen("home")}/>}
      {screen==="gallery"    && <GalleryScreen   onBack={()=>setScreen("home")}/>}
    </>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const S = {
  darkWrap:{ minHeight:"100vh", width:"100%", maxWidth:"100vw", background:"linear-gradient(145deg,#0b1a2e 0%,#0d2244 50%,#0a1520 100%)",
    display:"flex", alignItems:"center", justifyContent:"center", position:"relative", overflow:"hidden" },
  decCircle:{ position:"absolute", width:"min(520px,90vw)", height:"min(520px,90vw)", borderRadius:"50%",
    border:"1.5px solid rgba(100,160,255,0.1)",
    top:"50%", left:"50%", transform:"translate(-50%,-50%)", pointerEvents:"none" },
  decLine:{ position:"absolute", width:"100%", height:"1.5px",
    background:"rgba(100,160,255,0.06)", top:"50%", pointerEvents:"none" },
  openingContent:{ display:"flex", flexDirection:"column", alignItems:"center", gap:16, zIndex:1, padding:"0 16px", width:"100%", boxSizing:"border-box" },
  openingTitle:{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(32px,10vw,54px)", letterSpacing:"clamp(4px,2vw,10px)", color:"#f0ede5",
    textShadow:"0 2px 20px rgba(100,160,255,0.4)", textAlign:"center" },
  openingMsg:{ fontSize:13, color:"#8ab4f8", letterSpacing:2.5,
    textTransform:"uppercase", fontWeight:500, minHeight:20, textAlign:"center" },
  progressTrack:{ width:"min(260px,70vw)", height:3, background:"rgba(255,255,255,0.08)", borderRadius:99, overflow:"hidden", marginTop:8 },
  progressBar:{ height:"100%", background:"linear-gradient(90deg,#3b82f6,#60a5fa)", borderRadius:99, transition:"width 0.04s linear" },
  progressNum:{ fontSize:11, color:"#4a7abf", letterSpacing:2, fontWeight:600 },
  entranceContent:{ display:"flex", flexDirection:"column", alignItems:"center", gap:22, zIndex:1, padding:"0 16px", width:"100%", boxSizing:"border-box" },
  entranceSub:{ fontSize:13, color:"#8ab4f8", letterSpacing:4, textTransform:"uppercase", fontWeight:500, marginTop:6, textAlign:"center" },
  titleUnderline:{ width:60, height:2, background:"#3b82f6", margin:"12px auto 0", borderRadius:99 },
  clubStats:{ display:"flex", gap:8, marginTop:4, flexWrap:"wrap", justifyContent:"center" },
  statChip:{ display:"flex", flexDirection:"column", alignItems:"center", padding:"8px 12px",
    border:"1px solid rgba(100,160,255,0.2)", borderRadius:8, background:"rgba(100,160,255,0.07)" },
  statKey:{ fontSize:10, color:"#5a8abf", letterSpacing:2, textTransform:"uppercase" },
  statVal:{ fontSize:14, color:"#8ab4f8", fontWeight:700, marginTop:2 },
  enterBtn:{ marginTop:12, padding:"14px 40px", border:"1.5px solid #3b82f6", borderRadius:6,
    background:"transparent", color:"#8ab4f8", fontFamily:"'Bebas Neue',sans-serif",
    fontSize:20, letterSpacing:4, transition:"background 0.2s, color 0.2s" },
  enterBtnHover:{ background:"#3b82f6", color:"#fff" },
  homeWrap:{ minHeight:"100vh", width:"100%", maxWidth:"100vw", background:"linear-gradient(145deg,#f0f5ff 0%,#eaf0fd 40%,#f5f0ff 100%)",
    display:"flex", flexDirection:"column", boxSizing:"border-box" },
  header:{ display:"flex", alignItems:"center", justifyContent:"space-between",
    padding:"12px 16px", background:"#fff", borderBottom:"1px solid #dde6f6",
    boxShadow:"0 2px 12px rgba(0,0,0,0.05)", flexShrink:0 },
  headerTitle:{ fontFamily:"'Bebas Neue',sans-serif", fontSize:18, letterSpacing:3, color:"#0b1a2e" },
  headerSub:{ fontSize:9, color:"#7a9abf", letterSpacing:2, textTransform:"uppercase" },
  liveBadge:{ fontSize:10, fontWeight:700, color:"#1a7a4a", letterSpacing:1.5,
    background:"#e4f5eb", padding:"3px 8px", borderRadius:20 },
  seasonTag:{ fontSize:11, color:"#5a7abf", fontWeight:600, background:"#eef2ff",
    padding:"3px 10px", borderRadius:20, border:"1px solid #d0dcf6" },
  heroStrip:{ margin:"12px 12px 0", padding:"14px 16px",
    background:"linear-gradient(120deg,#0b1a2e 0%,#1a3a6a 100%)",
    borderRadius:14, display:"flex", justifyContent:"space-between", alignItems:"center",
    boxShadow:"0 6px 24px rgba(11,26,46,0.2)" },
  menuGrid:{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(260px,100%),1fr))",
    gap:12, padding:"12px 12px", flex:1 },
  menuCard:{ display:"flex", alignItems:"center", gap:14, padding:"14px 16px",
    borderRadius:14, cursor:"pointer", transition:"all 0.18s ease", border:"1px solid #dde6f6" },
  cardIcon:{ width:48, height:48, borderRadius:12, display:"flex", alignItems:"center",
    justifyContent:"center", flexShrink:0, transition:"all 0.18s ease" },
  footer:{ display:"flex", justifyContent:"space-between", padding:"10px 16px",
    borderTop:"1px solid #dde6f6", fontSize:10, color:"#9aaabf", letterSpacing:0.5, background:"#fff", flexShrink:0 },
  backBtn:{ padding:"6px 12px", border:"1.5px solid #dde6f6", borderRadius:8, background:"#fff",
    fontSize:12, fontWeight:600, color:"#5a7abf", transition:"all 0.15s" },
  // Bottom sheet player card
  sheetOverlay:{ position:"fixed", inset:0, background:"rgba(11,26,46,0.55)", zIndex:100,
    display:"flex", alignItems:"flex-end" },
  bottomSheet:{ width:"100%", maxHeight:"min(75dvh, 700px)", background:"#fff",
    borderRadius:"20px 20px 0 0", display:"flex", flexDirection:"column",
    overflow:"hidden", boxShadow:"0 -8px 48px rgba(0,0,0,0.22)" },
  dragHandle:{ width:40, height:4, background:"#d0d8ec", borderRadius:99,
    margin:"12px auto 8px", flexShrink:0 },
  // Player card section (reference card style)
  pcCard:{ background:"linear-gradient(145deg,#dce8f4,#e8f0fa)",
    margin:"0 12px 10px", padding:"12px 14px", borderRadius:14, flexShrink:0 },
  pcAvatar:{ width:80, height:80, borderRadius:12, overflow:"hidden", flexShrink:0 },
  pcRating:{ width:44, height:44, borderRadius:"50%", background:"#1a9e8a",
    display:"flex", alignItems:"center", justifyContent:"center",
    color:"#fff", fontWeight:800, fontSize:18 },
  pcInfoIcon:{ fontSize:14, width:20, textAlign:"center", flexShrink:0 },
  pcInfoText:{ fontSize:12, fontWeight:700, color:"#1a2e4a" },
  pcPill:{ flex:1, textAlign:"center", padding:"6px 0", borderRadius:8,
    fontSize:12, fontWeight:700, color:"#2d3748" },
  pcStatsStrip:{ display:"grid", gridTemplateColumns:"repeat(5,1fr)",
    background:"rgba(255,255,255,0.65)", borderRadius:10, padding:"6px 2px" },
  pcStatCell:{ textAlign:"center", padding:"0 1px" },
  pcStatLabel:{ fontSize:8, color:"#8a9abf", fontWeight:700, letterSpacing:0.5, marginBottom:3 },
  pcStatVal:{ fontWeight:800, color:"#1a2e4a" },
  pcScroll:{ flex:1, overflowY:"auto", padding:"4px 14px 0" },
  sectionLabel:{ fontSize:9, fontWeight:800, color:"#8a9abf", letterSpacing:2.5,
    textTransform:"uppercase", marginBottom:8 },
  closeBtn:{ padding:"12px", borderTop:"1px solid #eef2ff", border:"none", background:"#f8faff",
    fontSize:13, fontWeight:700, color:"#5a7abf", cursor:"pointer", flexShrink:0,
    letterSpacing:1 },
};
