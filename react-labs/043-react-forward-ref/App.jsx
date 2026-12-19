import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
const Field=React.forwardRef(function Field(props,ref){return <input aria-label="Course" ref={ref}/>;});
function App(){const ref=useRef(null);return <><Field ref={ref}/><button onClick={()=>ref.current.focus()}>Focus</button></>;}
export default App;
