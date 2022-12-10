import React, { useContext, useState }  from 'react';
import { Box, Typography, Modal } from '@mui/material';
import { useEffect } from 'react';
import ExceptionalFormQuestions from './exeptionalformquestions';
import reportUtils from '../../../../utilities/report/reportutils';


function ExceptionalFormQuestionsModal(props){


  const style={
    position: 'absolute',
    top: '50%',
    left: {xs:"37%", sm:"30%"},
    transform: 'translate(-30%, -50%)',
    flex: {xs:"50%", sm:"90%"},
    display:"flex block",
    maxHeight:"90%",
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
    overflow:"scroll"
    };



const handleClose=()=>{props.setModalOpen(false)}

return(
<Modal
  open={props.modalOpen}
  onClose={handleClose}
  aria-labelledby="modal-modal-title"
  aria-describedby="modal-modal-description"
>
  <Box sx={style}>
    <Typography id="modal-modal-title" variant="h6" component="h2">
  If you have reason to make an urgent RDC referal that is not covered by NG12 referal guidelines, please document this here. If you are not sure if RDC referal is needed, consider making an Advice and Guidance request.
    </Typography>
    <Typography variant='subtext3'></Typography>
   <Box sx={{m:2}}>
    <ExceptionalFormQuestions setModalOpen={props.setModalOpen}/>
  </Box>
  </Box>
</Modal>)

}

export default ExceptionalFormQuestionsModal