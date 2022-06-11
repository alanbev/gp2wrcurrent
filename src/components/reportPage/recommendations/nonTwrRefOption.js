import React from 'react';
import { useNavigate } from 'react-router-dom';


function NonTwrRefOption(props) {

  const navigate=useNavigate()
  const clickFunction=()=>{}

  return (  
  <>
      <div id="twrOption">Make {props.readablePath} referal (not Two Week Rule) <button id="nonTWR" onClick={clickFunction}>Add to Order </button> </div>
  </>
      );
  }

export default NonTwrRefOption;