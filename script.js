const stateSelect = document.getElementById("stateSelect");
const citySelect = document.getElementById("citySelect");
const generateBtn = document.getElementById("generateBtn");
const dashboard = document.getElementById("dashboard");


const data = {
    Odisha: {
      Bhubaneswar: [
        "Unit 1","Unit 2","Unit 3","Unit 4","Unit 5",
        "Patia","Chandrasekharpur","Jayadev Vihar","Nayapalli","Sahid Nagar",
        "Rasulgarh","Mancheswar","Baramunda","Khandagiri","Old Town",
        "Lingaraj","IRC Village","Acharya Vihar","Vani Vihar","Bapuji Nagar"
      ],
      Cuttack: [
        "Buxi Bazar","College Square","Badambadi","Jobra","Mangalabag",
        "Bidanaasi","Tulasipur","Ranihat","Link Road","Kathajodi",
        "Shelter Square","Dolamundai","Nua Bazar","Choudwar","Jagatpur",
        "Madhupatna","Sikharpur","Gandarpur","Markat Nagar","Mal Godown"
      ],
      Rourkela: [
        "Sector 1","Sector 2","Sector 3","Sector 4","Sector 5",
        "Chhend","Koel Nagar","Basanti Colony","Civil Township","Panposh",
        "Udit Nagar","Bondamunda","Plant Site","Daily Market","Jhirpani",
        "Vedvyas","Lathikata","Bisra","Kalunga","Rajgangpur"
      ],
      Sambalpur: [
        "Ainthapali","Burla","Dhanupali","Remed","Hirakud",
        "Khetrajpur","Golebazar","Fatak","Modipara","Budharaja",
        "Bareipali","Durgapali","Jyoti Vihar","Nuapada","Basantpur",
        "Sasan","Bamra","Katarbaga","Laida","Rengali"
      ],
      Berhampur: [
        "Gosaninuagaon","Komapalli","Aska Road","Courtpetta","Gate Bazar",
        "Hill Patna","Lochapada","Prem Nagar","Gajapati Nagar","Ramalingam Peta",
        "Medical Road","New Bus Stand","Old Town","Ankuli","Lanjipalli",
        "Khalikote","Chatrapur","Rangeilunda","Bada Bazar","MKCG Area"
      ]
    },
  
    Maharashtra: {
      Mumbai: [
        "Andheri","Bandra","Juhu","Borivali","Malad",
        "Dadar","Kurla","Chembur","Goregaon","Powai",
        "Lower Parel","Colaba","Worli","Mulund","Thane",
        "Santacruz","Vikhroli","Sion","Byculla","Mazgaon"
      ],
      Pune: [
        "Shivaji Nagar","Kothrud","Baner","Wakad","Hinjewadi",
        "Hadapsar","Magarpatta","Viman Nagar","Aundh","Pashan",
        "Katraj","Bibwewadi","Koregaon Park","Yerawada","Kalyani Nagar",
        "Bavdhan","Warje","Sinhagad Road","Camp","Swargate"
      ],
      
    Nagpur: [
      "Sitabuldi","Civil Lines","Sadar","Mahal","Dharampeth",
      "Laxmi Nagar","Manish Nagar","Ajni","Wardhaman Nagar","Nandanvan",
      "Jaripatka","Koradi","Kalmeshwar","Hingna","Katol",
      "Besa","Trimurti Nagar","Ramdaspeth","Gittikhadan","Kamptee"
    ],
    Nashik: [
      "Panchavati","College Road","Indira Nagar","Gangapur Road","CIDCO",
      "Dwarka","Satpur","Ambad","Govind Nagar","Canada Corner",
      "Makhmalabad","Upnagar","Ojhar","Deolali","Pathardi Phata",
      "Ashok Nagar","Adgaon","Trimbak Road","Sharanpur","Yeola"
    ],
    Aurangabad: [
      "CIDCO","Garkheda","Shahgunj","Waluj","MIDC",
      "Paithan Road","Nirala Bazar","Kranti Chowk","Jyoti Nagar","Hudco",
      "Beed Bypass","Padegaon","Kanchanwadi","Satara Parisar","Osmanpura",
      "Mukundwadi","Chikalthana","Harsool","Bajaj Nagar","Shendra"]
    },
  
    TamilNadu: {
      Chennai: [
        "T Nagar","Adyar","Velachery","Anna Nagar","Tambaram",
        "Guindy","Kodambakkam","Mylapore","Nungambakkam","Royapettah",
        "Perambur","Ambattur","Porur","Thiruvanmiyur","Egmore",
        "Saidapet","Pallavaram","Chromepet","Besant Nagar","OMR"
      ],
      Coimbatore: [
        "Gandhipuram","RS Puram","Peelamedu","Saibaba Colony","Ukkadam",
        "Singanallur","Kuniyamuthur","Sundarapuram","Saravanampatti","Kalapatti",
        "Race Course","Town Hall","Avinashi Road","Kovaipudur","Thudiyalur",
        "Vadavalli","Ganapathy","Podanur","Periyanaickenpalayam","Hope College"
      ],
      Madurai: [
        "Anna Nagar","KK Nagar","Tallakulam","Goripalayam","Bibikulam",
        "SS Colony","Villapuram","Palanganatham","Thiruparankundram","Mattuthavani",
        "Arasaradi","Avaniyapuram","Simmakkal","Periyar","Koodal Nagar",
        "Anaiyur","Vilangudi","Thirunagar","Othakadai","Checkanurani"
      ],
      Trichy: [
        "Srirangam","Thillai Nagar","Woraiyur","K K Nagar","Cantonment",
        "Puthur","Ponmalai","Ariyamangalam","Edamalaipatti","Kattur",
        "Palakkarai","Bharathidasan Colony","Golden Rock","Kumbakonam Road","Kajamalai",
        "Panaiyapuram","Manikandam","Uyyakondan","Samayapuram","Vayalur"
      ],
      Salem: [
        "Fairlands","Alagapuram","Hasthampatti","Gugai","Ammapet",
        "Suramangalam","Kondalampatti","Shevapet","Omalur","Yercaud",
        "Mettur","Attur","Edappadi","Sankari","Rasipuram",
        "Namakkal Road","Five Roads","Steel Plant","Swarnapuri","Pallapatti"
      ]
    },
  
    Karnataka: {
      Bengaluru: [
        "Whitefield","Electronic City","Marathahalli","Indiranagar","BTM Layout",
        "Jayanagar","Rajajinagar","Yelahanka","Hebbal","KR Puram",
        "Banashankari","JP Nagar","HSR Layout","Bellandur","Sarjapur",
        "Malleshwaram","Basavanagudi","Vijayanagar","Ulsoor","MG Road"
      ],
      Mysuru: [
        "VV Mohalla","Jayalakshmipuram","Kuvempunagar","Hebbal","Nazarbad",
        "Saraswathipuram","Gokulam","Vijayanagar","Chamundipuram","Udayagiri",
        "Rajiv Nagar","Bogadi","Metagalli","Hinkal","Kesare",
        "Mandimohalla","Tilak Nagar","Agrahara","Ashoka Road","KRS Road"
      ],
      Mangaluru: [
        "Hampankatta","Kadri","Bejai","Kankanady","Balmatta",
        "Bendoor","Attavar","Derebail","Kulur","Surathkal",
        "Panambur","Ullal","Mulki","Bondel","Maryhill",
        "Falnir","Jeppu","Bajpe","Tokkottu","Vamanjoor"
      ],
      Hubli: [
        "Vidyanagar","Keshwapur","Gokul Road","Old Hubli","Deshpande Nagar",
        "Navanagar","Rayapur","Akshay Park","Unkal","Sattur",
        "Tarihal","Shirur Park","Bhairidevarkoppa","Hosayellapur","Udyam Nagar",
        "Rajnagar","Chandramouleshwara","Noolvi","Sainagar","Tippu Nagar"
      ],
      Belagavi: [
        "Tilakwadi","Shahapur","Vadgaon","Angol","Hindwadi",
        "Camp","Kakati","Udyambag","Ashok Nagar","Raviwar Peth",
        "Ganeshpur","Mahantesh Nagar","Yamanapur","Peeranwadi","Basavan Kudachi",
        "Desur","Halaga","Kangrali","Sambra","Sulaga"
      ]
  
    },
  
    Delhi: {
      NewDelhi: [
        "Connaught Place","Karol Bagh","Lajpat Nagar","Saket","Dwarka",
        "Rohini","Pitampura","Janakpuri","Vasant Kunj","Chanakyapuri",
        "Greater Kailash","Malviya Nagar","Kalkaji","Rajouri Garden","Punjabi Bagh",
        "Shahdara","Preet Vihar","Mayur Vihar","Okhla","Sarita Vihar"
      ],
      Noida: [
        "Sector 18","Sector 62","Sector 15","Sector 137","Sector 50",
        "Sector 76","Sector 22","Sector 12","Sector 78","Sector 100",
        "Sector 110","Sector 44","Sector 46","Sector 45","Sector 93",
        "Sector 143","Sector 16","Sector 34","Sector 55","Sector 128"
      ],
      Gurgaon: [
        "DLF Phase 1","DLF Phase 2","DLF Phase 3","Sohna Road","Sector 14",
        "Sector 29","Sector 45","Sector 56","MG Road","Golf Course Road",
        "Udyog Vihar","Palam Vihar","Sushant Lok","Ardee City","IFFCO Chowk",
        "Rajiv Chowk","Cyber City","Sector 21","Sector 31","Sector 52"
      ],
      Faridabad: [
        "NIT","Sector 15","Sector 16","Sector 21","Sector 28",
        "Ballabhgarh","Old Faridabad","Greenfields","Badkhal","Charmwood",
        "Sector 37","Sector 48","Sector 86","Sector 89","Sector 91",
        "Jawahar Colony","Ashoka Enclave","Surajkund","Sector 11","Sector 17"
      ],
      Ghaziabad: [
        "Indirapuram","Vaishali","Vasundhara","Kaushambi","Raj Nagar",
        "Kavi Nagar","Crossings Republik","Shalimar Garden","Mohan Nagar","Lohia Nagar",
        "Govindpuram","Pratap Vihar","Sanjay Nagar","Nehru Nagar","Siddharth Vihar",
        "Shastri Nagar","Wave City","NH 24","Dasna","Muradnagar"
      ]
  
    },
  
    WestBengal: {
      Kolkata: [
        "Salt Lake","New Town","Park Street","Howrah","Ballygunge",
        "Garia","Behala","Tollygunge","Jadavpur","Dum Dum",
        "Baranagar","Esplanade","Sealdah","Ultadanga","Kasba",
        "Lake Town","Shyambazar","Alipore","Bhowanipore","Chinar Park"
      ],
      Durgapur: [
        "City Centre","Benachity","Muchipara","B Zone","A Zone",
        "Coke Oven","Bidhan Nagar","Bamunara","Fuljhore","Gandhi More",
        "Nehru Stadium","Steel Township","DVC More","Junction Mall","Prantika",
        "Malandighi","Nehru Park","Mission Hospital Area","Nachan Road","Sagarbhanga"
      ],
      Howrah: [
        "Shibpur","Bally","Belur","Liluah","Salkia",
        "Santragachi","Domjur","Uluberia","Jagacha","Kona",
        "Kadamtala","Mourigram","Dasnagar","Amta","Bagnan",
        "Panchla","Bankra","Andul","Rishra","Bauria"
      ],
      Siliguri: [
        "Sevoke Road","Hill Cart Road","Pradhan Nagar","Matigara","Salugara",
        "Khalpara","Ashrampara","Collegepara","Champasari","Dagapur",
        "Bidhan Market","Hakimpara","Subhashpally","Jyoti Nagar","Gurung Basti",
        "Don Bosco","Rabindra Sarani","Shiv Mandir","Deshbandhu Para","Tenzing Norgay Road"
      ],
      Asansol: [
        "Burnpur","Kulti","Raniganj","Jamuria","Ushagram",
        "Salanpur","Neamatpur","Chittaranjan","Barakar","Domohani",
        "Dishergarh","Hirapur","Sodepur","Rupnarayanpur","Pandaveswar",
        "Sankrail","Dhandadihi","Kanyapur","Sen Raleigh Road","Chelidanga"
      ]
  
    },
  
    Gujarat: {
      Ahmedabad: [
        "Navrangpura","Satellite","Bodakdev","Vastrapur","Maninagar",
        "Bapunagar","Chandkheda","Ghatlodia","Ellis Bridge","Paldi",
        "Thaltej","Prahlad Nagar","Naroda","Isanpur","Shahibaug",
        "Naranpura","Ambawadi","Sola","Drive In Road","SG Highway"
      ],
      Surat: [
        "Adajan","Vesu","Varachha","Katargam","Udhna",
        "Athwa","Nanpura","Piplod","Citylight","Althan",
        "Bhatar","Amroli","Sachin","Hazira","Magdalla",
        "Rander","Parle Point","Pal","Dumas","Olpad"
      ],
      Vadodara: [
        "Alkapuri","Fatehgunj","Sayajigunj","Manjalpur","Gotri",
        "Akota","Subhanpura","Karelibaug","Makarpura","Tarsali",
        "Sama","Waghodia Road","Padra","Atladara","Vasna",
        "Kalali","Nizampura","Dabhoi Road","Ajwa Road","Harni"
      ],
      Rajkot: [
        "Kalavad Road","University Road","150 Feet Ring Road","Mavdi","Gondal Road",
        "Raiya Road","Kuvadva","Aji Dam","Sadar","Bhaktinagar",
        "Shapar","Morbi Road","Jawahar Road","Kothariya","Nanavati Chowk",
        "Junction Plot","Race Course","Amin Marg","Yagnik Road","Trikon Baug"
      ],
      Jamnagar: [
        "Patel Colony","Ranjit Nagar","Gulab Nagar","Digvijay Plot","Indira Marg",
        "GIDC","Hapa","Sikka","Bedi","Lakhabaval",
        "Khambhalia","Kalavad","Jodiya","Dhrol","Jamkhambhaliya",
        "Summair Club","Park Colony","Valsura","Air Force Area","Khijadiya"
      ]
  
    },
  
    UttarPradesh: {
      Lucknow: [
        "Hazratganj","Alambagh","Gomti Nagar","Indira Nagar","Charbagh",
        "Aminabad","Mahanagar","Vikas Nagar","Rajajipuram","Kaiserbagh",
        "Chowk","Balaganj","Jankipuram","Ashiyana","Krishna Nagar",
        "Telibagh","Nishatganj","IIM Road","Sushant Golf City","Faizabad Road"
      ],
      Noida: [
        "Sector 18","Sector 62","Sector 15","Sector 137","Sector 50",
        "Sector 76","Sector 22","Sector 12","Sector 78","Sector 100",
        "Sector 110","Sector 44","Sector 46","Sector 45","Sector 93",
        "Sector 143","Sector 16","Sector 34","Sector 55","Sector 128"
      ],
      Kanpur: [
        "Kalyanpur","Rawatpur","Govind Nagar","Kidwai Nagar","Kakadeo",
        "Nawabganj","Azad Nagar","Chakeri","Jajmau","Panki",
        "Swaroop Nagar","Arya Nagar","Bithoor","Ratan Lal Nagar","Vikas Nagar",
        "Naubasta","Barra","Shyam Nagar","Rai Purwa","Colonelganj"
      ],
      Agra: [
        "Taj Ganj","Sikandra","Dayalbagh","Kamla Nagar","Shahganj",
        "Bodla","Khandari","Trans Yamuna","Fatehabad Road","Sadar Bazar",
        "Loha Mandi","Rambagh","Belanganj","Nunhai","Etmadpur",
        "Arjun Nagar","Gailana","Mathura Road","Kalindi Vihar","Rohta"
      ],
      Varanasi: [
        "Bhelupur","Sigra","Lanka","Assi","Godowlia",
        "Ravindrapuri","Manduadih","Shivpur","Mahmoorganj","Sarnath",
        "Pandeypur","Nadesar","DLW","Babatpur","Cholapur",
        "Bhojubeer","Kabir Chaura","Luxa","Chetganj","Dashashwamedh"
      ]
  
    },
  
    Rajasthan: {
      Jaipur: [
        "Malviya Nagar","Vaishali Nagar","Mansarovar","C Scheme","Bani Park",
        "Jagatpura","Pratap Nagar","Amer","Civil Lines","Sodala",
        "Vidhyadhar Nagar","Shastri Nagar","Jhotwara","Sanganer","Gopalpura",
        "Adarsh Nagar","Ramganj","Pink City","Kalwar Road","Ajmer Road"
      ],
      Udaipur: [
        "Hiran Magri","Fatehpura","Goverdhan Vilas","Sector 14","Sector 3",
        "Surajpole","Bapu Bazar","Ashok Nagar","Rani Road","Lake City Mall",
        "Bhuwana","Debari","Savina","University Road","Ayad",
        "Pratap Nagar","Shobhagpura","Kalaji Goraji","Gulab Bagh","Ambamata"
      ],
      Jodhpur: [
        "Ratanada","Paota","Shastri Nagar","Sardarpura","Basni",
        "Mandore","Chopasni","Bhagat Ki Kothi","Pali Road","Sojati Gate",
        "Jalori Gate","Mahaveer Nagar","Banar","Boranada","Salawas",
        "Pal Road","Kaylana","Pratap Nagar","Kudi","Osian"
      ],
      Kota: [
        "Talwandi","Mahaveer Nagar","Jawahar Nagar","Dadabari","Vigyan Nagar",
        "Indraprastha","Rajeev Gandhi Nagar","Kunadi","Gumanpura","Borkhera",
        "Atru Road","Raipura","Thermal Colony","Keshavpura","Rampura",
        "Nayapura","Anantpura","Shrinathpuram","Balita Road","Bajrang Nagar"
      ],
      Ajmer: [
        "Civil Lines","Vaishali Nagar","Adarsh Nagar","Kaiser Ganj","Naka Madar",
        "Nasirabad Road","Pushkar Road","Lohagal","Ghooghra","Chachiyawas",
        "Beawar Road","Hatundi","Makhupura","Bhajan Ganj","Chungi Chowki",
        "Subhash Nagar","Kotra","Diggi Bazaar","Daulat Bagh","Anasagar"
      ]
  
    },
    Jharkhand: {
      Dhanbad: [
        "Bank More","Hirapur","Saraidhela","Koyla Nagar","Barwadda",
        "Jharia","Katras","Sindri","Govindpur","Putki",
        "Sijua","Baliapur","Baghmara","Loyabad","Nirsa",
        "Tundi","Topchanchi","Chirkunda","Maithon","Kumardubi"
      ],
      Ranchi: [
        "Lalpur","Kanke Road","Morabadi","Doranda","Harmu",
        "Ashok Nagar","Bariatu","Booty More","Hatia","Namkum",
        "Tatisilwai","Argora","Upper Bazar","Lower Bazar","Ratu Road",
        "Tupudana","Piska More","Kadru","Hehal","Birsa Chowk"
      ],
      Bokaro: [
        "Sector 1","Sector 2","Sector 3","Sector 4","Sector 5",
        "Sector 6","Sector 7","Sector 8","Sector 9","Sector 10",
        "Chas","Marafari","Balidih","Cooperative Colony","Harla",
        "Bari Cooperative","Kurmali","Siwandih","Petarwar","Gomia"
      ],
      Jamshedpur: [
        "Bistupur","Sakchi","Sonari","Kadma","Mango",
        "Golmuri","Burma Mines","Telco","Adityapur","Parsudih",
        "Bagbera","Jugsalai","CH Area","Baridih","Birsanagar",
        "Gamharia","Tatanagar","Govindpur","Haludbani","Kitadih"
      ],
      Deoghar: [
        "Bam Bam Nagar","Castairs Town","Jalsar Road","Williams Town","Rikhiya",
        "Mohanpur","Sarath","Jasidih","Chanddih","Kundeshwari",
        "Rohini","Karnibagh","Tower Chowk","Baidyanath Dham","Satsang Nagar",
        "Beldih","Kunjbona","Harila Jori","Sabaspara","Basukinath Road"
      ]
    }
  
  };
  

Object.keys(data).forEach(state => {
  const option = document.createElement("option");
  option.value = state;
  option.textContent = state;
  stateSelect.appendChild(option);
});


stateSelect.addEventListener("change", () => {
  citySelect.innerHTML = `<option value="">Select City</option>`;
  dashboard.innerHTML = "";
  generateBtn.disabled = true;

  if (!stateSelect.value) return;

  citySelect.disabled = false;
  Object.keys(data[stateSelect.value]).forEach(city => {
    const option = document.createElement("option");
    option.value = city;
    option.textContent = city;
    citySelect.appendChild(option);
  });
});

// Enable button
citySelect.addEventListener("change", () => {
  generateBtn.disabled = !citySelect.value;
});

// Generate Collection Plan
generateBtn.addEventListener("click", () => {
  dashboard.innerHTML = "";

  const areas = data[stateSelect.value][citySelect.value];

  areas.forEach((area, index) => {
    const fill = Math.floor(Math.random() * 100) + 1;

    let priority = "Low", cls = "low";
    if (fill > 80) { priority = "High"; cls = "high"; }
    else if (fill >= 50) { priority = "Medium"; cls = "medium"; }

    const card = document.createElement("div");
    card.className = `card ${cls}`;
    card.innerHTML = `
      <h3>${area}</h3>
      <p><b>Dustbin ID:</b> ${citySelect.value.slice(0,3).toUpperCase()}-${index+101}</p>
      <p><b>Fill Level:</b> ${fill}%</p>
      <p><b>Priority:</b> ${priority}</p>
    `;
    dashboard.appendChild(card);
  });
});
