import axios from "axios";
import { useEffect, useState } from "react";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://rickandmortyapi.com/api/character/?page=${index}`
    );
    setUserData(response.data.results);
  };

  useEffect(() => {
    getData();
  });

  return (
    <div className="bg-[#0B132B] min-h-screen overflow-auto text-white p-2 flex gap-6 flex-wrap justify-center">
      {userData.map((elem, idx) => {
        return (
          <div
            key={idx}
            className="w-70 bg-linear-to-br from-[#1E3C72] to-[#2A5298] rounded-3xl p-4 border border-cyan-300/30
        xshadow-[0_0_25px_rgba(0,255,255,0.15)]
        hover:shadow-[0_0_45px_rgba(0,255,255,0.4)]
        transition-all duration-300 hover:-translate-y-2 cursor-pointer"
          >
            <a href={elem.url} target="_blank">
              <div
                className="w-full h-37.5 rounded-2xl mb-4 bg-cover bg-center
          ring-2 ring-cyan-300/50 shadow-lg"
                style={{ backgroundImage: `url(${elem.image})` }}
              ></div>
            </a>

            <h3 className="text-center text-lg font-extrabold tracking-wider uppercase mb-3 text-cyan-200">
              {elem.name}
            </h3>

            <div className="flex justify-between mb-4">
              <span
                className="px-3 py-1 text-[10px] font-bold uppercase rounded-full
          bg-linear-to-r from-blue-400 to-cyan-400 text-black"
              >
                {elem.gender}
              </span>

              <span
                className="px-3 py-1 text-[10px] font-bold uppercase rounded-full
          bg-linear-to-r from-emerald-400 to-lime-400 text-black"
              >
                Special Power
              </span>
            </div>

            <h1 className="text-center text-sm uppercase tracking-widest text-cyan-300 mb-3">
              Information
            </h1>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span
                  className="px-3 py-1 rounded-full text-[10px] font-bold uppercase
            bg-linear-to-r from-orange-400 to-yellow-400 text-black"
                >
                  Species
                </span>
                <span className="text-cyan-100">{elem.species}</span>
              </div>

              <div className="flex justify-between items-center">
                <span
                  className="px-3 py-1 rounded-full text-[10px] font-bold uppercase
            bg-linear-to-r from-pink-500 to-rose-500 text-white"
                >
                  Status
                </span>
                <span className="text-cyan-100">{elem.status}</span>
              </div>

              <div className="flex justify-between items-center">
                <span
                  className="px-3 py-1 rounded-full text-[10px] font-bold uppercase
            bg-linear-to-r from-green-400 to-emerald-400 text-black"
                >
                  Type
                </span>
                <span className="text-cyan-100">
                  {elem.type === "" ? "None" : elem.type}
                </span>
              </div>
            </div>
          </div>
        );
      })}

      <div className="flex w-full justify-center items-center gap-5 bg-[#0B132B] text-white py-3 px-10">
        <button
          className="px-5 py-1 cursor-pointer border-2 border-blue-600 rounded hover:shadow-[0_0_45px_rgba(0,255,255,0.4)]  active:scale-95"
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
            }
          }}
        >
          Prev
        </button>
        <p>Page-{index}</p>
        <button
          className="px-5 py-1 cursor-pointer border-2 border-blue-600 rounded hover:shadow-[0_0_45px_rgba(0,255,255,0.4)]    active:scale-95"
          onClick={() => {
            setIndex(index + 1);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
