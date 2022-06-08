import React, { useState } from 'react';
import { Formik, formik } from 'formik';
import  {Box, FormControl, FormLabel, Radio,  RadioGroup, FormControlLabel } from '@mui/material/';


function RadioButtonQuestion(props) {
    const labelNoSpace=props.symptom.label.replaceAll(" ","_")

  const onChange=(e)=>{props.onChange(e.target.name, e.target.id)}


    const buttons=props.symptom.options.map((element, index) => 
    <FormControlLabel value={element}  control={<Radio id={element} onClick={(e)=>{onChange(e) }}/>} label={element} sx={{margin:0.1}}key={index} />)

    return (
     <FormControl> 
      <Box sx={{border:"solid", borderColor:"grey.300",borderRadius:"10px", width:"fit-content", margin:1}}>

        <FormLabel id={labelNoSpace} sx={{color:"black"}}>{props.symptom.label}</FormLabel>
      <RadioGroup
        aria-labelledby = {props.symptom.label}
        defaultValue = "undefined"
        name = {labelNoSpace} >
        {buttons}
      </RadioGroup>
    
    </Box>
</FormControl>
    );
}

export default RadioButtonQuestion;