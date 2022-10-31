import React, { useState, useContext } from 'react';
import clinicRequirements from '../../../utilities/clinic requirements/clinicrequirements';
import { SymptomDetailsContext } from '../../../utilities/context';


function NonTwrRefOption(props) {
  const [pathwaySelected, setPathwaySelected]=useState(false)
  const {nonRdc,setNonRdc} = useContext(SymptomDetailsContext )
  const clickFunction=()=>{
    let newNonRdc=nonRdc  
      if (clinicRequirements.hasOwnProperty(props.pathway))
      {
      //display requirements form
      }
    (setPathwaySelected(pathwaySelected ===true ? false : true))
    if (!pathwaySelected)
      {
     newNonRdc.push(props.readablePath)
      }
    else
      {
        for( let index = 0; index < nonRdc.length; index ++)
          { 
          
          if ( newNonRdc[index] === props.readablePath) 
            { 
              newNonRdc.splice(index, 1); 
            }
          }
      }
    setNonRdc(newNonRdc)
    console.log(nonRdc)
    
    }
  return (  
  <>
      <div id="twrOption">
        Refer to {props.readablePath} (Not RDC) 
        < button id={props.pathway} onClick={clickFunction}>{(pathwaySelected ? "Remove from Order" : "Add to Order")} </button> </div>
  </>
      );
  }
  
  

export default NonTwrRefOption;