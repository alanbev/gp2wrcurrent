import investigationTypes from "./investigationTypes"

const investigationSorter=(uniqueInvestigations)=>  
{
let investigationsArray={}
for (let key in investigationTypes)
    {
    investigationsArray[key]={}
    investigationTypes[key].forEach(element => {
    if (uniqueInvestigations.includes(element)) 
        {
        investigationsArray[key][element] = false
        }
    });
    }

return investigationsArray
}






export default investigationSorter