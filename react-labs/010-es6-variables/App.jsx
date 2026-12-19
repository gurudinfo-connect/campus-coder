import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const title="React";let hours=8;hours+=2;return <p>{title}: {hours}</p>;}
export default App;
