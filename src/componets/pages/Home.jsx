import { DragDropContext } from "@hello-pangea/dnd";
import { useContext, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { GlobalContext } from "../../context/CreateContext";
import Columns from "../common/Columns";
import GlobalModel from "../common/GlobalModel";
import Navbar from "../common/Navbar";

const Home = () => {
  const { columns ,getTask ,updateTaskStatus } = useContext(GlobalContext);

  useEffect(()=>{
    getTask();
  },[])

  const onDragEnd = (result) => {
    
 
    
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    const payload = {
      id : draggableId,
      status : destination.droppableId
    }
    updateTaskStatus(payload)
  };
  return (
    <div className=" h-screen w-full ">
      <GlobalModel/>
      <Toaster/>
      <Navbar />
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-4 p-3 justify-center">
          {columns.length ? (
            columns.map((column, i) => (
              <Columns key={column.cid} column={column} />
            ))
          ) : (
            <div className="bg-gray-200 p-3 rounded-lg">No columns</div>
          )}
        </div>
      </DragDropContext>
    </div>
  );
};

export default Home;
