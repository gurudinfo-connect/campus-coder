import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [count,C]=useState(0);return <button onClick={()=>C(v=>v+1)}>Client clicks: {count}</button>;}
export default App;
