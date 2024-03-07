/* THis version of the validator has been superceeded due to the introduction of amendments to the NG1colorectal pathway in */


const validateColo=(formData)=>//check NG12 criteria
{


const refer = "NICE recommends an RDC referral"

const consider = "Nice recommends considering RDC referral if appropriate"

const fitNegativeMessage =" however patients with negative FIT tests who do not have overt rectal bleeding, a palpable rectal or abdominal mass or Iron Deficiency anaemia have a very low risk of colorectal cancer and, in accordance with LSC Cancer Alliance policy,  are only likely to be offered a colorectal RDC appointment or investigation in exceptional circumstances"

const fitRecommendedMessage="The patient does not meet the NICE criteria for Two week rule colorectal referral but on the basis of their symtoms, FIT testing is recommended with consideration of a colorectal 2wr referral if FIT +ve."

let message =""

if ((formData.age>=40 && formData.weightLoss && formData.abdoPain)
||(formData.age>=50 && formData.rectalBleeding)
||(formData.age>=60 && (formData.idAnaemia || formData.cobh))
||(formData.fit))
    {
    formData.twrValid.colorectal=true
    message += refer
    }

else if((formData.rectalMass)
||(formData.abdoMass)
||(formData.rectalBleeding && (formData.abdoPain || formData.cobh || formData.weightLoss || formData.abdoMass ||formData.idAnaemia)))
    {
    formData.twrValid.colorectal=true
    message += consider
    }

else if( (formData.cobh || formData.idAnaemia)//check DG30 criteria for recommending FIT test
||(formData.age>=50 && (formData.abdoPain || formData.weightLoss)) 
||(formData.age>=60 && formData.anaemia) )
    {
    message += fitRecommendedMessage
    formData.investigations.push("FIT tests")
    }

if (formData.twrValid.colorectal && !(formData.fit || formData.idAnaemia || formData.rectalBleeding || formData.rectalMass || formData.abdoMass ))
    {
    message += fitNegativeMessage
    }

formData.message.colorectal = message

return formData
}

export default validateColo