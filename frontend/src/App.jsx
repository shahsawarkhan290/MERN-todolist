import { useEffect, useState } from 'react'
import axios from "axios"
import { MdOutlineDone } from "react-icons/md";
import { MdModeEditOutline } from "react-icons/md";
import { FaTrash } from "react-icons/fa6"
import { IoClose } from "react-icons/io5"
import { IoClipboardOutline } from "react-icons/io5";
const API_URL = "https://mern-todolist-backendd.vercel.app";

console.log("API URL:", API_URL);
function App() {
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [editedText, setEditedText] = useState("");


  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      const response = await axios.post(`${API_URL}/api/todos`, {
        text: newTodo,
      })

      console.log(response)
      setTodos([...todos, response.data]);
      setNewTodo("");

    } catch (error) {
      console.log("ERROR ", error);
    }
  }


  const fetcTodos = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/todos`);
      console.log(response.data);
      setTodos(response.data)

    } catch (error) {
      console.log("ERROR in todos in fetching ", error);
    }
  }


  useEffect(() => {
    fetcTodos();
  }, []);


  const startEditingTodo = (todo) => {
    setEditingTodo(todo._id);
    setEditedText(todo.text);
  }

const saveEditTodo = async(id)=>{
  try{
  const response= await axios.patch(`${API_URL}/api/todos/${id}`, {
    text: editedText
  })
  setTodos(todos.map((todo) => (todo._id === id ? response.data : todo))) 
  setEditingTodo(null);
}catch (error) {
  console.log("Status:", error.response?.status);
  console.log("Backend error:", error.response?.data);
  console.log("Request URL:", error.config?.url);
}
}

const deleteTodo = async (id) => {
  try {
    await axios.delete(`${API_URL}/api/todos/${id}`);
    setTodos(todos.filter((todo) => todo._id !== id));
  } catch (error) {
    console.log("Error deleting todo:", error);
  }
};

  return (
    <div className='min-h-screen
    bg-gradient-to-br from-gray-50 to-gray-100
    flex items-center justify-center p-4'>

      <div className='bg-white rounded-2xl
      shadow-xl w-full max-w-lg p-8'>

        <h1 className="text-4xl font-bold
        text-gray-800 mb-10 text-center">
          Task manager
        </h1>


        <form onSubmit={addTodo} className="flex items-center gap-2
        shadow-sm border border-gray-200 p-2 rounded-lg">

          <input
            className='flex-1
            gap-2 shadow-sm border border-gray-100
            outline-none px-3 py-2
            text-gray-700 placeholder-gray-400'
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder='Write what to be done'
            required
          />

          <button type='submit' className='bg-blue-500 hover:bg-blue-600 text-white px-4 py-2
          rounded-md font-medium cursor-pointer'>
            Add Todo
          </button>

        </form>


        <div className='mt-4'>

          {todos.length === 0 ? (
            <div></div>
          ) : (

            <div className="flex flex-col gap-4">

              {todos.map((todo) => (

                <div key={todo._id}>

                  {editingTodo === todo._id ? (

                    <div className='flex items-center gap-x-3'>

                      <input
                        className='flex-1 p-3 border rounded-lg border-gray-200 outline-none focus:ring-2
                        focus:ring-blue-300 text-gray-700 shadow-inner'
                        type="text"
                        value={editedText}
                        onChange={(e) => setEditedText(e.target.value)}
                      />

                      <div className='flex gap-x-2'>

                        <button
                          type="button"
                          className='px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 cursor-pointer'
                          onClick={() => setEditingTodo(null)}
                        >
                          <IoClose />
                        </button>

                        <button onClick={()=>saveEditTodo(todo._id)}
                          type="button"
                         className='px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 cursor-pointer transition duration-200'
                        >
                          <MdOutlineDone />
                        </button>

                      </div>

                    </div>

                  ) : (

                    <div>
                      <div className='flex items-center justify-between'>

                        <div className='flex items-center gap-x-4'>

                          <button
                            type="button"
                            className={`h-6 w-6 border rounded-full flex items-center justify-center
                            ${!todo.completed
                              ? "bg-green-500 border-green-500"
                              : "border-gray-300 hover:border-blue-400"
                            }`}
                          >
                            {todo.completed && <MdOutlineDone />}
                          </button>

                        <span className='text-gray-800 font-semibold text-base'>
                            {todo.text}
                          </span>

                        </div>


                        <div className='flex gap-x-2'>

                          <button
                            type="button"
                            className='p-2 text-blue-500 hover:text-blue-700 rounded-lg
                            hover:bg-blue-50 duration-200'
                            onClick={() => startEditingTodo(todo)}
                          >
                            <MdModeEditOutline />
                          </button>

                          <button onClick={()=> deleteTodo(todo._id)}
                            type="button"
                            className='p-2 text-red-500 hover:text-red-700 rounded-lg
                            hover:bg-blue-50 duration-200'
                          >
                            <FaTrash />
                          </button>

                        </div>

                      </div>
                    </div>

                  )}

                </div>

              ))}

            </div>
          )}

        </div>

      </div>
    </div>
  )
}
export default App;