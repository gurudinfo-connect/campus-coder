import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [visible,V]=useState(false);return <><button onClick={()=>V(v=>!v)}>Show answer</button>{visible&&<p>Props are inputs; state is component-managed data.</p>}</>;}
export default App;
