import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [open,setOpen]=useState(false);return <><button onClick={()=>setOpen(true)}>Open notice</button>{open&&ReactDOM.createPortal(<div role="dialog" aria-label="Notice" style={{border:"2px solid blue",padding:12}}><p>Lesson reminder</p><button onClick={()=>setOpen(false)}>Close</button></div>,document.body)}</>;}
export default App;
