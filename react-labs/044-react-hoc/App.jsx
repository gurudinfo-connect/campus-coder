import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function withHeading(Component){return function Enhanced(props){return <><h2>CampusCoder</h2><Component {...props}/></>;};}
function Course({title}){return <p>{title}</p>;}
const EnhancedCourse=withHeading(Course);
function App(){return <EnhancedCourse title="React"/>;}
export default App;
