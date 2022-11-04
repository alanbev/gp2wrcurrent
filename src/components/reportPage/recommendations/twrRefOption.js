import React, { useState, useContext, useEffect } from 'react';
import { Box  } from '@mui/material';
import { SymptomDetailsContext } from '../../../utilities/context';
import ExtraFormQuestionsModal from './extra form questions/ExtraFormQuestionsModal';

function TwrRefOptions(props) {
const [pathwaySelected, setPathwaySelected]=useState(false)
const {rdc, setRdc} = useContext(SymptomDetailsContext )
const [modalOpen, setModalOpen] = useState(false)

const clickFunction=()=>{
  let newRdc= rdc  
  
  setPathwaySelected((pathwaySelected ===true ? false : true))
  if (!pathwaySelected)
    {
    setModalOpen(true )
   newRdc.push(props.readablePath)
    }
  else
    {
      for( let index = 0; index < rdc.length; index ++)
        { 
        
        if ( newRdc[index] === props.readablePath) 
          { 
            newRdc.splice(index, 1); 
          }
        }
    }
  setRdc(newRdc)
  }
return (  
<>
    <div id="twrOption">
       Refer under {props.readablePath} Two Week Rule Pathway < button id={props.pathway} onClick={clickFunction}>{(pathwaySelected ? "Remove from Order" : "Add to Order")} </button> </div>
       <Box>
       <ExtraFormQuestionsModal path={props.pathway} readablePath={props.readablePath} modalOpen={modalOpen} setModalOpen={setModalOpen} pathwayType={"rdc"}/>
       </Box>
</>
    );
}

export default TwrRefOptions;