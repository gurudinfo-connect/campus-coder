import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const old={name:"React",done:2};const next={...old,done:3};return <p>{old.done} → {next.done}</p>;}
export default App;
