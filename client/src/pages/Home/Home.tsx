import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ClipLoader } from "react-spinners";

const API_URL = import.meta.env.VITE_API_URL;

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState({ name: "" });
  const [isMessageAvailable, setIsMessageAvailable] = useState(false);
  const [message, setMessage] = useState("");
  const [messageTheme, setMessageTheme] = useState("primary");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      fetchTasks();
    }, 500);
  }, []);

  useEffect(() => {
    let timer: any;
    if (isMessageAvailable) {
      timer = setTimeout(() => {
        setIsMessageAvailable(false);
      }, 2000);
    }

    return () => clearTimeout(timer);
  }, [isMessageAvailable]);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/tasks`);

      if (response.data.success) {
        setTasks(response.data.data);
      }
    } catch (error: any) {
      console.error(
        "Error fetching tasks:",
        error.response?.data?.message || error
      );

      if (error.response?.data?.message) {
        setIsMessageAvailable(true);
        setMessageTheme("danger");
        setMessage(error.response?.data?.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await axios.post(`${API_URL}/api/tasks`, {
        name: task.name,
      });

      if (response.data.success) {
        setIsMessageAvailable(true);
        setMessageTheme("primary");
        setMessage(`Task "${response.data.data.name}" was added successfully!`);
        setTask({ name: "" });
        fetchTasks();
      }
    } catch (error: any) {
      console.error("Error creating task:", error);

      if (error.response?.data?.message) {
        setIsMessageAvailable(true);
        setMessageTheme("danger");
        setMessage(error.response?.data?.message);
      }
    }
  };

  const handleDeleteTask = async (id: string, name: string) => {
    const confirmDelete = confirm(
      `Are you sure you want to delete task "${name}"?`
    );

    if (confirmDelete) {
      try {
        const response = await axios.delete(`${API_URL}/api/tasks/${id}`);

        if (response.data.success) {
          setIsMessageAvailable(true);
          setMessageTheme("danger");
          setMessage(
            `Task "${response.data.data.name}" was deleted successfully`
          );
          fetchTasks();
        }
      } catch (error: any) {
        console.error(
          "Error deleting task:",
          error.resonse?.data?.message || error
        );

        if (error.response?.data?.message) {
          setIsMessageAvailable(true);
          setMessageTheme("danger");
          setMessage(error.response?.data?.message);
        }
      }
    }
  };

  const handleTaskInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTask({ ...task, [name]: value });
  };

  return (
    <main className="flex flex-col justify-center items-center h-screen relative">
      <h3 className="font-bold text-4xl pb-10">Crud Typescript</h3>

      <form className="flex flex-col" onSubmit={handleAddTask}>
        <label className="text-2xl" htmlFor="name">
          Add task
        </label>
        <input
          className="border border-black p-1"
          id="name"
          type="text"
          name="name"
          value={task.name}
          onChange={handleTaskInput}
          required={true}
        />

        <input
          className="bg-blue-500 text-white rounded-sm p-1 mt-3 cursor-pointer"
          type="submit"
          value="Add"
        />
      </form>

      {loading ? (
        <div className="flex flex-col justify-center items-center mt-4">
          <p className="mb-2">Loading...</p>
          <ClipLoader
            color="#3B82F6"
            size={30}
            cssOverride={{ borderWidth: "4px" }}
          />
        </div>
      ) : tasks.length === 0 ? (
        <p className="mt-4 text-lg">No tasks. Add new one!</p>
      ) : (
        <table className="border-collapse border border-black mt-3">
          <thead>
            <tr>
              <th>No.</th>
              <th>Task</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task: { _id: string; name: string }, index) => (
              <tr key={index}>
                <td>{index + 1}.</td>
                <td>{task.name}</td>
                <td>
                  <Link
                    to={`/task/${task._id}`}
                    className="p-1 bg-blue-500 text-white rounded-sm text-sm mr-2"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDeleteTask(task._id, task.name)}
                    className="p-1 bg-red-500 text-white rounded-sm text-sm cursor-pointer"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div
        className={`p-2 text-white rounded-sm absolute transform left-1/2 -translate-x-1/2  transition-[opacity,transform,top] duration-500 ease-in-out ${
          isMessageAvailable ? "top-6 opacity-100" : "-top-6 opacity-0"
        } ${messageTheme === "primary" ? "bg-blue-500" : "bg-red-500"}`}
      >
        <p>{message}</p>
      </div>
    </main>
  );
};

export default Home;
