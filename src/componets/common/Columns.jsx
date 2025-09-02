import { Droppable } from "@hello-pangea/dnd";
import { useContext, useEffect, useState } from "react";
import { GlobalContext } from "../../context/CreateContext";
import Cards from "./Cards";

const Columns = ({ column }) => {
  const {
    GetCards,
    cards,
    deleteTask,
  } = useContext(GlobalContext);
  const [cardsList, setCardsList] = useState([]);

  useEffect(() => {
    setCardsList(GetCards(column.cid));
  }, [cards]);

  const DeleteCards = (card_id) => {
    deleteTask(card_id);
  };
  return (
    <div className="border-2 bg-gray-200 rounded-lg h-fit  w-1/4">
      <div className="Header p-3 gap-3 flex justify-between items-center">
        <p className="font-semibold">{column.title}</p>
      </div>
      <Droppable droppableId={column.cid.toString()}>
        {(provided) => {
          return (
            <div
              className="p-3 flex flex-col gap-2"
              ref={provided.innerRef}
              {...provided.droppableProps}
            >
              {cardsList.length
                ? cardsList.map((item, index) => {
                    return (
                      <Cards data={item} key={index} onDelete={DeleteCards} />
                    );
                  })
                : "No cards"}
              {provided.placeholder}
            </div>
          );
        }}
      </Droppable>
    </div>
  );
};

export default Columns;
