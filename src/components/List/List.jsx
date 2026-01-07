import { useState } from "react";

export default function List() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Taak #1" },
    { id: 2, text: "Taak #2" },
    { id: 3, text: "Taak #3" },
    { id: 4, text: "Taak #4" },
  ]);

  const [inputValue, setInputValue] = useState("");

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function createTask() {
    if (inputValue.trim() === "") return;

    const newTask = {
      id: Math.random(),
      text: inputValue,
    };

    setTasks([...tasks, newTask]);
    setInputValue("");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            📝 Mijn Taken
          </h1>
          <p className="text-gray-600">Blijf georganiseerd en productief</p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Voeg een nieuwe taak toe..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  createTask();
                }
              }}
              className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
            />
            <button
              onClick={createTask}
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 shadow-md"
            >
              + Toevoegen
            </button>
          </div>
        </div>

        {/* Tasks List */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {tasks.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-6xl mb-4">🎉</div>
              <p className="text-gray-500 text-lg">Geen taken! Je bent vrij!</p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-100">
              {tasks.map((task, index) => (
                <li
                  key={task.id}
                  className="p-5 hover:bg-gray-50 transition-colors duration-150 group"
                  style={{
                    animation: `slideIn 0.3s ease-out ${index * 0.05}s both`,
                  }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-gray-800 text-lg">{task.text}</span>
                    </div>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="bg-red-100 hover:bg-red-200 text-red-600 font-medium px-4 py-2 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100 hover:scale-105 active:scale-95"
                    >
                      Verwijderen
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Stats */}
        {tasks.length > 0 && (
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Je hebt{" "}
              <span className="font-bold text-purple-600">{tasks.length}</span>{" "}
              {tasks.length === 1 ? "taak" : "taken"} te doen
            </p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}
