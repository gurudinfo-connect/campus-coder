import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const count=0;return <>{count>0?<p>{count} courses</p>:<p>No courses yet</p>}</>;}
export default App;
