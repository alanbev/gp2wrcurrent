import '../css/App.css';
import React, { useState, useRef}from'react';
import { useNavigate } from 'react-router-dom'
import reportUtils from '../utilities/reportutils.js'
import PathDisplayBlock from '../components/reportPage/recommendations/pathsdisplayblocks.js';
import Investigations from '../components/reportPage/investigations/investigations.js';
import { Grid, Typography, Button } from  '@mui/material';
import SymptomBox from '../components/reportPage/symptoms/symptomBox';
import { SymptomDetailsContext } from '../utilities/context.js'


function Report(props)
{
 const [extraSymptomDetails, setExtraSymptomDetails] = useState([]) 
 const [story,setStory] = useState()
 const [ixList, setIxList] = useState([])
 const [rdc, setRdc] =useState([])
 const [nonRdc,setNonRdc] =useState([])
 const [genericQuestionsAsked, setGenericQuestionsAsked]= useState(false)
 const [ clinicQuestions, setClinicQuestions] = useState({rdc:{},nonRdc:{}})
 const [formData, setFormData]=useState((props.formData))
 const modifiedFormData=useRef()
 const navigate = useNavigate();

 

 modifiedFormData.current=reportUtils.ValidateTwr(formData)

  let pathBlocks=modifiedFormData.current.sortedPaths.map((eachPath,index)=><PathDisplayBlock eachPath={eachPath} modifiedFormData={modifiedFormData.current} key={index}/>)

let investigationBlock=<Investigations formData={formData}/>
 
const showOutcome = () => 
{  
let outcome ={
story:"",

investigations:{
  blood:[],
  urine:[],
  stool:[],
  imaging:[],
  endoscopy:[],
  },
clinics:{
  rdc:[],
  nonRdc:[]
  },
clinicInfo:clinicQuestions,
symptoms:formData.symptomList,
SymptomDetails:extraSymptomDetails,
}

outcome.story = story

for (let ixType in ixList)
  {
    for (let ix in ixList[ixType])
      {
      if (ixList[ixType][ix] === true)
        {outcome.investigations[ixType].push(ix)}
      }
  }

outcome.clinics.rdc.push(...rdc)
outcome.clinics.nonRdc.push(...new Set(nonRdc))
props.setOutcomeData(outcome)
navigate('../Outcome')
}

   return(
     <SymptomDetailsContext.Provider value = {{ 
      extraSymptomDetails, setExtraSymptomDetails,
      story, setStory, 
      ixList,setIxList, 
      rdc, setRdc, nonRdc, 
      setNonRdc,
      genericQuestionsAsked, setGenericQuestionsAsked,
      clinicQuestions, setClinicQuestions }}>
   
   <Grid container >
   
    <Grid item alignSelf="auto" height="fit-content" position="relative" xs={12} sm={12} md={9} key={props.key} sx={{borderRight:"black solid"}} >

   <Grid container >
    <Grid item xs={12} sm={12} md={12}>
       <Typography variant='h4' align="center" sx={{ p:1 }}>  NICE Recommendations</Typography>
       </Grid>
     {pathBlocks}
   </Grid>
   </Grid>
   <Grid item  xs={12} sm={12} md={3}>
   <Grid container> 
   <Grid item xs={12} sm={12} md={12}sx={{borderBottom:"black solid"}} >

   <Typography variant="h4" sx={{ p:1 }}> Symptoms </Typography>
  <SymptomBox formData={props.formData} melanomaSevenPoint={props.melanomaSevenPoint} idaValues={props.idaValues}/>
  </Grid>
   <Grid item xs={12} sm={12} md={12}>
    <Typography variant='h4'  sx={{ p:1 }}> Recommended Investigations</Typography>
  
     {investigationBlock}
  </Grid>
  </Grid>
</Grid>
<Grid>
<Button size='large' variant='contained' onClick={showOutcome}> Finished</Button>
</Grid>
  </Grid>
  </SymptomDetailsContext.Provider>
)
}

export default Report
