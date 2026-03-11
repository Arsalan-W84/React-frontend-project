import { useState } from "react";
import icon from "../assets/react.svg"

export function Sidebar() {
    const [show , setShow ] = useState(false);
    function toggleClick() {
        setShow(!show)
    }
    return (
        <div className={`w-0 ${show ?  "sm:w-20" : "sm:w-80"} h-screen bg-blue-200 dark:bg-blue-900 dark:text-white transition-all duration-300 overflow-hidden`}>
            <button onClick={toggleClick} className="transition-all duration-300  hover:p-1 hover:bg-blue-600">Toggle</button>

            <div className="mt-4 ml-2 mr-2 p-3 flex justify-between hover:bg-blue-300 rounded-2xl">
                {!show &&  <span>Home</span>}
                <span className="h-8 w-8 "><img src={icon} /></span>
            </div>

            <div className="mt-4 ml-2 mr-2 p-3 flex justify-between hover:bg-blue-300 rounded-2xl">
                {!show &&  <span>Webinars</span>}
                <span className="h-8 w-8 "><img src={icon} /></span>
            </div>

            <div className="mt-4 ml-2 mr-2 p-3 flex justify-between hover:bg-blue-300 rounded-2xl">
                {!show &&  <span>Billings</span>}
                <span className="h-8 w-8 "><img src={icon} /></span>
            </div>

            <div className="mt-4 ml-2 mr-2 p-3 flex justify-between hover:bg-blue-300 rounded-2xl">
                {!show &&  <span>User Management</span>}
                <span className="h-8 w-8 "><img src={icon} /></span>
            </div>

            <div className="mt-4 ml-2 mr-2 p-3 flex justify-between hover:bg-blue-300 rounded-2xl">
                {!show &&  <span>Settings</span>}
                <span className="h-8 w-8 "><img src={icon} /></span>
            </div>
            
        </div>
    );
}
