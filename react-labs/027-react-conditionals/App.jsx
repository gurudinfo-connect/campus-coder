import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [open,setOpen]=useState(false);return <><button onClick={()=>setOpen(v=>!v)}>Toggle notes</button>{open&&<p>Practice every day.</p>}</>;}
export default App;
