import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [level,setLevel]=useState("Beginner");return <fieldset><legend>Level</legend>{["Beginner","Advanced"].map(v=><label key={v}><input type="radio" name="level" checked={level===v} onChange={()=>setLevel(v)}/>{v}</label>)}<p>{level}</p></fieldset>;}
export default App;
