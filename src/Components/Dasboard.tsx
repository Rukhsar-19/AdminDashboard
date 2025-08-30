import React from 'react'
 import "../Styles/Dasboard.css"
 import adminlogo from "../Assests/adminlogo.webp";
// import { Button } from 'react-bootstrap';
 import yellowbulb from "../Assests/yellowbulb.webp";
 import man from "../Assests/man.webp";
 import edit from "../Assests/edit.webp";
 import link from "../Assests/link.webp";
 import purple from "../Assests/purple.webp";
  import share from "../Assests/share.webp";
    import round4 from "../Assests/round4.webp";
      import boy from "../Assests/boy.webp";
       import girl from "../Assests/girl.webp";
         import flower from "../Assests/flower.webp";
         import flower1 from "../Assests/flower1.webp";
         import flower2 from "../Assests/flower2.webp";
         import mobileflowers from "../Assests/mobile flowers.webp";
         import bb from "../Assests/bb.webp";
          import cc from "../Assests/cc.webp";
       
const Dasboard = () => {
  return (
    // start of left side small side
   <section className="dasboardleft">
    <div className="left">
    {/* <div className="container"> */}
        {/* <div className="dasboardsidePM"> */}
            <div className="logoside">
             <div className="logowrap">
            <img src={adminlogo}   width="20%"  height="20%"  />
            <h2 className="logoheading">Project M.</h2>
            </div>
            <button className="doublearrowbtn">
 <i className="ri-arrow-left-double-line"></i>
  </button>

    
          
            </div>
            
           
          




        {/* </div> */}

        {/* now down the left side */}
        <div className="leftsidealllogos">
   <ul>
  <li>
    <a href="#" className="allfeatures">
      <div className="homeicon">
        <i className="ri-function-line"></i>
      </div>
      <h2 className="allheadings">Home</h2>
    </a>
  </li>
</ul>


            {/* messaage */}
         <ul>
         <li>
           <a href="#" className="allfeatures">
                <div className="homeicon">
                <i className="ri-message-2-line"></i>
              </div>
                <h2 className="allheadings">Messages</h2>
              </a>
              </li>
             </ul>

            {/* message */}

            {/* tasks */}
        <ul>
        <li>
        <a href="#" className="allfeatures">
                <div className="homeicon">
                <i className="ri-message-2-line"></i>
              </div>
                <h2 className="allheadings">Tasks</h2>
              </a>
              </li>
              </ul>

          
            {/* taskes */}



            {/* members */}

            <ul>
            <li>


         <a href="#" className="allfeatures">
                <div className="homeicon">
                <i className="ri-group-line"></i>
              </div>
                <h2 className="allheadings">Members</h2>
              
            </a>
             </li>
            </ul>

            {/* members */}

            {/* setting */}

            <ul>
                    <li>
         <a href="#" className="allfeatures">
                <div className="homeicon">
               <i className="ri-settings-2-line"></i>
              </div>
                <h2 className="allheadings">Setting</h2>
              
            </a>
            </li>
            </ul>

            {/* setting */}
           
           {/* lineend */}

   <div className="myproject">
    <h2 className="myproject-h">MY PROJECTS</h2>
    <i className="ri-add-box-line"></i>
   </div>

   {/* list active and inactive */}
   {/* <div className="mobile">
    <ul className="stylelist">
    <li className="list-item change">Mobileapp</li>
    <li className="list-item orange">Website Redesign</li>
    <li className="list-item purple">Design System</li>
    <li className="list-item blue">Wireframes</li>
  </ul>


   </div> */}

   {/* new */}
<div className="mobile">
  <ul className="stylelist">
    <li className="list-item change  pp">
      <span className="bullet green"></span> Mobileapp
    </li>
    <li className="list-item change">
      <span className="bullet orange"></span> Website Redesign
    </li>
    <li className="list-item change">
      <span className="bullet purple"></span> Design System
    </li>
    <li className="list-item change">
      <span className="bullet blue"></span> Wireframes
    </li>
  </ul>
</div>

   {/* new */}
   {/* list end */}

   <div className="Thoughtstime">
    <div className="yellowbulb">
        <img src={yellowbulb} />
    </div>
{/*  */}
   <div className="bulbcontent">
                <h2 className="bulb-head">Thoughts Time</h2>
                <p className="bulb-content">We don’t have any notice for you, till then you can share your thoughts with your peers.</p>
            <div className="meassage">
                   <input type="message" id="message" className="message-input" placeholder="Write a message" />

            </div>

            </div>



{/*  */}
   </div>



        </div>
      {/* now down the left side */}

      {/* <div className="rightsidesearchbar">
        <div className="searchicon">
             <input type="email" id="email" className="email-input" placeholder="FirstName" />

        </div>


      </div> */}


    {/* </div> */}

</div>

<div className="right">
    <div className="topsec">
 <div className="search">
  <i className="ri-search-line search-icon"></i>
  <input
    type="search"
    id="search"
    className="search-input"
    placeholder="Search for anything..."
  />

</div>

{/* logos */}
<div className="tt">
<div className="topicons">
    <i className="ri-calendar-2-line"></i>
    <i className="ri-chat-2-line"></i>
    <i className="ri-notification-2-line"></i>

</div>

{/* logos */}
{/* lasttopanima */}
<div className="pichead">
    {/* <div className="hh"> */}
    <div className="div">
        <div className="name">Anima Agrawal</div>
        <div className="India">U.P, India</div>
        </div>

        
    {/* </div> */}
    {/* <div className="man"> */}
        <img src={man}   width="15%" />
 
    {/* </div> */}
   {/* btn */}
{/* <div className="dropdown"> */}
  {/* <button className="btn"> */}
  <i className="ri-arrow-down-s-line"></i>
  {/* </button> */}
  {/* </div> */}

{/* btn */} 

</div>
</div>



</div>
{/* top finish */}
<div className="ddd">

<div className="Mobileapp">
    


    <div className="opensicons">
      <h2 className="mobile-head">Mobile App</h2>
      
      <img src={edit}   width="10%"  height="10%"/>
      <img src={link}   width="10%"   height="10%"/>


    </div>

    <div className="mobilelast">
      {/* <i className="ri-add-box-fill  purple"></i> */}
      {/* <img src={purple} />
      <h2 className="p-head">Invite</h2> */}


      <div className="lastpics">
         <img src={purple}  width="6%" height="6%"/>
      <div className="p-head">Invite</div>
        <img src={man}     className="my-image" width="10%" height="10%"/>
        <img src={girl}   className="my-image"width="10%" height="10%"/>
        <img src={boy}   className="my-image"width="10%" height="10%"/>
        <img src={bb}  className="my-image"width="10%" height="10%"/>
        <img src={cc}  className="my-image"width="10%" height="10%"/>

      </div>
 
    </div>

</div>

{/* mobileapp section finish */}

{/* drop down btn */}
<div className="dropdownbtns">
  <div className="dropdown">
  <button className="dbtn" >
    <i className="ri-filter-line"></i>
    Filter 
    <i className="ri-arrow-drop-down-line"></i>
  </button>
  {/* gg */}
   <button className="dbtn" >
   <i className="ri-calendar-2-line"></i>
    Today
    <i className="ri-arrow-drop-down-line"></i>
  </button>
  </div>

 
  
  {/* sharebtn */}
 <div className="share">

<button className="dbtn" >
  <i className="ri-group-line"></i>
    Share</button>
    <div className="sharesline"></div>

    <img src={share}  width="25px"/>
    <i className="ri-function-line"></i>


 </div>
 {/* share btn end */}


 

</div>

{/* card */}
<div className="allcardleft">
{/* <div className="cardback">
 <div className="cardhead">
  <p className="list-item purple  ">TODO</p>
  <img src={round4}      width="15px" height="18px"/>
{/* <div className="pp">
    <img src={purple} />
    </div> */}
    {/* </div> */}
    {/* pp */}
    {/* <div className="pp">
    <img src={purple}   width="20px" height="18px"/>
    </div> */}
    {/* pp */}

    {/* <div className="p-line">
    </div> */}
    {/* pline end */}

    

{/* </div> */} 

{/* whitecard  card1 start*/}

<div className="whitecard  colorchangecard">
{/*  */}
 <div className="cardback  greenn">
 <div className="cardhead">
  <div className="card-4">
  <p className=" bullet green "></p>
  <div className="bbb">todo</div>
  <img src={round4}      width="14px" height="14px"/>
  </div>
  <img src={purple}   width="20px" height="18px"/>
{/* <div className="pp">
    <img src={purple} />
    </div> */}
    </div>
    {/* pp */}
    {/* <div className="pp"> */}
    {/* <img src={purple}   width="20px" height="18px"/> */}
    {/* </div> */}
    {/* pp */}

    {/* <div className="p-line">
    </div> */}
    {/* pline end */}

    

</div>
  {/*  */}
  <div className="cardin">
    <div className="tagbtn">
    <div className="lowtag">Low</div>
    <i className="ri-more-line"></i>
    
    </div>
    <h2 className="brain">Brainstorming</h2>
    <p className="brain-c">Brainstorming brings team members' diverse experience into play. </p>

{/* card lastpucs */}
<div className="cardbrainpics">
  <div className="boyspics">
    <img src={boy}   className="boys-img" width="23%"/>
    <img src={man}    className="boys-img"width="23%"/>
    <img src={bb}      className="boys-img"width="23%"/>

  </div>
  <div className="brainlast">
    <i className="ri-message-2-line">12comit</i>
    <i className="ri-file-history-line">0files</i>

  </div>
  
</div>


{/* card lastpics */}

  </div>
{/* card1 end */}

{/* card2 start */}

 <div className="cardin">
    <div className="tagbtn">
    <div className="lowtag  redtag">High</div>
    <i className="ri-more-line"></i>
    
    </div>
    <h2 className="brain">Research</h2>
    <p className="brain-c">User research helps you to create an optimal product for users. </p>

{/* card lastpucs */}
<div className="cardbrainpics">
  <div className="boyspics">
    <img src={girl}   className="boys-img" width="23%"/>
    <img src={girl}    className="boys-img"width="23%"/>
    {/* <img src={boy}      className="boys-img"width="23%"/> */}

  </div>
  <div className="brainlast">
    <i className="ri-message-2-line">12comit</i>
    <i className="ri-file-history-line">0files</i>

  </div>
  
</div>


{/* card lastpics */}

  </div>

{/* card2 end */}

{/* card3  start*/}
<div className="cardin">
    <div className="tagbtn">
    <div className="lowtag  redtag">High</div>
    <i className="ri-more-line"></i>
    
    </div>
    <h2 className="brain">Wireframes</h2>
    <p className="brain-c">User research helps you to create an optimal product for users. </p>

{/* card lastpucs */}
<div className="cardbrainpics">
  <div className="boyspics">
    <img src={girl}   className="boys-img" width="23%"/>
    <img src={girl}    className="boys-img"width="23%"/>
    {/* <img src={boy}      className="boys-img"width="23%"/> */}

  </div>
  <div className="brainlast">
    <i className="ri-message-2-line">12comit</i>
    <i className="ri-file-history-line">0files</i>

  </div>
  
</div>


{/* card lastpics */}

  </div>

{/* card3 end */}



</div>
{/* whitecard1 whole end */}

{/* card2 flower start */}

<div className="whitecard">
{/*  */}
 <div className="cardback">
 <div className="cardhead">
  <div className="card-4">
  <p className="bullet orange  "></p>
  <div className="bbb">On progress</div>
  <img src={round4}      width="15px" height="18px"/>
 
  </div>
{/* <div className="pp">
    <img src={purple} />
    </div> */}
    </div>
    {/* pp */}
    {/* <div className="pp">
    <img src={purple}   width="20px" height="18px"/>
    </div> */}
    {/* pp */}

   
    {/* pline end */}

    

</div>
  {/*  */}
  <div className="cardin">
    <div className="tagbtn">
    <div className="lowtag">Low</div>
    <i className="ri-more-line"></i>
    
    </div>
    <h2 className="brain">Onboarding Illustrations </h2>
   <img src={flower}  />

{/* card lastpucs */}
<div className="cardbrainpics">
  <div className="boyspics">
    <img src={boy}   className="boys-img" width="23%"/>
    <img src={man}    className="boys-img"width="23%"/>
    <img src={bb}      className="boys-img"width="23%"/>

  </div>
  <div className="brainlast">
    <i className="ri-message-2-line">12comit</i>
    <i className="ri-file-history-line">0files</i>

  </div>
  
</div>


{/* card lastpics */}

  </div>
{/* card1 end */}

{/* card2 start */}

 <div className="cardin">
    <div className="tagbtn">
    <div className="lowtag">Low</div>
    <i className="ri-more-line"></i>
    
    </div>
    <h2 className="brain">Moodboard</h2>
    <div className="twoflowers">
      <img src={flower1}  width="45%" height="55%"/> 
      <img src={flower2}  width="45%" height="55%"   />
      

    </div>

{/* card lastpucs */}
<div className="cardbrainpics">
  <div className="boyspics">
    <img src={girl}   className="boys-img" width="23%"/>
    <img src={girl}    className="boys-img"width="23%"/>
    {/* <img src={boy}      className="boys-img"width="23%"/> */}

  </div>
  <div className="brainlast">
    <i className="ri-message-2-line">12comit</i>
    <i className="ri-file-history-line">0files</i>

  </div>
  
</div>


{/* card lastpics */}

  </div>

{/* card2 end */}

{/* card3  start*/}
{/* <div className="cardin">
    <div className="tagbtn">
    <div className="lowtag  redtag">High</div>
    <i className="ri-more-line"></i>
    
    </div>
    <h2 className="brain">Wireframes</h2>
    <p className="brain-c">User research helps you to create an optimal product for users. </p>

{/* card lastpucs */}
{/* <div className="cardbrainpics">
  <div className="boyspics">
    <img src={girl}   className="boys-img" width="23%"/>
    <img src={girl}    className="boys-img"width="23%"/> */}
    {/* <img src={boy}      className="boys-img"width="23%"/> */}

  {/* </div>
  <div className="brainlast">
    <i className="ri-message-2-line">12comit</i>
    <i className="ri-file-history-line">0files</i> */}

  {/* </div> */}
  
{/* </div> */}


{/* card lastpics */}

  {/* </div> */} 

{/* card3 end */}


</div>

{/* card2 flower end */}


{/* card3 lastmobile interface */}

<div className="whitecard">
{/*  */}
 <div className="cardback  seag">
 <div className="cardhead">
  <div className="card-4">
  <p className="bullet blue "></p>
  <div className="bbb">Done</div>
  <img src={round4}      width="15px" height="18px"/>
  </div>
{/* <div className="pp">
    <img src={purple} />
    </div> */}
    </div>
    {/* pp */}
    {/* <div className="pp">
    <img src={purple}   width="20px" height="18px"/>
    </div> */}
    {/* pp */}

   
    {/* pline end */}

    

</div>
  {/*  */}
  <div className="cardin">
    <div className="tagbtn">
    <div className="lowtag  cgreen">Completed</div>
    <i className="ri-more-line"></i>
    
    </div>
    <h2 className="brain">Mobile App Design </h2>
   <img src={mobileflowers}  />

{/* card lastpucs */}
<div className="cardbrainpics">
  <div className="boyspics">
    <img src={boy}   className="boys-img" width="23%"/>
    <img src={boy}    className="boys-img"width="23%"/>
    

  </div>
  <div className="brainlast">
    <i className="ri-message-2-line">12comit</i>
    <i className="ri-file-history-line">0files</i>

  </div>
  
</div>


{/* card lastpics */}

  </div>
{/* card1 end */}

{/* card2 start */}

 <div className="cardin">
    <div className="tagbtn">
    <div className="lowtag cgreen">completed</div>
    <i className="ri-more-line"></i>
    
    </div>
    <h2 className="brain">Design System</h2>
   <p className="brain-c">It just needs to adapt the UI from what you did before </p>

{/* card lastpucs */}
<div className="cardbrainpics">
  <div className="boyspics">
    <img src={girl}   className="boys-img" width="23%"/>
    <img src={girl}    className="boys-img"width="23%"/>
    {/* <img src={boy}      className="boys-img"width="23%"/> */}

  </div>
  <div className="brainlast">
    <i className="ri-message-2-line">12comit</i>
    <i className="ri-file-history-line">0files</i>

  </div>
  
</div>


{/* card lastpics */}

  </div>

{/* card2 end */}

{/* card3  start*/}
{/* <div className="cardin">
    <div className="tagbtn">
    <div className="lowtag  redtag">High</div>
    <i className="ri-more-line"></i>
    
    </div>
    <h2 className="brain">Wireframes</h2>
    <p className="brain-c">User research helps you to create an optimal product for users. </p>

{/* card lastpucs */}
{/* <div className="cardbrainpics">
  <div className="boyspics">
    <img src={girl}   className="boys-img" width="23%"/>
    <img src={girl}    className="boys-img"width="23%"/> */}
    {/* <img src={boy}      className="boys-img"width="23%"/> */}

  {/* </div>
  <div className="brainlast">
    <i className="ri-message-2-line">12comit</i>
    <i className="ri-file-history-line">0files</i> */}

  {/* </div> */}
  
{/* </div> */}


{/* card lastpics */}

  {/* </div> */} 

{/* card3 end */}


</div>

{/* card3 lastmobile interface */}



</div>
</div>
{/* ccc */}
</div>

   </section>
  )
}

export default Dasboard