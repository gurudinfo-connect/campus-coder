import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
import * as ReactRouterDOM from "react-router-dom";
const {MemoryRouter,Routes,Route,Link}=ReactRouterDOM;
function App(){return <MemoryRouter><nav><Link to="/">Home</Link> | <Link to="/courses">Courses</Link></nav><Routes><Route path="/" element={<h2>Home</h2>}/><Route path="/courses" element={<h2>Course library</h2>}/></Routes></MemoryRouter>;}
export default App;
