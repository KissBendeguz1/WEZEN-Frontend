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
        className="m-5 flex-wrap gap-1 rounded-xl bg-box-fill drop-shadow-xl/25 xl:flex xl:flex-row xl:flex-nowrap xl:items-start xl:justify-around xl:gap-5 xl:m-5"
      >
        <div className="m-5 pt-5 flex flex-row items-center justify-center gap-5 xl:hidden ">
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
              ? "flex flex-col gap-5 flex-wrap w-full xl:flex xl:flex-col xl:flex-wrap xl:w-[60%]"
              : "hidden flex-col flex-wrap gap-5 xl:flex xl:w-[60%]"
          }
        >
          <h1 className="text-center hidden xl:block">Receptek</h1>
          <div
            name="input-container"
            className="mx-5 xl:mt-3 flex items-center gap-3 rounded-xl bg-white px-4 py-2 drop-shadow-xl"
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
            className="flex flex-row gap-5 flex-wrap w-full  p-5 justify-center  h-dvh overflow-y-scroll xl:h-[600px] xl:overflow-y-scroll"
          >
            {recipes.map((rec) => (
              <div
                className="flex flex-col gap-1 w-[90%] sm:w-[47%] p-2 bg-white rounded-xl drop-shadow-xl xl:grid xl:grid-cols-[100px_minmax(0,1fr)] xl:items-start xl:gap-x-4 xl:gap-y-2 xl:w-full"
                key={rec.id}
              >
                <img
                  src={rec.img}
                  alt={rec.name}
                  className="xl:row-start-1 xl:h-[100px] xl:w-[100px] xl:object-cover"
                />
                <div className="h-fit xl:col-start-2 xl:row-start-1 xl:min-w-0">
                  <h2 className="max-w-[95%] h-[2.36em] leading-[1.18] line-clamp-2">
                    {rec.name}
                  </h2>
                  <div
                    name="time-difficulty-container"
                    className="mt-2 flex w-fit max-w-full flex-wrap gap-2"
                  >
                    <div className="font-semibold flex flex-row flex-nowrap items-center justify-center gap-2 text-center w-fit max-w-full bg-secondary px-2 p-1 rounded-xl text-white">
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
                    <div className="font-semibold flex flex-row flex-nowrap items-center justify-center gap-2 text-center w-fit max-w-full bg-secondary px-2 p-1 rounded-xl text-white">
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
                    <div className="w-fit max-w-full bg-box-fill px-2 py-1 rounded-xl text-text">
                      <p className="break-words text-text">
                        {rec.kcal} kcal/adag
                      </p>
                    </div>
                    <div className="w-fit max-w-full bg-box-fill px-2 py-1 rounded-xl text-text">
                      <p className="text-text">{rec.portion}</p>
                    </div>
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
              ? "flex flex-col gap-5 flex-wrap w-full xl:flex xl:flex-col xl:flex-wrap xl:w-[45%]"
              : "hidden flex-col flex-wrap gap-5 xl:flex xl:w-[35%]"
          }
        >
          <h1 className="text-center ">Kedvencek</h1>
          <div
            name="input-container"
            className="mx-5 xl:mt-3 flex items-center gap-3 rounded-xl bg-white px-4 py-2 drop-shadow-xl"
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
              aria-label="Kedvencek keresése"
              placeholder="Keresés a kedvencek között..."
              className="min-w-0 flex-1 bg-transparent outline-none"
            />
          </div>
          <div
            name="oneRecipe-container"
            className="flex flex-row gap-5 flex-wrap w-full  p-5 justify-center h-dvh overflow-y-scroll  xl:h-[600px] xl:overflow-y-scroll "
          >
            {favourites.map((rec) => (
              <div
                className="flex flex-col gap-1 w-[90%] sm:w-[47%] p-2 bg-white rounded-xl drop-shadow-xl xl:grid xl:grid-cols-[100px_minmax(0,1fr)] xl:items-start xl:gap-x-4 xl:gap-y-2 xl:w-full"
                key={rec.id}
              >
                <img
                  src={rec.img}
                  alt={rec.name}
                  className="xl:row-start-1 xl:h-[100px] xl:w-[100px] xl:object-cover"
                />
                <div className="h-fit xl:col-start-2 xl:row-start-1 xl:min-w-0">
                  <h2 className="max-w-[95%] h-[2.36em] leading-[1.18] line-clamp-2">
                    {rec.name}
                  </h2>
                  <div
                    name="time-difficulty-container"
                    className="mt-2 flex w-fit max-w-full flex-wrap gap-2"
                  >
                    <div className="font-semibold flex flex-row flex-nowrap items-center justify-center gap-2 text-center w-fit max-w-full bg-secondary px-2 p-1 rounded-xl text-white">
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
                    <div className="font-semibold flex flex-row flex-nowrap items-center justify-center gap-2 text-center w-fit max-w-full bg-secondary px-2 p-1 rounded-xl text-white">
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
                    <div className="w-fit max-w-full bg-box-fill px-2 py-1 rounded-xl text-text">
                      <p className="break-words text-text">
                        {rec.kcal} kcal/adag
                      </p>
                    </div>
                    <div className="w-fit max-w-full bg-box-fill px-2 py-1 rounded-xl text-text">
                      <p className="text-text">{rec.portion}</p>
                    </div>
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
