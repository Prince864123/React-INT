import React from "react";

function Card (props){

    return ( <div>
   this my first components 

<div style={{width:"250px",height:"150px",
    backgroundColor:"skyblue",border:"1px solid green",borderRadius:"5px"
}}>
    <img src={props.productImage} alt=""/>
    <p>{props.productImage}</p>
    <p>{props.productImage}</p>

</div>
    </div>
    )
}
export default Card;