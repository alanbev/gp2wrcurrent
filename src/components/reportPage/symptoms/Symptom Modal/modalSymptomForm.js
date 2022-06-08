import React, { useState, useEffect, useRef, useContext } from 'react';
import { Container, Alert, Typography, Button, Box, Grid } from '@mui/material';
import { Formik, Form, Field, ErrorMessage, validateYupSchema } from 'formik';
import * as Yup from 'yup'
import extraSymptomsIndex from '../../../../symptom lists/symptomsExtraInfo/extraSymptomsIndex';
import symptomHandler from '../../../../utilities/symptomHandler';
import RadioButtonQuestion from './radioButtonQuestion';
import CheckboxGroupQuestion from './checkboxGroupQuestion';
import { SymptomDetailsContext } from '../../../../utilities/context.js'




function ModalSymptomForm(props){

const {extraSymptomDetails, setExtraSymptomDetails} = useContext(SymptomDetailsContext) 

const symptomGroup=props.symptomObject["symptomQuestionGroup"]
 const extraSymptoms = extraSymptomsIndex[symptomGroup]

 const initialValues= symptomHandler.initialValuesBuilder(extraSymptoms)
   initialValues["symptom"]=props.symptomObject["symptomText"]
   initialValues["symptomGroup"]=props.symptomObject["symptomQuestionGroup"]


const formValues=useRef()

 const validationSchema={}
 
 const onSubmit=(values)=>
   {
    extraSymptomDetails.push(values)
    setExtraSymptomDetails(extraSymptomDetails)
    props.handleClose()
   }


const onChange=(symptom,element)=>{;
initialValues[symptom]=element}

 let formQuestions=extraSymptoms.map((symptom, index)=>
    {
 switch(symptom["controlType"])
    {
    case "radio button":
       return (<Grid item xs={6} sm={4} key={index}> <RadioButtonQuestion  symptom={symptom}  onChange={onChange} key={0} /> </Grid>)

    case "checkbox group":
        return (<Grid item xs={6} sm={4} key={index}> <CheckboxGroupQuestion  symptom={symptom} onChange={onChange}  key={0} /> </Grid>)





    default:{return(<></>)}
 }

})

 
return(

        <Formik
        initialValues={initialValues}
        onSubmit={onSubmit}
        //validationSchema={validationSchema}
        innerRef={formValues}
        >


        <Form>
            <span> Form Goes Here</span>
        <Box>
        <Grid container>
        {formQuestions}
       </Grid> 
       </Box>
        <Button sx={{ m: 1 }} variant='contained' size="small" type='submit'>Submit</Button>
        
        </Form>
      </Formik>

)



}
export default ModalSymptomForm