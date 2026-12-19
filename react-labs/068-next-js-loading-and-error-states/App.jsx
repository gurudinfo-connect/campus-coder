import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [error,E]=useState(true);return error?<><p role="alert">Unable to load courses.</p><button onClick={()=>E(false)}>Retry</button></>:<p>Courses loaded</p>;}
export default App;
