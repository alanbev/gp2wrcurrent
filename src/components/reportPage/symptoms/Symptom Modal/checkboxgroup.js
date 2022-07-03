import React, {  } from 'react';
import {Field, ErrorMessage } from 'formik';
import  {Box, } from '@mui/material/';



function CheckboxGroup(props) {

    const { label, name, optionObject, ...rest } = props.symptom
    return (
        <Box  sx={{border:"solid", borderColor:"grey.300",borderRadius:"10px", width:"auto", margin:1}}>

        <label> {label} </label>
        <Field  name={name} {...rest}>
{({field }) => {
         return optionObject.map( (option) =>{
            return (
                <React.Fragment  key = {option.key}>
                    <p>
                    <input
                    type = "checkbox"
                    id =  {option.value}
                    {...field}
                    value = {option.value}
                    checked = {field.value.includes(option.value)}
                    />
                <label htmlFor = {option.value}> {option.key} </label>
                </p>
                </React.Fragment>
                )
            })
        }}
       </Field>
        </Box>
     
     );
}

export default CheckboxGroup;
