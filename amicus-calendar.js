/* Amicus shared calendar: market page, mini calendar, owners' calendar, Outlook two-way sync.
   Needs amicus-auth.js (sign-in). Events live in Firebase at portfolios/calendar-<market>. Settings: amicus-calendar-config.js */
window.AmicusCalendar=(function(){
'use strict';
var CFG=window.AMICUS_CAL_CONFIG||{markets:[]},AMX=window.AMX;
if(!CFG.markets.some(function(m){return m.id==='all';}))CFG.markets.unshift({id:'all',name:'All Portfolios',color:'#B7A3F5',live:true,outlookCalendar:'Amicus All Portfolios'});
/* one-time imports: each is added to the live calendar once, then never again */
var IMPORTS={"binghamton": {"fall26": {"f26b_eastgymtabling924": {"id": "f26b_eastgymtabling924", "title": "East Gym tabling", "start": "2026-09-24", "end": "2026-09-24", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26b_blacksheepeven930": {"id": "f26b_blacksheepeven930", "title": "Blacksheep event", "start": "2026-09-30", "end": "2026-09-30", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26b_uniontable1001": {"id": "f26b_uniontable1001", "title": "Union Table", "start": "2026-10-01", "end": "2026-10-01", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26b_becevent1004": {"id": "f26b_becevent1004", "title": "BEC Event", "start": "2026-10-04", "end": "2026-10-04", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26b_fallbreak101011010": {"id": "f26b_fallbreak101011010", "title": "Fall Break", "start": "2026-10-10", "end": "2026-10-19", "allDay": true, "cat": "academic", "notes": ""}, "f26b_classesresume1020": {"id": "f26b_classesresume1020", "title": "Classes Resume", "start": "2026-10-20", "end": "2026-10-20", "allDay": true, "cat": "academic", "notes": ""}, "f26b_pickleballtour1027": {"id": "f26b_pickleballtour1027", "title": "Pickleball Tournament (Tentative)", "start": "2026-10-27", "end": "2026-10-27", "allDay": true, "cat": "other", "notes": "Tentative — confirm before promoting.", "catNote": "Amicus Event"}, "f26b_uniontabling1029": {"id": "f26b_uniontabling1029", "title": "Union Tabling", "start": "2026-10-29", "end": "2026-10-29", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26b_halloweenweeke1030": {"id": "f26b_halloweenweeke1030", "title": "Halloween Weekend", "start": "2026-10-30", "end": "2026-11-01", "allDay": true, "cat": "other", "notes": "", "catNote": "Campus"}, "f26b_goosegiveaway1106": {"id": "f26b_goosegiveaway1106", "title": "Goose Giveaway", "start": "2026-11-06", "end": "2026-11-06", "allDay": true, "cat": "giveaway", "notes": ""}, "f26b_uniontabling1112": {"id": "f26b_uniontabling1112", "title": "Union Tabling", "start": "2026-11-12", "end": "2026-11-12", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26b_thanksgivingbr1125": {"id": "f26b_thanksgivingbr1125", "title": "Thanksgiving Break", "start": "2026-11-25", "end": "2026-11-29", "allDay": true, "cat": "academic", "notes": ""}, "f26b_classesresume1130": {"id": "f26b_classesresume1130", "title": "Classes Resume", "start": "2026-11-30", "end": "2026-11-30", "allDay": true, "cat": "academic", "notes": ""}}}, "troy": {"fall26": {"f26_tr_uniontabling924": {"id": "f26_tr_uniontabling924", "title": "Union Tabling", "start": "2026-09-24", "end": "2026-09-24", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_farmersmarkets926": {"id": "f26_tr_farmersmarkets926", "title": "Farmers market — show up and engage with students", "start": "2026-09-26", "end": "2026-09-26", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_bbq1003": {"id": "f26_tr_bbq1003", "title": "BBQ", "start": "2026-10-03", "end": "2026-10-03", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_uniontabling1008": {"id": "f26_tr_uniontabling1008", "title": "Union Tabling", "start": "2026-10-08", "end": "2026-10-08", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_farmersmarkets1010": {"id": "f26_tr_farmersmarkets1010", "title": "Farmers market — show up and engage with students", "start": "2026-10-10", "end": "2026-10-10", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_uniontabling1015": {"id": "f26_tr_uniontabling1015", "title": "Union Tabling", "start": "2026-10-15", "end": "2026-10-15", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_farmersmarkete1017": {"id": "f26_tr_farmersmarkete1017", "title": "Farmers Market – Engage with Students", "start": "2026-10-17", "end": "2026-10-17", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_uniontabling1022": {"id": "f26_tr_uniontabling1022", "title": "Union Tabling", "start": "2026-10-22", "end": "2026-10-22", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_housingfair1023": {"id": "f26_tr_housingfair1023", "title": "Housing Fair", "start": "2026-10-23", "end": "2026-10-23", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_parentsweekend1023": {"id": "f26_tr_parentsweekend1023", "title": "Parents Weekend", "start": "2026-10-23", "end": "2026-10-25", "allDay": true, "cat": "other", "notes": "", "catNote": "Campus"}, "f26_tr_farmersmarkete1024": {"id": "f26_tr_farmersmarkete1024", "title": "Farmers Market – Engage with Students", "start": "2026-10-24", "end": "2026-10-24", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_uniontabling1029": {"id": "f26_tr_uniontabling1029", "title": "Union Tabling", "start": "2026-10-29", "end": "2026-10-29", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_farmersmarkete1031": {"id": "f26_tr_farmersmarkete1031", "title": "Farmers Market – Engage with Students", "start": "2026-10-31", "end": "2026-10-31", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_uniontabling1105": {"id": "f26_tr_uniontabling1105", "title": "Union Tabling", "start": "2026-11-05", "end": "2026-11-05", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_farmersmarkete1107": {"id": "f26_tr_farmersmarkete1107", "title": "Farmers Market – Engage with Students", "start": "2026-11-07", "end": "2026-11-07", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_pizzaparty1112": {"id": "f26_tr_pizzaparty1112", "title": "Pizza Party", "start": "2026-11-12", "end": "2026-11-12", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_footballvsunio1114": {"id": "f26_tr_footballvsunio1114", "title": "Football vs. Union", "start": "2026-11-14", "end": "2026-11-14", "allDay": true, "cat": "other", "notes": "", "catNote": "Football"}, "f26_tr_farmersmarkete1114": {"id": "f26_tr_farmersmarkete1114", "title": "Farmers Market – Engage with Students", "start": "2026-11-14", "end": "2026-11-14", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_bareventtentat1114": {"id": "f26_tr_bareventtentat1114", "title": "Bar Event (Tentative)", "start": "2026-11-14", "end": "2026-11-14", "allDay": true, "cat": "other", "notes": "Tentative — confirm before promoting.", "catNote": "Amicus Event"}, "f26_tr_uniontabling1119": {"id": "f26_tr_uniontabling1119", "title": "Union Tabling", "start": "2026-11-19", "end": "2026-11-19", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_farmersmarkete1121": {"id": "f26_tr_farmersmarkete1121", "title": "Farmers Market – Engage with Students", "start": "2026-11-21", "end": "2026-11-21", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_tr_thanksgivingbr1123": {"id": "f26_tr_thanksgivingbr1123", "title": "Thanksgiving Break", "start": "2026-11-23", "end": "2026-11-27", "allDay": true, "cat": "academic", "notes": ""}, "f26_tr_farmersmarkete1128": {"id": "f26_tr_farmersmarkete1128", "title": "Farmers Market – Engage with Students", "start": "2026-11-28", "end": "2026-11-28", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}}}, "savannah": {"fall26": {"f26_sa_foxyloxytablin924": {"id": "f26_sa_foxyloxytablin924", "title": "Foxy Loxy tabling", "start": "2026-09-24", "end": "2026-09-24", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_sa_breakfastatthe928": {"id": "f26_sa_breakfastatthe928", "title": "Breakfast at the office", "start": "2026-09-28", "end": "2026-09-28", "allDay": true, "cat": "academic", "notes": ""}, "f26_sa_foxyloxytablin1002": {"id": "f26_sa_foxyloxytablin1002", "title": "Foxy Loxy tabling", "start": "2026-10-02", "end": "2026-10-02", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_sa_studybags1012": {"id": "f26_sa_studybags1012", "title": "Study bags", "start": "2026-10-12", "end": "2026-10-12", "allDay": true, "cat": "giveaway", "notes": ""}, "f26_sa_foxyloxytentat1016": {"id": "f26_sa_foxyloxytentat1016", "title": "Foxy Loxy (Tentative)", "start": "2026-10-16", "end": "2026-10-16", "allDay": true, "cat": "other", "notes": "Tentative — confirm before promoting.", "catNote": "Amicus Event"}, "f26_sa_farmersmarket1017": {"id": "f26_sa_farmersmarket1017", "title": "Farmers Market", "start": "2026-10-17", "end": "2026-10-17", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_sa_reversetrickor1023": {"id": "f26_sa_reversetrickor1023", "title": "Reverse Trick-or-Treat", "start": "2026-10-23", "end": "2026-10-23", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_sa_filmfestpresse1026": {"id": "f26_sa_filmfestpresse1026", "title": "Film Fest – Pressed", "start": "2026-10-26", "end": "2026-10-26", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_sa_filmfestpresse1027": {"id": "f26_sa_filmfestpresse1027", "title": "Film Fest – Pressed", "start": "2026-10-27", "end": "2026-10-27", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_sa_filmfestpresse1028": {"id": "f26_sa_filmfestpresse1028", "title": "Film Fest – Pressed / Leopold’s", "start": "2026-10-28", "end": "2026-10-28", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_sa_foxyloxy1030": {"id": "f26_sa_foxyloxy1030", "title": "Foxy Loxy", "start": "2026-10-30", "end": "2026-10-30", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_sa_foxyloxy1106": {"id": "f26_sa_foxyloxy1106", "title": "Foxy Loxy", "start": "2026-11-06", "end": "2026-11-06", "allDay": true, "cat": "other", "notes": "", "catNote": "Amicus Event"}, "f26_sa_becgiveaway1109": {"id": "f26_sa_becgiveaway1109", "title": "BEC Giveaway", "start": "2026-11-09", "end": "2026-11-09", "allDay": true, "cat": "giveaway", "notes": ""}, "f26_sa_finalsstudybag1113": {"id": "f26_sa_finalsstudybag1113", "title": "Finals Study Bags", "start": "2026-11-13", "end": "2026-11-13", "allDay": true, "cat": "giveaway", "notes": ""}, "f26_sa_finalsstudybag1116": {"id": "f26_sa_finalsstudybag1116", "title": "Finals Study Bags", "start": "2026-11-16", "end": "2026-11-16", "allDay": true, "cat": "giveaway", "notes": ""}, "f26_sa_finalsstudybag1117": {"id": "f26_sa_finalsstudybag1117", "title": "Finals Study Bags", "start": "2026-11-17", "end": "2026-11-17", "allDay": true, "cat": "giveaway", "notes": ""}, "f26_sa_finalsstudybag1118": {"id": "f26_sa_finalsstudybag1118", "title": "Finals Study Bags", "start": "2026-11-18", "end": "2026-11-18", "allDay": true, "cat": "giveaway", "notes": ""}, "f26_sa_fallquarterend1119": {"id": "f26_sa_fallquarterend1119", "title": "Fall Quarter Ends", "start": "2026-11-19", "end": "2026-11-19", "allDay": true, "cat": "academic", "notes": ""}}}, "charleston": {"fall26": {"f26_ch_foxy911": {"id": "f26_ch_foxy911", "title": "Foxy Loxy", "start": "2026-09-11", "end": "2026-09-11", "allDay": true, "cat": "other", "notes": "Join us.", "catNote": "Amicus Event"}, "f26_ch_fall914": {"id": "f26_ch_fall914", "title": "Fall begins · Back-to-School Bags", "start": "2026-09-14", "end": "2026-09-14", "allDay": true, "cat": "academic", "notes": "Move-in bags 14th–16th at office."}, "f26_ch_bts915": {"id": "f26_ch_bts915", "title": "Back-to-School Bags", "start": "2026-09-15", "end": "2026-09-15", "allDay": true, "cat": "giveaway", "notes": ""}, "f26_ch_bts916": {"id": "f26_ch_bts916", "title": "Back-to-School Bags", "start": "2026-09-16", "end": "2026-09-16", "allDay": true, "cat": "giveaway", "notes": "Upcoming."}, "f26_ch_parade918": {"id": "f26_ch_parade918", "title": "Welcome Back Parade", "start": "2026-09-18", "end": "2026-09-18", "allDay": true, "cat": "other", "notes": "Upcoming.", "catNote": "Amicus Event"}}}, "lehigh": {"plan27": {"p27_internintaketraini_0121": {"id": "p27_internintaketraini_0121", "title": "Intern Intake Training", "cat": "other", "start": "2027-01-21", "end": "2027-01-21", "allDay": true, "location": "", "notes": "Afternoon, in person or remote.", "catNote": "Internships"}, "p27_welcomebackbags_0125": {"id": "p27_welcomebackbags_0125", "title": "Welcome Back Bags", "cat": "giveaway", "start": "2027-01-25", "end": "2027-01-29", "allDay": true, "location": "", "notes": "Pickup at the office. Golden tickets in bags for a prize."}, "p27_zencoffee_0201": {"id": "p27_zencoffee_0201", "title": "Zen Coffee", "cat": "other", "start": "2027-02-01", "end": "2027-02-05", "allDay": true, "location": "", "notes": "Full week, then Thursdays.", "catNote": "Zen Café"}, "p27_zencoffee_0211": {"id": "p27_zencoffee_0211", "title": "Zen Coffee", "cat": "other", "start": "2027-02-11", "end": "2027-02-11", "allDay": true, "location": "", "notes": "Thursday coffee.", "catNote": "Zen Café"}, "p27_zencoffee_0218": {"id": "p27_zencoffee_0218", "title": "Zen Coffee", "cat": "other", "start": "2027-02-18", "end": "2027-02-18", "allDay": true, "location": "", "notes": "Thursday coffee.", "catNote": "Zen Café"}, "p27_zencoffee_0225": {"id": "p27_zencoffee_0225", "title": "Zen Coffee", "cat": "other", "start": "2027-02-25", "end": "2027-02-25", "allDay": true, "location": "", "notes": "Thursday coffee.", "catNote": "Zen Café"}, "p27_mollysnight_0206": {"id": "p27_mollysnight_0206", "title": "Molly's Night", "cat": "other", "start": "2027-02-06", "end": "2027-02-06", "allDay": true, "location": "", "notes": "Resident night. Amicus gear and ticket required. Last spring it ran 10 PM to 1 AM.", "catNote": "Amicus Event"}, "p27_candygrams_0210": {"id": "p27_candygrams_0210", "title": "Candy Grams", "cat": "giveaway", "start": "2027-02-10", "end": "2027-02-12", "allDay": true, "location": "", "notes": "Valentine's edition. Open orders by Feb 3; hand-deliver Wednesday to Friday. First 60 residents last spring."}, "p27_goosegiveaway_0218": {"id": "p27_goosegiveaway_0218", "title": "Goose Giveaway", "cat": "giveaway", "start": "2027-02-18", "end": "2027-02-18", "allDay": true, "location": "", "notes": "Breakfast sandwiches by the police station. 8:45 AM last spring."}, "p27_bucketsforbetter_0226": {"id": "p27_bucketsforbetter_0226", "title": "Buckets for Better", "cat": "goodwill", "start": "2027-02-26", "end": "2027-02-26", "allDay": true, "location": "", "notes": "Charity basketball event. Table and T-shirts. 2027 date not confirmed by the host yet.", "catNote": "Charity"}, "p27_residentcoffeeday_0304": {"id": "p27_residentcoffeeday_0304", "title": "Resident Coffee Day", "cat": "other", "start": "2027-03-04", "end": "2027-03-04", "allDay": false, "location": "", "notes": "Free coffee for residents, first come first served. Place not picked: Saxbys or Zen.", "catNote": "Amicus Event", "startTime": "09:00", "endTime": "13:00"}, "p27_easterscavengerhun_0323": {"id": "p27_easterscavengerhun_0323", "title": "Easter Scavenger Hunt", "cat": "giveaway", "start": "2027-03-23", "end": "2027-03-26", "allDay": true, "location": "", "notes": "Eggs hidden around Bethlehem, daily riddles, golden egg. Prize: gift card and merch."}, "p27_scavengerhuntwinne_0327": {"id": "p27_scavengerhuntwinne_0327", "title": "Scavenger Hunt Winner", "cat": "giveaway", "start": "2027-03-27", "end": "2027-03-27", "allDay": true, "location": "", "notes": "Announce the winner."}, "p27_tshirtcontestopens_0403": {"id": "p27_tshirtcontestopens_0403", "title": "T-Shirt Contest Opens", "cat": "giveaway", "start": "2027-04-03", "end": "2027-04-03", "allDay": true, "location": "", "notes": "Front and back design for the new tenant shirt. Prize last spring: $250 and a merch bundle."}, "p27_goosegiveaway_0406": {"id": "p27_goosegiveaway_0406", "title": "Goose Giveaway", "cat": "giveaway", "start": "2027-04-06", "end": "2027-04-06", "allDay": true, "location": "", "notes": "8:30 AM by the police station. 100 breakfast sandwiches, first come first served."}, "p27_desalesbbq_0409": {"id": "p27_desalesbbq_0409", "title": "DeSales BBQ", "cat": "other", "start": "2027-04-09", "end": "2027-04-09", "allDay": true, "location": "", "notes": "Check against the DeSales calendar.", "catNote": "Amicus Event"}, "p27_internshipapplicat_0409": {"id": "p27_internshipapplicat_0409", "title": "Internship Application Opens", "cat": "other", "start": "2027-04-09", "end": "2027-04-09", "allDay": true, "location": "", "notes": "For fall 2027 interns.", "catNote": "Internships"}, "p27_gradstudentcoffee_0414": {"id": "p27_gradstudentcoffee_0414", "title": "Grad Student Coffee", "cat": "other", "start": "2027-04-14", "end": "2027-04-14", "allDay": false, "location": "", "notes": "Meet other grad students and possible roommates. Place not picked: Saxbys or Zen.", "catNote": "Amicus Event", "startTime": "11:00", "endTime": "13:00"}, "p27_mollysnight_0417": {"id": "p27_mollysnight_0417", "title": "Molly's Night", "cat": "other", "start": "2027-04-17", "end": "2027-04-17", "allDay": true, "location": "", "notes": "Spring resident night.", "catNote": "Amicus Event"}, "p27_hangoverbags_0418": {"id": "p27_hangoverbags_0418", "title": "Hangover Bags", "cat": "giveaway", "start": "2027-04-18", "end": "2027-04-18", "allDay": true, "location": "", "notes": "Morning after Molly's. Drinks and snacks."}, "p27_tshirtdesignsdue_0418": {"id": "p27_tshirtdesignsdue_0418", "title": "T-Shirt Designs Due", "cat": "giveaway", "start": "2027-04-18", "end": "2027-04-18", "allDay": true, "location": "", "notes": "Voting starts the next day."}, "p27_internshipapplicat_0418": {"id": "p27_internshipapplicat_0418", "title": "Internship Application Closes", "cat": "other", "start": "2027-04-18", "end": "2027-04-18", "allDay": true, "location": "", "notes": "For fall 2027 interns.", "catNote": "Internships"}, "p27_tshirtvoting_0419": {"id": "p27_tshirtvoting_0419", "title": "T-Shirt Voting", "cat": "giveaway", "start": "2027-04-19", "end": "2027-04-22", "allDay": true, "location": "", "notes": "Vote on Instagram."}, "p27_csospecialolympics_0423": {"id": "p27_csospecialolympics_0423", "title": "CSO Special Olympics", "cat": "goodwill", "start": "2027-04-23", "end": "2027-04-23", "allDay": true, "location": "", "notes": "Full table setup and giveaways. 2027 date not confirmed by the host yet.", "catNote": "Charity"}, "p27_bandatmocos_0424": {"id": "p27_bandatmocos_0424", "title": "Band at Moco's", "cat": "other", "start": "2027-04-24", "end": "2027-04-24", "allDay": true, "location": "", "notes": "Follow up with Henry.", "catNote": "Amicus Event"}, "p27_southsidecleanup_0425": {"id": "p27_southsidecleanup_0425", "title": "Southside Cleanup", "cat": "goodwill", "start": "2027-04-25", "end": "2027-04-25", "allDay": true, "location": "", "notes": "With NIL athletes.", "catNote": "Charity"}, "p27_tshirtwinner_0425": {"id": "p27_tshirtwinner_0425", "title": "T-Shirt Winner", "cat": "giveaway", "start": "2027-04-25", "end": "2027-04-25", "allDay": true, "location": "", "notes": "Announce the winner."}, "p27_candygrams_0426": {"id": "p27_candygrams_0426", "title": "Candy Grams", "cat": "giveaway", "start": "2027-04-26", "end": "2027-04-30", "allDay": true, "location": "", "notes": "Open orders Apr 21, orders due Apr 26, deliver through Friday."}, "p27_backyardbash_0429": {"id": "p27_backyardbash_0429", "title": "Backyard Bash", "cat": "other", "start": "2027-04-29", "end": "2027-04-29", "allDay": true, "location": "", "notes": "Grill, lawn games, pong, prizes.", "catNote": "Amicus Event"}, "p27_hawkathon_0501": {"id": "p27_hawkathon_0501", "title": "Hawk-a-thon", "cat": "goodwill", "start": "2027-05-01", "end": "2027-05-01", "allDay": true, "location": "", "notes": "Table, wheel, snacks, merch. 2027 date not confirmed by the host yet.", "catNote": "Charity"}, "p27_internshipintervie_0503": {"id": "p27_internshipintervie_0503", "title": "Internship Interviews", "cat": "other", "start": "2027-05-03", "end": "2027-05-07", "allDay": true, "location": "", "notes": "Last week of classes.", "catNote": "Internships"}, "p27_goosegiveaway_0504": {"id": "p27_goosegiveaway_0504", "title": "Goose Giveaway", "cat": "giveaway", "start": "2027-05-04", "end": "2027-05-04", "allDay": true, "location": "", "notes": "By the police station, first come first served."}, "p27_studybags_0509": {"id": "p27_studybags_0509", "title": "Study Bags", "cat": "giveaway", "start": "2027-05-09", "end": "2027-05-11", "allDay": true, "location": "", "notes": "Bags, snacks and drinks going into finals."}, "p27_celsiusgiveaway_0512": {"id": "p27_celsiusgiveaway_0512", "title": "Celsius Giveaway", "cat": "giveaway", "start": "2027-05-12", "end": "2027-05-19", "allDay": true, "location": "", "notes": "Runs through the end of finals."}, "__drop": ["s27_grillingatmocos_0130", "s27_grillingatmocos_0206", "s27_grillingatmocos_0213", "s27_grillingatmocos_0220", "s27_grillingatmocos_0227", "s27_grillingatmocos_0306", "s27_grillingatmocos_0313", "s27_grillingatmocos_0320", "s27_grillingatmocos_0327", "s27_grillingatmocos_0417", "s27_grillingatmocos_0515", "s27_grillingatmocos_0522", "s27_grillingatmocos_0529"]}, "plan27b": {"__back": ["s27_farmersmarket_0304", "s27_farmersmarket_0311", "s27_farmersmarket_0318", "s27_farmersmarket_0325", "s27_farmersmarket_0401", "s27_farmersmarket_0408", "s27_farmersmarket_0415", "s27_farmersmarket_0520", "s27_farmersmarket_0527"]}}};
/* people only see their own markets */
CFG.markets=CFG.markets.filter(function(m){return AMX.sees(m.id);});
var CATS={academic:['Academic','#5E9C38'],giveaway:['Giveaway','#B0568F'],leasing:['Leasing Event','#3D85C6',1],goodwill:['Goodwill Event','#D9A400',1],other:['Other','#C0703A',1],holiday:['Holiday','#D64545'],company:['Company Event','#C9A800'],promo:['Company Promo','#D1478C']};
var TYPES={market:['academic','giveaway','leasing','goodwill','other'],all:['holiday','company','promo','other']};
/* the first version's types, now shown as "Other: ..." */
var OLD={amicus:'Amicus Event',zen:'Zen Café',football:'Football',intern:'Internships'};
var MON=['January','February','March','April','May','June','July','August','September','October','November','December'],DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

/* ---------- helpers ---------- */
function p2(n){return (n<10?'0':'')+n;}
function iso(d){return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());}
function dt(s){return new Date(s+'T12:00:00');}
function add(s,n){var d=dt(s);d.setDate(d.getDate()+n);return iso(d);}
function days(a,b){return Math.round((dt(b)-dt(a))/864e5);}
function today(){return iso(new Date());}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function url(u){u=String(u||'').trim();return /^https?:\/\//i.test(u)?u:'';}
function t12(t){if(!t)return'';var h=+t.slice(0,2),m=t.slice(3,5);return (h%12||12)+(m==='00'?'':':'+m)+(h<12?'am':'pm');}
function md(s){var d=dt(s);return MON[d.getMonth()].slice(0,3)+' '+d.getDate();}
function when(e){var a=DOW[dt(e.start).getDay()]+', '+md(e.start);if(e.end!==e.start)a+=' – '+DOW[dt(e.end).getDay()]+', '+md(e.end);if(!e.allDay&&e.startTime)a+=' · '+t12(e.startTime)+(e.endTime?'–'+t12(e.endTime):'');return a;}
function away(e){var n=days(today(),e.start);if(n<=0&&e.end>=today())return e.start===e.end||n===0?'Today':'Happening now';if(n===1)return'Tomorrow';if(n>1)return'In '+n+' days';return'Past';}
function cmp(a,b){return a.start<b.start?-1:a.start>b.start?1:(a.allDay?'':a.startTime||'')<(b.allDay?'':b.startTime||'')?-1:(a.allDay?'':a.startTime||'')>(b.allDay?'':b.startTime||'')?1:a.title<b.title?-1:1;}
function typed(e){if(OLD[e.cat])return Object.assign({},e,{cat:'other',catNote:OLD[e.cat]});return CATS[e.cat]?e:Object.assign({},e,{cat:'other'});}
function kind(e){var c=CATS[e.cat]||CATS.other;return c[0]+(c[2]&&e.catNote?': '+e.catNote:'');}
/* calendars people can switch on and off; every event belongs to exactly one */
var GROUPS=[['amicus','Amicus events','#3D85C6'],['academic','Academic','#5E9C38'],['sports','Sports','#E08A1E'],['greek','Greek / Housing','#8A63C9'],['campus','Campus events','#1F9E96'],['other','Other','#8A7F72']];
var NOTES={'amicus event':'amicus','zen café':'amicus','internships':'amicus','athletics':'sports','sports':'sports','football':'sports','greek / housing':'greek','greek/housing':'greek','greek':'greek','housing':'greek','campus':'campus'};
var AGROUPS=[['holiday','Holidays','#D64545'],['company','Company events','#C9A800'],['promo','Company promos','#D1478C'],['other','Other','#8A7F72']];
function gs(mk){return mk==='all'?AGROUPS:GROUPS;}
function group(e){if(e.market==='all')return TYPES.all.indexOf(e.cat)>-1?e.cat:'other';return e.cat==='academic'?'academic':e.cat==='other'?NOTES[String(e.catNote||'').trim().toLowerCase()]||'other':TYPES.market.indexOf(e.cat)>-1?'amicus':'other';}
var CC={},HEX=/^#[0-9a-f]{6}$/i,BIG=false,
/* school colors: a market's events, then Amicus events in the darker shade */
MAIN={lehigh:'#D2A679',binghamton:'#2FA36B',troy:'#E0263C',savannah:'#E5A823',charleston:'#B0446A',tulane:'#5FB4E5',ohio:'#FF8A7A'},
OWN={lehigh:'#653819',binghamton:'#005A43',troy:'#8C0F1E',savannah:'#7D6900',charleston:'#661333',tulane:'#1D5F8A',ohio:'#B5392B'};
/* saved under new names, so colors picked before the school colors don't cover them */
function ck(mk,g){return mk!=='all'&&g==='amicus'?'own':g;}
function base(mk,g){return g==='main'?(mk==='all'?'#B7A3F5':MAIN[mk]||'#3D85C6'):mk!=='all'&&g==='amicus'?OWN[mk]||'#1F4E79':gs(mk).filter(function(x){return x[0]===g;})[0][2];}
function colorOf(mk,g){var c=(CC[mk]||{})[ck(mk,g)];return HEX.test(c||'')?c:base(mk,g);}
/* a portfolio's color on the all-markets calendar */
function mcol(mk){return colorOf(mk,'main');}
function ink(c){var n=parseInt(c.slice(1),16);return ((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000>140?'#141210':'#FFFFFF';}
function cs(c){return '--c:'+c+(HEX.test(c)?';--i:'+ink(c):'');}
function strong(e){return e.market!=='__mine'&&e.market!=='__task'&&e.market!=='all'&&group(e)==='amicus';}
if(AMX)AMX.ready.then(function(){AMX.db.ref('settings/calColors').on('value',function(x){CC=x.val()||{};redrawAll();},function(e){console.error('Calendar colors',e);});});
/* owners: every color in one window, portfolio by portfolio */
function openColors(mk){
  var W=JSON.parse(JSON.stringify(CC)),cur=mk&&mk!=='all'?mk:'lehigh';
  var f=dialog('<form class="amx-colors"><h3>Calendar colors</h3><label>Portfolio<select name="mk">'+CFG.markets.map(function(m){return '<option value="'+m.id+'"'+(m.id===cur?' selected':'')+'>'+esc(m.name)+'</option>';}).join('')+'</select></label><div data-rows></div><div class="amx-actions"><button type="button" class="amx-btn" data-reset>Original colors</button><span class="amx-gap"></span><button type="button" class="amx-btn" data-x>Cancel</button><button class="amx-btn pri">Save</button></div></form>'),q=f.querySelector('form');
  function rows(){cur=q.mk.value;f.querySelector('[data-rows]').innerHTML=[['main',cur==='all'?'On the all-markets calendar':'Everything else, on the all-markets calendar']].concat(gs(cur)).sort(function(a,b){return (b[0]==='amicus')-(a[0]==='amicus');}).map(function(g){var c=(W[cur]||{})[ck(cur,g[0])];c=HEX.test(c||'')?c:base(cur,g[0]);return '<label class="amx-crow"><input type="color" data-cg="'+ck(cur,g[0])+'" value="'+c.toLowerCase()+'"><span>'+g[1]+'</span><em style="background:'+c+';color:'+ink(c)+'">Sample</em></label>';}).join('');}
  q.mk.onchange=rows;rows();
  q.addEventListener('input',function(x){var g=x.target.dataset.cg;if(!g)return;(W[cur]=W[cur]||{})[g]=x.target.value;var m=x.target.parentNode.querySelector('em');m.style.background=x.target.value;m.style.color=ink(x.target.value);});
  f.querySelector('[data-reset]').onclick=function(){delete W[cur];rows();};
  q.onsubmit=function(x){x.preventDefault();AMX.db.ref('settings/calColors').set(W).then(function(){AMX.log('Changed calendar colors','');toast('Colors saved for everyone');f.close();},function(e){console.error(e);toast('The colors did not save. Try again.',true);});};
}
document.addEventListener('click',function(x){var b=x.target.closest&&x.target.closest('[data-amxcol]');if(b&&AMX.admin())openColors(b.dataset.amxcol);});
function tint(e){if(e.market==='__task'||(meOn()&&isMine(e)))return ME;if(HEX.test(e.color||''))return e.color;var g=group(e);return colorOf(e.market,BIG&&!strong(e)?'main':g);}
var hid={};try{hid=JSON.parse(store('amicus_cal_hidden')||'{}')||{};}catch(e){}
/* each market keeps its own on/off choices, stored as "market.calendar" (older saves were Lehigh only) */
GROUPS.concat([['holiday']]).forEach(function(g){if(hid[g[0]]){hid['lehigh.'+g[0]]=1;delete hid[g[0]];}});
if(hid['lehigh.holiday']){hid['all.holiday']=1;delete hid['lehigh.holiday'];}
var on={};try{on=JSON.parse(store('amicus_cal_on')||'{}')||{};}catch(e){}
var fold={};try{fold=JSON.parse(store('amicus_cal_fold')||'{}')||{};}catch(e){}
CFG.markets.forEach(function(m){if(on[m.id]===undefined)on[m.id]=true;if(fold[m.id]===undefined)fold[m.id]=!!m.live;});
function setOn(k,v){on[k]=v;store('amicus_cal_on',JSON.stringify(on));}
function shown(l){return l.filter(function(e){return e.market==='__mine'||!hid[e.market+'.'+group(e)];});}
/* what a market shows: its own events plus the All Portfolios ones */
var ME='#FFE100',myT={},tOn=false;
function isMine(e){return e.market==='__task'||!!(AMX.me&&(e.people||{})[AMX.me.pid]);}
function meOn(){return on.__me!==false;}
function needTasks(){if(tOn||!AMX.me)return;tOn=true;AMX.db.ref('tasks/'+AMX.me.pid).on('value',function(x){myT=x.val()||{};redrawAll();},function(e){console.error('My tasks',e);});}
function myTasks(mk){return Object.keys(myT).map(function(k){var t=myT[k];return t&&t.title&&t.due&&(!mk||t.market===mk)?{id:k,market:'__task',mk:t.market,title:t.title,start:t.due,end:t.due,allDay:true,location:'',notes:t.notes||'',link:t.link||'',done:!!t.done}:null;}).filter(Boolean);}
/* evs: what the other switches show. all: everything there is. My cal adds anything of theirs that is missing; "Only mine" leaves just that */
function withMine(evs,all,tasks){if(!meOn())return evs;var m=all.filter(isMine).concat(tasks);if(on.__only)return m;var has={};evs.forEach(function(e){has[e.market+'|'+e.id]=1;});return evs.concat(m.filter(function(e){return !has[e.market+'|'+e.id];}));}
function meHtml(){return '<div class="amx-me"><label class="amx-tog" style="--c:'+ME+'"><input type="checkbox" data-t="__me"'+(meOn()?' checked':'')+'><i></i><span>My cal</span></label>'+(meOn()?'<button class="amx-all" data-t="__only" aria-pressed="'+!!on.__only+'">'+(on.__only?'Show everything':'Only mine')+'</button>':'')+'</div>';}
function feed(mk,full){var a=list(mk).concat(mk!=='all'?list('all'):[]),b=shown(list(mk)).concat(mk!=='all'&&on.all?shown(list('all')):[]);return (full?withMine(b,a,myTasks(mk)):b).sort(cmp);}
function partial(mk){return (on.__only&&meOn())||nHid(mk)||!on.all||nHid('all');}
function showAll(mk){setOn('all',true);setGroup('all','all');setGroup(mk,'all');}
function nHid(mk){return gs(mk).filter(function(g){return hid[mk+'.'+g[0]];}).length;}
function setGroup(mk,g,on){if(g==='all')gs(mk).forEach(function(x){delete hid[mk+'.'+x[0]];});else if(on)delete hid[mk+'.'+g];else hid[mk+'.'+g]=1;store('amicus_cal_hidden',JSON.stringify(hid));redrawAll();}
function groupHtml(mk,color,off){return gs(mk).map(function(g){return '<label class="amx-tog'+(off?' soon':'')+'" style="'+cs(color&&g[0]!=='amicus'?color:colorOf(mk,g[0]))+'"><input type="checkbox" data-m="'+mk+'" data-g="'+g[0]+'"'+(off?' disabled':hid[mk+'.'+g[0]]?'':' checked')+'><i></i><span>'+g[1]+'</span></label>';}).join('')+(!off&&nHid(mk)?'<button class="amx-all" data-m="'+mk+'" data-g="all">Show all</button>':'');}
/* redraw a list of controls without losing keyboard focus */
function refill(host,html){var a=document.activeElement,k=a&&host.contains(a)?['m','g','t','fold'].filter(function(x){return a.dataset[x];}).map(function(x){return '[data-'+x+'="'+a.dataset[x]+'"]';}).join(''):'';host.innerHTML=html;if(k){var n=host.querySelector(k);if(n)n.focus();}}
function wireGroups(host){
  host.addEventListener('change',function(x){var d=x.target.dataset;
    if(d.g){if(x.target.checked&&!on[d.m])setOn(d.m,true);setGroup(d.m,d.g,x.target.checked);}
    else if(d.t&&d.t!=='__mine'){setOn(d.t,x.target.checked);redrawAll();}});
  host.addEventListener('click',function(x){var d=x.target.dataset,b=x.target.closest('[data-fold]');
    if(d.t==='__only'&&x.target.tagName==='BUTTON'){setOn('__only',!on.__only);redrawAll();return;}
    if(b){fold[b.dataset.fold]=!fold[b.dataset.fold];store('amicus_cal_fold',JSON.stringify(fold));redrawAll();}
    else if(d.g==='all')setGroup(d.m,'all');});
}
/* one market with its checkbox, arrow and dropdown */
function mkHtml(m,plain){var open=fold[m.id],n=nHid(m.id),t=gs(m.id).length;return '<div class="amx-mk'+(m.live&&!on[m.id]?' off':'')+'"><div class="amx-mkrow"><label class="amx-tog'+(m.live?'':' soon')+'" style="'+cs(plain||mcol(m.id))+'"><input type="checkbox" data-t="'+m.id+'"'+(m.live&&on[m.id]?' checked':'')+(m.live?'':' disabled')+'><i></i><span>'+m.name+'</span>'+(m.live?(on[m.id]&&n?'<small>'+(t-n)+' of '+t+'</small>':''):'<small>After trial</small>')+'</label><button class="amx-fold" data-fold="'+m.id+'" aria-expanded="'+!!open+'" aria-label="'+m.name+' calendars"></button></div>'+(open?'<div class="amx-sub" role="group" aria-label="'+m.name+' calendars">'+groupHtml(m.id,plain?'':mcol(m.id),!m.live)+'</div>':'')+'</div>';}
var hidNote='<p class="amx-muted amx-hid">Some calendars are switched off. <button data-g="all">Show all</button></p>';
function market(id){return CFG.markets.filter(function(m){return m.id===id;})[0];}
function uid(){return 'ev_'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){}return null;}
function who(){return AMX.me?AMX.me.name:null;}
function jake(){return !!(AMX.me&&AMX.me.owner);}
function canEdit(mk){return mk!=='__mine'&&mk!=='__task'&&AMX.can('cal',mk);}
function editable(){return CFG.markets.filter(function(m){return m.live&&canEdit(m.id)&&(!only||only.indexOf(m.id)>-1);});}
function script(src){return new Promise(function(ok,no){var s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=function(){no(new Error('Could not load '+src));};document.head.appendChild(s);});}
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstElementChild;}
function toast(m,bad,undo){document.querySelectorAll('.amx-toast').forEach(function(x){x.remove();});var t=el('<div class="amx-toast'+(bad?' bad':'')+'" role="status">'+esc(m)+(undo?'<button>Undo</button>':'')+'</div>');document.body.appendChild(t);if(undo)t.querySelector('button').onclick=function(){t.remove();undo().then(function(){toast('Undone');},function(){toast('That could not be undone. Try again.',true);});};setTimeout(function(){t.remove();},bad?7000:undo?10000:3000);}
function dialog(html,onclose,cls){
  var d=el('<dialog class="amx-dlg '+(cls||'')+'">'+html+'</dialog>');document.body.appendChild(d);
  d.addEventListener('click',function(e){if(e.target===d||(e.target.closest&&e.target.closest('[data-x]')))d.close();});
  d.addEventListener('close',function(){d.remove();if(onclose)onclose();});d.showModal();return d;
}

/* ---------- store: one live copy of each market's events ---------- */
function db(){return AMX.ready.then(function(){return AMX.db;});}
var S={};
function sub(id,fn){
  var s=S[id]||(S[id]={ev:{},ready:false,err:null,fns:[]});s.fns.push(fn);
  if(s.fns.length===1){db().then(function(d){s.ref=d.ref('portfolios/calendar-'+id);
    s.ref.on('value',function(sn){var all=sn.val()||{},v=all.events;
      var todo=AMX.admin()?Object.keys(IMPORTS[id]||{}).filter(function(k){return !(all.imports&&all.imports[k]);}):[];
      if(todo.length&&!s.importing){s.importing=true;s.ref.transaction(function(c){
        c=c||{};var ev=Object.assign({},c.events||{}),im=Object.assign({},c.imports||{}),n=0;
        todo.forEach(function(k){if(im[k])return;n++;im[k]=Date.now();Object.keys(IMPORTS[id][k]).forEach(function(i){var v=IMPORTS[id][k][i];
          /* dates the new plan dropped: hidden only if nobody has touched them */
          if(i==='__back'){v.forEach(function(x){var e=ev[x];if(e&&e.deleted&&e.updatedBy==='Spring plan'){e=Object.assign({},e);delete e.deleted;delete e.updatedBy;delete e.updatedAt;ev[x]=e;}});return;}
          if(i==='__drop'){v.forEach(function(x){var e=ev[x];if(e&&!e.deleted&&!e.updatedBy&&!e.staff&&!e.people&&!e.toolkit&&!e.photos)ev[x]=Object.assign({},e,{deleted:true,updatedAt:Date.now(),updatedBy:'Spring plan'});});return;}
          if(ev[i]||Object.keys(ev).some(function(x){var e=ev[x];return e&&!e.deleted&&e.start===v.start&&String(e.title).toLowerCase()===v.title.toLowerCase();}))return;ev[i]=v;});});
        return n?Object.assign({},c,{v:1,events:ev,imports:im}):undefined;
      }).then(function(t){if(t.committed)changed.forEach(function(f){f(id);});},function(e){s.importing=false;console.error('Amicus import',e);});}
      var j=JSON.stringify(v||{});if(s.ready&&!s.err&&j===s.json)return;s.json=j;
      s.ev=v||{};s.ready=true;s.err=null;emit(s);
    },function(e){fail(s,e);});
  }).catch(function(e){fail(s,e);});}
  else if(s.ready||s.err)fn();
  return function(){s.fns=s.fns.filter(function(f){return f!==fn;});if(!s.fns.length)s.fns.push(function(){});};
}
function emit(s){s.fns.slice().forEach(function(f){f();});}
function fail(s,e){s.err='The live calendar database didn’t respond. Check your connection and reload.';s.ready=true;console.error('Amicus calendar',e);emit(s);}
function list(id){var s=S[id];if(!s)return[];return Object.keys(s.ev).map(function(k){return s.ev[k];}).filter(function(e){return e&&e.id&&e.start&&!e.deleted&&!(id!=='all'&&S.all&&S.all.ev[e.id]);}).map(function(e){return Object.assign({},typed(e),{end:e.end||e.start,market:id});}).sort(cmp);}
var changed=[];
AMX.onPeople(function(){redrawAll();});
/* tagged/<person>/<market>/<event> lets each person load just the events they are on */
function tags(up,mk,eid,was,now){Object.keys(was||{}).forEach(function(p){if(!(now||{})[p])up['tagged/'+p+'/'+mk+'/'+eid]=null;});Object.keys(now||{}).forEach(function(p){up['tagged/'+p+'/'+mk+'/'+eid]=true;});return up;}
var FIELDS={title:'Title',type:'Type',start:'Starts',end:'Ends',time:'Time',location:'Location',notes:'Details',toolkit:'Toolkit',media:'Media',who:'Staffing'};
function flatEv(e){e=typed(e);return {title:e.title,type:kind(e),start:e.start,end:e.end||e.start,time:e.allDay?'all day':t12(e.startTime)+(e.endTime?'–'+t12(e.endTime):''),location:e.location||'',notes:e.notes||'',toolkit:e.toolkit||'',media:e.media||'',who:crew(e).map(function(x){return x.name+(x.role?' ('+x.role+')':'')+(x.on.length?' shift '+x.on.join(' and '):'');}).join(', ')};}
/* one event's fields, added to a write that can hold many */
function pack(id,e,up){
  var o={id:e.id,title:(e.title||'').trim()||'Untitled event',cat:CATS[e.cat]?e.cat:'other',catNote:CATS[e.cat]&&CATS[e.cat][2]?(e.catNote||'').trim():'',start:e.start,end:e.end&&e.end>=e.start?e.end:e.start,allDay:!!e.allDay,startTime:e.allDay?'':e.startTime||'',endTime:e.allDay?'':e.endTime||'',location:(e.location||'').trim(),notes:(e.notes||'').trim(),updatedAt:Date.now(),updatedBy:who()||'Team'};
  if(e.toolkit!==undefined)o.toolkit=url(e.toolkit);
  if(e.media!==undefined)o.media=url(e.media);
  if(e.series!==undefined){o.series=e.series||null;o.rep=e.series&&e.rep||null;}
  if(e.color!==undefined)o.color=HEX.test(e.color)?e.color:null;
  if(e.staff!==undefined){o.staff=Object.keys(e.staff).length?e.staff:null;o.shifts=e.shifts&&e.shifts.length?e.shifts:null;e.people={};Object.keys(e.staff).forEach(function(i){e.people[i]=true;});}
  if(e.people!==undefined)o.people=Object.keys(e.people||{}).length?e.people:null;
  var base='portfolios/calendar-'+id+'/events/'+e.id+'/';Object.keys(o).forEach(function(k){up[base+k]=o[k];});
  if(e.people!==undefined)tags(up,id,e.id,(S[id].ev[e.id]||{}).people,e.people);
  return o;
}
function save(id,e){
  var up={},o=pack(id,e,up);
  var was=S[id].ev[e.id],now_=Object.assign({},was||{},o),dif=was?AMX.diff(FIELDS,flatEv(was),flatEv(now_)):'';
  return AMX.db.ref().update(up).then(function(){if(!was||was.deleted||dif)AMX.log(was?'Changed event':'Added event',o.title,id,was?dif:md(o.start)+(names(now_).length?', staffing: '+names(now_).join(', '):''));changed.forEach(function(f){f(id);});},function(x){toast('That change did not save. Check your connection and try again.',true);throw x;});
}
/* put an event back exactly as it was; keep the Outlook link only if that copy still exists */
function restore(id,old){return S[id].ref.child('events/'+old.id).transaction(function(c){var o=Object.assign({},old,{updatedAt:Date.now(),updatedBy:who()||'Team'});delete o.deleted;delete o.ol;if(c&&c.ol)o.ol=c.ol;return o;}).then(function(){var u=tags({},id,old.id,{},old.people);return Object.keys(u).length?AMX.db.ref().update(u):null;}).then(function(){AMX.log('Undid a change to event',old.title,id);changed.forEach(function(f){f(id);});});}
function raw(id,eid){var e=S[id].ev[eid];return e?JSON.parse(JSON.stringify(e)):null;}
function reveal(mk,e){var g=group(Object.assign({},e,{market:mk}));if(!on[mk]){setOn(mk,true);redrawAll();}if(hid[mk+'.'+g])setGroup(mk,g,true);}
function saveUndo(mk,e,msg){reveal(mk,e);var old=raw(mk,e.id);return save(mk,e).then(function(){toast(msg,false,function(){return old?restore(mk,old):remove(mk,e.id);});});}
/* Repeating events: every date is its own event, tied together by "series", so any one date can differ (staff, links, time) */
var REPS=[['','Does not repeat'],['day','Every day'],['wkday','Every weekday, Mon to Fri'],['week','Every week'],['week2','Every 2 weeks'],['month','Every month, same date'],['nth','Every month, same weekday']],MAXREP=150;
function nth(s){var n=Math.ceil(dt(s).getDate()/7);return n>4?0:n;}
function repDates(start,r){
  var out=[start],s=dt(start),i,d,x;if(!r||!r.f||!r.until)return out;
  if(r.f==='month'||r.f==='nth'){for(i=1;i<=120;i++){var y=s.getFullYear(),m=s.getMonth()+i,last=new Date(y,m+1,0,12);
      if(r.f==='month')x=new Date(y,m,Math.min(s.getDate(),last.getDate()),12);
      else if(nth(start)){x=new Date(y,m,1,12);x.setDate(1+(s.getDay()-x.getDay()+7)%7+(nth(start)-1)*7);}
      else{x=last;x.setDate(x.getDate()-(x.getDay()-s.getDay()+7)%7);}
      d=iso(x);if(d>r.until)break;out.push(d);}return out;}
  var w0=add(start,-s.getDay());
  for(d=add(start,1);d<=r.until&&out.length<=MAXREP;d=add(d,1)){var g=dt(d).getDay();
    if(r.f==='day'||(r.f==='wkday'&&g>0&&g<6)||((r.f==='week'||r.f==='week2')&&(r.days||[]).indexOf(g)>-1&&(r.f==='week'||Math.floor(days(w0,d)/7)%2===0)))out.push(d);}
  return out;
}
function series(e){return e.series?list(e.market).filter(function(x){return x.series===e.series;}):[];}
function repText(e){var l=series(e),r=e.rep;if(l.length<2||!r)return'';var ds=(r.days||[]).map(function(n){return DOW[n];}).join(', '),t=dt(e.start),o=['last','1st','2nd','3rd','4th'][nth(e.start)];
  return ({day:'Every day',wkday:'Every weekday',week:'Every week on '+ds,week2:'Every 2 weeks on '+ds,month:'Every month on the '+t.getDate()+(t.getDate()%10===1&&t.getDate()!==11?'st':t.getDate()%10===2&&t.getDate()!==12?'nd':t.getDate()%10===3&&t.getDate()!==13?'rd':'th'),nth:'Every month on the '+o+' '+DOW[t.getDay()]}[r.f]||'Repeats')+' until '+md(l[l.length-1].start);}
function repLine(e){var t=repText(e);return t?'<p class="amx-muted">↻ '+esc(t)+'</p>':'';}
/* long lists show just the next date of a repeating event */
function nextOnly(l){var had={};return l.filter(function(e){if(!e.series)return true;var k=e.market+e.series;if(had[k])return false;had[k]=1;return true;});}
/* asks which dates a change is for; answers one, later, all, or nothing if they back out */
function scope(e,verb){var l=series(e),n=l.filter(function(x){return x.start>=e.start;}).length;return new Promise(function(ok){var got=null,b=function(k,t){return '<button type="button" class="amx-btn" data-s="'+k+'">'+t+'</button>';};
  var d=dialog('<h3>'+verb+' which dates?</h3><p>“'+esc(e.title)+'” repeats.</p><div class="amx-scope">'+b('one','Only '+DOW[dt(e.start).getDay()]+', '+md(e.start))+(n>1&&n<l.length?b('later','This and later dates ('+n+')'):'')+b('all','All dates ('+l.length+')')+'</div><div class="amx-actions"><button type="button" class="amx-btn" data-x>Cancel</button></div>',function(){ok(got);});
  d.addEventListener('click',function(x){var k=x.target.dataset.s;if(k){got=k;d.close();}});});}
/* save and delete several dates in one write, with one Undo for all of it */
function bulk(mk,sets,dels,what,title,detail,msg){
  var up={},old={},fresh={},b='portfolios/calendar-'+mk+'/events/';
  sets.forEach(function(e){old[e.id]=raw(mk,e.id);fresh[e.id]=pack(mk,e,up);});
  dels.forEach(function(e){old[e.id]=raw(mk,e.id);fresh[e.id]={deleted:true};up[b+e.id+'/deleted']=true;up[b+e.id+'/updatedAt']=Date.now();up[b+e.id+'/updatedBy']=who()||'Team';tags(up,mk,e.id,e.people,{});});
  if(sets.length)reveal(mk,sets[0]);
  return AMX.db.ref().update(up).then(function(){AMX.log(what,title,mk,detail);changed.forEach(function(f){f(mk);});
    toast(msg,false,function(){var u={};Object.keys(old).forEach(function(i){var o=old[i],p=b+i+'/',t=Date.now();
        if(!o){u[p+'deleted']=true;u[p+'updatedAt']=t;u[p+'updatedBy']=who()||'Team';tags(u,mk,i,fresh[i].people,{});return;}
        Object.keys(Object.assign({},o,fresh[i])).forEach(function(k){if(k!=='ol')u[p+k]=o[k]===undefined?null:o[k];});u[p+'updatedAt']=t;u[p+'updatedBy']=who()||'Team';tags(u,mk,i,fresh[i].people,o.people);});
      return AMX.db.ref().update(u).then(function(){AMX.log('Undid a change to event',title,mk);changed.forEach(function(f){f(mk);});});});
  },function(x){console.error(x);toast('That change did not save. Check your connection and try again.',true);throw x;});
}
function span(l){return l.length+' dates, '+md(l[0])+' to '+md(l[l.length-1]);}
/* v: what the form says now. ch: only the fields that changed. r: the repeat rule if they touched it (null = stop repeating), undefined if not */
async function saveRep(mk,e,v,ch,r,isNew){
  var all=isNew?[]:series(e),sid='sr_'+uid(),len=days(v.start,v.end);
  var copy=function(d,rule,id,s){return Object.assign({},v,{id:id||uid()+'_'+d.replace(/-/g,''),start:d,end:add(d,len),series:s,rep:rule});};
  if(r===undefined){
    var k=await scope(e,'Change');if(!k)return false;
    if(k==='one'){await saveUndo(mk,Object.assign({id:e.id},v),'Changes saved');return true;}
    var n=days(e.start,v.start),l0=days(e.start,e.end),l=all.filter(function(x){return k==='all'||x.start>=e.start;});
    var sets=l.map(function(x){var o=Object.assign({},x,ch),rp=x.rep;o.start=add(x.start,n);o.end=len===l0?add(x.end,n):add(o.start,len);if(n&&rp&&rp.days)o.rep=Object.assign({},rp,{days:rp.days.map(function(z){return ((z+n)%7+7)%7;}).sort()});return o;});
    await bulk(mk,sets,[],'Changed event',v.title,sets.length+' dates: '+(AMX.diff(FIELDS,flatEv(e),flatEv(Object.assign({market:mk},v)))||'no changes'),'Changed '+sets.length+' dates');return true;
  }
  var later=all.filter(function(x){return x.start>e.start&&x.id!==e.id;});
  if(!r){if(later.length&&!confirm('Stop repeating after '+md(v.start)+'? The '+later.length+' later date'+(later.length>1?'s':'')+' will be deleted.'))return false;
    await bulk(mk,[Object.assign({id:e.id},v,{series:later.length<all.length-1?e.series:'',rep:e.rep})],later,'Changed event',v.title,'Stopped repeating',later.length?'Later dates deleted':'Changes saved');return true;}
  var ds=repDates(v.start,r),rule={f:r.f};if(r.f==='week'||r.f==='week2')rule.days=r.days;
  if(later.length&&!confirm('Change how this repeats, from '+md(v.start)+' on? Dates that no longer fit will be deleted.'))return false;
  var by={};later.forEach(function(x){by[x.start]=x;});
  var out=ds.map(function(d,i){if(!i)return copy(d,rule,isNew?e.id:e.id,sid);var x=by[d];if(!x)return copy(d,rule,'',sid);delete by[d];return Object.assign({},x,ch,{start:d,end:add(d,len),series:sid,rep:rule});});
  await bulk(mk,out,Object.keys(by).map(function(d){return by[d];}),isNew?'Added event':'Changed event',v.title,'Repeats: '+span(ds),(isNew?'Added ':'Now on ')+ds.length+' date'+(ds.length>1?'s':''));return true;
}
async function askDelete(e){if(!canEdit(e.market))return false;
  if(series(e).length>1){var k=await scope(e,'Delete');if(!k)return false;var gone=series(e).filter(function(x){return k==='all'||x.id===e.id||(k==='later'&&x.start>=e.start);});await bulk(e.market,[],gone,'Deleted event',e.title,gone.length>1?span(gone.map(function(x){return x.start;})):md(e.start),gone.length>1?gone.length+' dates deleted':'Event deleted');return true;}
if(!confirm('Delete “'+e.title+'”? It will be removed from every calendar.'))return false;var old=raw(e.market,e.id);await remove(e.market,e.id);toast('Event deleted',false,function(){return restore(e.market,old);});return true;}
function remove(id,eid){var gone=S[id].ev[eid]||{start:today()};var b='portfolios/calendar-'+id+'/events/'+eid+'/',up={};up[b+'deleted']=true;up[b+'updatedAt']=Date.now();up[b+'updatedBy']=who()||'Team';tags(up,id,eid,(S[id].ev[eid]||{}).people,{});return AMX.db.ref().update(up).then(function(){AMX.log('Deleted event',gone.title,id,md(gone.start));changed.forEach(function(f){f(id);});},function(x){toast('That event was not deleted. Try again.',true);throw x;});}

/* ---------- Outlook two-way sync (Microsoft Graph, runs in the signed-in browser) ---------- */
var OL=(function(){
  var G='https://graph.microsoft.com/v1.0',SCOPES=['Calendars.ReadWrite'];
  var PROP='String {7b0f3a52-6c1e-4d0a-9a55-2f1d8c3e7a10} Name AmicusEventId';
  /* type <-> Outlook category, e.g. "Leasing Event: Open house" (Outlook splits categories on , and ;) */
  function flat(s){return String(s||'').replace(/[,;\s]+/g,' ').trim();}
  function label(e){var c=CATS[e.cat]||CATS.other;return c[0]+(c[2]&&flat(e.catNote)?': '+flat(e.catNote):'');}
  function parse(x){var k;for(k in OLD)if(OLD[k]===x)return {cat:'other',catNote:x};for(k in CATS){if(CATS[k][0]===x)return {cat:k,catNote:''};if(CATS[k][2]&&x.indexOf(CATS[k][0]+': ')===0)return {cat:k,catNote:x.slice(CATS[k][0].length+2)};}return null;}
  var st={state:'off',msg:'',last:0},fns=[],pca=null,acct=null,timer=null,running=false,again=false,me=uid(),mine=[],hold=null;
  function set(s,m){st.state=s;st.msg=m||'';fns.forEach(function(f){f();});}
  function here(p){return new URL(p,location.href.split('#')[0]).href;}
  async function init(){
    if(pca)return pca;
    if(!window.msal)await script('msal-browser.min.js');
    var app=new msal.PublicClientApplication({auth:{clientId:CFG.outlookClientId,authority:'https://login.microsoftonline.com/'+CFG.outlookTenant,redirectUri:here('calendar-auth.html')},cache:{cacheLocation:'localStorage'}});
    await app.initialize();pca=app;acct=app.getAllAccounts()[0]||null;return app;
  }
  async function token(){
    try{return (await pca.acquireTokenSilent({scopes:SCOPES,account:acct})).accessToken;}
    catch(e){var x=new Error('signin');x.signin=true;throw x;}
  }
  async function g(method,path,body,tries){
    var r=await fetch(path.indexOf('http')===0?path:G+path,{method:method,headers:{Authorization:'Bearer '+await token(),'Content-Type':'application/json',Prefer:'outlook.timezone="'+tz()+'", outlook.body-content-type="text", IdType="ImmutableId"'},body:body?JSON.stringify(body):undefined});
    if((r.status===429||r.status===503||r.status===504)&&(tries||0)<4){await new Promise(function(k){setTimeout(k,1000*Math.min(30,+r.headers.get('Retry-After')||2*((tries||0)+1)));});return g(method,path,body,(tries||0)+1);}
    if(r.status===204)return null;
    if(!r.ok){var x=new Error('Outlook error '+r.status);x.status=r.status;if(r.status===401)x.signin=true;try{x.detail=(await r.json()).error.message;}catch(e){}throw x;}
    return r.json();
  }
  function tz(){return CFG.outlookTimeZone||'America/New_York';}
  async function all(path){var out=[],n=path;while(n){var r=await g('GET',n);out=out.concat(r.value);n=r['@odata.nextLink'];}return out;}
  function clean(s){return String(s||'').replace(/\r\n?/g,'\n').replace(/\u00a0/g,' ').replace(/[ \t]+\n/g,'\n').trim();}
  /* what counts as "the same event" on both sides */
  function fp(e){return JSON.stringify([clean(e.title),e.start,e.end||e.start,!!e.allDay,e.allDay?'':e.startTime||'',e.allDay?'':e.endTime||'',clean(e.location),e.online?'':clean(e.notes),label(e)]);}
  function fromOl(o){
    var a=o.start.dateTime,b=o.end.dateTime,c=(o.categories||[]).map(parse).filter(Boolean)[0]||{cat:'other',catNote:''},ad=!!o.isAllDay;
    var end=b.slice(0,10);if(ad)end=add(end,-1);
    if(end<a.slice(0,10))end=a.slice(0,10);
    var p=(o.singleValueExtendedProperties||[]).filter(function(x){return /AmicusEventId$/i.test(x.id);})[0];
    return {olId:o.id,amxId:p&&p.value,title:clean(o.subject)||'Untitled event',start:a.slice(0,10),end:end,allDay:ad,startTime:ad?'':a.slice(11,16),endTime:ad?'':b.slice(11,16),location:clean(o.location&&o.location.displayName),notes:o.isOnlineMeeting?'':clean(o.body&&o.body.content),online:!!o.isOnlineMeeting,cat:c.cat,catNote:c.catNote,mod:Date.parse(o.lastModifiedDateTime)||0,priv:o.sensitivity&&o.sensitivity!=='normal',cats:o.categories||[]};
  }
  function endParts(e){
    if(e.allDay)return add(e.end||e.start,1)+'T00:00:00';
    if(e.endTime)return (e.end||e.start)+'T'+e.endTime+':00';
    var h=+e.startTime.slice(0,2)+1,d=e.end||e.start;return h>23?add(d,1)+'T00'+e.startTime.slice(2)+':00':d+'T'+p2(h)+e.startTime.slice(2)+':00';
  }
  function toOl(e,remote){
    var o={subject:e.title,isAllDay:!!e.allDay,start:{dateTime:e.start+'T'+(e.allDay?'00:00':e.startTime||'09:00')+':00',timeZone:tz()},end:{dateTime:endParts(e),timeZone:tz()},location:{displayName:e.location||''},categories:[label(e)].concat(((remote&&remote.cats)||[]).filter(function(c){return !parse(c);}))};
    if(!(remote&&remote.online))o.body={contentType:'text',content:e.notes||''};
    if(!remote){o.showAs='free';o.isReminderOn=false;o.singleValueExtendedProperties=[{id:PROP,value:e.id}];}
    return o;
  }
  /* a timed event without an end gets one hour, on both sides, so the two copies match */
  function norm(e){e=Object.assign({},typed(e),{end:e.end||e.start,allDay:!!e.allDay});if(!e.allDay&&!e.startTime)e.startTime='09:00';if(!e.allDay&&!e.endTime){var x=endParts(e);e.end=x.slice(0,10);e.endTime=x.slice(11,16);}return e;}
  async function pool(jobs,n){var i=0,err=null;await Promise.all(Array.from({length:n},async function(){while(i<jobs.length&&!err){var j=jobs[i++];try{await j();}catch(e){err=e;}}}));if(err)throw err;}
  async function calendar(m,create){
    var cs=await all('/me/calendars?$top=100'),c=cs.filter(function(x){return x.name===m.outlookCalendar;})[0];
    if(!c&&create)c=await g('POST','/me/calendars',{name:m.outlookCalendar});return c;
  }
  function win(){return {a:add(today(),-365),b:add(today(),365*3)};}
  async function view(path){var w=win();return all(path+'/calendarView?startDateTime='+w.a+'T00:00:00&endDateTime='+w.b+'T00:00:00&$top=250&$select=id,subject,start,end,isAllDay,location,body,categories,isOnlineMeeting,isCancelled,sensitivity,lastModifiedDateTime&$expand=singleValueExtendedProperties($filter=id eq \''+encodeURIComponent(PROP)+'\')');}
  async function pass(m,decision){
    var s=S[m.id];if(!s||!s.ref||!s.ready||s.err)return;
    var lock=s.ref.child('sync/lock');
    var got=await lock.transaction(function(l){if(l&&l.by!==me&&l.until>Date.now())return;return {by:me,until:Date.now()+120000};});
    if(!got.committed)return;
    var beat=setInterval(function(){lock.set({by:me,until:Date.now()+120000});},30000);
    try{
      var snap=(await s.ref.child('events').once('value')).val()||{},w=win();
      var loc=Object.keys(snap).map(function(k){return snap[k];}).filter(function(e){return e&&e.id&&e.start&&(e.end||e.start)>=w.a&&e.start<w.b;});
      var mapped=loc.filter(function(e){return e.ol&&!e.deleted;});
      var cal=await calendar(m,!mapped.length||!!decision);
      var rem=cal?(await view('/me/calendars/'+cal.id)).filter(function(o){return !o.isCancelled;}).map(fromOl):[];
      var byId={},byAmx={};rem.forEach(function(r){byId[r.olId]=r;if(r.amxId)byAmx[r.amxId]=r;});
      var ref=function(id){return s.ref.child('events/'+id);};
      /* brake: a big disappearance in Outlook needs a person to confirm it */
      var gone=mapped.filter(function(e){return !byId[e.ol.id]&&!byAmx[e.id];});
      if(!decision&&(!cal||(gone.length>=8&&gone.length>mapped.length*0.3))){hold={m:m,n:gone.length};set('hold',gone.length+' events disappeared from Outlook at once');return 'hold';}
      if(hold&&hold.m===m)hold=null;
      var jobs=[],used={};
      async function apply(e,r){ /* Outlook -> site, unless the site copy moved on meanwhile */
        var stamp=e?e.updatedAt||0:0,f=fp(r),id=e?e.id:uid();AMX.log(e?'Changed event':'Added event',r.title,m.id,e?AMX.diff(FIELDS,Object.assign(flatEv(e),{who:'',toolkit:'',media:''}),flatEv(r)):md(r.start),'Outlook');
        await ref(id).transaction(function(c){
          if(e&&(!c||(c.updatedAt||0)!==stamp))return;
          return Object.assign({},c||{},{id:id,title:r.title,start:r.start,end:r.end,allDay:r.allDay,startTime:r.startTime,endTime:r.endTime,location:r.location,notes:r.online?(c&&c.notes)||'':r.notes,cat:r.cat,catNote:c&&label(typed(c))===label(r)?typed(c).catNote||'':r.catNote,updatedAt:Date.now(),updatedBy:'Outlook',ol:{id:r.olId,base:f,online:r.online}});
        });
      }
      loc.forEach(function(raw){
        var e=norm(raw),r=(e.ol&&byId[e.ol.id])||byAmx[e.id];if(r)used[r.olId]=1;
        if(e.ol&&e.ol.online||r&&r.online)e.online=true;
        var lf=fp(e),base=e.ol&&e.ol.base;
        if(e.deleted){jobs.push(async function(){if(r)await g('DELETE','/me/events/'+r.olId).catch(function(x){if(x.status!==404)throw x;});if(r||e.ol)await ref(e.id).transaction(function(c){if(!c||c.deleted)return null;c=Object.assign({},c);delete c.ol;return c;});});return;}
        if(r&&r.priv){jobs.push(function(){return ref(e.id).remove();});return;}
        if(!r&&e.ol&&decision!=='restore'){ /* removed in Outlook */
          if(lf===base){jobs.push(function(){AMX.log('Deleted event',e.title,m.id,md(e.start),'Outlook');return ref(e.id).transaction(function(c){return c&&(c.updatedAt||0)===(raw.updatedAt||0)?null:undefined;});});return;}
        }
        if(!r){jobs.push(async function(){var o=await g('POST','/me/calendars/'+cal.id+'/events',toOl(e));await ref(e.id).transaction(function(c){return c?Object.assign({},c,{ol:{id:o.id,base:lf,online:false}}):undefined;});});return;}
        var rf=fp(r);
        if(lf===rf){if(base!==rf||e.ol.id!==r.olId)jobs.push(function(){return ref(e.id).child('ol').set({id:r.olId,base:rf,online:r.online});});return;}
        var localNew=lf!==base,remoteNew=rf!==base;
        if(remoteNew&&(!localNew||r.mod>(e.updatedAt||0))){jobs.push(function(){return apply(raw,r);});return;}
        jobs.push(async function(){var o=await g('PATCH','/me/events/'+r.olId,toOl(e,r));await ref(e.id).child('ol').set({id:o.id||r.olId,base:lf,online:r.online});});
      });
      rem.forEach(function(r){if(!used[r.olId]&&!r.priv)jobs.push(function(){return apply(null,r);});});
      await pool(jobs,3);
    }finally{clearInterval(beat);await lock.transaction(function(l){return l&&l.by!==me?undefined:null;}).catch(function(){});}
  }
  async function run(decision){
    if(!acct||(hold&&!decision))return;
    if(running){again=true;return;}
    running=true;set('sync');
    try{
      var held=false,was=hold;
      for(var i=0;i<CFG.markets.length;i++){var m=CFG.markets[i];if(m.live&&m.outlookCalendar&&S[m.id]){if(await pass(m,was&&was.m===m?decision:undefined)==='hold')held=true;}}
      if(wantMine)await loadMine();
      if(!held){st.last=Date.now();set('on');}
    }catch(e){console.error('Outlook sync',e);if(e.signin)set('signin');else set('error',e.detail||e.message);}
    running=false;if(again){again=false;run();}
  }
  /* Jake's own meetings: held in memory only, never written to the shared database */
  var wantMine=false;
  async function loadMine(){
    var a=add(today(),-60),b=add(today(),180);
    mine=(await all('/me/calendarView?startDateTime='+a+'T00:00:00&endDateTime='+b+'T00:00:00&$top=250&$select=id,subject,start,end,isAllDay,location,categories,isCancelled,webLink')).filter(function(o){return !o.isCancelled;}).map(function(o){var e=fromOl(o);return {id:'mine_'+o.id,title:e.title,start:e.start,end:e.end,allDay:e.allDay,startTime:e.startTime,endTime:e.endTime,location:e.location,market:'__mine',web:o.webLink};}).sort(cmp);
  }
  function start(){if(timer)return;timer=setInterval(function(){if(!document.hidden)run();},60000);window.addEventListener('focus',function(){run();});var t;changed.push(function(){clearTimeout(t);t=setTimeout(run,1200);});run();}
  return {
    st:st,on:function(f){fns.push(f);},configured:function(){return !!CFG.outlookClientId;},
    mine:function(){return mine;},hold:function(){return hold;},
    showMine:async function(v){wantMine=v;if(!v){mine=[];return;}if(acct)await run();},
    resume:async function(){if(!CFG.outlookClientId||!jake())return;try{await init();if(store('amicus_ol_on')!=='1')return;if(acct)start();else set('signin');}catch(e){set('error',e.message);}},
    connect:async function(){
      try{if(!pca)await init();var r=await pca.loginPopup({scopes:SCOPES,prompt:acct?undefined:'select_account',loginHint:acct?acct.username:undefined});acct=r.account;store('amicus_ol_on','1');if(timer)run();else start();}
      catch(e){console.error(e);if(/cancel/i.test(e.errorCode||'')){return;}set('error',/popup/i.test(e.errorCode||'')?'Your browser blocked the Microsoft window. Allow pop-ups for this site and try again.':'Microsoft sign-in did not finish. '+(e.errorMessage||''));}
    },
    disconnect:function(){store('amicus_ol_on','0');clearInterval(timer);location.reload();},
    sync:function(){return run();},decide:function(d){return run(d);}
  };
})();

/* Outlook status pill + panel */
function olPill(host){
  function draw(){
    if(!jake()){host.innerHTML='';return;}
    var s=OL.st.state,t={off:'Connect Outlook',sync:'Syncing Outlook…',on:'Outlook synced',signin:'Reconnect Outlook',error:'Outlook needs attention',hold:'Outlook paused'}[s];
    host.innerHTML='<button class="amx-pill '+s+'"><i></i>'+t+'</button>';
    host.firstChild.onclick=function(){if(OL.configured()&&(s==='off'||s==='signin'))OL.connect();else panel();};
  }
  function panel(){
    var s=OL.st.state,h=OL.hold(),b;
    if(!OL.configured())b='<h3>Outlook isn’t set up yet</h3><p>The website needs a Microsoft client ID. Follow the setup guide, then paste the ID into <b>amicus-calendar-config.js</b>.</p><div class="amx-actions"><button class="amx-btn pri" data-x>Got it</button></div>';
    else if(s==='hold')b='<h3>'+h.n+' '+h.m.name+' events disappeared from Outlook</h3><p>Syncing is paused so nothing is lost by accident. Which copy is right?</p><div class="amx-actions col"><button class="amx-btn pri" data-d="restore">Put them back in Outlook</button><button class="amx-btn danger" data-d="accept">Delete them from the website too</button><button class="amx-btn" data-x>Decide later</button></div>';
    else if(s==='error')b='<h3>Outlook didn’t sync</h3><p>'+esc(OL.st.msg)+'</p><div class="amx-actions"><button class="amx-btn" data-x>Close</button><button class="amx-btn pri" data-r>Sign in again</button></div>';
    else b='<h3>Outlook is connected</h3><p>Lehigh matches <b>'+esc(market('lehigh').outlookCalendar)+'</b> and All Portfolios matches <b>'+esc(market('all').outlookCalendar)+'</b> in your Outlook while this site is open in your browser.</p><p class="amx-muted">'+(OL.st.last?'Last synced '+new Date(OL.st.last).toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}):'')+'</p><div class="amx-actions"><button class="amx-btn" data-off>Disconnect</button><button class="amx-btn pri" data-s>Sync now</button></div>';
    var d=dialog(b);
    d.addEventListener('click',function(e){var x=e.target.dataset;if(x.d){if(x.d==='accept'&&!confirm('Delete '+h.n+' events from the website?'))return;d.close();OL.decide(x.d);}else if('s' in x){d.close();OL.sync();}else if('off' in x)OL.disconnect();else if('r' in x){d.close();OL.connect();}});
  }
  OL.on(draw);draw();return draw;
}

/* ---------- event window: view and edit ---------- */
function openEvent(e,edit,isNew,back){
  if(edit&&!canEdit(e.market))edit=false;
  if(e.market==='__task'){dialog('<p class="amx-kick" style="--c:'+ME+'"><i></i>Your task · '+esc((market(e.mk)||{name:''}).name)+'</p><h3>'+esc(e.title)+'</h3><p>'+(e.done?'Done':'Due '+esc(when(e)))+'</p>'+(e.notes?'<p class="amx-notes">'+esc(e.notes)+'</p>':'')+(url(e.link)?'<p><a target="_blank" rel="noopener" href="'+esc(url(e.link))+'">Open link</a></p>':'')+'<div class="amx-actions"><button class="amx-btn" data-x>Close</button><a class="amx-btn pri" href="my.html">Open My work</a></div>');return;}
  if(e.market==='__mine'){dialog('<p class="amx-kick">Your Outlook · only you can see this</p><h3>'+esc(e.title)+'</h3><p>'+esc(when(e))+'</p>'+(e.location?'<p class="amx-muted">'+esc(e.location)+'</p>':'')+'<div class="amx-actions"><button class="amx-btn" data-x>Close</button>'+(url(e.web)?'<a class="amx-btn pri" target="_blank" rel="noopener" href="'+esc(url(e.web))+'">Open in Outlook</a>':'')+'</div>');return;}
  if(!edit){
    var d=dialog((back?'<button class="amx-back" data-b>‹ Back</button>':'')+'<div class="amx-split"><div><p class="amx-kick" style="--c:'+tint(e)+'"><i></i>'+esc(kind(e))+' · '+esc(market(e.market).name)+'</p><h3>'+esc(e.title)+'</h3><p>'+esc(when(e))+' <span class="amx-muted">· '+away(e)+'</span></p>'+repLine(e)+info(e)+'</div>'+onIt(e)+'</div>'+toolRow(e)+mediaRow(e)+photoRow(e)+'<div class="amx-actions"><button class="amx-btn" data-x autofocus>Close</button>'+(canEdit(e.market)?'<button class="amx-btn danger" data-del>Delete</button><button class="amx-btn pri" data-e>Edit</button>':'')+'</div>');
    if(back)d.querySelector('[data-b]').onclick=function(){d.close();back();};
    wirePhotos(d);if(!canEdit(e.market))return;
    d.querySelector('[data-del]').onclick=function(){askDelete(e).then(function(y){if(y)d.close();},function(){});};
    d.querySelector('[data-e]').onclick=function(){d.close();openEvent(e,true,false,function(){reopen(e,back);});};return;
  }
  var live=editable();
  var types=function(mk,cur){return TYPES[mk==='all'?'all':'market'].map(function(k){return '<option value="'+k+'"'+(k===cur?' selected':'')+'>'+CATS[k][0]+'</option>';}).join('');};
  var f=dialog('<form><button type="button" class="amx-back" data-b>‹ Back</button><h3>'+(isNew?'New event':'Edit event')+'</h3>'
    +(isNew&&live.length>1?'<label>Calendar<select name="market">'+live.map(function(m){return '<option value="'+m.id+'"'+(m.id===e.market?' selected':'')+'>'+m.name+'</option>';}).join('')+'</select></label>':'')
    +'<label>Title<input name="title" required maxlength="200" value="'+esc(e.title)+'" autofocus></label>'
    +'<label>Type<select name="cat">'+types(e.market,e.cat)+'</select></label><label class="amx-which"><span></span><input name="catNote" maxlength="80" value="'+esc(e.catNote)+'"></label>'
    +'<div class="amx-own1"><label class="amx-check"><input type="checkbox" name="ownc"'+(HEX.test(e.color||'')?' checked':'')+'> Give this event its own color</label><input type="color" name="color" aria-label="Event color" value="'+(HEX.test(e.color||'')?e.color:colorOf(e.market,group(e))).toLowerCase()+'"></div>'
    +'<div class="amx-two"><label>Starts<input type="date" name="start" required value="'+esc(e.start)+'"></label><label>Ends<input type="date" name="end" required value="'+esc(e.end)+'"></label></div>'
    +'<label class="amx-check"><input type="checkbox" name="allDay"'+(e.allDay?' checked':'')+'> All day</label>'
    +'<div class="amx-two amx-times"><label>From<input type="time" name="startTime" value="'+esc(e.startTime||'09:00')+'"></label><label>To<input type="time" name="endTime" value="'+esc(e.endTime||(e.startTime?p2(Math.min(23,+e.startTime.slice(0,2)+1))+e.startTime.slice(2):'10:00'))+'"></label></div>'
    +'<fieldset class="amx-staff amx-rep"><legend>Repeats</legend><select name="rep" aria-label="How often it repeats">'+REPS.map(function(x){return '<option value="'+x[0]+'">'+x[1]+'</option>';}).join('')+'</select><div data-rdays role="group" aria-label="Days it repeats on">'+DOW.map(function(x,n){return '<label><input type="checkbox" name="rday" value="'+n+'"><span>'+x+'</span></label>';}).join('')+'</div><label data-runtil>Until<input type="date" name="until"></label><p class="amx-muted" data-rcount role="status"></p></fieldset>'
    +'<fieldset class="amx-staff"><legend>Event Staffing</legend><div data-shifts></div><div data-staff></div><select data-addp aria-label="Add someone to this event"></select>'+(AMX.admin()?'<a href="people.html" target="_blank">Add or remove people</a> &nbsp; <a href="people.html#roles" target="_blank">Edit roles</a>':'')+'<input type="hidden" name="staffing"></fieldset>'
    +'<label>Location<input name="location" maxlength="200" value="'+esc(e.location)+'"></label>'
    +'<label>Event details<textarea name="notes" rows="4" maxlength="4000">'+esc(e.notes)+'</textarea></label>'
    +('<label>Event toolkit link<input type="url" name="toolkit" placeholder="Paste OneDrive link to the toolkit…" value="'+esc(url(e.toolkit))+'"></label>'
    +'<label>Event media link<input type="url" name="media" placeholder="Paste OneDrive link to photos, videos or graphics…" value="'+esc(url(e.media))+'"></label>')
    +'<p class="amx-err" role="alert"></p><div class="amx-actions">'+(isNew?'':'<button type="button" class="amx-btn danger" data-del>Delete</button>')+'<span class="amx-gap"></span><button type="button" class="amx-btn" data-x>Cancel</button><button class="amx-btn pri">Save</button></div></form>');
  var q=f.querySelector('form'),tm=f.querySelector('.amx-times'),len=days(e.start,e.end),prev=e.start;
  function snap(){return JSON.stringify(Array.from(new FormData(q)));}
  function which(){var c=CATS[q.cat.value],w=f.querySelector('.amx-which');w.hidden=!c[2];w.firstChild.textContent=c[0]+': what is it?';}q.cat.onchange=which;which();
  if(q.market)q.market.onchange=function(){var c=q.cat.value;q.cat.innerHTML=types(this.value,c);which();staffing();};
  /* staffing: up to three shifts, and for each person a role and the shifts they work */
  var SH=(e.shifts||[]).filter(Boolean).map(function(x){return {from:x.from||'',to:x.to||''};}),ST={};
  Object.keys(e.staff||e.people||{}).forEach(function(i){if(!AMX.name(i))return;var x=(e.staff||{})[i]||{};ST[i]={role:x.role||'',on:Object.assign({},x.on)};});
  function keep(){q.staffing.value=JSON.stringify([SH,ST]);}
  function staffing(){
    var mk=q.market?q.market.value:e.market,ok=AMX.taggable(mk);Object.keys(ST).forEach(function(i){if(!ok.some(function(p){return p.id===i;}))delete ST[i];});
    f.querySelector('[data-shifts]').innerHTML=SH.map(function(x,n){return '<div class="amx-shift"><b>Shift '+(n+1)+'</b><input type="time" data-sf="'+n+'" aria-label="Shift '+(n+1)+' starts" value="'+esc(x.from)+'"><span>to</span><input type="time" data-st="'+n+'" aria-label="Shift '+(n+1)+' ends" value="'+esc(x.to)+'"><button type="button" data-sx="'+n+'" aria-label="Remove shift '+(n+1)+'">×</button></div>';}).join('')+(SH.length<3?'<button type="button" class="amx-link" data-sadd>+ Add '+(SH.length?'another':'a')+' shift</button>':'');
    f.querySelector('[data-staff]').innerHTML=Object.keys(ST).map(function(i){var x=ST[i],std=ROLES().indexOf(x.role)>-1||!x.role&&!x.own;return '<div class="amx-person"><strong>'+esc(AMX.name(i))+'</strong><select data-r="'+esc(i)+'" aria-label="Role for '+esc(AMX.name(i))+'"><option value="">No role</option>'+ROLES().map(function(k){return '<option'+(k===x.role?' selected':'')+'>'+esc(k)+'</option>';}).join('')+'<option value="*"'+(std?'':' selected')+'>Other…</option></select><button type="button" data-px="'+esc(i)+'" aria-label="Remove '+esc(AMX.name(i))+'">×</button>'+(std?'':'<input data-ro="'+esc(i)+'" maxlength="30" placeholder="What are they doing?" aria-label="Role for '+esc(AMX.name(i))+'" value="'+esc(x.role)+'">')+(SH.length?'<div class="amx-works">'+SH.map(function(_,n){return '<label><input type="checkbox" data-w="'+esc(i)+'" data-n="'+(n+1)+'"'+(x.on['s'+(n+1)]?' checked':'')+'> Shift '+(n+1)+'</label>';}).join('')+'</div>':'')+'</div>';}).join('');
    f.querySelector('[data-addp]').innerHTML='<option value="">'+(Object.keys(ST).length?'Add another person…':'Add a person…')+'</option>'+AMX.options(ok.filter(function(p){return !ST[p.id];}));keep();
  }
  var sb=f.querySelector('.amx-staff:not(.amx-rep)');
  sb.addEventListener('click',function(x){var d=x.target.dataset;
    if('sadd' in d){var l=SH[SH.length-1];SH.push({from:l?l.to:q.allDay.checked?'10:00':q.startTime.value,to:''});staffing();}
    else if(d.sx){var n=+d.sx+1;SH.splice(n-1,1);Object.keys(ST).forEach(function(i){var o=ST[i].on,k={};[1,2,3].forEach(function(z){if(o['s'+z]&&z!==n)k['s'+(z>n?z-1:z)]=true;});ST[i].on=k;});staffing();}
    else if(d.px){delete ST[d.px];staffing();}});
  sb.addEventListener('change',function(x){var t=x.target,d=t.dataset;
    if('addp' in d){if(t.value)ST[t.value]={role:'',on:{}};staffing();}
    else if(d.r){ST[d.r].own=t.value==='*';ST[d.r].role=t.value==='*'?'':t.value;staffing();if(t.value==='*'){var o=f.querySelector('[data-ro="'+d.r+'"]');if(o)o.focus();}}
    else if(d.ro){ST[d.ro].role=t.value.trim();keep();}
    else if(d.sf){SH[+d.sf].from=t.value;keep();}else if(d.st){SH[+d.st].to=t.value;keep();}
    else if(d.w){if(t.checked)ST[d.w].on['s'+d.n]=true;else delete ST[d.w].on['s'+d.n];keep();}});
  staffing();
  /* roles changed in another tab: show the new list without closing the form */
  var rl=JSON.stringify(ROLES());AMX.fns.push(function(){var n=JSON.stringify(ROLES());if(f.isConnected&&n!==rl){rl=n;staffing();}});
  q.color.oninput=function(){q.ownc.checked=true;};
  /* repeating */
  var sr=isNew?[]:series(e),rd=Array.from(q.querySelectorAll('[name=rday]')),untilOwn=false;
  if(sr.length>1&&e.rep){q.rep.value=e.rep.f;(e.rep.days||[]).forEach(function(n){rd[n].checked=true;});q.until.value=sr[sr.length-1].start;untilOwn=true;}
  function rule(){return q.rep.value?{f:q.rep.value,days:rd.filter(function(x){return x.checked;}).map(function(x){return +x.value;}),until:q.until.value}:null;}
  var rule0=JSON.stringify(rule());
  function repShow(){var r=rule(),wk=r&&/^week/.test(r.f);f.querySelector('[data-rdays]').hidden=!wk;f.querySelector('[data-runtil]').hidden=!r;q.until.min=q.start.value;var c=f.querySelector('[data-rcount]');if(!r){c.textContent=sr.length>1?'Saving will delete the later dates.':'';return;}
    if(JSON.stringify(r)===rule0){c.textContent=repText(e)+'. '+sr.length+' dates. When you save, you pick which ones change.';return;}
    var l=r.until?repDates(q.start.value,r):[];c.textContent=l.length>1?(l.length>MAXREP?'That’s too many dates. Pick an earlier end date.':span(l)+'. Each date can be changed on its own later.'):'Pick an end date after the start date.';}
  q.rep.onchange=function(){var v=this.value,s=q.start.value;if(/^week/.test(v)&&!rd.some(function(x){return x.checked;}))rd[dt(s).getDay()].checked=true;if(v&&!untilOwn)q.until.value=add(s,v==='day'||v==='wkday'?13:/^week/.test(v)?84:182);repShow();};
  q.until.onchange=function(){untilOwn=true;repShow();};rd.forEach(function(x){x.onchange=function(){if(!rd.some(function(y){return y.checked;}))x.checked=true;repShow();};});
  function vals(){var ad=q.allDay.checked;return {color:q.ownc.checked?q.color.value:'',title:q.title.value,cat:q.cat.value,catNote:q.catNote.value,start:q.start.value,end:q.end.value,allDay:ad,startTime:ad?'':q.startTime.value,endTime:ad?'':q.endTime.value,location:q.location.value,notes:q.notes.value,toolkit:q.toolkit.value,media:q.media.value,shifts:JSON.parse(JSON.stringify(SH)),staff:Object.keys(ST).reduce(function(o,i){o[i]={role:ST[i].role,on:Object.assign({},ST[i].on)};return o;},{})};}
  var vals0=vals();
  /* only what they changed, so dates that were set up differently keep their own details */
  function changedVals(v){var o={};[['color'],['title'],['cat','catNote'],['allDay','startTime','endTime'],['location'],['notes'],['toolkit'],['media'],['shifts','staff']].forEach(function(g){if(g.some(function(k){return JSON.stringify(v[k])!==JSON.stringify(vals0[k]);}))g.forEach(function(k){o[k]=v[k];});});return o;}
  repShow();
  var start0=snap();
  function leave(){if(snap()!==start0&&!confirm('Leave without saving your changes?'))return false;f.close();return true;}
  f.querySelector('[data-b]').onclick=function(){if(leave()&&back)back();};
  f.addEventListener('cancel',function(ev){if(snap()!==start0&&!confirm('Leave without saving your changes?'))ev.preventDefault();});
  function tog(){tm.hidden=q.allDay.checked;}q.allDay.onchange=tog;tog();
  q.start.onchange=function(){if(this.value){var od=dt(prev).getDay(),nd=dt(this.value).getDay();if(sr.length<2&&od!==nd&&rd[od].checked){rd[od].checked=false;rd[nd].checked=true;}q.end.value=add(this.value,Math.max(0,q.end.value?days(prev,q.end.value):len));prev=this.value;repShow();}};
  q.onsubmit=function(ev){ev.preventDefault();var er=f.querySelector('.amx-err');
    if(CATS[q.cat.value][2]&&!q.catNote.value.trim()){er.textContent='Fill in what kind of '+CATS[q.cat.value][0].toLowerCase()+' this is.';q.catNote.focus();return;}
    if(q.toolkit&&q.toolkit.value.trim()&&!url(q.toolkit.value)){er.textContent='The toolkit link must start with https://';return;}
    if(q.media.value.trim()&&!url(q.media.value)){er.textContent='The media link must start with https://';return;}
    if(SH.some(function(x){return !x.from||!x.to;})){er.textContent='Give each shift a start and end time, or remove it.';return;}
    if(q.end.value<q.start.value){er.textContent='The end date is before the start date.';return;}
    if(!q.allDay.checked&&(!q.startTime.value||!q.endTime.value)){er.textContent='Add a start and end time, or tick All day.';return;}
    if(!q.allDay.checked&&q.end.value===q.start.value&&q.endTime.value<=q.startTime.value){er.textContent='The end time is before the start time.';return;}
    var mk=q.market?q.market.value:e.market,v=vals(),r=rule(),same=JSON.stringify(r)===rule0,busyB=q.querySelector('.pri');
    if(r&&!same){var ds=r.until?repDates(v.start,r):[];if(ds.length<2){er.textContent='Pick an end date for the repeat, after the first date.';return;}if(ds.length>MAXREP){er.textContent='That’s more than '+MAXREP+' dates. Pick an earlier end date.';return;}if(days(v.start,v.end)>=days(ds[0],ds[1])){er.textContent='Each one would run into the next. Shorten the event or repeat it less often.';return;}}
    var go=(r||sr.length>1)?saveRep(mk,e,v,changedVals(v),same?undefined:r,isNew):saveUndo(mk,Object.assign({id:e.id},v),isNew?'Event added':'Changes saved').then(function(){return true;});
    busyB.disabled=true;go.then(function(y){busyB.disabled=false;if(!y)return;f.close();if(back)setTimeout(back,60);},function(){busyB.disabled=false;});
  };
  var del=f.querySelector('[data-del]');if(del)del.onclick=function(){askDelete(e).then(function(y){if(y)f.close();},function(){});};
}
function reopen(e,back){var n=list(e.market).filter(function(x){return x.id===e.id;})[0];if(n)openEvent(n,false,false,back);else if(back)back();}
/* on a market's own page, new events go to that market or to All Portfolios */
var only=null;
function newEvent(mk,day,back){openEvent({id:uid(),market:mk,title:'',cat:mk==='all'?'company':'leasing',catNote:'',start:day,end:day,allDay:true,location:'',notes:'',photos:''},true,true,back);}
function ROLES(){return AMX.eventRoles;}
function shiftName(e,n){var x=(e.shifts||[])[n-1];return 'Shift '+n+(x&&x.from?', '+t12(x.from)+(x.to?'–'+t12(x.to):''):'');}
/* staff in order: lead, planner, support, other roles, then no role */
function crew(e){var s=e.staff||{};return Object.keys(e.people||{}).filter(AMX.name).map(function(i){var x=s[i]||{};return {id:i,name:AMX.name(i),role:x.role||'',on:[1,2,3].filter(function(n){return x.on&&x.on['s'+n]&&(e.shifts||[])[n-1];})};}).sort(function(a,b){function o(x){var i=ROLES().indexOf(x.role);return i>-1?i:x.role?98:99;}return o(a)-o(b)||a.name.localeCompare(b.name);});}
function names(e){return crew(e).map(function(x){return x.name+(x.role?' ('+x.role+')':'');});}
function onIt(e){var l=crew(e);if(!l.length&&!canEdit(e.market))return'';
  var who=function(x){return '<b>'+esc(x.name)+'</b>'+(x.role?' ('+esc(x.role)+')':'');},sh=e.shifts||[],h=l.length?'':'<p class="amx-muted">No one yet</p>';
  if(l.length&&!sh.length)h=l.map(function(x){return '<p>'+who(x)+'</p>';}).join('');
  else if(l.length){sh.forEach(function(x,n){var on=l.filter(function(p){return p.on.indexOf(n+1)>-1;});h+='<h6>'+shiftName(e,n+1)+'</h6>'+(on.length?on.map(function(p){return '<p>'+who(p)+'</p>';}).join(''):'<p class="amx-muted">No one yet</p>');});
    var no=l.filter(function(p){return !p.on.length;});if(no.length)h+='<h6>No shift picked</h6>'+no.map(function(p){return '<p>'+who(p)+'</p>';}).join('');}
  return '<aside class="amx-on"><h5>Event Staffing</h5>'+h+'</aside>';}
function info(e){return '<div class="amx-info">'+(e.location?'<p>📍 '+esc(e.location)+'</p>':'')+(e.notes?'<p class="amx-notes">'+esc(e.notes)+'</p>':'<p class="amx-muted">No event details yet.</p>')+'</div>';}
function linkRow(e,f,label,ph){var u=url(e[f]);return '<label class="amx-photo">'+label+'<span><input type="url" data-link="'+f+'" data-id="'+esc(e.id)+'" data-m="'+esc(e.market)+'" placeholder="'+ph+'" value="'+esc(u)+'">'+(u?'<a target="_blank" rel="noopener" href="'+esc(u)+'">Open ↗</a>':'')+'</span></label>';}
function photoRow(e){var u=url(e.photos);if(!canEdit(e.market))return '<div class="amx-photo">Post-event photos<span>'+(u?'<a target="_blank" rel="noopener" href="'+esc(u)+'">Open photos ↗</a>':'No photos yet.')+'</span></div>';return linkRow(e,'photos','Post-event photos','Paste OneDrive link to event photos…');}
/* people who can edit the calendar add the toolkit; everyone else can open it */
function toolRow(e){if(canEdit(e.market))return linkRow(e,'toolkit','Event toolkit','Paste OneDrive link to the toolkit…');var u=url(e.toolkit);return '<div class="amx-photo">Event toolkit<span>'+(u?'<a target="_blank" rel="noopener" href="'+esc(u)+'">Open toolkit ↗</a>':'No toolkit yet.')+'</span></div>';}
function mediaRow(e){if(canEdit(e.market))return linkRow(e,'media','Event media','Paste OneDrive link to photos, videos or graphics…');var u=url(e.media);return '<div class="amx-photo">Event media<span>'+(u?'<a target="_blank" rel="noopener" href="'+esc(u)+'">Open media ↗</a>':'No media link yet.')+'</span></div>';}
function wirePhotos(root){root.addEventListener('change',function(ev){var t=ev.target,f=t.dataset&&t.dataset.link;if(!f)return;var v=t.value.trim(),n=f==='toolkit'?'Toolkit':f==='media'?'Media':'Photo';if(v&&!url(v)){toast('Paste a full link that starts with https://',true);return;}
  S[t.dataset.m].ref.child('events/'+t.dataset.id+'/'+f).set(v).then(function(){AMX.log(v?'Set the '+n.toLowerCase()+' link on event':'Removed the '+n.toLowerCase()+' link on event',(S[t.dataset.m].ev[t.dataset.id]||{}).title,t.dataset.m,v);var a=t.parentNode.querySelector('a');if(a&&!v)a.remove();else if(v){if(!a){a=el('<a target="_blank" rel="noopener">Open ↗</a>');t.parentNode.appendChild(a);}a.href=v;}toast(v?n+' link saved':n+' link removed');},function(){toast('That link did not save. Try again.',true);});});}

/* ---------- month grid ---------- */
function monthGrid(y,m,evs,color,edit){
  var first=iso(new Date(y,m,1,12)),s=add(first,-dt(first).getDay()),n=Math.ceil((dt(first).getDay()+new Date(y,m+1,0).getDate())/7),T=today(),L=3,h='<div class="amx-dow">'+DOW.map(function(d){return '<span>'+d+'</span>';}).join('')+'</div>';
  for(var w=0;w<n;w++){
    var a=add(s,w*7),b=add(a,6),wk=evs.filter(function(e){return e.start<=b&&e.end>=a;}).sort(function(x,z){return (meOn()?isMine(z)-isMine(x):0)||(days(z.start,z.end)>0)-(days(x.start,x.end)>0)||cmp(x,z);}),lanes=[],more=[0,0,0,0,0,0,0],bars='';
    wk.forEach(function(e){
      var c0=Math.max(0,days(a,e.start)),c1=Math.min(6,days(a,e.end)),l=0;
      while(lanes[l]&&lanes[l].some(function(r){return r[0]<=c1&&r[1]>=c0;}))l++;
      (lanes[l]=lanes[l]||[]).push([c0,c1]);
      if(l>=L){for(var i=c0;i<=c1;i++)more[i]++;return;}
      bars+='<button class="amx-ev'+(e.start<a?' cl':'')+(e.end>b?' cr':'')+(e.end<T?' past':'')+(e.market==='__mine'?' mine':meOn()&&isMine(e)?' me'+(e.done?' done':''):strong(e)||(BIG&&MAIN[e.market])?' am':'')+'" style="'+cs(color(e))+';grid-column:'+(c0+1)+'/'+(c1+2)+';grid-row:'+(l+2)+'" data-ev="'+esc(e.market+'|'+e.id)+'"'+(edit&&canEdit(e.market)?' draggable="true"':'')+' title="'+esc((meOn()&&isMine(e)?'You’re working this: ':'')+e.title+' · '+when(e))+'">'+(e.market==='__task'?(e.done?'✓ ':'Task: '):'')+(!e.allDay&&e.startTime?'<b>'+t12(e.startTime)+'</b> ':'')+esc(e.title)+'</button>';
    });
    var cells='';
    for(var d=0;d<7;d++){var x=add(a,d),cnt=wk.filter(function(e){return e.start<=x&&e.end>=x;});
      cells+='<div class="amx-day'+(dt(x).getMonth()!==m?' out':'')+(x===T?' today':'')+'" data-day="'+x+'" style="grid-column:'+(d+1)+'"><button class="amx-num" data-open="'+x+'" aria-label="'+md(x)+', '+cnt.length+' events">'+dt(x).getDate()+'</button><span class="amx-dots">'+cnt.slice(0,4).map(function(e){return '<i style="background:'+color(e)+'"></i>';}).join('')+'</span></div>';
      if(more[d])bars+='<button class="amx-more" data-open="'+x+'" style="grid-column:'+(d+1)+';grid-row:'+(L+2)+'">+'+more[d]+' more</button>';}
    h+='<div class="amx-week">'+cells+bars+'</div>';
  }
  return '<div class="amx-grid'+(edit?' editing':'')+'">'+h+'</div>';
}
function dayList(day,get){
  var g=get(),evs=g.evs,mk=g.mk,canAdd=g.edit,again=function(){dayList(day,get);};
  var l=evs.filter(function(e){return e.start<=day&&e.end>=day;});
  var d=dialog('<h3>'+DOW[dt(day).getDay()]+', '+MON[dt(day).getMonth()]+' '+dt(day).getDate()+'</h3>'+(l.length?l.map(function(e){return row(e);}).join(''):'<p class="amx-muted">Nothing on this day.</p>')+'<div class="amx-actions"><button class="amx-btn" data-x>Close</button>'+(canAdd?'<button class="amx-btn pri" data-n>Add event</button>':'')+'</div>');
  d.addEventListener('click',function(x){var b=x.target.closest('[data-ev]');if(b){d.close();hit(b.dataset.ev,evs,canAdd,again);}else if('n' in x.target.dataset){d.close();newEvent(mk,day,again);}});
}
function hit(key,evs,edit,back){var e=evs.filter(function(x){return x.market+'|'+x.id===key;})[0];if(e)openEvent(e,edit,false,back);}
function hitDel(key,evs){var e=evs.filter(function(x){return x.market+'|'+x.id===key;})[0];if(e)askDelete(e).catch(function(){});}
function row(e){var c=e.market==='__mine'?['Your Outlook','#8AA0B8']:e.market==='__task'?['Your task'+(e.done?', done':''),ME]:[esc(kind(e)),tint(e)];return '<button class="amx-row" style="--c:'+c[1]+'" data-ev="'+esc(e.market+'|'+e.id)+'"><span class="amx-date"><b>'+dt(e.start).getDate()+'</b>'+MON[dt(e.start).getMonth()].slice(0,3)+'</span><span><strong>'+esc(e.title)+'</strong>'+(meOn()&&isMine(e)&&e.market!=='__task'?'<span class="amx-you">You’re working this</span>':'')+'<small>'+(names(e).length?'<b>'+esc(names(e).join(', '))+'</b> · ':'')+(e.market==='all'?'All Portfolios · ':'')+(e.end!==e.start||!e.allDay?esc(when(e)):DOW[dt(e.start).getDay()]+' · '+c[0])+'</small></span><em>'+away(e)+'</em></button>';}
function big(e){var c=[esc(kind(e)),tint(e)],k=esc(e.market+'|'+e.id);return '<article class="amx-big" style="--c:'+c[1]+'"><div class="amx-bigdate"><small>'+DOW[dt(e.start).getDay()]+'</small><b>'+dt(e.start).getDate()+'</b><small>'+MON[dt(e.start).getMonth()].slice(0,3)+'</small></div><div class="amx-bigbody"><div class="amx-split"><div><p class="amx-kick"><i></i>'+c[0]+(e.market==='all'?' · All Portfolios':'')+' · '+away(e)+'</p><h3><button data-ev="'+esc(e.market+'|'+e.id)+'">'+esc(e.title)+'</button></h3><p>'+esc(when(e))+'</p>'+repLine(e)+info(e)+'</div>'+onIt(e)+'</div>'+toolRow(e)+mediaRow(e)+photoRow(e)+(canEdit(e.market)?'<div class="amx-actions"><button class="amx-btn danger" data-cdel="'+k+'">Delete</button><button class="amx-btn" data-cedit="'+k+'">Edit</button></div>':'')+'</div></article>';}
/* everything in the next 7 days, plus a pointer to what follows when that is empty */
function week(evs){var T=today(),E=add(T,7),up=evs.filter(function(e){return e.end>=T;}),w=up.filter(function(e){return e.start<=E;}),n=up[0];
  return w.length?w.map(row).join(''):'<p class="amx-muted">Nothing in the next 7 days.</p>'+(n?'<h5>After that</h5>'+row(n):'');}
var redraws=[];function redrawAll(){(redraws||[]).forEach(function(f){f();});}
function busy(root){var a=document.activeElement;return a&&root.contains(a)&&a.tagName==='INPUT';}
function wireGrid(root,get){
  var drag=null;
  root.addEventListener('click',function(x){
    var g=get(),b=x.target.closest('[data-ev]');if(b){hit(b.dataset.ev,g.evs,g.edit);return;}
    var o=x.target.closest('[data-open]');if(o){dayList(o.dataset.open,get);return;}
    var c=x.target.closest('.amx-day');if(c&&g.edit)newEvent(g.mk,c.dataset.day);
  });
  root.addEventListener('dragstart',function(x){var b=x.target.closest&&x.target.closest('[data-ev]');if(!b)return;var r=b.getBoundingClientRect(),g=get(),e=g.evs.filter(function(v){return v.market+'|'+v.id===b.dataset.ev;})[0];if(!e)return;
    var wk=b.parentNode.querySelector('.amx-day').dataset.day,vis=e.start>wk?e.start:wk,cw=b.parentNode.getBoundingClientRect().width/7;drag={e:e,grab:add(vis,Math.floor((x.clientX-r.left)/cw))};x.dataTransfer.effectAllowed='move';x.dataTransfer.setData('text/plain',e.title);setTimeout(function(){root.classList.add('amx-dragging');},0);});
  root.addEventListener('dragover',function(x){var c=drag&&x.target.closest('.amx-day');if(c){x.preventDefault();root.querySelectorAll('.drop').forEach(function(n){n.classList.remove('drop');});c.classList.add('drop');}});
  root.addEventListener('drop',function(x){var c=drag&&x.target.closest('.amx-day');if(!c)return;x.preventDefault();var n=days(drag.grab,c.dataset.day),e=drag.e;if(n)saveUndo(e.market,Object.assign({},e,{start:add(e.start,n),end:add(e.end,n)}),(series(e).length>1?'Moved just this date to ':'Moved to ')+md(add(e.start,n))).catch(function(){});});
  root.addEventListener('dragend',function(){drag=null;root.classList.remove('amx-dragging');root.querySelectorAll('.drop').forEach(function(n){n.classList.remove('drop');});});
}
function nav(d){return '<div class="amx-nav"><button data-go="-1" aria-label="Previous month">‹</button><h2 aria-live="polite">'+MON[d.m]+' <span>'+d.y+'</span></h2><button data-go="1" aria-label="Next month">›</button><button class="amx-btn" data-go="0">Today</button></div>';}
function go(d,n){if(n===0){var t=new Date();d.y=t.getFullYear();d.m=t.getMonth();}else{d.m+=n;if(d.m<0){d.m=11;d.y--;}if(d.m>11){d.m=0;d.y++;}}}
function now(){var t=new Date();return {y:t.getFullYear(),m:t.getMonth()};}

/* ---------- market calendar ---------- */
function mountMarket(root,o){
  css();needTasks();var id=o.market,d=now(),edit=false,evs=[],pastOpen=false,linked=false;only=[id,'all'];
  root.classList.add('amx','light');
  root.innerHTML='<div class="amx-bar"><div data-nav></div><div class="amx-tools"><span data-ol></span>'+(AMX.admin()?'<button class="amx-btn" data-amxcol="'+(only?only[0]:'all')+'">Colors</button>':'')+'<button class="amx-btn" data-edit></button></div></div><p class="amx-note" role="alert" hidden></p><div class="amx-groups" role="group" aria-label="Calendars to show" data-grp></div><div class="amx-top"><div data-cal></div><aside class="amx-rail"><h4>Next 7 days</h4><div class="amx-scroll" data-rail></div></aside></div><section class="amx-coming" data-coming></section>';
  var $=function(s){return root.querySelector(s);},pill=olPill($('[data-ol]'));wireGroups($('[data-grp]'));
  function draw(){
    var s=S[id];if(!s||!s.ready){$('[data-cal]').innerHTML='<p class="amx-muted amx-load">Loading the calendar…</p>';return;}
    evs=feed(id,true);refill($('[data-grp]'),meHtml()+groupHtml(id)+mkHtml(market('all'),'#6B5BB5'));var T=today(),up=evs.filter(function(e){return e.end>=T&&e.market!=='__task';}),old=evs.filter(function(e){return e.end<T&&e.market!=='__task';}).reverse();
    var n=$('.amx-note');n.hidden=!s.err;n.textContent=s.err||'';
    $('[data-nav]').innerHTML=nav(d);
    $('[data-edit]').hidden=!canEdit(id);$('[data-edit]').textContent=edit?'Done editing':'Edit';$('[data-edit]').classList.toggle('pri',edit);
    $('[data-cal]').innerHTML=monthGrid(d.y,d.m,evs,tint,edit)+(edit?'<p class="amx-hint">Click a day to add an event, click an event to change it, or drag it to another day.</p>':'');
    $('[data-rail]').innerHTML=week(evs);
    if(!busy($('[data-coming]'))){$('[data-coming]').innerHTML='<h2>Coming up</h2>'+(up.length?nextOnly(up).map(big).join(''):'<div class="amx-empty"><p>No upcoming '+esc(market(id).name)+' events'+(partial(id)?' in the calendars you have switched on.':' on the calendar.')+'</p>'+(canEdit(id)?'<button class="amx-btn pri" data-new>Add an event</button>':'')+'</div>')
      +(old.length?'<details'+(pastOpen?' open':'')+'><summary>Past events ('+old.length+')</summary>'+old.map(big).join('')+'</details>':'');
      var dt_=$('details');if(dt_)dt_.ontoggle=function(){pastOpen=this.open;};}
    pill();scroll();
    /* a link like #event=lehigh|abc opens that event */
    if(!linked&&/^#event=/.test(location.hash)){var q=decodeURIComponent(location.hash.slice(7)).split('|');if(S[q[0]]&&S[q[0]].ready){linked=true;var le=list(q[0]).filter(function(x){return x.id===q[1];})[0];if(le){var ld=dt(le.start);d.y=ld.getFullYear();d.m=ld.getMonth();setTimeout(function(){draw();openEvent(le,false);},0);}else toast('That event isn’t on the calendar anymore.',true);}}
  }
  /* scrolling hands over from the small side list to the large cards */
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function scroll(){
    if(!root.isConnected){window.removeEventListener('scroll',scroll);return;}
    var wide=window.innerWidth>820,vh=window.innerHeight,top=$('[data-coming]').getBoundingClientRect().top,k=calm||!wide?1:Math.max(0,Math.min(1,(vh-top)/(vh*0.45)));
    $('.amx-rail').style.opacity=calm||!wide?1:1-k*0.75;$('[data-coming]').style.setProperty('--k',k);
  }
  window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',scroll);
  wireGrid(root,function(){return {evs:evs,edit:edit,mk:id};});wirePhotos(root);
  root.addEventListener('click',async function(x){
    var b=x.target.closest('[data-go]');if(b){go(d,+b.dataset.go);draw();return;}
    if(x.target.closest('[data-edit]')){if(edit)edit=false;else if(canEdit(id))edit=true;draw();return;}
    var ce=x.target.closest('[data-cedit]'),cd=x.target.closest('[data-cdel]');
    if(ce){hit(ce.dataset.cedit,evs,true);return;}
    if(cd){hitDel(cd.dataset.cdel,evs);return;}
    if(x.target.closest('[data-new]')&&canEdit(id)){edit=true;draw();newEvent(id,today());}
  });
  redraws.push(draw);sub(id,draw);sub('all',draw);draw();OL.resume();
}

/* ---------- mini calendar for the market landing page ---------- */
function mountMini(root,o){
  o.href=AMX.calHref(o.market);
  css();var d=now();root.classList.add('amx','dark','amx-mini');
  function draw(){
    var s=S[o.market],evs=s&&s.ready?feed(o.market):[],T=today(),f=iso(new Date(d.y,d.m,1,12)),a=add(f,-dt(f).getDay()),n=Math.ceil((dt(f).getDay()+new Date(d.y,d.m+1,0).getDate())/7)*7,h='';
    for(var i=0;i<n;i++){var x=add(a,i),e=evs.filter(function(v){return v.start<=x&&v.end>=x;});h+='<span class="'+(dt(x).getMonth()!==d.m?'out ':'')+(x===T?'today':'')+'"'+(e.length?' title="'+esc(e.map(function(v){return v.title;}).join(', '))+'"':'')+'>'+dt(x).getDate()+(e.length?'<i style="background:'+tint(e[0])+'"></i>':'')+'</span>';}
    var u=evs.filter(function(v){return v.end>=T;})[0];
    root.innerHTML='<div class="amx-minihead"><b>'+MON[d.m]+' '+d.y+'</b><button data-go="-1" aria-label="Previous month">‹</button><button data-go="1" aria-label="Next month">›</button></div><a class="amx-minigrid" href="'+esc(o.href)+'" aria-label="Open the full '+esc(market(o.market).name)+' calendar">'+['S','M','T','W','T','F','S'].map(function(z){return '<em>'+z+'</em>';}).join('')+h+'</a><a class="amx-mininext" href="'+esc(o.href)+'">'+(u?'<span><b>'+esc(u.title)+'</b> · '+away(u)+'</span>':'<span>'+(s&&s.err?'Calendar offline':'Open calendar')+'</span>')+' →</a>';
  }
  root.addEventListener('click',function(x){var b=x.target.closest('[data-go]');if(b){go(d,+b.dataset.go);draw();}});
  redraws.push(draw);sub(o.market,draw);sub('all',draw);draw();
}

/* ---------- scrollable upcoming list, for the landing page and weekly checklists ---------- */
function mountUpcoming(root,o){
  o.href=AMX.calHref(o.market);
  css();var evs=[];root.classList.add('amx',o.theme||'dark','amx-up');
  function draw(){
    var s=S[o.market],T=today(),E=add(T,7),box=root.querySelector('.amx-scroll'),y=box?box.scrollTop:0,h;
    if(!s||!s.ready)h='<p class="amx-muted">Loading…</p>';
    else if(s.err)h='<p class="amx-muted">'+esc(s.err)+'</p>';
    else{evs=feed(o.market).filter(function(e){return e.end>=T;});var w=evs.filter(function(e){return e.start<=E;}),l=evs.filter(function(e){return e.start>E;});
      h='<h5>Next 7 days</h5>'+(w.length?w.map(row).join(''):'<p class="amx-muted">Nothing in the next 7 days.</p>')+(l.length?'<h5>Later</h5>'+nextOnly(l).map(row).join(''):'');if(partial(o.market))h=hidNote+h;}
    root.innerHTML='<div class="amx-uphead"><h4>Upcoming events</h4><a href="'+esc(o.href)+'">Full calendar →</a></div><div class="amx-scroll" tabindex="0" role="region" aria-label="Upcoming events">'+h+'</div>';
    root.querySelector('.amx-scroll').scrollTop=y;
  }
  root.addEventListener('click',function(x){if(x.target.dataset.g==='all'){showAll(o.market);return;}var b=x.target.closest('[data-ev]');if(b)hit(b.dataset.ev,evs,false);});
  redraws.push(draw);sub(o.market,draw);sub('all',draw);draw();OL.resume();
}

/* ---------- owners' calendar: every market, toggled ---------- */
function mountOwners(root){
  css();needTasks();root.classList.add('amx','dark');var d=now(),edit=false,evs=[];only=null;
  function start(){
    root.innerHTML='<div class="amx-bar"><div data-nav></div><div class="amx-tools"><span data-ol></span>'+(AMX.admin()?'<button class="amx-btn" data-amxcol="'+(only?only[0]:'all')+'">Colors</button>':'')+'<button class="amx-btn" data-add>+ Add event</button><button class="amx-btn" data-edit></button></div></div><p class="amx-note" role="alert" hidden></p><div class="amx-own"><aside class="amx-side"><h4>Calendars</h4><div data-tog></div><h4>Next 7 days</h4><div class="amx-scroll" data-rail></div></aside><div data-cal></div></div>';
    var $=function(s){return root.querySelector(s);},pill=olPill($('[data-ol]'));
    var tg=$('[data-tog]');wireGroups(tg);
    BIG=true;var col=function(e){return e.market==='__mine'?'#8AA0B8':e.market==='__task'?ME:HEX.test(e.color||'')?e.color:strong(e)?colorOf(e.market,'amicus'):mcol(e.market);};
    function draw(){
      var live=CFG.markets.filter(function(m){return m.live;});
      evs=[];var every=[];live.forEach(function(m){var l=list(m.id);every=every.concat(l);if(on[m.id])evs=evs.concat(shown(l));});evs=withMine(evs,every,myTasks());if(on.__mine&&!(on.__only&&meOn()))evs=evs.concat(OL.mine());evs.sort(cmp);
      var er=live.map(function(m){return S[m.id]&&S[m.id].err;}).filter(Boolean)[0],n=$('.amx-note');n.hidden=!er;n.textContent=er||'';
      $('[data-nav]').innerHTML=nav(d);$('[data-edit]').hidden=!editable().length;$('[data-edit]').textContent=edit?'Done editing':'Editor mode';$('[data-edit]').classList.toggle('pri',edit);$('[data-add]').hidden=!edit;
      refill(tg,meHtml()+CFG.markets.map(function(m){return mkHtml(m);}).join('')
        +(jake()?'<label class="amx-tog" style="--c:#8AA0B8"><input type="checkbox" data-t="__mine"'+(on.__mine?' checked':'')+'><i></i><span>My Outlook</span><small>Only you</small></label>':''));
      $('[data-cal]').innerHTML=monthGrid(d.y,d.m,evs,col,edit)+(edit?'<p class="amx-hint">Click a day to add an event, click an event to change it, or drag it to another day.</p>':'');
      $('[data-rail]').innerHTML=week(evs);
      pill();
    }
    root.addEventListener('change',function(x){if(x.target.dataset.t!=='__mine')return;setOn('__mine',x.target.checked);
      if(on.__mine&&OL.st.state!=='on'&&OL.st.state!=='sync')toast('Connect Outlook first to see your own meetings.');OL.showMine(on.__mine).then(draw);draw();});
    var first=function(){var l=editable().filter(function(m){return on[m.id];}),x=l.filter(function(m){return m.id!=='all';})[0]||l[0];return x?x.id:(editable()[0]||{id:'all'}).id;};
    wireGrid($('[data-cal]'),function(){return {evs:evs,edit:edit,mk:first()};});
    $('[data-rail]').addEventListener('click',function(x){var b=x.target.closest('[data-ev]');if(b)hit(b.dataset.ev,evs,edit);});
    root.addEventListener('click',function(x){var b=x.target.closest('[data-go]');if(b){go(d,+b.dataset.go);draw();}else if(x.target.closest('[data-edit]')){edit=!edit;draw();}else if(x.target.closest('[data-add]'))newEvent(first(),today());});
    /* #calendar=lehigh makes sure that market is showing; #event=lehigh|abc also opens the event */
    var did='';function follow(){var h=location.hash,m=h.match(/^#calendar=([a-z]+)$/),q=h.match(/^#event=(.+)$/);if(h===did||(!m&&!q)){if(!m&&!q)did='';return;}
      var p=q?decodeURIComponent(q[1]).split('|'):[m[1]];if(!market(p[0])||(q&&!(S[p[0]]&&S[p[0]].ready)))return;did=h;if(on.__only)setOn('__only',false);if(!on[p[0]])setOn(p[0],true);
      if(q){var e=list(p[0]).filter(function(x){return x.id===p[1];})[0];if(!e){toast('That event isn’t on the calendar anymore.',true);return;}d.y=dt(e.start).getFullYear();d.m=dt(e.start).getMonth();setTimeout(function(){draw();openEvent(e,false);},0);}else setTimeout(draw,0);}
    window.addEventListener('hashchange',follow);redraws.push(follow);
    redraws.push(draw);OL.on(draw);CFG.markets.forEach(function(m){if(m.live)sub(m.id,function(){draw();follow();});});draw();follow();
    if(jake()){if(on.__mine)OL.showMine(true);OL.resume();}
  }
  start();
}

/* ---------- styles ---------- */
var cssDone=false;
function css(){if(cssDone)return;cssDone=true;var s=document.createElement('style');s.textContent=".amx{--bg:#fff;--fg:#201a14;--mut:#75695d;--line:#e6dfd6;--soft:#f7f3ed;--acc:#7a4a12;--on:#fff;font-family:'DM Sans',sans-serif;color:var(--fg);font-size:14px;line-height:1.45}\n.amx.dark{--bg:#171717;--fg:#f4f1ed;--mut:#a39c93;--line:#2e2c2a;--soft:#201f1e;--acc:#ffcc80;--on:#241600}\n.amx *,.amx-dlg *{box-sizing:border-box}.amx p,.amx h2,.amx h3,.amx h4,.amx h5{margin:0}.amx button,.amx-dlg button{font:inherit;color:inherit;cursor:pointer}\n.amx [hidden],.amx-dlg [hidden]{display:none!important}.amx :focus-visible,.amx-dlg :focus-visible{outline:2px solid #4a90d9;outline-offset:1px}\n.amx-muted{color:var(--mut)}.amx-load{padding:60px 0;text-align:center}\n.amx-bar{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center;margin-bottom:14px}.amx-tools{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.amx-nav{display:flex;align-items:center;gap:6px}.amx-nav h2{font:700 24px 'Playfair Display',serif;min-width:200px;text-align:center;white-space:nowrap}.amx-nav h2 span{opacity:.55}\n.amx-nav button[aria-label]{width:36px;height:36px;border:1px solid var(--line);border-radius:50%;background:var(--bg);font-size:20px;line-height:1}\n.amx-btn{display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:6px 14px;border:1px solid var(--line);border-radius:9px;background:var(--bg);color:var(--fg);font-weight:600!important;font-size:13px!important;text-decoration:none;white-space:nowrap}\n.amx .amx-btn.pri,.amx-dlg .amx-btn.pri{background:var(--acc);border-color:var(--acc);color:var(--on)}.amx-dlg .amx-btn.danger{color:#b3261e;border-color:#e4b9b5}\n.amx-pill{display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:6px 14px;border-radius:99px;border:1px solid var(--line);background:var(--bg);font-weight:600!important;font-size:13px!important}.amx-pill i{width:8px;height:8px;border-radius:50%;background:#9a9a9a}.amx-pill.on i{background:#3aa655}.amx-pill.sync i{background:#3d85c6}.amx-pill.signin i,.amx-pill.hold i{background:#e0a020}.amx-pill.error i{background:#d64545}\n.amx-note{background:#fdecea;color:#8c1d18;border-radius:10px;padding:10px 14px;margin-bottom:14px!important}\n.amx-top{display:grid;grid-template-columns:minmax(0,1fr) 280px;gap:20px;align-items:start}.amx-rail{position:sticky;top:16px}\n.amx-rail,.amx-side{background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:14px}\n.amx h4{font-size:13px;font-weight:700;margin:2px 4px 8px}.amx h5{font-size:12px;color:var(--mut);margin:14px 4px 6px}.amx-rail .amx-muted,.amx-side .amx-muted{padding:0 4px}\n.amx-grid{background:var(--bg);border:1px solid var(--line);border-radius:14px;overflow:hidden}\n.amx-dow,.amx-week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr))}.amx-dow span{padding:9px 0;text-align:center;font-size:12px;font-weight:600;color:var(--mut)}\n.amx-week{grid-template-rows:32px repeat(3,23px) 21px;border-top:1px solid var(--line);position:relative}\n.amx-day{grid-row:1/-1;border-left:1px solid var(--line);padding:4px}.amx-day:first-child{border-left:0}.amx-day.out{background:var(--soft)}.amx-day.out .amx-num{opacity:.45}\n.editing .amx-day{cursor:copy}.editing .amx-day:hover{background:var(--soft)}.amx-day.drop{box-shadow:inset 0 0 0 2px var(--acc)}\n.amx .amx-num{width:25px;height:25px;border:0;background:none;border-radius:50%;font-size:12px;font-weight:600;padding:0}.amx-day.today .amx-num{background:var(--acc);color:var(--on);opacity:1}\n.amx-dots{display:none}\n.amx .amx-ev{z-index:1;margin:1px 3px;padding:0 7px;height:21px;border:0;border-left:3px solid var(--c);border-radius:5px;background:color-mix(in srgb,var(--c) 20%,var(--bg));text-align:left;font-size:12px;font-weight:600;line-height:21px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.amx .amx-ev:hover{background:color-mix(in srgb,var(--c) 38%,var(--bg))}.amx .amx-ev.past{opacity:.72}.amx .amx-ev.cl{border-left:0;margin-left:0;border-radius:0 5px 5px 0}.amx .amx-ev.cr{margin-right:0;border-radius:5px 0 0 5px}.amx .amx-ev.cl.cr{border-radius:0}.amx .amx-ev.mine{background:none;box-shadow:inset 0 0 0 1px var(--c)}\n.amx-ev[draggable]{cursor:grab!important}.amx-dragging .amx-ev{pointer-events:none}\n.amx .amx-more{z-index:1;border:0;background:none;font-size:11px;font-weight:600;color:var(--mut);text-align:left;padding:0 8px}\n.amx-hint{color:var(--mut);font-size:13px;margin-top:10px!important}\n.amx-legend{display:flex;flex-wrap:wrap;gap:6px 18px;margin:12px 4px 0;font-size:12px;color:var(--mut)}.amx-legend i{display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:6px}\n.amx-row{display:flex;align-items:center;gap:11px;width:100%;padding:8px 6px;border:0;border-radius:9px;background:none;text-align:left}.amx-row:hover{background:var(--soft)}\n.amx-date{flex:0 0 42px;padding:4px 0;border-radius:8px;text-align:center;font-size:11px;background:color-mix(in srgb,var(--c) 20%,var(--bg))}.amx-date b{display:block;font-size:16px;line-height:1.1}\n.amx-row>span:nth-child(2){flex:1;min-width:0}.amx-row strong{display:block;font-size:13px;overflow-wrap:anywhere}.amx-row small{color:var(--mut);font-size:12px}.amx-row em{font-style:normal;font-size:11px;color:var(--mut);white-space:nowrap}\n.amx-coming{--k:1;margin-top:44px}.amx-coming>h2{font:700 26px 'Playfair Display',serif;margin-bottom:16px}\n.amx-big{display:flex;gap:22px;background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:22px;margin-bottom:14px;transform:scale(calc(.84 + .16*var(--k)));transform-origin:100% 0;opacity:calc(.25 + .75*var(--k))}\n.amx-bigdate{flex:0 0 84px;align-self:flex-start;padding:10px 0;border-radius:12px;text-align:center;background:color-mix(in srgb,var(--c) 20%,var(--bg))}.amx-bigdate b{display:block;font:700 34px/1.1 'Playfair Display',serif}.amx-bigdate small{font-size:13px}\n.amx-bigbody{flex:1;min-width:0}.amx-big h3{font:700 23px/1.25 'Playfair Display',serif;margin:3px 0 4px}.amx-big h3 button{border:0;background:none;padding:0;text-align:left;font:inherit}.amx-big h3 button:hover{text-decoration:underline}\n.amx-kick{font-size:12px;font-weight:600;color:var(--mut)}.amx-kick i{display:inline-block;width:9px;height:9px;border-radius:3px;background:var(--c);margin-right:7px}.amx-notes{white-space:pre-wrap;overflow-wrap:anywhere;margin-top:8px!important}\n.amx-info{margin-top:10px}.amx-info p{margin:0 0 4px!important}.amx-photo{display:block;margin-top:14px;font-size:12px;font-weight:600;color:var(--mut)}.amx-photo span{display:flex;gap:10px;align-items:center;margin-top:4px}.amx-dlg .amx-photo a,.amx-photo a{color:var(--acc);white-space:nowrap;font-weight:700}\n.amx input[type=url],.amx-dlg input:not([type=checkbox]),.amx-dlg select,.amx-dlg textarea{width:100%;min-height:38px;padding:8px 11px;border:1px solid var(--line);border-radius:9px;background:var(--bg);color:var(--fg);font:500 14px 'DM Sans',sans-serif}\n.amx-coming details{margin-top:24px}.amx-coming summary{cursor:pointer;font-weight:600;padding:10px 0;margin-bottom:8px}.amx-coming details .amx-big{padding:16px;transform:none;opacity:1}.amx-coming details h3{font-size:18px}\n.amx-empty{text-align:center;padding:36px 20px;background:var(--bg);border:1px dashed var(--line);border-radius:16px}.amx-empty p{margin-bottom:14px!important}\n.amx-own{display:grid;grid-template-columns:270px minmax(0,1fr);gap:20px;align-items:start}.amx-side h4:not(:first-child){margin-top:20px}\n.amx-tog{display:flex;align-items:center;gap:10px;padding:7px 4px;cursor:pointer}.amx-tog input{position:absolute;opacity:0}.amx-tog i{width:18px;height:18px;border-radius:5px;border:2px solid var(--c);display:grid;place-items:center;flex:none}.amx-tog input:checked+i{background:var(--c)}.amx-tog input:checked+i:after{content:'✓';font:700 12px/1 sans-serif;color:#111}.amx-tog input:focus-visible+i{outline:2px solid #4a90d9;outline-offset:2px}.amx-tog span{flex:1}.amx-tog small{color:var(--mut)}.amx-tog.soon{cursor:default}.amx-tog.soon span,.amx-tog.soon i{opacity:.45}\n.amx-mini{width:268px;padding:12px 14px;border-radius:14px;background:rgba(0,0,0,.28)!important;border:1px solid rgba(255,255,255,.14);font-size:12px}\n.amx-minihead{display:flex;align-items:center;gap:2px;margin-bottom:4px}.amx-minihead b{flex:1;font-size:13px}.amx-minihead button{width:28px;height:28px;border:0;background:none;font-size:18px;line-height:1}\n.amx-minigrid{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;color:inherit;text-decoration:none;border-radius:8px}.amx-minigrid:hover{background:rgba(255,255,255,.05)}.amx-minigrid em{font-style:normal;color:var(--mut);font-size:11px;padding:2px 0}.amx-minigrid span{position:relative;height:25px;line-height:20px}.amx-minigrid .out{opacity:.35}.amx-minigrid .today:before{content:'';position:absolute;left:50%;top:0;width:20px;height:20px;margin-left:-10px;border-radius:50%;box-shadow:0 0 0 1.5px var(--acc)}.amx-minigrid i{position:absolute;bottom:0;left:50%;width:5px;height:5px;margin-left:-2.5px;border-radius:50%}\n.amx-mininext{display:flex;justify-content:space-between;gap:8px;margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,.12);color:var(--acc);text-decoration:none}.amx-mininext span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.amx-dlg{--bg:#fff;--fg:#201a14;--mut:#75695d;--line:#ddd4c9;--soft:#f7f3ed;--acc:#7a4a12;--on:#fff;width:min(460px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;margin:auto;padding:22px;border:0;border-radius:16px;background:var(--bg);color:var(--fg);font:400 14px/1.45 'DM Sans',sans-serif;box-shadow:0 24px 70px rgba(0,0,0,.4)}\n.amx-dlg::backdrop{background:rgba(0,0,0,.5)}.amx-dlg h3{font:700 22px/1.25 'Playfair Display',serif;margin:0 0 10px}.amx-dlg p{margin:0 0 8px}.amx-dlg form>label,.amx-two label{display:block;font-size:12px;font-weight:600;color:var(--mut);margin-bottom:11px}.amx-dlg label>input:not([type=checkbox]),.amx-dlg label>select,.amx-dlg label>textarea{margin-top:4px}\n.amx-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}.amx-dlg .amx-check{display:flex!important;align-items:center;gap:8px;font-size:14px!important;color:var(--fg)!important}.amx-check input{width:18px;height:18px}\n.amx-actions{display:flex;gap:8px;justify-content:flex-end;margin-top:16px}.amx-actions.col{flex-direction:column}.amx-gap{flex:1}.amx-err{color:#b3261e;font-size:13px;min-height:1px}\n.amx-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99998;max-width:90vw;background:#201a14;color:#fff;padding:11px 18px;border-radius:10px;font:600 14px 'DM Sans',sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35)}.amx-toast.bad{background:#8c1d18}\n@media(max-width:820px){.amx-top,.amx-own{grid-template-columns:minmax(0,1fr)}.amx-rail{position:static}.amx-own [data-cal]{order:-1}}\n@media(max-width:600px){.amx-nav h2{min-width:0;font-size:20px;padding:0 4px}.amx-week{display:grid;grid-template-rows:54px}.amx-ev,.amx-more{display:none!important}.amx-day{text-align:center;padding:4px 0}.amx-dots{display:flex;justify-content:center;gap:3px;margin-top:3px}.amx-dots i{width:6px;height:6px;border-radius:50%}.amx .amx-num{width:32px;height:32px;font-size:14px}.amx-big{flex-direction:column;gap:12px;padding:16px}.amx-bigdate{flex:none;width:100%;display:flex;gap:8px;justify-content:center;align-items:baseline;padding:6px}.amx-bigdate b{font-size:22px}}\n.amx .amx-btn.danger{color:#b3261e;border-color:#e4b9b5}.amx-back{border:0;background:none;padding:4px 8px 8px 0;margin:-6px 0 2px;font-weight:600!important;color:var(--acc)!important}.amx-which span{display:block}\n.amx-toast button{margin-left:16px;border:0;background:none;color:#ffcc80;font:700 14px 'DM Sans',sans-serif;cursor:pointer;text-decoration:underline}.amx-toast{z-index:100000}\n.amx-scroll{max-height:430px;overflow-y:auto;overscroll-behavior:contain}\n.amx-up{display:flex;flex-direction:column;background:var(--bg);border:1px solid var(--line);border-radius:18px;padding:18px 14px 12px;min-height:0}.amx-uphead{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.amx-uphead h4{margin:0 6px 4px}.amx-uphead a{color:var(--acc);font-size:12px;font-weight:600;text-decoration:none;white-space:nowrap}.amx-up h5{margin:8px 6px 4px}.amx-up p{padding:0 6px}\n.amx-groups{display:flex;flex-wrap:wrap;gap:2px 20px;align-items:center;margin-bottom:12px}.amx-groups .amx-tog{padding:6px 0;font-weight:600;font-size:13px;gap:8px;position:relative}.amx-tog{position:relative}.amx .amx-all,.amx-hid button{border:0;background:none;padding:6px 4px;color:var(--acc);font-weight:600;font-size:13px;text-decoration:underline}.amx-hid{font-size:12px}.amx-hid button{padding:0!important;font-size:12px!important}\n.amx.light .amx-tog input:checked+i:after{color:#fff}\n.amx-mkrow{display:flex;align-items:center}.amx-mkrow .amx-tog{flex:1;min-width:0}.amx .amx-fold{width:32px;height:32px;flex:none;border:0;background:none;border-radius:8px;display:grid;place-items:center}.amx .amx-fold:hover{background:var(--soft)}.amx-fold:before{content:'';width:7px;height:7px;border-right:2px solid var(--mut);border-bottom:2px solid var(--mut);transform:rotate(-45deg);transition:transform .15s}.amx-fold[aria-expanded=true]:before{transform:translateY(-2px) rotate(45deg)}\n.amx-sub{margin:0 0 8px 12px;padding-left:14px;border-left:2px solid var(--line)}.amx-sub .amx-tog{padding:5px 0;font-size:13px}.amx-sub .amx-tog i{width:16px;height:16px}.amx-mk.off .amx-sub{opacity:.5}\n.amx-groups .amx-mk{display:flex;flex-wrap:wrap;align-items:center;flex-basis:100%;border-top:1px solid var(--line);padding-top:4px;margin-top:4px}.amx-groups .amx-mkrow .amx-tog{flex:none}.amx-groups .amx-sub{display:flex;flex-wrap:wrap;gap:2px 20px;margin:0 0 0 8px;align-items:center}\n@media(max-width:600px){.amx-groups .amx-sub{margin-left:8px}}\n.amx-split{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:18px}.amx-on{max-width:190px;padding:0 0 0 16px;border-left:1px solid var(--line);font-size:13px}.amx-on h5,.amx .amx-on h5{margin:0 0 5px;font-size:12px;font-weight:700;color:var(--mut)}.amx-on p,.amx-dlg .amx-on p{margin:0 0 5px}.amx-on small{display:block;font-size:12px;color:var(--mut)}\n.amx-staff{border:1px solid var(--line);border-radius:11px;padding:10px 12px 12px;margin:0 0 13px;min-width:0}.amx-staff legend{padding:0 5px;font-size:12px;font-weight:700;color:var(--mut)}.amx-shift{display:grid;grid-template-columns:52px 1fr auto 1fr 28px;gap:7px;align-items:center;margin-bottom:7px;font-size:13px}.amx-link{border:0;background:none;padding:4px 0 9px;color:var(--acc)!important;font-weight:600!important;font-size:13px!important}.amx-person{display:grid;grid-template-columns:minmax(0,1fr) 128px 28px;gap:7px;align-items:center;padding:8px 0;border-top:1px solid var(--line)}.amx-person>input,.amx-works{grid-column:1/-1}.amx-works{display:flex;gap:16px;font-size:13px}.amx-works label{display:flex;gap:6px;align-items:center}.amx-works input{width:17px;height:17px}.amx-shift button,.amx-person>button{border:0;background:none;font-size:19px!important;line-height:1;padding:4px;color:var(--mut)!important}.amx-staff a{display:inline-block;margin-top:7px;font-size:12px;font-weight:600;color:var(--acc)}\n@media(max-width:480px){.amx-split{grid-template-columns:minmax(0,1fr)}.amx-on{max-width:none;padding:10px 0 0;border-left:0;border-top:1px solid var(--line)}}\n.amx .amx-ev.me{background:#ffe100;color:#1c1800;border-left-width:5px}.amx .amx-ev.me:hover{background:#fff04d}.amx .amx-ev.me.done{background:#a5d6a7}.amx .amx-ev.me b{color:#1c1800}.amx-me{display:flex;align-items:center;gap:8px;border-bottom:1px solid var(--line);padding-bottom:4px;margin-bottom:4px}.amx-me .amx-tog{flex:1;font-weight:700}.amx-groups .amx-me{flex-basis:100%}.amx-groups .amx-me .amx-tog{flex:none}.amx.light .amx-me .amx-tog input:checked+i:after{color:#111}.amx.light .amx-me .amx-tog i{border-color:#c9a900}.amx-you{display:inline-block;margin:2px 0;padding:1px 7px;border-radius:5px;background:#ffe100;color:#1c1800;font-size:11px;font-weight:700}\n.amx .amx-ev.am{background:var(--c);color:var(--i);border-left:0;padding-left:9px}.amx .amx-ev.am b{color:var(--i)}.amx .amx-ev.am:hover{background:color-mix(in srgb,var(--c) 84%,var(--i))}.amx.light .amx-ev.am{box-shadow:inset 0 0 0 1px rgba(0,0,0,.3)}.amx.light .amx-tog i{border-color:color-mix(in srgb,var(--c) 72%,#000)}.amx .amx-tog[style*=\"--i\"] input:checked+i:after{color:var(--i)}.amx.light .amx-kick i,.amx-dlg .amx-kick i{box-shadow:0 0 0 1px rgba(0,0,0,.28)}.amx.light .amx-date,.amx.light .amx-bigdate{background:color-mix(in srgb,var(--c) 24%,#ece7de)}\n.amx-colors .amx-crow{display:flex!important;align-items:center;gap:12px;margin:0 0 9px!important}.amx-colors .amx-crow input,.amx-own1 input[type=color]{width:52px;height:36px;padding:3px;margin:0;flex:none;border-radius:8px;cursor:pointer}.amx-colors .amx-crow span{flex:1;font-size:14px}.amx-colors .amx-crow em{font-style:normal;font-size:12px;font-weight:600;padding:4px 10px;border-radius:6px;border:1px solid rgba(128,128,128,.45)}.amx-own1{display:flex;align-items:center;gap:12px;margin-bottom:13px}.amx-own1 label{margin:0!important;flex:1}\n.amx .amx-on h6,.amx-dlg .amx-on h6{margin:9px 0 2px;font-size:12px;font-weight:700;color:var(--acc)}.amx-rep label{margin:0}.amx-rep [data-rdays]{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.amx-rep [data-rdays] input{position:absolute;opacity:0;width:1px!important;min-height:0!important}.amx-rep [data-rdays] span{display:block;padding:7px 10px;border:1px solid var(--line);border-radius:8px;font-size:13px;font-weight:600;cursor:pointer}.amx-rep [data-rdays] input:checked+span{background:var(--acc);border-color:var(--acc);color:var(--on)}.amx-rep [data-rdays] input:focus-visible+span{outline:2px solid #4a90d9;outline-offset:1px}.amx-dlg .amx-rep [data-runtil]{display:block;margin-top:12px;font-size:12px;font-weight:600;color:var(--mut)}.amx-rep [data-runtil] input{margin-top:4px}.amx-rep p{margin:9px 0 0!important;font-size:13px}.amx-scope{display:grid;gap:8px;margin:14px 0}.amx-scope .amx-btn{min-height:44px}\n";document.head.appendChild(s);}
/* nothing is drawn until someone is signed in and allowed to see this market */
function guard(f){return function(root,o){if(AMX.me&&(!o||!o.market||AMX.sees(o.market)))f(root,o);};}
return {mountMarket:guard(mountMarket),mountMini:guard(mountMini),mountUpcoming:guard(mountUpcoming),mountOwners:guard(mountOwners)};
})();
