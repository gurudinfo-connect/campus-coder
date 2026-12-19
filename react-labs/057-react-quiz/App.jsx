import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [done,setDone]=useState(false);return <button onClick={()=>setDone(v=>!v)}>{done?"Done":"Attempt quiz"}</button>;}
export default App;
