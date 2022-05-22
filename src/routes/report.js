import '../css/App.css';
import React,{createContext} from'react';
import reportUtils from '../utilities/reportutils.js'
import PathDisplayBlock from '../components/reportPage/recommendations/pathsdisplayblocks.js';
import Investigations from '../components/reportPage/investigations/investigations.js';
import { Grid, Typography } from  '@mui/material';
import SymptomBox from '../components/reportPage/symptoms/symptomBox';


function Report(props)
{
 
   
  let modifiedFormData=reportUtils.ValidateTwr(props.formData)
  const FormDataContext=createContext(modifiedFormData)
  
  let pathBlocks=modifiedFormData.sortedPaths.map((eachPath,index)=><PathDisplayBlock eachPath={eachPath} modifiedFormData={modifiedFormData} key={index}/>)

  let investigationBlock=<Investigations formData={props.formData}/>

   return(
     <main>
   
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
  <SymptomBox formData={props.formData}/>
  </Grid>
   <Grid item xs={12} sm={12} md={12}>
    <Typography variant='h4'  sx={{ p:1 }}> Recommended Investigations</Typography>
  
     {investigationBlock}
  </Grid>
  </Grid>
</Grid>
  </Grid>
  
  </main>
)
}

export default Report
