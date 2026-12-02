import { useState } from "react";
function Recipe() {


  const recipes = [
    {
      id: 1,
      img: "https://placehold.co/100x100",
      name: "Hagyományos marhagulyás",
      time: "120 perc",
      difficulty: "Közepes",
      kcal: 450,
      portion: "4 adag",
    },
    {
      id: 2,
      img: "https://placehold.co/100x100",
      name: "Spaghetti Carbonara",
      time: "25 perc",
      difficulty: "Könnyű",
      kcal: 620,
      portion: "2 adag",
    },
    {
      id: 3,
      img: "https://placehold.co/100x100",
      name: "Grillezett csirkés Cézár saláta",
      time: "30 perc",
      difficulty: "Könnyű",
      kcal: 380,
      portion: "2 adag",
    },
    {
      id: 4,
      img: "https://placehold.co/100x100",
      name: "Túrós palacsinta",
      time: "45 perc",
      difficulty: "Könnyű",
      kcal: 310,
      portion: "6 adag",
    },
  ];

  const favourites = [
    {
      id: 1,
      img: "https://placehold.co/100x100",
      name: "Babgulyás",
      time: "180 perc",
      difficulty: "Közepes",
      kcal: 450,
      portion: "6 adag",
    },
    {
      id: 2,
      img: "https://placehold.co/100x100",
      name: "Bolozsnyai spagetti",
      time: "25 perc",
      difficulty: "Könnyű",
      kcal: 620,
      portion: "2 adag",
    },
    {
      id: 3,
      img: "https://placehold.co/100x100",
      name: "Grillezett csirkecomb",
      time: "30 perc",
      difficulty: "Könnyű",
      kcal: 380,
      portion: "2 adag",
    },
    {
      id: 4,
      img: "https://placehold.co/100x100",
      name: "Krémes túrós palacsinta",
      time: "45 perc",
      difficulty: "Közepes",
      kcal: 310,
      portion: "6 adag",
    },
  ];


  function Recipes({ recipes }) {
    const [activeTab, setActiveTab] = useState("receptek");
    const tabButtonClasses =
      "w-[50%] rounded-xl border border-secondary px-4 py-2 transition-colors";

    return (
      <div
        name="receptek-container"
        className=" m-5 flex-wrap gap-1 bg-box-fill rounded-xl drop-shadow-xl/25 "
      >
        <div className="m-5 pt-5 flex flex-row items-center justify-center gap-5 md:hidden">
          <button
            onClick={() => setActiveTab("receptek")}
            type="button"
            aria-pressed={activeTab === "receptek"}
            className={`${tabButtonClasses} ${
              activeTab === "receptek"
                ? "bg-secondary text-nav-text"
                : "bg-disable text-nav-text opacity-50 hover:bg-nav-text hover:text-secondary hover:opacity-100"
            }`}
          >
            Receptek
          </button>
          <button
            onClick={() => setActiveTab("kedvencek")}
            type="button"
            aria-pressed={activeTab === "kedvencek"}
            className={`${tabButtonClasses} ${
              activeTab === "kedvencek"
                ? "bg-secondary text-nav-text"
                : "bg-disable text-nav-text opacity-50 hover:bg-nav-text hover:text-secondary hover:opacity-100"
            }`}
          >
            Kedvencek
          </button>
        </div>

        <div
          name="receptek"
          className={
            activeTab === "receptek"
              ? "flex flex-col gap-5 flex-wrap w-full"
              : "hidden"
          }
        >
          <div
            name="input-container"
            className="mx-5 md:mt-3 flex items-center gap-3 rounded-xl bg-white px-4 py-2 drop-shadow-md"
          >
            <svg
              className="h-5 w-5 shrink-0 text-text"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
            <input
              type="search"
              aria-label="Receptek keresése"
              placeholder="Keresés a receptek között..."
              className="min-w-0 flex-1 bg-transparent outline-none"
            />
          </div>
          <div
            name="oneRecipe-container"
            className="flex flex-row gap-5 flex-wrap w-full  p-5 justify-center"
          >
            {recipes.map((rec) => (
              <div
                className="flex flex-col gap-1 w-[90%] sm:w-[47%]  p-2 bg-white rounded-xl drop-shadow-md"
                key={rec.id}
              >
                <img src={rec.img} alt={rec.name} />
                <div className="h-fit">
                  <h2 className="max-w-[95%] h-[2.36em] leading-[1.18] line-clamp-2">
                    {rec.name}
                  </h2>
                  <div
                    name="time-difficulty-container"
                    className="flex flew-row flex-wrap gap-2 w-fit"
                  >
                    <div className="font-semibold flex flex-row flex-nowrap items-center justify-center gap-2 text-center w-fit bg-secondary px-2 p-1 rounded-xl text-white">
                      <svg
                        className="w-4 h-4 stroke-nav-text"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                        <g
                          id="SVGRepo_tracerCarrier"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></g>
                        <g id="SVGRepo_iconCarrier">
                          <path
                            d="M12 7V12L14.5 13.5M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                            stroke="nav-text"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          ></path>{" "}
                        </g>
                      </svg>
                      <p className="text-nav-text">{rec.time}</p>
                    </div>
                    <div className="font-semibold flex flex-row flex-nowrap items-center justify-center gap-2 text-center w-fit bg-secondary px-2 p-1 rounded-xl text-white">
                      <svg
                        className="w-4 h-4 stroke-nav-text"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                        <g
                          id="SVGRepo_tracerCarrier"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></g>
                        <g id="SVGRepo_iconCarrier">
                          <path
                            d="M12 7V12L14.5 13.5M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                            stroke="nav-text"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          ></path>{" "}
                        </g>
                      </svg>
                      <p className="text-nav-text">{rec.difficulty}</p>
                    </div>
                  </div>
                </div>
                <div
                  name="kcal"
                  className="flex flex-row flex-wrap gap-2 w-fit font-semibold mt-2"
                >
                  <div className="w-fit bg-box-fill px-2 p-1 rounded-xl text-text">
                    <p className="text-text">{rec.kcal} kcal/adag</p>
                  </div>
                  <div className="w-fit bg-box-fill px-2 p-1 rounded-xl text-text">
                    <p className="text-text">{rec.portion}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          name="kedvencek"
          className={
            activeTab === "kedvencek"
              ? "flex flex-col gap-5 flex-wrap w-full"
              : "hidden md:flex"
          }
        >
          <div
            name="input-container"
            className="mx-5 md:mt-3 flex items-center gap-3 rounded-xl bg-white px-4 py-2 drop-shadow-md"
          >
            <svg
              className="h-5 w-5 shrink-0 text-text"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
            <input
              type="search"
              aria-label="Receptek keresése"
              placeholder="Keresés a receptek között..."
              className="min-w-0 flex-1 bg-transparent outline-none"
            />
          </div>
          <div
            name="oneRecipe-container"
            className="flex flex-row gap-5 flex-wrap w-full  p-5 justify-center"
          >
            {favourites.map((rec) => (
              <div
                className="flex flex-col gap-1 w-[90%] sm:w-[47%]  p-2 bg-white rounded-xl drop-shadow-md"
                key={rec.id}
              >
                <img src={rec.img} alt={rec.name} />
                <div className="h-fit">
                  <h2 className="max-w-[95%] h-[2.36em] leading-[1.18] line-clamp-2">
                    {rec.name}
                  </h2>
                  <div
                    name="time-difficulty-container"
                    className="flex flew-row flex-wrap gap-2 w-fit"
                  >
                    <div className="font-semibold flex flex-row flex-nowrap items-center justify-center gap-2 text-center w-fit bg-secondary px-2 p-1 rounded-xl text-white">
                      <svg
                        className="w-4 h-4 stroke-nav-text"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                        <g
                          id="SVGRepo_tracerCarrier"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></g>
                        <g id="SVGRepo_iconCarrier">
                          <path
                            d="M12 7V12L14.5 13.5M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                            stroke="nav-text"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          ></path>{" "}
                        </g>
                      </svg>
                      <p className="text-nav-text">{rec.time}</p>
                    </div>
                    <div className="font-semibold flex flex-row flex-nowrap items-center justify-center gap-2 text-center w-fit bg-secondary px-2 p-1 rounded-xl text-white">
                      <svg
                        className="w-4 h-4 stroke-nav-text"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                        <g
                          id="SVGRepo_tracerCarrier"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></g>
                        <g id="SVGRepo_iconCarrier">
                          <path
                            d="M12 7V12L14.5 13.5M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                            stroke="nav-text"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          ></path>{" "}
                        </g>
                      </svg>
                      <p className="text-nav-text">{rec.difficulty}</p>
                    </div>
                  </div>
                </div>
                <div
                  name="kcal"
                  className="flex flex-row flex-wrap gap-2 w-fit font-semibold mt-2"
                >
                  <div className="w-fit bg-box-fill px-2 p-1 rounded-xl text-text">
                    <p className="text-text">{rec.kcal} kcal/adag</p>
                  </div>
                  <div className="w-fit bg-box-fill px-2 p-1 rounded-xl text-text">
                    <p className="text-text">{rec.portion}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
      
    

  }

  return (

          <Recipes recipes={recipes} />

  );
}

export default Recipe;
