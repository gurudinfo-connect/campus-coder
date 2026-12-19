import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
class Course{constructor(title){this.title=title;} label(){return this.title.toUpperCase();}}
function App(){return <p>{new Course("React").label()}</p>;}
export default App;
