(() => {
  const KEY = 'farmcast-site-language';
  const words = {
    lg: {
      'Journey':'Olugendo','Crop Journey & Calendar':'Olugendo lw’Ekirime ne Kalenda','Install app':'Teeka app ku ssimu','My Crop Journey & Farm Calendar':'Olugendo lw’Ekirime ne Kalenda y’ennimiro',
      'App':'App','Account':'Akawunti','Weather':'Obudde','Join':'Weegatte','Advice':'Amagezi','Report':'Lipoota','Alerts':'Obubaka','Help':'Obuyambi',
      'Your farming workspace':'Ekifo kyo eky’okulimiramu','Welcome to FARMCAST EA':'Tukwanirizza mu FARMCAST EA',
      'Sign in or create a free account to access local weather, farming guidance and your farm records.':'Yingira oba okole akawunti ey’obwereere okufuna obubaka bw’obudde obw’omu kitundu, obulagirizi bw’okulima n’ebiwandiiko by’ennimiro yo.',
      'Checking your secure sign-in…':'Tukakasa okuyingira kwo mu ngeri ey’obukuumi…','Your existing FARMCAST EA account will continue to work.':'Akawunti yo eya FARMCAST EA gy’okozesa kati ejja kusigala ng’ekola.',
      'Regional platform · Regional access':'Pulatifoomu y’ekitundu · Okutuuka mu bitundu','Make every growing season':'Fuula buli sizoni y’okulima','more informed.':'okusalawo nga weeyambisa amawulire.',
      'Local weather intelligence, practical crop guidance and farmer field observations — designed to grow across East Africa, starting with verified local conditions.':'Amagezi ku mbeera y’obudde mu kitundu, obulagirizi obukozeseka ku birime n’ebyo abalimi bye balaba mu nnimiro — bitegekeddwa okukula mu Buvanjuba bwa Afrika, nga tusookera ku mbeera ezikakasiddwa.',
      '12 countries listed':'Amawanga 12 galagiddwa','Choose your farming location':'Londa ekifo ky’olimamu','Select a country and enter the nearest town or coordinates for a local forecast.':'Londa eggwanga oyingize erinnya ly’ekibuga ekiriraanye oba GPS okufuna okulagula kw’obudde mu kitundu.',
      'Country':'Eggwanga','Town / district / county':'Ekibuga / Disitulikiti / County','Latitude':'Latitude','Longitude':'Longitude','Find place':'Noonya ekifo','Get local weather':'Funa obubaka bw’obudde','Use my location':'Kozesa ekifo kyendi','Choose a location to load live weather.':'Londa ekifo okufuna obubaka bw’obudde obupya.',
      'Live weather':'Obudde obuliwo kati','Regional outlook':'Okulaba embeera y’ekitundu','Select a location to retrieve current conditions.':'Londa ekifo okulaba embeera eriwo kati.',
      'Weather not loaded':'Obubaka bw’obudde tebunnaba kufunibwa','Rain now —':'Enkuba kati —','Rain chance —':'Emikisa gy’enkuba —','Wind —':'Empewo —','Humidity —':'Obunnyogovu —',
      'Forecast information is provided through FARMCAST EA.':'Amawulire ag’okulagula obudde gaweebwa okuyita mu FARMCAST EA.',
      'Countries listed for regional selection':'Amawanga agali ku lukalala lw’okulonda ekitundu','Selected country':'Eggwanga erirondeddwa','Ready':'Wetegefu','Weather data status':'Embeera y’amawulire g’obudde',
      'Plan ahead':'Teekateeka mu maaso','7-day weather forecast':'Okulagula kw’obudde okw’ennaku 7','Choose a farming location and load the weather to see the weekly forecast.':'Londa ekifo ky’ennimiro yo ofune okulagula kw’obudde okw’ensonga z’ennaku ez’omwezi.',
      'Turn forecasts into field decisions':'Kozesa okulagula mu kusalawo mu nnimiro','Weekly farming outlook':'Okulaba enteekateeka y’okulima eya wiiki','Practical weather-based planning prompts for the coming week. These are general decision aids, not crop-specific prescriptions.':'Ebirowoozo eby’okuteekateeka emirimu nga weeyambisa obudde bwa wiiki ejja. Bino biyamba mu kusalawo okutwalira awamu, si biragiro bya kirime kimu.',
      'Load a local forecast to receive weather-based planning guidance.':'Funa okulagula kw’obudde mu kitundu ofune obulagirizi bw’enteekateeka.',
      'Always confirm soil moisture, crop stage, local observations and product-label instructions before acting. Forecasts are uncertain and may change.':'Bulijjo kebera obunnyogovu bw’ettaka, omutendera gw’ekirime, ebyo ebirabiddwa mu kitundu n’ebiragiro ebiri ku kipande ky’ekintu nga tonnaba kukola. Okulagula kuyinza okukyuka.',
      'Secure farmer workspace':'Ekifo ky’omulimi ekikuumibwa','Your FARMCAST EA account':'Akawunti yo eya FARMCAST EA',
      'Create a free account to keep your farm information and field records together. Your records are protected by account-based access controls.':'Kola akawunti ey’obwereere okutereka awamu ebikwata ku nnimiro yo n’ebiwandiiko by’ennimiro. Ebiwandiiko byo bikuumibwa n’obukuumi bwa akawunti.',
      'Create a farmer account':'Kola akawunti y’omulimi','Full name':'Erinnya lyonna','Email address':'Endagiriro ya email','Password':'Ekigambo ky’okuyingira','Security verification':'Okukakasa obukuumi','Create account':'Kola akawunti',
      'A verification email may be required before your first sign-in.':'Oyinza okwetaaga okukakasa email yo nga tonayingira omulundi ogusooka.',
      'Already have an account?':'Olina dda akawunti?','Sign in':'Yingira','Forgot password?':'Werabidde ekigambo ky’okuyingira?','Resend verification email':'Weereza nate email ey’okukakasa','Use the email and password you registered with.':'Kozesa email n’ekigambo ky’okuyingira bye wawandiisizza.',
      'Welcome':'Tukwanirizza','Sign out':'Fuluma','Set a new password':'Teekawo ekigambo ekipya eky’okuyingira','New password':'Ekigambo ekipya eky’okuyingira','Update password':'Kyusa ekigambo ky’okuyingira',
      'My farms':'Ennimiro zange','Crop records':'Ebiwandiiko by’ebirime','Field observations':'Ebyo ebirabiddwa mu nnimiro','Add your farm':'Yongera ennimiro yo','Farm name':'Erinnya ly’ennimiro','Farm size (hectares, optional)':'Obunene bw’ennimiro (hectares, si kya buwaze)',
      'Main crop':'Ekirime ekikulu','Crop variety (optional)':'Ekika ky’ekirime (si kya buwaze)','Main crop planting date (optional)':'Olunaku lw’okusimba ekirime ekikulu (si kya buwaze)','Save farm':'Tereka ennimiro',
      'Record a field observation':'Wandiika ekyo ky’olabye mu nnimiro','Farm':'Ennimiro','Add a farm first':'Sooka oyongereko ennimiro','Crop':'Ekirime','Observation type':'Ekika ky’ekyo ekyalabiddwa','General field note':'Ekiwandiiko eky’ennimiro okutwalira awamu','Pest concern':'Obuzibu bw’obuwuka','Disease symptoms':'Obubonero bw’endwadde','Weather impact':'Enkyukakyuka ezireeteddwa obudde','Soil / water condition':'Embeera y’ettaka / amazzi','Crop growth':'Okukula kw’ekirime','Severity':'Obuzibu obuliwo','Not sure':'Simanyi bulungi','Low':'Wansi','Moderate':'Wakati','High':'Waggulu','What did you observe?':'Kiki ky’olabye?','Save observation':'Tereka kye walabye',
      'From planting to harvest':'Okuva ku kusimba okutuuka ku makungula','My Crop Journey':'Olugendo lw’Ebirime Byange','Maize':'Kasooli','Beans':'Ebijanjaalo','Groundnuts':'Entangawuuzi','Cassava':'Muwogo','Sweet potatoes':'Lumonde','Rice':'Omuceri','Sorghum':'Obuwunga','Soybeans':'Soya','Finger millet':'Obulo','Sunflower':'Enjuba','Banana':'Matooke','Tomatoes':'Ennyaanya','Cabbage':'Kabichi','Onions':'Obutungulu','Tobacco':'Taaba','Coffee':'Kawa','Cocoa':'Kakawo','Variety (optional)':'Ekika (si kya buwaze)',
      'You can still track your crop if you do not know its variety.':'Osobola okulondoola ekirime kyo ne bw’oba tomanyi kika kyakyo.','Planting date *':'Olunaku lw’okusimba *','For nursery-raised crops, enter the date seedlings were transplanted into the field.':'Ku birime ebyasimbibwa mu katanda, yingiza olunaku lwe byasimbibwa mu nnimiro.','Add crop journey':'Yongera olugendo lw’ekirime','Your crop journeys will appear here after you add a crop and its planting date.':'Olugendo lw’ebirime byo lujja kulabika wano ng’omaze okwongerako ekirime n’olunaku lw’okusimba.',
      'Plan and follow farm activities':'Teekateeka era londoola emirimu gy’ennimiro','My Farm Calendar':'Kalenda y’Ennimiro Yange','Suggested check-ins are estimated reminders. Adjust them to your field conditions.':'Okukebera okuteeseddwa kujja nga okujjukiza okubaliriddwa. Kutereeze okusinziira ku mbeera y’ennimiro yo.',
      'Choose a farm':'Londa ennimiro','Crop (optional)':'Ekirime (si kya buwaze)','General farm reminder':'Okujjukiza okw’ennimiro okutwalira awamu','Activity *':'Omulimu *','Date *':'Olunaku *','Notes (optional)':'Eby’okwongerako (si kya buwaze)','Add reminder':'Yongera okujjukiza','Showing activities for all crops':'Olaga emirimu gy’ebirime byonna','Show all crops':'Laga ebirime byonna','Today':'Leero','Your farm activities will appear here.':'Emirimu gy’ennimiro yo gijja kulabika wano.',
      'My farms and crops':'Ennimiro zange n’ebirime','Loading your farms…':'Tufunayo ennimiro zo…','My recent field observations':'Ebyo bye walabye mu nnimiro ebipya','Loading your observations…':'Tufunayo ebyo bye walabye…',
      'Account creation is free. Never share your password or verification links. FARMCAST EA will not ask you to send your password to an administrator.':'Okukola akawunti kwa bwereere. Towa muntu yenna kigambo kyo eky’okuyingira oba enkolagana z’okukakasa. FARMCAST EA tejja kukusaba kusindika kigambo kyo eky’okuyingira eri omuddukanya.',
      'Join the FARMCAST EA community':'Weegatte ku kitundu kya FARMCAST EA','Farmer registration':'Okuwandiisa omulimi','Join the FARMCAST EA farmer network. Registration is free. Telegram alerts are available separately through an explicit opt-in.':'Weegatte ku mukago gw’abalimi ogwa FARMCAST EA. Okuwandiisa kwa bwereere. Obubaka bwa Telegram buweebwa nga omaze okukkiriza.',
      'Full name or preferred name *':'Erinnya lyonna oba erinnya ly’oyagala *','Phone number *':'Namba ya ssimu *','District / sub-county / village *':'Disitulikiti / Sub-county / ekyalo *','Main crop *':'Ekirime ekikulu *','Choose crop':'Londa ekirime','Other':'Ekirala','Preferred language *':'Olulimi lw’oyagala *','English':'Lungereza','Luganda':'Luganda','Kiswahili':'Kiswahili','Country *':'Eggwanga *',
      'I agree that FARMCAST EA may store and use these details to administer my registration and improve farmer services. I can request correction or deletion.':'Nzikiriza FARMCAST EA okutereka n’okukozesa ebikwata ku nze okuddukanya okuwandiisa kwange n’okulongoosa obuweereza eri abalimi. Nsobola okusaba okutereeza oba okusangula.',
      'Register as a farmer':'Wandiisa ng’omulimi','Your details are not submitted until you press Register.':'Ebikwata ku ggwe tebinnaba kuweerezebwa okutuusa lw’onyiga Wandiisa.','Registration received':'Okuwandiisa kufuniddwa',
      'Only submit your own details or details you are authorized to provide. Telegram alerts require a separate opt-in through the Telegram bot.':'Weereza ebikwata ku ggwe byokka oba ebyo by’olina olukusa okuwaayo. Obubaka bwa Telegram bwetaaga okukkiriza okw’enjawulo okuyita mu bot.',
      'Optional farmer alerts':'Obubaka obw’okwesalirawo eri abalimi','Get FARMCAST EA alerts on Telegram':'Funa obubaka bwa FARMCAST EA ku Telegram',
      'Already registered with FARMCAST EA? You do not need to register again. Join our Telegram bot separately to receive weather alerts and practical farming updates.':'Wewandiisizza dda ne FARMCAST EA? Tolina kuddamu kuwandiisa. Weegatte ku bot yaffe eya Telegram okwawukana ofune obubaka bw’obudde n’amawulire ag’omugaso ag’okulima.',
      'How to subscribe':'Engeri y’okwegatta','Open FARMCAST EA on Telegram':'Ggulawo FARMCAST EA ku Telegram',
      'AI-assisted field brief':'Lipoota y’ennimiro eyambibwako AI','Weather-aware farming guidance':'Obulagirizi bw’okulima obulowooza ku mbeera y’obudde',
      'FARMCAST AI interprets the selected forecast alongside your crop and growth-stage context to prepare practical next steps.':'FARMCAST AI etaputa okulagula kw’obudde okulondeddwa n’ekirime kyo n’omutendera gw’okukula okukutegekera emitendera egiddako egikozeseka.',
      'AI + climate data':'AI + amawulire g’obudde','Load local weather to generate a crop-aware field brief.':'Funa obubaka bw’obudde mu kitundu okuteekawo lipoota y’ennimiro etunuulira ekirime.',
      'Your field brief updates with your selected crop, growth stage and available weather.':'Lipoota y’ennimiro yo ejja kutereezebwa okusinziira ku kirime ky’olondedde, omutendera gw’okukula n’obudde obuliwo.',
      'FARMCAST EA · Your farming companion':'FARMCAST EA · Omuyambi wo mu kulima','Let’s talk about your farm':'Ka twogere ku nnimiro yo','Let\'s talk about your farm':'Ka twogere ku nnimiro yo',
      'Ask naturally, just as you would ask an agricultural adviser. FARMCAST AI can ask follow-up questions and use the crop, growth stage, location and available forecast you select.':'Buuza mu ngeri eya bulijjo nga bw’obuuza omukugu mu by’obulimi. FARMCAST AI esobola okubuuza ebibuuzo ebirala era n’ekozesa ekirime, omutendera gw’okukula, ekifo n’okulagula kw’obudde by’olondedde.',
      '＋ New conversation':'＋ Suula empuliziganya empya','Main crop (context hint)':'Ekirime ekikulu (okulambika)','Vegetables':'Enva endiirwa','Other / not sure':'Ekirala / simanyi bulungi','Growth stage':'Omutendera gw’okukula','Not sure / not specified':'Simanyi / tekyategeezeddwa','Planting / establishment':'Okusimba / okutandika okukula','Leaf and stem growth':'Okukula kw’amababi n’ekikolo','Flowering / fruiting':'Okulaba ebimuli / ebibala','Harvest / storage':'Amakungula / okutereka','Response language':'Olulimi lw’okuddamu',
      'You can ask about several crops together, including intercropping. The crops you mention in your message take priority over this optional context setting.':'Osobola okubuuza ku birime ebingi awamu, omuli n’okusimba ebirime eby’enjawulo mu nnimiro emu. Ebirime by’oyogera mu bubaka bwo bye bijja okusooka ku nteekateeka eno ey’okwesalirawo.',
      'Recent conversations':'Empuliziganya ezisembyeyo','Sign in to save conversations to your farmer profile. Saved chats stay available when you return on another device.':'Yingira okutereka empuliziganya mu pulofayiro yo ey’omulimi. Empuliziganya eziterekeddwa zijja kusigala nga ziriwo ne bw’okozesa ekyuma ekirala.',
      '📷 Take photo':'📷 Kwata ekifaananyi','🖼 Choose photo':'🖼 Londa ekifaananyi','🎙 Speak':'🎙 Yogera','Photo ready to send':'Ekifaananyi kitegefu okuweerezebwa','Remove':'Gyawo','Write your farming question':'Wandiika ekibuuzo kyo eky’okulima','Send ↑':'Weereza ↑',
      'AI-generated guidance can be incomplete. Confirm important decisions with a qualified agricultural extension officer.':'Obulagirizi obukolebwa AI buyinza obutaba bujjuvu. Kakasiza eby’okusalawo ebikulu n’omukugu mu by’obulimi.',
      'FARMCAST Field Pulse':'FARMCAST Field Pulse','Turn today’s forecast into a farm check':'Kozesa okulagula kw’olwa leero okukebera ennimiro','Turn today\'s forecast into a farm check':'Kozesa okulagula kw’olwa leero okukebera ennimiro',
      'A practical, crop-and-stage checklist using today’s local weather. This is decision support, not a diagnosis or pesticide prescription.':'Olukalala olw’okukebera ekirime n’omutendera nga weeyambisa obudde obuliwo leero mu kitundu. Luyamba mu kusalawo, si kwekenneenya ndwadde oba kulagira ddagala ly’obuwuka.',
      'Your crop':'Ekirime kyo','Banana / Matooke':'Matooke','Current growth stage':'Omutendera gw’okukula oguliwo kati','Start with a field check':'Tandika n’okukebera ennimiro',
      'Choose your crop and growth stage after the local forecast loads.':'Londa ekirime kyo n’omutendera gw’okukula ng’okulagula kw’obudde mu kitundu kumaze okufunibwa.',
      'Weather-aware prompts update when the forecast changes.':'Obubaka obulowooza ku mbeera y’obudde butereezebwa okulagula bwe kukyuka.',
      'Farmer field observation':'Ebyo omulimi by’alabye mu nnimiro','Submit a field observation to FARMCAST EA for secure central storage. Do not include names, phone numbers or other personal details in the description.':'Weereza ekyo ky’olabye mu nnimiro eri FARMCAST EA kiterekebwe mu kifo ekikuumibwa. Teeka mannya, namba za ssimu oba ebikwata ku muntu mu kunnyonnyola.',
      'Crop health':'Obulamu bw’ekirime','Pest observed':'Obuwuka obulabiddwa','Rainfall / flooding':'Enkuba / amataba','Drought / water stress':'Ekirala / obutaba na mazzi','Soil condition':'Embeera y’ettaka','Harvest update':'Amawulire g’amakungula','Unspecified':'Tekyategeezeddwa',
      'Rainfall observed':'Enkuba erabiddwa','No Rain':'Tewali nkuba','Light Drizzle':'Enkuba entono','Moderate Rain':'Enkuba eya wakati','Heavy Downpour':'Enkuba ey’amaanyi','Flooding':'Amataba','Not observed':'Tekirabiddwa',
      'I agree that this field observation may be stored and used by FARMCAST EA to improve climate and agricultural services. Do not include personal details.':'Nzikiriza ekyalabiddwa mu nnimiro kino okuterekebwa n’okukozesebwa FARMCAST EA okulongoosa obuweereza bw’obudde n’obulimi. Teekaamu ebikwata ku muntu.',
      'Submit field observation':'Weereza ebyo by’olabye mu nnimiro','Export my session notes':'Fulumya ebiwandiiko by’olutuula lwange','No field observation has been submitted in this session.':'Tewali kyekirabiddwa mu nnimiro kiweereddwa mu lutuula luno.',
      'Date':'Olunaku','Location':'Ekifo','Observation':'Ekyalabiddwa','No observations submitted in this session.':'Tewali bye walabye biweereddwa mu lutuula luno.',
      'Regional coverage':'Okubuna kw’ekitundu','FARMCAST EA is currently available in Uganda, with regional coverage information for other East African countries. Local services and partnerships may vary by country.':'FARMCAST EA kati ekola mu Uganda, era erina amawulire ag’okubuna mu mawanga amalala ag’omu Buvanjuba bwa Afrika. Obuweereza n’enkolagana mu bitundu biyinza okwawukana okusinziira ku nsi.',
      'FARMCAST EA · Regional climate intelligence · Submitted observations are stored securely; session notes remain on this device for the current visit.':'FARMCAST EA · Amagezi g’obudde mu kitundu · Ebyo ebiweereddwa biterekebwa mu bukuumi; ebiwandiiko by’olutuula bisigala ku kyuma kino mu kiseera kino.',
      'Season’s greetings from':'Obubaka obw’ennaku enkulu buva eri','Season\'s greetings from':'Obubaka obw’ennaku enkulu buva eri','Merry Christmas':'Ssekukkulu ennungi','& HAPPY NEW YEAR 2027':'& OMWEAKA OMUPYA 2027 GUBA MULUNGI','Continue to FARMCAST EA':'Weyongere mu FARMCAST EA',
      'Choose a topic':'Londa ensonga','Account and sign-in':'Akawunti n’okuyingira','Weather and forecasts':'Obudde n’okulagula','Farm records and observations':'Ebiwandiiko by’ennimiro n’ebyo ebirabiddwa','Technical problem':'Ekizibu kya tekinologiya','Feedback or suggestion':'Endowooza oba okuteesa','Other enquiry':'Okubuuza okulala','How can we assist?':'Tuyinza tutya okukuyamba?','Send message':'Weereza obubaka','How can we help?':'Tuyinza tutya okuyamba?','Support · FARMCAST EA':'Obuyambi · FARMCAST EA','Back to platform':'Ddayo ku pulatifoomu','Full name':'Erinnya lyonna','Your full name':'Erinnya lyo lyonna','Subject':'Ensonga','Describe how we can help…':'Nnyonnyola engeri gye tuyinza okukuyambamu…',
      'Website language':'Olulimi lw’ekibanja','Latitude (optional)':'Latitude (si kya buwaze)','Longitude (optional)':'Longitude (si kya buwaze)','Farm *':'Ennimiro *','Crop *':'Ekirime *',
      '🌽 Why are my maize leaves turning yellow?':'🌽 Lwaki ebikoola bya kasooli bifuuka bya kyenvu?','🌱 When should I plant beans?':'🌱 Ndisimba ddi ebijanjaalo?','🌦 What should I do if there is no rainfall?':'🌦 Nkole ki singa enkuba tetonnya?','🌿 How can I improve soil fertility?':'🌿 Nsobola ntya okwongera obugimu bw’ettaka?',
      "A practical, crop-and-stage checklist using today's local weather. This is decision support, not a diagnosis or pesticide prescription.":'Olukalala olw’okukebera ekirime n’omutendera nga weeyambisa obudde obuliwo leero mu kitundu. Luyamba mu kusalawo, si kwekenneenya ndwadde oba kulagira ddagala ly’obuwuka.'
    },
    sw: {
      'Journey':'Safari','Crop Journey & Calendar':'Safari ya Mazao na Kalenda','Install app':'Sakinisha programu','My Crop Journey & Farm Calendar':'Safari ya Mazao na Kalenda ya Shamba',
      'App':'Programu','Account':'Akaunti','Weather':'Hali ya hewa','Join':'Jiunge','Advice':'Ushauri','Report':'Ripoti','Alerts':'Arifa','Help':'Msaada',
      'Your farming workspace':'Eneo lako la kilimo','Welcome to FARMCAST EA':'Karibu FARMCAST EA',
      'Sign in or create a free account to access local weather, farming guidance and your farm records.':'Ingia au fungua akaunti ya bure ili kupata taarifa za hali ya hewa ya eneo lako, mwongozo wa kilimo na kumbukumbu za shamba lako.',
      'Checking your secure sign-in…':'Inathibitisha kuingia kwako kwa usalama…','Your existing FARMCAST EA account will continue to work.':'Akaunti yako ya sasa ya FARMCAST EA itaendelea kufanya kazi.',
      'Regional platform · Regional access':'Jukwaa la kikanda · Ufikiaji wa kikanda','Make every growing season':'Fanya kila msimu wa kilimo','more informed.':'uwe na maamuzi bora.',
      'Local weather intelligence, practical crop guidance and farmer field observations — designed to grow across East Africa, starting with verified local conditions.':'Taarifa za hali ya hewa ya eneo husika, mwongozo wa vitendo wa mazao na uchunguzi wa wakulima mashambani — umeundwa kupanuka Afrika Mashariki, kuanzia na hali za eneo zilizothibitishwa.',
      '12 countries listed':'Nchi 12 zimeorodheshwa','Choose your farming location':'Chagua eneo lako la kilimo','Select a country and enter the nearest town or coordinates for a local forecast.':'Chagua nchi na uweke mji wa karibu au viwianishi ili kupata utabiri wa eneo lako.',
      'Country':'Nchi','Town / district / county':'Mji / wilaya / kaunti','Latitude':'Latitudo','Longitude':'Longitudo','Find place':'Tafuta eneo','Get local weather':'Pata hali ya hewa ya eneo','Use my location':'Tumia eneo langu','Choose a location to load live weather.':'Chagua eneo ili kupata taarifa za sasa za hali ya hewa.',
      'Live weather':'Hali ya hewa ya sasa','Regional outlook':'Mtazamo wa kikanda','Select a location to retrieve current conditions.':'Chagua eneo ili kupata hali ya sasa.',
      'Weather not loaded':'Hali ya hewa haijapakiwa','Rain now —':'Mvua sasa —','Rain chance —':'Uwezekano wa mvua —','Wind —':'Upepo —','Humidity —':'Unyevunyevu —',
      'Forecast information is provided through FARMCAST EA.':'Taarifa za utabiri zinatolewa kupitia FARMCAST EA.',
      'Countries listed for regional selection':'Nchi zilizoorodheshwa kwa uchaguzi wa kikanda','Selected country':'Nchi iliyochaguliwa','Ready':'Tayari','Weather data status':'Hali ya data ya hali ya hewa',
      'Plan ahead':'Panga mapema','7-day weather forecast':'Utabiri wa hali ya hewa wa siku 7','Choose a farming location and load the weather to see the weekly forecast.':'Chagua eneo la kilimo na upakie taarifa za hali ya hewa kuona utabiri wa wiki.',
      'Turn forecasts into field decisions':'Tumia utabiri kufanya maamuzi shambani','Weekly farming outlook':'Mtazamo wa kilimo wa wiki','Practical weather-based planning prompts for the coming week. These are general decision aids, not crop-specific prescriptions.':'Mapendekezo ya vitendo ya kupanga kazi kwa kutumia hali ya hewa ya wiki ijayo. Haya ni msaada wa jumla wa kufanya maamuzi, si maagizo maalum ya zao.',
      'Load a local forecast to receive weather-based planning guidance.':'Pakia utabiri wa eneo lako ili kupata mwongozo wa kupanga kulingana na hali ya hewa.',
      'Always confirm soil moisture, crop stage, local observations and product-label instructions before acting. Forecasts are uncertain and may change.':'Daima hakikisha unyevu wa udongo, hatua ya ukuaji wa zao, uchunguzi wa eneo lako na maelekezo ya lebo ya bidhaa kabla ya kuchukua hatua. Utabiri unaweza kubadilika.',
      'Secure farmer workspace':'Eneo salama la mkulima','Your FARMCAST EA account':'Akaunti yako ya FARMCAST EA',
      'Create a free account to keep your farm information and field records together. Your records are protected by account-based access controls.':'Fungua akaunti ya bure ili kuhifadhi pamoja taarifa za shamba na kumbukumbu za shambani. Kumbukumbu zako zinalindwa kwa udhibiti wa ufikiaji wa akaunti.',
      'Create a farmer account':'Fungua akaunti ya mkulima','Full name':'Jina kamili','Email address':'Anwani ya barua pepe','Password':'Nenosiri','Security verification':'Uthibitishaji wa usalama','Create account':'Fungua akaunti',
      'A verification email may be required before your first sign-in.':'Huenda ukahitaji kuthibitisha barua pepe kabla ya kuingia kwa mara ya kwanza.',
      'Already have an account?':'Tayari una akaunti?','Sign in':'Ingia','Forgot password?':'Umesahau nenosiri?','Resend verification email':'Tuma tena barua pepe ya uthibitishaji','Use the email and password you registered with.':'Tumia barua pepe na nenosiri ulilosajili.',
      'Welcome':'Karibu','Sign out':'Toka','Set a new password':'Weka nenosiri jipya','New password':'Nenosiri jipya','Update password':'Sasisha nenosiri',
      'My farms':'Mashamba yangu','Crop records':'Kumbukumbu za mazao','Field observations':'Uchunguzi wa shambani','Add your farm':'Ongeza shamba lako','Farm name':'Jina la shamba','Farm size (hectares, optional)':'Ukubwa wa shamba (hekta, si lazima)',
      'Main crop':'Zao kuu','Crop variety (optional)':'Aina ya zao (si lazima)','Main crop planting date (optional)':'Tarehe ya kupanda zao kuu (si lazima)','Save farm':'Hifadhi shamba',
      'Record a field observation':'Rekodi uchunguzi wa shambani','Farm':'Shamba','Add a farm first':'Ongeza shamba kwanza','Crop':'Zao','Observation type':'Aina ya uchunguzi','General field note':'Dokezo la jumla la shambani','Pest concern':'Wasiwasi wa wadudu','Disease symptoms':'Dalili za magonjwa','Weather impact':'Athari za hali ya hewa','Soil / water condition':'Hali ya udongo / maji','Crop growth':'Ukuaji wa zao','Severity':'Ukali','Not sure':'Sina uhakika','Low':'Chini','Moderate':'Wastani','High':'Juu','What did you observe?':'Umeona nini?','Save observation':'Hifadhi uchunguzi',
      'From planting to harvest':'Kuanzia kupanda hadi kuvuna','My Crop Journey':'Safari ya Mazao Yangu','Maize':'Mahindi','Beans':'Maharagwe','Groundnuts':'Karanga','Cassava':'Muhogo','Sweet potatoes':'Viazi vitamu','Rice':'Mpunga','Sorghum':'Mtama','Soybeans':'Soya','Finger millet':'Uwele','Sunflower':'Alizeti','Banana':'Ndizi','Tomatoes':'Nyanya','Cabbage':'Kabichi','Onions':'Vitunguu','Tobacco':'Tumbaku','Coffee':'Kahawa','Cocoa':'Kakao','Variety (optional)':'Aina (si lazima)',
      'You can still track your crop if you do not know its variety.':'Bado unaweza kufuatilia zao lako hata kama hujui aina yake.','Planting date *':'Tarehe ya kupanda *','For nursery-raised crops, enter the date seedlings were transplanted into the field.':'Kwa mazao yaliyooteshwa kitaluni, weka tarehe miche ilipopandikizwa shambani.','Add crop journey':'Ongeza safari ya zao','Your crop journeys will appear here after you add a crop and its planting date.':'Safari za mazao yako zitaonekana hapa baada ya kuongeza zao na tarehe yake ya kupanda.',
      'Plan and follow farm activities':'Panga na fuatilia shughuli za shamba','My Farm Calendar':'Kalenda ya Shamba Langu','Suggested check-ins are estimated reminders. Adjust them to your field conditions.':'Ukaguzi unaopendekezwa ni vikumbusho vya makadirio. Virekebishe kulingana na hali ya shamba lako.',
      'Choose a farm':'Chagua shamba','Crop (optional)':'Zao (si lazima)','General farm reminder':'Kikumbusho cha jumla cha shamba','Activity *':'Shughuli *','Date *':'Tarehe *','Notes (optional)':'Maelezo (si lazima)','Add reminder':'Ongeza kikumbusho','Showing activities for all crops':'Inaonyesha shughuli za mazao yote','Show all crops':'Onyesha mazao yote','Today':'Leo','Your farm activities will appear here.':'Shughuli za shamba lako zitaonekana hapa.',
      'My farms and crops':'Mashamba na mazao yangu','Loading your farms…':'Inapakia mashamba yako…','My recent field observations':'Uchunguzi wangu wa hivi karibuni wa shambani','Loading your observations…':'Inapakia uchunguzi wako…',
      'Account creation is free. Never share your password or verification links. FARMCAST EA will not ask you to send your password to an administrator.':'Kufungua akaunti ni bure. Usishiriki nenosiri lako au viungo vya uthibitishaji. FARMCAST EA haitakuomba utume nenosiri lako kwa msimamizi.',
      'Join the FARMCAST EA community':'Jiunge na jumuiya ya FARMCAST EA','Farmer registration':'Usajili wa mkulima','Join the FARMCAST EA farmer network. Registration is free. Telegram alerts are available separately through an explicit opt-in.':'Jiunge na mtandao wa wakulima wa FARMCAST EA. Usajili ni bure. Arifa za Telegram zinapatikana kando kwa kujisajili kwa hiari.',
      'Full name or preferred name *':'Jina kamili au jina unalopendelea *','Phone number *':'Nambari ya simu *','District / sub-county / village *':'Wilaya / kata ndogo / kijiji *','Main crop *':'Zao kuu *','Choose crop':'Chagua zao','Other':'Nyingine','Preferred language *':'Lugha unayopendelea *','English':'Kiingereza','Luganda':'Luganda','Kiswahili':'Kiswahili','Country *':'Nchi *',
      'I agree that FARMCAST EA may store and use these details to administer my registration and improve farmer services. I can request correction or deletion.':'Ninakubali FARMCAST EA kuhifadhi na kutumia maelezo haya kusimamia usajili wangu na kuboresha huduma kwa wakulima. Ninaweza kuomba marekebisho au kufutwa.',
      'Register as a farmer':'Jisajili kama mkulima','Your details are not submitted until you press Register.':'Taarifa zako hazitatumwa hadi ubonyeze Jisajili.','Registration received':'Usajili umepokelewa',
      'Only submit your own details or details you are authorized to provide. Telegram alerts require a separate opt-in through the Telegram bot.':'Tuma taarifa zako tu au taarifa ambazo umeidhinishwa kutoa. Arifa za Telegram zinahitaji kujisajili kando kupitia roboti ya Telegram.',
      'Optional farmer alerts':'Arifa za hiari kwa wakulima','Get FARMCAST EA alerts on Telegram':'Pata arifa za FARMCAST EA kwenye Telegram',
      'Already registered with FARMCAST EA? You do not need to register again. Join our Telegram bot separately to receive weather alerts and practical farming updates.':'Tayari umesajiliwa na FARMCAST EA? Huhitaji kujisajili tena. Jiunge na roboti yetu ya Telegram kando ili kupokea arifa za hali ya hewa na taarifa za vitendo za kilimo.',
      'How to subscribe':'Jinsi ya kujiunga','Open FARMCAST EA on Telegram':'Fungua FARMCAST EA kwenye Telegram',
      'AI-assisted field brief':'Muhtasari wa shamba unaosaidiwa na AI','Weather-aware farming guidance':'Mwongozo wa kilimo unaozingatia hali ya hewa',
      'FARMCAST AI interprets the selected forecast alongside your crop and growth-stage context to prepare practical next steps.':'FARMCAST AI hutafsiri utabiri uliochaguliwa pamoja na zao lako na hatua ya ukuaji ili kuandaa hatua zinazofuata za vitendo.',
      'AI + climate data':'AI + data ya tabianchi','Load local weather to generate a crop-aware field brief.':'Pakia hali ya hewa ya eneo lako ili kupata muhtasari wa shamba unaozingatia zao.',
      'Your field brief updates with your selected crop, growth stage and available weather.':'Muhtasari wa shamba lako husasishwa kulingana na zao ulilochagua, hatua ya ukuaji na hali ya hewa inayopatikana.',
      'FARMCAST EA · Your farming companion':'FARMCAST EA · Msaidizi wako wa kilimo','Let’s talk about your farm':'Tuongee kuhusu shamba lako','Let\'s talk about your farm':'Tuongee kuhusu shamba lako',
      'Ask naturally, just as you would ask an agricultural adviser. FARMCAST AI can ask follow-up questions and use the crop, growth stage, location and available forecast you select.':'Uliza kwa kawaida kama unavyomuuliza mshauri wa kilimo. FARMCAST AI inaweza kuuliza maswali ya kufuatilia na kutumia zao, hatua ya ukuaji, eneo na utabiri unaopatikana uliochagua.',
      '＋ New conversation':'＋ Mazungumzo mapya','Main crop (context hint)':'Zao kuu (muktadha)','Vegetables':'Mboga','Other / not sure':'Nyingine / sina uhakika','Growth stage':'Hatua ya ukuaji','Not sure / not specified':'Sina uhakika / haijabainishwa','Planting / establishment':'Kupanda / kuota','Leaf and stem growth':'Ukuaji wa majani na shina','Flowering / fruiting':'Kuchanua / kuzaa','Harvest / storage':'Kuvuna / kuhifadhi','Response language':'Lugha ya majibu',
      'You can ask about several crops together, including intercropping. The crops you mention in your message take priority over this optional context setting.':'Unaweza kuuliza kuhusu mazao kadhaa pamoja, ikiwemo kilimo mseto. Mazao unayotaja kwenye ujumbe wako yana kipaumbele kuliko mpangilio huu wa hiari.',
      'Recent conversations':'Mazungumzo ya hivi karibuni','Sign in to save conversations to your farmer profile. Saved chats stay available when you return on another device.':'Ingia ili kuhifadhi mazungumzo kwenye wasifu wako wa mkulima. Mazungumzo yaliyohifadhiwa yatapatikana utakaporudi kwa kifaa kingine.',
      '📷 Take photo':'📷 Piga picha','🖼 Choose photo':'🖼 Chagua picha','🎙 Speak':'🎙 Zungumza','Photo ready to send':'Picha iko tayari kutumwa','Remove':'Ondoa','Write your farming question':'Andika swali lako la kilimo','Send ↑':'Tuma ↑',
      'AI-generated guidance can be incomplete. Confirm important decisions with a qualified agricultural extension officer.':'Mwongozo uliotengenezwa na AI unaweza kuwa haujakamilika. Thibitisha maamuzi muhimu na afisa ugani wa kilimo aliyehitimu.',
      'FARMCAST Field Pulse':'FARMCAST Field Pulse','Turn today’s forecast into a farm check':'Tumia utabiri wa leo kukagua shamba','Turn today\'s forecast into a farm check':'Tumia utabiri wa leo kukagua shamba',
      'A practical, crop-and-stage checklist using today’s local weather. This is decision support, not a diagnosis or pesticide prescription.':'Orodha ya vitendo ya kukagua zao na hatua yake kwa kutumia hali ya hewa ya eneo lako leo. Huu ni msaada wa kufanya maamuzi, si utambuzi wa ugonjwa au agizo la dawa ya wadudu.',
      'Your crop':'Zao lako','Banana / Matooke':'Ndizi / Matooke','Current growth stage':'Hatua ya sasa ya ukuaji','Start with a field check':'Anza kwa kukagua shamba',
      'Choose your crop and growth stage after the local forecast loads.':'Chagua zao lako na hatua ya ukuaji baada ya utabiri wa eneo kupakiwa.',
      'Weather-aware prompts update when the forecast changes.':'Mapendekezo yanayozingatia hali ya hewa husasishwa utabiri unapobadilika.',
      'Farmer field observation':'Uchunguzi wa mkulima shambani','Submit a field observation to FARMCAST EA for secure central storage. Do not include names, phone numbers or other personal details in the description.':'Wasilisha uchunguzi wa shambani kwa FARMCAST EA ili uhifadhiwe kwa usalama. Usiweke majina, nambari za simu au taarifa nyingine binafsi kwenye maelezo.',
      'Crop health':'Afya ya zao','Pest observed':'Mdudu ameonekana','Rainfall / flooding':'Mvua / mafuriko','Drought / water stress':'Ukame / upungufu wa maji','Soil condition':'Hali ya udongo','Harvest update':'Taarifa ya mavuno','Unspecified':'Haijabainishwa',
      'Rainfall observed':'Mvua iliyoonekana','No Rain':'Hakuna mvua','Light Drizzle':'Manyunyu mepesi','Moderate Rain':'Mvua ya wastani','Heavy Downpour':'Mvua kubwa','Flooding':'Mafuriko','Not observed':'Haikuonekana',
      'I agree that this field observation may be stored and used by FARMCAST EA to improve climate and agricultural services. Do not include personal details.':'Ninakubali uchunguzi huu wa shambani uhifadhiwe na kutumiwa na FARMCAST EA kuboresha huduma za tabianchi na kilimo. Usiweke taarifa binafsi.',
      'Submit field observation':'Wasilisha uchunguzi wa shambani','Export my session notes':'Hamisha maelezo ya kipindi changu','No field observation has been submitted in this session.':'Hakuna uchunguzi wa shambani uliowasilishwa katika kipindi hiki.',
      'Date':'Tarehe','Location':'Eneo','Observation':'Uchunguzi','No observations submitted in this session.':'Hakuna uchunguzi uliowasilishwa katika kipindi hiki.',
      'Regional coverage':'Wigo wa kikanda','FARMCAST EA is currently available in Uganda, with regional coverage information for other East African countries. Local services and partnerships may vary by country.':'FARMCAST EA kwa sasa inapatikana Uganda, pamoja na taarifa za wigo wa kikanda kwa nchi nyingine za Afrika Mashariki. Huduma na ushirikiano wa eneo unaweza kutofautiana kulingana na nchi.',
      'FARMCAST EA · Regional climate intelligence · Submitted observations are stored securely; session notes remain on this device for the current visit.':'FARMCAST EA · Taarifa za tabianchi za kikanda · Uchunguzi uliowasilishwa huhifadhiwa kwa usalama; maelezo ya kipindi hubaki kwenye kifaa hiki kwa ziara ya sasa.',
      'Season’s greetings from':'Salamu za msimu kutoka','Season\'s greetings from':'Salamu za msimu kutoka','Merry Christmas':'Heri ya Krismasi','& HAPPY NEW YEAR 2027':'& HERI YA MWAKA MPYA 2027','Continue to FARMCAST EA':'Endelea kwenye FARMCAST EA',
      'Choose a topic':'Chagua mada','Account and sign-in':'Akaunti na kuingia','Weather and forecasts':'Hali ya hewa na utabiri','Farm records and observations':'Kumbukumbu za shamba na uchunguzi','Technical problem':'Tatizo la kiufundi','Feedback or suggestion':'Maoni au pendekezo','Other enquiry':'Swali jingine','How can we assist?':'Tunawezaje kukusaidia?','Send message':'Tuma ujumbe','How can we help?':'Tunawezaje kusaidia?','Support · FARMCAST EA':'Msaada · FARMCAST EA','Back to platform':'Rudi kwenye jukwaa','Full name':'Jina kamili','Your full name':'Jina lako kamili','Subject':'Mada','Describe how we can help…':'Eleza jinsi tunavyoweza kusaidia…',
      'Website language':'Lugha ya tovuti','Latitude (optional)':'Latitudo (si lazima)','Longitude (optional)':'Longitudo (si lazima)','Farm *':'Shamba *','Crop *':'Zao *',
      '🌽 Why are my maize leaves turning yellow?':'🌽 Kwa nini majani ya mahindi yanageuka manjano?','🌱 When should I plant beans?':'🌱 Nipande maharagwe lini?','🌦 What should I do if there is no rainfall?':'🌦 Nifanye nini ikiwa hakuna mvua?','🌿 How can I improve soil fertility?':'🌿 Ninawezaje kuboresha rutuba ya udongo?',
      "A practical, crop-and-stage checklist using today's local weather. This is decision support, not a diagnosis or pesticide prescription.":'Orodha ya vitendo ya kukagua zao na hatua yake kwa kutumia hali ya hewa ya eneo lako leo. Huu ni msaada wa kufanya maamuzi, si utambuzi wa ugonjwa au agizo la dawa ya wadudu.'
    }
  };
  const originals = new WeakMap();
  const lastApplied = new WeakMap();
  const attrOriginals = new WeakMap();
  const attrLast = new WeakMap();
  let language = 'en';
  const select = () => document.getElementById('fc-site-language');
  function translateText(node) {
    if (!node || !node.isConnected) return;
    const current = node.nodeValue || '';
    let source = originals.get(node);
    if (source === undefined || current !== lastApplied.get(node)) {
      source = current;
      originals.set(node, source);
    }
    const match = source.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!match) return;
    const translated = language === 'en' ? match[2] : (words[language][match[2]] || match[2]);
    const result = match[1] + translated + match[3];
    if (result !== current) node.nodeValue = result;
    lastApplied.set(node, result);
  }
  function translateAttributes(el) {
    for (const name of ['placeholder','title','aria-label']) {
      if (!el.hasAttribute(name)) continue;
      let values = attrOriginals.get(el);
      if (!values) { values = {}; attrOriginals.set(el, values); }
      let last = attrLast.get(el);
      if (!last) { last = {}; attrLast.set(el, last); }
      const current = el.getAttribute(name) || '';
      if (values[name] === undefined || current !== last[name]) values[name] = current;
      const source = values[name];
      const result = language === 'en' ? source : (words[language][source] || source);
      if (result !== current) el.setAttribute(name, result);
      last[name] = result;
    }
  }
  function walk(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (node.nodeType === Node.TEXT_NODE) {
          const parent = node.parentElement;
          if (!parent || parent.closest('script,style,noscript,textarea,[data-no-translate]')) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
        if (node.nodeType === Node.ELEMENT_NODE) return NodeFilter.FILTER_ACCEPT;
        return NodeFilter.FILTER_SKIP;
      }
    });
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === Node.TEXT_NODE) translateText(node);
      else translateAttributes(node);
    }
  }
  function setLanguage(next) {
    language = ['en','lg','sw'].includes(next) ? next : 'en';
    document.documentElement.lang = language === 'lg' ? 'lg' : language === 'sw' ? 'sw' : 'en';
    try { localStorage.setItem(KEY, language); } catch {}
    const control = select();
    if (control && control.value !== language) control.value = language;
    walk(document.body);
  }
  function init() {
    const control = select();
    let saved = 'en';
    try { saved = localStorage.getItem(KEY) || 'en'; } catch {}
    language = ['en','lg','sw'].includes(saved) ? saved : 'en';
    if (control) {
      control.value = language;
      control.addEventListener('change', () => setLanguage(control.value));
    }
    setLanguage(language);
    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'characterData') translateText(record.target);
        if (record.type === 'attributes' && record.target instanceof Element) translateAttributes(record.target);
        for (const added of record.addedNodes || []) {
          if (added.nodeType === Node.TEXT_NODE) translateText(added);
          else if (added.nodeType === Node.ELEMENT_NODE) walk(added);
        }
      }
    });
    observer.observe(document.body, {subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label']});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();