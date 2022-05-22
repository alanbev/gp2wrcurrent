import symptomsIndex from "../symptom lists/symptomsIndex"

const symptomHandler = {
 createSymptomObject(symptom) 
    {
    const symptomsReturnObject={
    symptomText:"",
    symptomQuestionGroup:""
    }
    for (let symptomGroup of symptomsIndex)
        {
        for (let eachSymptom of symptomGroup[0])
            {
            if (symptom === eachSymptom["symptom"])
                {  
                symptomsReturnObject.symptomText=eachSymptom.displayAs
                if (typeof eachSymptom.questionGroup != 'undefined' &&  eachSymptom.questionGroup != null)
                    {
                    symptomsReturnObject.symptomQuestionGroup=eachSymptom.questionGroup
                    }
                return symptomsReturnObject
                }
            }
        }


}
}


export default symptomHandler