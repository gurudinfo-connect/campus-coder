import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [done,setDone]=useState(false);return <><label><input type="checkbox" checked={done} onChange={e=>setDone(e.target.checked)}/> Completed</label><p>{done?"Done":"Pending"}</p></>;}
export default App;
