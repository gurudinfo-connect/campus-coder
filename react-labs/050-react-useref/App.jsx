import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const field=useRef(null);return <><input ref={field} aria-label="Course title"/><button onClick={()=>field.current.focus()}>Focus field</button></>;}
export default App;
