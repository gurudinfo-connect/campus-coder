import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const total=10,done=10;return <p>{done===total?"Ready for instructor review":"Continue studying"}</p>;}
export default App;
