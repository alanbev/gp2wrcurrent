/*

return ( <Grid item alignSelf="auto" xs={2} sm={4} md={4} key={props.key}>
        {isShownSex && (<Accordion  defaultExpanded={isShown} expanded={expanded === blockName || isShown}
            onChange={handleChange(blockName)}
            sx={{ border: '1px solid gray', p: 1, m: 1 }} id={blockName}>
            <AccordionSummary><Typography variant="h6"> {props.eachTypeOfSymptom[0]} </Typography></AccordionSummary>
            {isShown && (<AccordionDetails >{props.eachTypeOfSymptom[1]}</AccordionDetails>)}
        </Accordion>)}
        </Grid>



.expandedGrid{
    flex-grow: 100%;
    min-height: 30%;
    position: fixed;
    z-index: 2000;   ;
  }

  .collapsedGrid{
    height: auto;
    position: fixed;
    z-index: 1000;
  }
  .blocktitle{
    font-family: Arial, Helvetica, sans-serif;
    font-weight: bold;
    foneblocktitle{
      font-family: Arial, Helvetica, sans-serif;
      font-weight: bold;
      font-size: 20px;
      margin-bottom: 10px;
      min-width: 30%;
      }
  
  .questionblock{
    background-color: antiquewhite;
    border:black solid ;
    margin: 20px;
    align-self: flex-start;
    }
  
    .widequestionblock{
      background-color: antiquewhite;
      border:black solid ;
      margin: 20px;
      min-width: 30%;
      align-self: flex-start;
      }t-size: 20px;
    margin-bottom: 10px;
    }




    <FormLabel id={labelNoSpace} sx={{color:"black"}}>{props.symptom.label}</FormLabel>
      <RadioGroup
        aria-labelledby = {props.symptom.label}
        defaultValue = "undefined"
        name = {labelNoSpace}>
        {buttons}

        const buttons=props.symptom.options.map((element) => 
            <FormControlLabel value={element}  control={<Radio />} label={element} sx={{margin:0.1}}/>)

}


initialValuesBuilder:(questions)=>
    {
  
    let newObject={}
    const keylist = questions.map(item=>{return item["label"]})
    for(const eachKey of keylist)
        {
        let eachKeyNoWhitespace= eachKey.replaceAll(" ","_")
        newObject[eachKeyNoWhitespace]=""
        }
    return newObject
    },

    <FormControl> 
    <Box sx={{border:"solid", borderColor:"grey.300",borderRadius:"10px", maxHeight:"30%", width:"fit-content", margin:1}}>

      <FormLabel id={labelNoSpace} name = {labelNoSpace} sx={{color:"black"}}>{props.symptom.label}</FormLabel>
    <FormGroup
      aria-labelledby = {props.symptom.label}
      defaultValue = "undefined"
    >
      {buttons}
    </FormGroup>
    
    import React, { useState } from 'react';
import { Formik, formik } from 'formik';
import  {Box, FormControl, FormLabel, Radio,  RadioGroup, FormControlLabel } from '@mui/material/';


function RadioButtonQuestion(props) {
    const name=props.symptom.name

  const onChange=(e)=>{props.onChange(e.target.name, e.target.id)}


    const buttons=props.symptom.options.map((element, index) => 
    <FormControlLabel value={element}  control={<Radio id={element} onClick={(e)=>{onChange(e) }}/>} label={element} sx={{margin:0.1}}key={index} />)

    return (
     <FormControl> 
      <Box sx={{border:"solid", borderColor:"grey.300",borderRadius:"10px", width:"fit-content", margin:1}}>

        <FormLabel id={name} sx={{color:"black"}}>{props.symptom.label}</FormLabel>
      <RadioGroup
        aria-labelledby = {props.symptom.label}
        defaultValue = "undefined"
        name = {name} >
        {buttons}
      </RadioGroup>
    
    </Box>
</FormControl>
    );
}

export default RadioButtonQuestion;



<ExtraFormQuestionsModal path={props.pathway} readablePath={props.readablePath} modalOpen={efcModalOpen} setModalOpen={setEfcModalOpen} pathwayType={"rdc"}/>
  </Box>
    */

  //"react-scripts test"