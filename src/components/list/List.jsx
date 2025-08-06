import { useState, useRef} from "react";
import ListItem from "../listItem/ListItem";
import "./list.scss";
import { ArrowBackIosOutlined, ArrowForwardIosOutlined } from "@mui/icons-material";

const List = () => {

  
  const [isMoved, setIsMoved] = useState(false);
  const [slideNumber, setSlideNumber] = useState(0); 

  const listRef = useRef();

  const handleClick = (direction) => {
// "getBoundingClientRect()" This is a method that can be called on a DOM element to get an object containing the size and 
// position information about the element. It returns a DOMRect object with properties like x, y, width, height, etc.

//  "x" This is one of the properties of the DOMRect object returned by getBoundingClientRect(). It represents the horizontal (x-axis) coordinate of the top-left corner of the element.

// "- 50" This part subtracts 50 from the x-coordinate obtained from getBoundingClientRect(). It's a simple arithmetic operation, subtracting 50 pixels from the x-coordinate.
// the 50 subtracted is the width of the sliderArrow (in the case, the left one) which is part of the total value of "getBoundingClientRect().x"

// In summary, the entire expression is used to obtain the horizontal position of the left side of a DOM element, and then subtract 50 pixels from it. 
    setIsMoved(true);
    let distanceFromLeft = listRef.current.getBoundingClientRect().x - 50;
    
    if (direction === "left" && slideNumber > 0) {
      setSlideNumber(slideNumber - 1);
      listRef.current.style.transform = `translateX(${230 + distanceFromLeft}px)`;
    }

    if (direction === "right" && slideNumber < 5) {
      setSlideNumber(slideNumber + 1);
      listRef.current.style.transform = `translateX(${-230 + distanceFromLeft}px)`;
      console.log("distanceFromLeft:", distanceFromLeft)
    }
  };

  return (
    <div className="list">
      <span className="listTitle">Continue to watch</span>
      <div className="wrapper">
        <ArrowBackIosOutlined 
          className="sliderArrow left"
          onClick={() => handleClick("left")}
          style={{ display: !isMoved && "none" }} 
        />
        <div className="container" ref={listRef}>
          <ListItem index={0}/>
          <ListItem index={1}/>
          <ListItem index={2}/>
          <ListItem index={3}/>
          <ListItem index={4}/>
          <ListItem index={5}/>
          <ListItem index={6}/>
          <ListItem index={7}/>
          <ListItem index={8}/>
          <ListItem index={9}/>
          
          {/* <ListItem />
          <ListItem />
          <ListItem />
          <ListItem />
          <ListItem />
          <ListItem />
          <ListItem />
          <ListItem />
          <ListItem />
          <ListItem /> */}
         
        </div>
        <ArrowForwardIosOutlined
          onClick={() => handleClick("right")}
          className="sliderArrow right"
        />
      </div>
    </div>
  )
}

export default List

