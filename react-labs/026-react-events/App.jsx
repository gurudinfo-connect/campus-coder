import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [msg,setMsg]=useState("Ready");return <><button onClick={()=>setMsg("Started")}>Start</button><p>{msg}</p></>;}
export default App;
