
import symptomsIndex from "../symptom lists/symptomsIndex"

const symptomHandler = {
 createSymptomObject:(symptom)=> 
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
                else
                 {
                symptomsReturnObject.symptomQuestionGroup=[]
                 }

                return symptomsReturnObject
                }
            }
        }
    },

initialValuesBuilder:(questions)=>
    {
    let newObject={}
    questions.forEach(item => {
    
        let label=item["label"]
        let labelNoWhitespace= label.replaceAll(" ","_")
        if (item["controlType"] === "checkbox group")
            {
            newObject[labelNoWhitespace]=[] //initailise array to recieve multiple values if checkbox gropu
            }
        else 
            {
             newObject[labelNoWhitespace]="" //otherwise initialise string
            }
        })
    return newObject
    },


ListOptions:(optionsArray, control)=>
    { //generates option lists for modal symptom form items
    let options=[]

    if (control==="dropdown")
        {
        options.push({key:"Select an option", value: ""})
        }
    
    optionsArray.forEach(item=>
        {
        let newEntry = {key:item, value:item}
        options.push(newEntry)
        })
    return options
    },

writeSymptomText:(extraSymptomDetails)=>
    {

let paragraph = "The patient complains of "
/*Character: undefined
: undefined
Present_for_several:: "Days"
Severity: undefined
Site(s): undefined
When_present: undefined
symptom: "Chest pain"
symptomGroup: "trunkPain"*/
const endList=["Frequency", "Present_for_several:"]
const middleList=["Site", "Site(s)", "symptom"]
 let symptomCount=extraSymptomDetails.length
extraSymptomDetails.forEach(element => { 
    let beginning="" 
    let middle =""
    let end=""
    let sentence=""
    symptomCount -= 1
    for (let item in element)
        {
        if(typeof(element[item])!=="undefined" && element[item] !== null && item !== "symptomGroup")
            {
                
            if (!endList.includes(item) && !middleList.includes(item))
                {
                beginning += `${element[item].toLowerCase()}, `
                }
            else if (!endList.includes(item))
                {
                middle += `${element[item].toLowerCase()} `
                }
            else 
                {
                if (item === "Present_for_several:")
                    {
                     end += " for several "   
                    } 
                end +=   `${element[item].toLowerCase()}`
                }
            
           
            }
            sentence = beginning + middle + end

            let ender=""
            switch (symptomCount){
                case 0: ender=". "
                break
                case 1: ender=" and "
                break
                default: ender = "; " }

           sentence += ender
            
        }
    paragraph += sentence

});

return (paragraph)
    }


}




export default symptomHandler