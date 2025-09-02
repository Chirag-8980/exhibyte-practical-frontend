import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { GlobalContext } from "../CreateContext";

const GlobalState = ({ children }) => {


  const [model , setModel] = useState({
    show : false,
    data : null
  });

  const showModel = (data = null)=>{
    setModel({
      show : true,
      data : data
    });
  }
  const hideModel = ()=>{
    setModel({
      show : false,
      data : null
    });
  }

  const columns = [
    {
      cid: "todo",
      title: "To Do",
    },
    {
      cid: "in-progress",
      title: "In Progress",
    },
    {
      cid: "done",
      title: "Done",
    },
  ];
  const [cards, setCards] = useState([]);

  const getTask = async () => {
    const res = await axios.get("http://localhost:3001/api/tasks");
    if (res.data.status) {
      setCards(res.data.data);
    } else {
      toast.error(res.data.message);
    }
  };

  const updateTaskStatus = async (data) => {
    setCards((prev) => {
      const newCards = prev.map((card) => {
        if (card._id === data.id) {
          card.status = data.status;
        }
        return card;
      });
      return newCards;
    });
    const res = await axios.patch("http://localhost:3001/api/tasks/updateStatus", data);
    if (res.data.status) {
      toast.success(res.data.message);
    } else {
      setCards(cards)
      toast.error(res.data.message);
    }
  };

  const deleteTask = async (id) => {
    const res = await axios.delete(`http://localhost:3001/api/tasks/${id}`);
    if (res.data.status) {
      toast.success(res.data.message);
      setCards((prev)=>{
        return prev.filter((card) => card._id !== id);
      })
    } else {
      toast.error(res.data.message);
    }
  };

  const createTask = async (data) => {
    const res = await axios.post(`http://localhost:3001/api/tasks` , data);
    if (res.data.status) {
      toast.success(res.data.message);
      setCards((prev)=>{
        return [...prev, res.data.data];
      })
    } else {
      toast.error(res.data.message);
    }
  };

  const updateTask = async (id , data) => {
    const res = await axios.put(`http://localhost:3001/api/tasks/${id}` , data);
    if (res.data.status) {
      toast.success(res.data.message);
      setCards((prev) => {
        return prev.map((card) => {
          if (card._id === id) {
            return { ...card, ...data };
          }
          return card;
        });
      });
    } else {
      toast.error(res.data.message);
    }
  };

  const GetCards = (cid) => {
    var Cards;
    Cards = cards.filter((card) => card.status === cid);
   
    return Cards;
  };


  return (
    <GlobalContext.Provider
      value={{
        columns,
        cards,
        GetCards,
        getTask,
        updateTaskStatus,
        deleteTask,
        createTask,
        updateTask,
        showModel,
        hideModel,
        model
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default GlobalState;
