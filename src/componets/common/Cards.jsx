import { Draggable } from "@hello-pangea/dnd";
import { useContext } from "react";
import { BiEdit } from "react-icons/bi";
import { MdDelete } from "react-icons/md";
import { GlobalContext } from "../../context/CreateContext";

const Cards = ({ data, onDelete }) => {
  const {  showModel } = useContext(GlobalContext);
  return (
    <Draggable
      draggableId={data._id.toString()}
      index={Math.floor(Math.random() * 100000)}
    >
      {(provided) => {
        return (
          <div
            className="p-2 rounded-lg bg-white flex justify-between items-center gap-3"
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
          >
            <div className="">
              <p className="font-semibold">{data.title}</p>
              <p className="text-sm mt-1">{data.description}</p>
            </div>

            <div className="flex justify-center items-center gap-3">
              <BiEdit
                className="cursor-pointer"
                onClick={() => {
                  showModel(data);
                }}
              />

              <MdDelete
                className="cursor-pointer"
                onClick={() => {
                  onDelete(data._id);
                }}
              />
            </div>
          </div>
        );
      }}
    </Draggable>
  );
};

export default Cards;
