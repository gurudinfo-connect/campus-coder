import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [name,setName]=useState("");return <><label>Name <input value={name} onChange={e=>setName(e.target.value)}/></label><p>Hello {name||"student"}</p></>;}
export default App;
