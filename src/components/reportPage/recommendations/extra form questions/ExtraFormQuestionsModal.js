import React, { useContext, useState }  from 'react';
import { Box, Typography, Modal } from '@mui/material';
import { Formik } from 'formik';
import symptomHandler from '../../../../utilities/symptomHandler';
import { SymptomDetailsContext } from '../../../../utilities/context';
import generic from '../../../../utilities/clinic questions/genericClincQuestions';
import pathwayQuestionIndex from '../../../../utilities/clinic questions/pathwayQuestionIndex';
import { useEffect } from 'react';
import ExtraFormQuestions from './extraformquestions';
import whichHospital from '../../../../utilities/clinic questions/whichhospitalquestion';
import nonRdcQuestions from '../../../../utilities/clinic questions/nonrdcquestions';



function ExtraFormQuestionsModal(props){

const style={
    position: 'absolute',
    top: '50%',
    left: '53%',
    transform: 'translate(-50%, -50%)',
    width: 480,
    maxHeight:"90%",
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
    overflow:"scroll"
    };

    const {genericQuestionsAsked, setGenericQuestionsAsked, clinicQuestions, setClinicQuestions}= useContext(SymptomDetailsContext)
    const [formQuestions, setFormQuestions]= useState([])

    useEffect(()=>{
    let questionsForForm=[whichHospital(props.path, props.pathwayType)]
      if (props.pathwayType==="rdc")
        {
    if (!genericQuestionsAsked)
        {
        questionsForForm.push(...generic)    
        }
    let path= `${props.path}Path`
    if (pathwayQuestionIndex.hasOwnProperty(path))
        {
        questionsForForm.push(...pathwayQuestionIndex[path])
        }
      }
      else
        {
        questionsForForm.push(...nonRdcQuestions)
        }
    setFormQuestions(questionsForForm)
    
},[genericQuestionsAsked])


let initialValues={}
 useEffect(()=>{createInitialValues()},[formQuestions])

const createInitialValues=()=>
    {
    formQuestions.forEach((question)=> 
        {
        initialValues[question["label"].replaceAll(" ","_")]=""
        })
    }

const handleClose=()=>{
  if (props.pathwayType === "rdc)")
    {
    setGenericQuestionsAsked(true)
    }
    props.setModalOpen(false)
  }

   

return(
<Modal
  open={props.modalOpen}
  onClose={handleClose}
  aria-labelledby="modal-modal-title"
  aria-describedby="modal-modal-description"
>
  <Box sx={style}>
    <Typography id="modal-modal-title" variant="h6" component="h2">
     Extra questions for a {props.readablePath} referal
    </Typography>
    <Typography variant='subtext3'></Typography>
   <Box sx={{m:2}}>
    <ExtraFormQuestions initialValues={initialValues} questions={formQuestions} setClinicQuestions={setClinicQuestions} handleClose={handleClose}/>
  </Box>
  </Box>
</Modal>)

}

export default ExtraFormQuestionsModal