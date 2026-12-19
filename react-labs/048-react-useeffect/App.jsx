import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [n,setN]=useState(0);useEffect(()=>{const id=setInterval(()=>setN(v=>v+1),1000);return ()=>clearInterval(id);},[]);return <p>Elapsed seconds: {n}</p>;}
export default App;
