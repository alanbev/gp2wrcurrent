import React, { useState, useContext } from 'react';
import clinicRequirements from '../../../utilities/clinic requirements/clinicrequirements';
import { SymptomDetailsContext } from '../../../utilities/context';

function TwrRefOptions(props) {
const [pathwaySelected, setPathwaySelected]=useState(false)
const {rdc, setRdc} = useContext(SymptomDetailsContext )
const clickFunction=()=>{
  let newRdc= rdc  
    if (clinicRequirements.hasOwnProperty(props.pathway))
    {
    //display requirements form
    }
  (setPathwaySelected(pathwaySelected ===true ? false : true))
  if (!pathwaySelected)
    {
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
  console.log(rdc)
  
  }
return (  
<>
    <div id="twrOption">
       Refer under {props.readablePath} Two Week Rule Pathway < button id={props.pathway} onClick={clickFunction}>{(pathwaySelected ? "Remove from Order" : "Add to Order")} </button> </div>
</>
    );
}

export default TwrRefOptions;