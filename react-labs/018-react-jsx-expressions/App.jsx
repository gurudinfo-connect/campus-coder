import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const completed=4,total=10;return <p>Progress: {Math.round(completed/total*100)}%</p>;}
export default App;
