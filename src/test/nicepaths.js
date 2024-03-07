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
/*"weightLoss",
    "abdoPain",
    "abdoMass",
    "rectalBleeding", 
    "anaemia", 
    "rectalMass",
    "idAnaemia", 
    "cobh", 
    "fit"],*/
{
path:'colorectal',
age:0,
sex:"female",
symptoms:[ "abdoMass"],
twr: false,
ix:"FIT tests"
},

{
path:'colorectal',
age:0,
sex:"female",
symptoms:[ "cobh"],
twr: false,
ix:"FIT tests"
},

{
path:'colorectal',
age:0,
sex:"female",
symptoms:[ "idAnaemia"],
twr: false,
ix:"FIT tests"
},

{
path:'colorectal',
age:40,
sex:"female",
symptoms:["weightLoss",
"abdoPain" ],
twr: false,
ix:"FIT tests"
},

{
path:'colorectal',
age:0,
sex:"female",
symptoms:[ "rectalBleeding","abdoPain"],
twr: false,
ix:"FIT tests"
},

{
path:'colorectal',
age:0,
sex:"female",
symptoms:[ "rectalBleeding","weightLoss"],
twr: false,
ix:"FIT tests"
},

{
path:'colorectal',
age:50,
sex:"female",
symptoms:[ "rectalBleeding"],
twr: false,
ix:"FIT tests"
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
symptoms:[ "rectalBleeding"],
twr: false,
ix:""
},

{
path:'colorectal',
age:49,
sex:"female",
symptoms:["weightLoss"],
twr: false,
ix:""
},

{
path:'colorectal',
age:59,
sex:"female",
symptoms:["anaemia"],
twr: false,
ix:""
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
symptoms:["abnCervix"],
twr: true,
ix: ""
},
    
{
path:'vulval',
age:0,
sex:"female",
symptoms:["vulvalLump"],
twr: true,
ix: ""
},
   
{
path:'vaginal',
age:0,
sex:"female",
symptoms:["vaginalMass"],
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

{
path:'prostate',
age:0,
sex:"male",
symptoms:["erectileDysfunction"],
twr: false,
ix: "PSA"
},

{
path:'prostate',
age:0,
sex:"male",
symptoms:["haematuria"],
twr: false,
ix: "PSA"
},


{
path:'prostate',
age:0,
sex:"male",
symptoms:["psa","urinaryFrequency"],
twr: true,
ix: ""
},
{
path:'prostate',
age:0,
sex:"male",
symptoms:["psa","erectileDysfunction"],
twr: true,
ix: ""
},

{
path:'prostate',
age:0,
sex:"male",
symptoms:["psa","haematuria"],
twr: true,
ix: ""
},

{
path:'bladder',
age:45,
sex:"male",
symptoms:["haematuria"],
twr: true,
ix: ""
},

{
path:'bladder',
age:45,
sex:"female",
symptoms:["haematuria"],
twr: true,
ix: ""
},

{
path:'bladder',
age:65,
sex:"female",
symptoms:["microHaematuria","freqAndUrgency"],
twr: true,
ix: ""
},

{
path:'bladder',
age:65,
sex:"female",
symptoms:["microHaematuria","wcc"],
twr: true,
ix: ""
},

{
path:'renal',
age:45,
sex:"female",
symptoms:["haematuria"],
twr: true,
ix: ""
},

{
path:'renal',
age:45,
sex:"male",
symptoms:["haematuria"],
twr: true,
ix: ""
},
    
{
path:'testicular',
age:0,
sex:"male",
symptoms:["testisEnlargement"],
twr: true,
ix: ""
},

{
path:'testicular',
age:0,
sex:"male",
symptoms:["testisShape"],
twr: true,
ix: ""
},

{
path:'testicular',
age:0,
sex:"male",
symptoms:["testisOther"],
twr: false,
ix:  "Testicular ultrasound"
},

{
path:'penile',
age:0,
sex:"male",
symptoms:["penileMass"],
twr: true,
ix:  ""
},

{
path:'penile',
age:0,
sex:"male",
symptoms:["foreskin"],
twr: true,
ix:  ""
},
    
{
path:'melanoma',
age:0,
sex:"male",
symptoms:["pigmentedLesion"],
twr: true,
ix:  ""
},

{
path:'melanoma',
age:0,
sex:"female",
symptoms:["pigmentedLesion"],
twr: true,
ix:  ""
},


{
path:'melanoma',
age:0,
sex:"female",
symptoms:["dermoscopyMelanoma"],
twr: true,
ix:  ""
},

{
path:'melanoma',
age:0,
sex:"female",
symptoms:["nodularMelanoma"],
twr: true,
ix:  ""
},

{
path:'squamous',
age:0,
sex:"female",
symptoms:["squamous"],
twr: true,
ix:  ""
},

{
path:'squamous',
age:0,
sex:"male",
symptoms:["squamous"],
twr: true,
ix:  ""
},

{
path:'basal',
age:0,
sex:"male",
symptoms:["basal"],
twr: false,
ix:  ""
},

{
path:'basal',
age:0,
sex:"male",
symptoms:["basalConcerning"],
twr: true,
ix:  ""
},

{
path:'basal',
age:0,
sex:"female",
symptoms:["basalConcerning"],
twr: true,
ix:  ""
},

{
path:'laryngeal',
age:45,
sex:"female",
symptoms:["hoarse"],
twr: true,
ix:  ""
},

{
path:'laryngeal',
age:45,
sex:"male",
symptoms:["hoarse"],
twr: true,
ix:  ""
},

{
path:'laryngeal',
age:45,
sex:"male",
symptoms:["neckLump"],
twr: true,
ix:  ""
},

{
path:'oral',
age:0,
sex:"male",
symptoms:["oralUlcer"],
twr: true,
ix:  ""
},
{
path:'oral',
age:0,
sex:"female",
symptoms:["oralUlcer"],
twr: true,
ix:  ""
},

{
path:'oral',
age:0,
sex:"male",
symptoms:["neckLump"],
twr: true,
ix:  ""
},

{
path:'oral',
age:0,
sex:"male",
symptoms:["oralLump"],
twr: true,
ix:  ""
},

{
path:'oral',
age:0,
sex:"male",
symptoms:["oralRedPatch"],
twr: true,
ix:  ""
},

{
path:'thyroid',
age:0,
sex:"male",
symptoms:["thyroid"],
twr: true,
ix:  ""
},

{
path:'thyroid',
age:0,
sex:"female",
symptoms:["thyroid"],
twr: true,
ix:  ""
},

{
path:'cns',
age:25,
sex:"female",
symptoms:["cns"],
twr: true,
ix: "MRI brain"
},

{
path:'cns',
age:24,
sex:"female",
symptoms:["cns"],
twr: true,
ix:  "MRI brain"
},

{
path:'cns',
age:0,
sex:"male",
symptoms:["cns"],
twr: true,
ix: "MRI brain"
},

{
path:'leukaemia',
age:24,
sex:"male",
symptoms:["petechiae"],
twr: true,
ix:  ""
},

{
path:'leukaemia',
age:24,
sex:"female",
symptoms:["hepatosplenomegaly"],
twr: true,
ix:  ""
},

{
path:'leukaemia',
age:25,
sex:"male",
symptoms:["petechiae"],
twr: false,
ix: "FBC"
},

{
path:'leukaemia',
age:25,
sex:"female",
symptoms:["hepatosplenomegaly"],
twr:false,
ix: "FBC"
},

{
path:'leukaemia',
age:25,
sex:"male",
symptoms:["pallor"],
twr: false,
ix: "FBC"
},
    
{
path:'leukaemia',
age:25,
sex:"female",
symptoms:["fatigue"],
twr:false,
ix: "FBC"
},

{
path:'leukaemia',
age:25,
sex:"male",
symptoms:["fever"],
twr: false,
ix: "FBC"
},
        
{
path:'leukaemia',
age:25,
sex:"female",
symptoms:["infection"],
twr:false,
ix: "FBC"
},

{
path:'leukaemia',
age:25,
sex:"male",
symptoms:["lymphadenopathy"],
twr: false,
ix: "FBC"
},
            
{
path:'leukaemia',
age:25,
sex:"female",
symptoms:["bruising"],
twr:false,
ix: "FBC"
},
    
{
path:'leukaemia',
age:25,
sex:"male",
symptoms:["bleeding"],
twr: false,
ix: "FBC"
},
                
{
path:'myeloma',
age:60,
sex:"male",
symptoms:[ "bonePain"],
twr: false,
ix:"Bone Profile"
}, 

{
path:'myeloma',
age:60,
sex:"male",
symptoms:[ "bonePain"],
twr: false,
ix:  "FBC"
}, 

{
path:'myeloma',
age:60,
sex:"female",
symptoms:[ "bonePain"],
twr: false,
ix: "ESR"
}, 

{
path:'myeloma',
age:60,
sex:"male",
symptoms:["bonePain"],
twr: false,
ix:"Plasma viscosity"
},

{
path:'myeloma',
age:60,
sex:"male",
symptoms:["backPain"],
twr: false,
ix:  "Bone profile"
}, 

{
path:'myeloma',
age:60,
sex:"female",
symptoms:[ "backPain"],
twr: false,
ix:"Plasma viscosity"
},

{
path:'myeloma',
age:60,
sex:"female",
symptoms:["hypercalcaemia"],
twr: false,
ix:"Plasma Protein electrophoresis"
},

{
path:'myeloma',
age:60,
sex:"male",
symptoms:["leukopenia"],
twr: false,
ix:"Plasma Protein electrophoresis"
},

{
path:'myeloma',
age:60,
sex:"female",
symptoms:["hypercalcaemia"],
twr: false,
ix:"Urine Bence-Jones protein"
},

{
path:'myeloma',
age:60,
sex:"male",
symptoms:["leukopenia"],
twr: false,
ix: "Urine Bence-Jones protein"
},

{
path:'myeloma',
age:0,
sex:"female",
symptoms:["esr"],
twr: false,
ix:"Plasma Protein electrophoresis"
},

{
path:'myeloma',
age:0,
sex:"male",
symptoms:["esr"],
twr: false,
ix:"Plasma Protein electrophoresis"
},


{
path:'myeloma',
age:60,
sex:"male",
symptoms:["bence"],
twr: true,
ix:""
},

{
path:'myeloma',
age:60,
sex:"male",
symptoms:["electrophoresis"],
twr: true,
ix:""
},

{
path:'nonHodgkins',
age:0,
sex:"male",
symptoms:["lymphadenopathy"],
twr: true,
ix:""
},

 
{
path:'nonHodgkins',
age:0,
sex:"female",
symptoms:["hepatosplenomegaly"],
twr: true,
ix:""
},
 
{
path:'nonHodgkins',
age:0,
sex:"male",
symptoms:["splenomegaly"],
twr: true,
ix:""
},

{
path:'hodgkins',
age:0,
sex:"male",
symptoms:["lymphadenopathy"],
twr: true,
ix:""
},

{
path:'boneSarcoma',
age:0,
sex:"male",
symptoms:["xrBoneSarcoma"],
twr: true,
ix:""
},

{
path:'boneSarcoma',
age:0,
sex:"female",
symptoms:["xrBoneSarcoma"],
twr: true,
ix:""
},

{
path:'boneSarcoma',
age:0,
sex:"female",
symptoms:["bonePain"],
twr: false,
ix:"Bone XR (urgent)"
},

{
path:'boneSarcoma',
age:0,
sex:"male",
symptoms:["boneLump"],
twr: false,
ix:"Bone XR (urgent)"
},

{
path:'softTissueSarcoma',
age:25,
sex:"male",
symptoms:["stLump"],
twr: false,
ix: "Soft Tissue Ultrasound"
},
 
{
path:'softTissueSarcoma',
age:25,
sex:"female",
symptoms:["stLump"],
twr: false,
ix: "Soft Tissue Ultrasound"
},

{
path:'softTissueSarcoma',
age:25,
sex:"female",
symptoms:["usSarcoma"],
twr: true,
ix: ""
},

 
{
path:'softTissueSarcoma',
age:0,
sex:"female",
symptoms:["stLump"],
twr: false,
ix: "Soft Tissue Ultrasound (urgent)"
},

{
path:'softTissueSarcoma',
age:0,
sex:"female",
symptoms:["usSarcoma"],
twr: true,
ix: ""
},

{
path:"neuroblastoma",
age:0,
sex:"female",
symptoms:["abdoMass"],
twr: true,
ix: ""
},

{
path:"neuroblastoma",
age:0,
sex:"male",
symptoms:["upperAbdoMass"],
twr: true,
ix: ""
},

{
path:"neuroblastoma",
age:0,
sex:"female",
symptoms:["pelvicMass"],
twr: true,
ix: ""
},

{
path:"neuroblastoma",
age:0,
sex:"male",
symptoms:["hepatosplenomegaly"],
twr: true,
ix: ""
},

{
path:"neuroblastoma",
age:0,
sex:"female",
symptoms: ["splenomegaly"],
twr: true,
ix: ""
},

{
path:"neuroblastoma",
age:0,
sex:"female",
symptoms:["LiverGbMass"],
twr: true,
ix: ""
},

{
path:"retinoblastoma",
age:0,
sex:"female",
symptoms:["lossRedReflex"],
twr: true,
ix: ""
},

{
path:"retinoblastoma",
age:0,
sex:"female",
symptoms:["lossRedReflex", "squint"],
twr: false,
ix: ""
},

{
path:"wilms",
age:0,
sex:"female",
symptoms:["abdoMass"],
twr: true,
ix: ""
},

{
path:"wilms",
age:0,
sex:"male",
symptoms:["upperAbdoMass"],
twr: true,
ix: ""
},

{
path:"wilms",
age:0,
sex:"female",
symptoms:["pelvicMass"],
twr: true,
ix: ""
},

{
path:"wilms",
age:0,
sex:"male",
symptoms:["hepatosplenomegaly"],
twr: true,
ix: ""
},

{
path:"wilms",
age:0,
sex:"female",
symptoms: ["splenomegaly"],
twr: true,
ix: ""
},

{
path:"wilms",
age:0,
sex:"female",
symptoms:["LiverGbMass"],
twr: true,
ix: ""
},

{
path:"wilms",
age:0,
sex:"female",
symptoms:["haematuria"],
twr: true,
ix: ""
},  

{
path:"childConcern",
age:0,
sex:"female",
symptoms:["childConcern"],
twr: true,
ix: ""
}, 

{
path:"childConcern",
age:0,
sex:"male",
symptoms:["childConcern"],
twr: true,
ix: ""
}, 

{
path:"nonSpecific",
age:0,
sex:"male",
symptoms:["abdoPain"],
twr: true,
ix: ""
},  

{
path:"nonSpecific",
age:0,
sex:"male",
symptoms:["bonePain"],
twr: true,
ix: ""
}, 

{
path:"nonSpecific",
age:0,
sex:"male",
symptoms:["nonSpecPain"],
twr: true,
ix: ""
}, 

{
path:"nonSpecific",
age:0,
sex:"male",
symptoms:["weightLoss"],
twr: true,
ix: ""
},  

{
path:"nonSpecific",
age:0,
sex:"male",
symptoms:[ "fatigue"],
twr: true,
ix: ""
}, 

{
path:"nonSpecific",
age:0,
sex:"male",
symptoms:["malaise"],
twr: true,
ix: ""
}, 
{
path:"nonSpecific",
age:0,
sex:"male",
symptoms:["distension"],
twr: true,
ix: ""
},  

{
path:"nonSpecific",
age:0,
sex:"male",
symptoms:["dvt"],
twr: false,
ix: ""
}, 

{
path:"nonSpecific",
age:0,
sex:"male",
symptoms:["appetiteLoss"],
twr: true,
ix: ""
}, 

]

export default nicePaths