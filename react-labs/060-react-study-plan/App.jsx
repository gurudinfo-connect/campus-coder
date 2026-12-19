import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [week,W]=useState(1);return <><p>Week {week} of 6</p><progress value={week} max={6}/><button onClick={()=>W(v=>Math.min(6,v+1))}>Next week</button></>;}
export default App;
