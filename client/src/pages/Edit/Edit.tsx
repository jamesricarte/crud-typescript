import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";

const API_URL = import.meta.env.VITE_API_URL;

const Edit = () => {
  const { id } = useParams();

  const [task, setTask] = useState({ _id: "", name: "" });
  const [isMessageAvailable, setIsMessageAvailable] = useState(false);
  const [message, setMessage] = useState("");
  const [messageTheme, setMessageTheme] = useState("primary");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      fetchTask();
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

  const fetchTask = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/tasks/${id}`);

      if (response.data.success) {
        setTask(response.data.data);
      }
    } catch (error: any) {
      console.error(
        "Error fetching task:",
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

  const handleUpdateTask = async (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    setTimeout(async () => {
      try {
        const response = await axios.put(`${API_URL}/api/tasks/${id}`, {
          name: task.name,
        });

        if (response.data.success) {
          setTask({ ...task, name: response.data.data.name });
          setIsMessageAvailable(true);
          setMessageTheme("primary");
          setMessage("Task was updated successfully");
        }
      } catch (error: any) {
        console.error(
          "Error updating task:",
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
    }, 500);
  };

  const handleTaskInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTask({ ...task, [name]: value });
  };

  return (
    <main className="flex flex-col justify-center items-center h-screen relative">
      <h3 className="font-bold text-4xl pb-10">Crud Typescript</h3>

      {loading ? (
        <div className="flex flex-col justify-center items-center mt-4">
          <p className="mb-2">Loading...</p>
          <ClipLoader
            color="#3B82F6"
            size={30}
            cssOverride={{ borderWidth: "4px" }}
          />
        </div>
      ) : (
        <form className="flex flex-col" onSubmit={handleUpdateTask}>
          <label className="text-2xl" htmlFor="name">
            Edit task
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
            value="Save"
          />
        </form>
      )}

      <Link to="/" className="mt-3 cursor-pointer hover:underline">
        Go back
      </Link>

      <div
        className={`p-2 text-white rounded-sm absolute transform left-1/2 -translate-x-1/2 transition-[opacity,transform,top] duration-500 ease-in-out ${
          isMessageAvailable ? "top-6 opacity-100" : "-top-6 opacity-0"
        } ${messageTheme === "primary" ? "bg-blue-500" : "bg-red-500"}`}
      >
        <p>{message}</p>
      </div>
    </main>
  );
};

export default Edit;
