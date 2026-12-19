import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [n,setN]=useState(0);return <><p>Completed: {n}</p><button onClick={()=>setN(v=>v+1)}>Add</button><button onClick={()=>setN(0)}>Reset</button></>;}
export default App;
