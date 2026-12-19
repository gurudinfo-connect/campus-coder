import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [active,setActive]=useState(false);return <button style={{backgroundColor:active?"#2359d1":"#fff1bc",color:active?"white":"#14264a"}} onClick={()=>setActive(v=>!v)}>Toggle style</button>;}
export default App;
