const nicePaths=
[
{
path:'lung', //NG12 cancer path
age:40,
sex:"male",
symptoms:['cxrLung'], //symotom code (see validatorIndex for codes)
twr:true, //NIce rec0mmends  twrclinic referal
ix:""  //MICE recommeded investigation
},

{
path:'lung',
age:40,
sex:"male",
symptoms:["haemoptysis"],
twr:true,
ix:""
},

{
path:'lung',
age:40,
sex:"male",
symptoms:["cough","fatigue"],
twr:false,
ix:"Chest X Ray"
},

{
path:'lung',
age:40,
sex:"male",
symptoms:["cough","sob"],
twr:false,
ix:"Chest X Ray"
},

{
path:'lung',
age:40,
sex:"male",
symptoms:["cough","chestPain"],
twr:false,
ix:"Chest X Ray"
},

{
path:'lung',
age:40,
sex:"male",
symptoms:["cough","weightLoss"],
twr:false,
ix:"Chest X Ray"
},

{
path:'lung',
age:40,
sex:"male",
symptoms:["cough","appetiteLoss"],
twr:false,
ix:"Chest X Ray"
},

{
path:'lung',
age:40,
sex:"female",
symptoms:["fatigue","appetiteLoss"],
twr:false,
ix:"Chest X Ray"
},

{
path:'lung',
age:40,
sex:"male",
symptoms:["smoker","cough"],
twr:false,
ix:"Chest X Ray"
},

{
path:'lung',
age:40,
sex:"male",
symptoms:["smoker","fatigue"],
twr:false,
ix:"Chest X Ray"
},

{
path:'lung',
age:40,
sex:"male",
symptoms:["asbestos","cough"],
twr:false,
ix:"Chest X Ray"
},

{
path:'lung',
age:40,
sex:"male",
symptoms:["asbestos","fatigue"],
twr:false,
ix:"Chest X Ray"
},
    

{
path:'lung',
age:40,
sex:"male",
symptoms:["chestInfection"],
twr:false,
ix:"Chest X Ray"
},

{
path:'lung',
age:40,
sex:"male",
symptoms:["fingerClubbing"],
twr:false,
ix:"Chest X Ray"
},

{
path:'lung',
age:40,
sex:"male",
symptoms:["neckNodes"],
twr:false,
ix:"Chest X Ray"
},

{
path:'lung',
age:40,
sex:"male",
symptoms:["chestSignsLung"],
twr:false,
ix:"Chest X Ray"
},

{
path:'lung',
age:40,
sex:"male",
symptoms:["thrombocytosis"],
twr:false,
ix:"Chest X Ray"
},


{
path:'mesothelioma',
age:0,
sex:"male",
symptoms:["cxrPleural"],
twr:true,
ix:""
},


{
path:'mesothelioma',
age:40,
sex:"male",
symptoms:["cough","fatigue"],
twr:false,
ix:"Chest X Ray"
},

{
path:'mesothelioma',
age:40,
sex:"male",
symptoms:["cough","sob"],
twr:false,
ix:"Chest X Ray"
},

{
path:'mesothelioma',
age:40,
sex:"male",
symptoms:["cough","chestPain"],
twr:false,
ix:"Chest X Ray"
},

{
path:'mesothelioma',
age:40,
sex:"male",
symptoms:["cough","weightLoss"],
twr:false,
ix:"Chest X Ray"
},

{
path:'mesothelioma',
age:40,
sex:"male",
symptoms:["cough","appetiteLoss"],
twr:false,
ix:"Chest X Ray"
},

{
path:'mesothelioma',
age:40,
sex:"female",
symptoms:["fatigue","appetiteLoss"],
twr:false,
ix:"Chest X Ray"
},

{
path:'mesothelioma',
age:40,
sex:"male",
symptoms:["smoker","cough"],
twr:false,
ix:"Chest X Ray"
},

{
path:'mesothelioma',
age:40,
sex:"male",
symptoms:["smoker","fatigue"],
twr:false,
ix:"Chest X Ray"
},

{
path:'mesothelioma',
age:40,
sex:"male",
symptoms:["fingerClubbing"],
twr:false,
ix:"Chest X Ray"
},

{
path:'mesothelioma',
age:40,
sex:"male",
symptoms:["chestSignsPleural"],
twr:false,
ix:"Chest X Ray"
},

{
path:'oesophagus',
age:0,
sex:"male",
symptoms:["dysphagia"],
twr:false,
ix:"Urgent Upper GI Endoscopy"
},


{
path:'oesophagus',
age:55,
sex:"male",
symptoms:["weightLoss", "upperAbdoPain"],
twr:false,
ix:"Urgent Upper GI Endoscopy"
},

{
path:'oesophagus',
age:55,
sex:"male",
symptoms:["weightLoss", "reflux"],
twr:false,
ix:"Urgent Upper GI Endoscopy"
},

{
path:'oesophagus',
age:55,
sex:"male",
symptoms:["weightLoss", "dyspepsia"],
twr:false,
ix:"Urgent Upper GI Endoscopy"
},

{
path:'oesophagus',
age:0,
sex:"male",
symptoms:[ "haematemesis"],
twr:false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'oesophagus',
age:55,
sex:"male",
symptoms:["dyspepsia"],
twr:false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'oesophagus',
age:55,
sex:"male",
symptoms:["upperAbdoPain", "anaemia"],
twr:false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'oesophagus',
age:55,
sex:"male",
symptoms:["thrombocytosis", "nausea",],
twr:false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'oesophagus',
age:55,
sex:"male",
symptoms:["thrombocytosis", "vomiting",],
twr:false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'oesophagus',
age:55,
sex:"male",
symptoms:["thrombocytosis", "vomiting",],
twr:false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'oesophagus',
age:55,
sex:"male",
symptoms:["thrombocytosis", "weightLoss",],
twr:false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'oesophagus',
age:55,
sex:"female",
symptoms:["thrombocytosis", "dyspepsia",],
twr:false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'oesophagus',
age:55,
sex:"female",
symptoms:["thrombocytosis", "upperAbdoPain",],
twr:false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'oesophagus',
age:55,
sex:"male",
symptoms:["nausea", "weightLoss",],
twr:false,
ix:"Routine Upper GI Endoscopy"
},



{
path:'oesophagus',
age:55,
sex:"female",
symptoms:["vomiting", "weightLoss",],
twr:false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'oesophagus',
age:55,
sex:"female",
symptoms:["vomiting", "dyspepsia",],
twr:false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'oesophagus',
age:55,
sex:"female",
symptoms:["vomiting", "upperAbdoPain",],
twr:false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'pancreas',
age:60,
sex:"female",
symptoms:["weightLoss","cobh"],
twr:false,
ix:"CT Abdomen"
},

{
path:'pancreas',
age:60,
sex:"female",
symptoms:["weightLoss","backPain"],
twr:false,
ix:"CT Abdomen"
},

{
path:'pancreas',
age:60,
sex:"female",
symptoms:["weightLoss","abdoPain"],
twr:false,
ix:"CT Abdomen"
},

{
path:'pancreas',
age:60,
sex:"female",
symptoms:["weightLoss","nausea"],
twr:false,
ix:"CT Abdomen"
},

{
path:'pancreas',
age:60,
sex:"female",
symptoms:["weightLoss","nausea"],
twr:false,
ix:"CT Abdomen"
},

{
path:'pancreas',
age:60,
sex:"female",
symptoms:["weightLoss","vomiting"],
twr:false,
ix:"CT Abdomen"
},

{
path:'pancreas',
age:60,
sex:"female",
symptoms:["weightLoss","diabetes"],
twr:false,
ix:"CT Abdomen"
},

{
path:'stomach',
age:0,
sex:"female",
symptoms:["upperAbdoMass"],
twr: true,
ix:""
},

{
path:'stomach',
age:0,
sex:"female",
symptoms:["dysphagia"],
twr: false,
ix:"Urgent Upper GI Endoscopy"
},

{
path:'stomach',
age:55,
sex:"female",
symptoms:["weightLoss","upperAbdoPain"],
twr: false,
ix:"Urgent Upper GI Endoscopy"
},

{
path:'stomach',
age:55,
sex:"female",
symptoms:["weightLoss","reflux"],
twr: false,
ix:"Urgent Upper GI Endoscopy"
},

{
path:'stomach',
age:55,
sex:"female",
symptoms:["weightLoss","dyspepsia"],
twr: false,
ix:"Urgent Upper GI Endoscopy"
},

{
path:'stomach',
age:0,
sex:"female",
symptoms:["haematemesis"],
twr: false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'stomach',
age:55,
sex:"female",
symptoms:["dyspepsia"],
twr: false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'stomach',
age:55,
sex:"female",
symptoms:["upperAbdoPain", "anaemia"],
twr: false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'stomach',
age:55,
sex:"female",
symptoms:["upperAbdoPain", "idAnaemia"],
twr: false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'stomach',
age:55,
sex:"female",
symptoms:["thrombocytosis", "nausea"],
twr: false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'stomach',
age:55,
sex:"female",
symptoms:["thrombocytosis", "vomiting"],
twr: false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'stomach',
age:55,
sex:"female",
symptoms:["thrombocytosis", "weightLoss"],
twr: false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'stomach',
age:55,
sex:"female",
symptoms:["thrombocytosis", "reflux"],
twr: false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'stomach',
age:55,
sex:"female",
symptoms:["thrombocytosis", "dyspepsia"],
twr: false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'stomach',
age:55,
sex:"female",
symptoms:["thrombocytosis", "upperAbdoPain"],
twr: false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'stomach',
age:55,
sex:"female",
symptoms:["nausea", "weightLoss"],
twr: false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'stomach',
age:55,
sex:"female",
symptoms:["nausea", "reflux"],
twr: false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'stomach',
age:55,
sex:"female",
symptoms:["nausea", "dyspepsia"],
twr: false,
ix:"Routine Upper GI Endoscopy"
},
    
{
path:'stomach',
age:55,
sex:"female",
symptoms:["nausea", "upperAbdoPain"],
twr: false,
ix:"Routine Upper GI Endoscopy"
},

{
path:'liverGb',
age:0,
sex:"female",
symptoms:[ "LiverGbMass"],
twr: false,
ix:"Abdominal Ultrasound"
},

{
path:'colorectal',
age:40,
sex:"female",
symptoms:["weightLoss",
"abdoPain" ],
twr: true,
ix:""
},

{
path:'colorectal',
age:50,
sex:"female",
symptoms:[ "rectalBleeding"],
twr: true,
ix:""
},

{
path:'colorectal',
age:60,
sex:"female",
symptoms:[ "idAnaemia"],
twr: true,
ix:""
},

{
path:'colorectal',
age:60,
sex:"female",
symptoms:[ "cobh"],
twr: true,
ix:""
},

{
path:'colorectal',
age:0,
sex:"female",
symptoms:[ "fit"],
twr: true,
ix:""
},

{
path:'colorectal',
age:0,
sex:"female",
symptoms:[ "rectalMass"],
twr: true,
ix:""
},

{
path:'colorectal',
age:0,
sex:"female",
symptoms:[ "abdoMass"],
twr: true,
ix:""
},

{
path:'colorectal',
age:0,
sex:"female",
symptoms:[ "rectalBleeding","abdoPain"],
twr: true,
ix:""
},

{
path:'colorectal',
age:0,
sex:"female",
symptoms:["rectalBleeding","weightLoss"],
twr: true,
ix:""
},

{
path:'colorectal',
age:0,
sex:"female",
symptoms:["rectalBleeding","idAnaemia"],
twr: true,
ix:""
},

{
path:'colorectal',
age:50,
sex:"female",
symptoms:["abdoPain"],
twr: false,
ix:"FIT tests"
},

{
path:'colorectal',
age:50,
sex:"female",
symptoms:["weightLoss"],
twr: false,
ix:"FIT tests"
},

{
path:'colorectal',
age:0,
sex:"female",
symptoms:["cobh"],
twr: false,
ix:"FIT tests"
},


{
path:'colorectal',
age:0,
sex:"female",
symptoms:["idAnaemia"],
twr: false,
ix:"FIT tests"
},

{
path:'colorectal',
age:60,
sex:"female",
symptoms:["anaemia"],
twr: false,
ix:"FIT tests"
},

{
path:'breast',
age:30,
sex:"female",
symptoms:["breastLump"],
twr: true,
ix:""
},

{
path:'breast',
age:50,
sex:"female",
symptoms:["nippleDischarge"],
twr: true,
ix:""
},

{
path:'breast',
age:50,
sex:"female",
symptoms:[ "nippleRetraction"],
twr: true,
ix:""
},

{
path:'breast',
age:0,
sex:"female",
symptoms:["breastOther"],
twr: true,
ix:""
},

{
path:'breast',
age:0,
sex:"female",
symptoms:["breastSkinChanges"],
twr: true,
ix:""
},

{
path:'breast',
age:0,
sex:"female",
symptoms:["breastSkinChanges"],
twr: true,
ix:""
},

{
path:'breast',
age:30,
sex:"female",
symptoms:["axillaLump"],
twr: true,
ix:""
},
      
{
path:'breast',
age:29,
sex:"female",
symptoms:["breastLump"],
twr: false,
ix:""
},  

{
path:'ovarian',
age:18,
sex:"female",
symptoms:["abdoMass"],
twr: true,
ix:""
},  

{
path:'ovarian',
age:18,
sex:"female",
symptoms:[ "pelvicMass"],
twr: true,
ix:""
}, 

{
path:'ovarian',
age:18,
sex:"female",
symptoms:["ascites"],
twr: true,
ix:""
}, 

{
path:'ovarian',
age:18,
sex:"female",
symptoms:["distension"],
twr: false,
ix:"Ca125"
}, 

{
path:'ovarian',
age:18,
sex:"female",
symptoms:["earlySatiety"],
twr: false,
ix:"Ca125"
},  

{
path:'ovarian',
age:18,
sex:"female",
symptoms:["appetiteLoss"],
twr: false,
ix:"Ca125"
}, 

{
path:'ovarian',
age:18,
sex:"female",
symptoms:["pelvicPain"],
twr: false,
ix:"Ca125"
}, 

{
path:'ovarian',
age:18,
sex:"female",
symptoms:["abdoPain"],
twr: false,
ix:"Ca125"
}, 

{
path:'ovarian',
age:18,
sex:"female",
symptoms:["urinaryFrequency"],
twr: false,
ix:"Ca125"
}, 

{
path:'ovarian',
age:18,
sex:"female",
symptoms:["weightLoss"],
twr: false,
ix:"Ca125"
}, 

{
path:'ovarian',
age:18,
sex:"female",
symptoms:["fatigue"],
twr: false,
ix:"Ca125"
}, 

{
path:'ovarian',
age:18,
sex:"female",
symptoms:["cobh"],
twr: false,
ix:"Ca125"
}, 

{
path:'ovarian',
age:18,
sex:"female",
symptoms:[ "ca125"],
twr: false,
ix: "Pelvic Ultrasound"
}, 

{
path:'ovarian',
age:18,
sex:"female",
symptoms:["ca125"],
twr: false,
ix: "Abdominal Ultrasound"
}, 


{
path:'ovarian',
age:18,
sex:"female",
symptoms:["imagingOvarian"],
twr: true,
ix: ""
}, 
    
{
path:'ovarian',
age:18,
sex:"female",
symptoms:["imagingOvarian"],
twr: true,
ix: ""
}, 

{
path:'endometrial',
age:55,
sex:"female",
symptoms:["pmBleeding"],
twr: true,
ix: ""
},

{
path:'endometrial',
age:0,
sex:"female",
symptoms:["pmBleeding"],
twr: true,
ix: ""
},

{
path:'endometrial',
age:55,
sex:"female",
symptoms:["vaginalDischarge","thrombocytosis"],
twr: false,
ix: "Pelvic Ultrasound"
},


{
path:'endometrial',
age:55,
sex:"female",
symptoms:["vaginalDischarge","haematuria"],
twr: false,
ix: "Pelvic Ultrasound"
},
    
{
path:'endometrial',
age:55,
sex:"female",
symptoms:["haematuria", "anaemia"],
twr: false,
ix: "Pelvic Ultrasound"
},
    
{
path:'endometrial',
age:55,
sex:"female",
symptoms:["haematuria", "thrombocytosis"],
twr: false,
ix:"Pelvic Ultrasound"
},

{
path:'endometrial',
age:55,
sex:"female",
symptoms:["haematuria", "elevatedGlucose"],
twr: false,
ix: "Pelvic Ultrasound"
},

{
path:'cervical',
age:0,
sex:"female",
symptoms:[ "abnCervix"],
twr: true,
ix: ""
},
    
{
path:'vulval',
age:0,
sex:"female",
symptoms:[  "vulvalLump"],
twr: true,
ix: ""
},
   
{
path:'vaginal',
age:0,
sex:"female",
symptoms:[ "vaginalMass"],
twr: true,
ix: ""
},

{
path:'prostate',
age:0,
sex:"male",
symptoms:["prProstate"],
twr: true,
ix: ""
},

{
path:'prostate',
age:0,
sex:"male",
symptoms:["urinaryFrequency"],
twr: false,
ix: "PSA"
},













]







export default nicePaths