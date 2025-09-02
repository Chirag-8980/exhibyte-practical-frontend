import { useContext } from "react";

import { GlobalContext } from "../../context/CreateContext";

const Navbar = () => {
  const { showModel } = useContext(GlobalContext);

  
  return (
    <>
      <div className="bg-slate-300 p-3 flex justify-between items-center">
        <h1 className="font-semibold text-xl">Task Mangement System</h1>
        <div className="flex gap-3">
          <button
            className="bg-black text-white py-1.5 px-3 rounded-lg"
            onClick={() => showModel()}
          >
            Add Task
          </button>
        </div>
      </div>
      
    </>
  );
};

export default Navbar;
