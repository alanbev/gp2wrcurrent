import React, { useState } from 'react';
import { Formik, formik } from 'formik';
import  {Box, FormControl, FormLabel, Radio,  FormGroup, FormControlLabel,Checkbox } from '@mui/material/';


function CheckboxGroupQuestion(props) {
    const labelNoSpace=props.symptom.label.replaceAll(" ","_")

const onChange=(e)=>{props.onChange(e.target.name, e.target.id)}


        const buttons=props.symptom.options.map((element, index) => 
          <FormControlLabel value={element}  control={<Checkbox   name = {labelNoSpace} id={element} onClick={(e)=>{onChange(e)}} />} label={element} sx={{margin:0.1}} key={index}/>)

    return (
     <FormControl> 
      <Box sx={{border:"solid", borderColor:"grey.300",borderRadius:"10px", maxHeight:"30%", width:"fit-content", margin:1}}>

        <FormLabel id={labelNoSpace} name = {labelNoSpace} sx={{color:"black"}}>{props.symptom.label}</FormLabel>
      <FormGroup
        aria-labelledby = {props.symptom.label}
        defaultValue = "undefined"
      >
        {buttons}
      </FormGroup>
    
    </Box>
</FormControl>
    );
}

export default CheckboxGroupQuestion