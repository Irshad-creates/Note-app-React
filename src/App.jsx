import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [detailarea, setDetailarea] = useState("");

  const [task, setTask] = useState([]);

  const submitHandler = (elem) => {
    elem.preventDefault();

    const copytask = [...task];
    copytask.push({ title, detailarea });
    setTask(copytask);

    setTitle("");
    setDetailarea("");
  };

  const deleteNotes = (idx) => {
    const copytask = [...task];
    copytask.splice(idx, 1);
    setTask(copytask);
  };

  return (
    <div className="text-white bg-black h-screen lg:flex">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className=" flex flex-col items-start gap-4 p-10 lg:w-1/2 bg-black"
      >
        <h1 className="text-4xl font-bold">Add Notes</h1>

        {/* input  */}
        <input
          className="w-full font-medium px-5 py-4 border rounded-xl outline-none  "
          type="text"
          placeholder="Enter the Note"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        {/* textarea */}
        <textarea
          value={detailarea}
          onChange={(e) => {
            setDetailarea(e.target.value);
          }}
          className="font-medium outline-none border rounded-xl px-5 py-2 h-32 w-full"
          type="text"
          placeholder="Write in details"
        />

        <button className="px-10 py-3 cursor-pointer active:bg-gray-400  bg-white w-full text-black font-semibold outline-none border rounded-xl">
          Add Note
        </button>
      </form>
      <div className="bg-black p-10 lg:w-1/2 lg:border-l ">
        <h1 className="text-4xl font-bold">Recent Notes</h1>
        <div
          id="recentnote"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-4 h-[96%] overflow-auto"
        >
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="flex flex-col justify-between  h-56 w-50 text-black rounded-xl px-5 pt-6 pb-3 bg-cover bg-[url('https://imgs.search.brave.com/Sy8UrNAAls611Pvu8Qi3_FVBoZyXVIsAj5GPLUEsNik/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMzcv/MTUyLzY3Ny9zbWFs/bC9zdGlja3ktbm90/ZS1wYXBlci1iYWNr/Z3JvdW5kLWZyZWUt/cG5nLnBuZw')] "
              >
                <div>
                  <h3 className="leading-tight text-2xl font-semibold">
                    {elem.title}
                  </h3>
                  <p className="mt-2 leading-tight font-medium text-gray-500">
                    {elem.detailarea}
                  </p>
                </div>
                <button
                  onClick={() => {
                    deleteNotes(idx);
                  }}
                  className="bg-red-500 rounded text-white font-bold text-sm w-full py-1 cursor-pointer active:scale-95"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
