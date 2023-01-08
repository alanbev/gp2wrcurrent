import reportUtils from '../utilities/report/reportutils.js'
import {describe, expect, it} from '@jest/globals';
import nicePaths from './nicepaths.js'

nicePaths.forEach((condition)=>
{
   let formData={}
    formData.age=condition.age
    formData.sex=condition.sex
    formData.symptomList=[]
    formData.symptomList.push(...condition.symptoms)

    condition.symptoms.forEach((symptom)=>
    {
    formData[symptom]=true
    })

    let testData=reportUtils.ValidateTwr(formData)
    let path=condition.path
    testData.investigations.push("") 

    describe("RDC clinic conditions",()=>{it(`Triggers correct two week rule valid criteria for a ${condition.sex} aged ${condition.age} with symptoms of ${condition.symptoms} on ${condition.path} pathway`, ()=>
    {expect (testData.twrValid[path]).toEqual(condition.twr)})})

    describe("NICE recommended investigation", ()=>{it(`Recommends correct investigation for a ${condition.sex} aged ${condition.age} and symptoms ${condition.symptoms} on ${condition.path} pathway`, () => {expect(testData.investigations).toContain(condition.ix)})})
})