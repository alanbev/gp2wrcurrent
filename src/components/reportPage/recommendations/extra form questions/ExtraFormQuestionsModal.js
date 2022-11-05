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
    const [initialValues, setInitialValues] = useState({})
    let genericQuestions=genericQuestionsAsked

    useEffect(()=>{
    let questionsForForm=[whichHospital(props.path, props.pathwayType)]
      if (props.pathwayType==="rdc")
        {
    if (!genericQuestions)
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
   

    let initial={}
    questionsForForm.forEach((question)=>{
    initial[(question["label"].replaceAll(" ","_"))]=""})
    setInitialValues(initial)
    setFormQuestions(questionsForForm)},[genericQuestionsAsked])//refreshes form questions if a previous form with generic questions has been submitted

  const handleClose =()=>{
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
    <ExtraFormQuestions initialValues={initialValues} questions={formQuestions} setClinicQuestions={setClinicQuestions} path={props.path} pathwayType={props.pathwayType} setModalOpen={props.setModalOpen}/>
  </Box>
  </Box>
</Modal>)

}

export default ExtraFormQuestionsModal