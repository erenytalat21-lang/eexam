export function renderLoading(container) {
  container.innerHTML = `
    <div class="col-span-full flex items-center justify-center py-16">
      <div class="flex flex-col items-center gap-3">
        <div class="w-10 h-10 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
        <p class="text-sm text-gray-500">Loading...</p>
      </div>
    </div>
  `;
}

export function renderError(container, message = "Something went wrong") {
  container.innerHTML = `
    <div class="col-span-full flex flex-col items-center justify-center py-16 text-center">
      <div class="w-16 h-16 mb-4 rounded-full bg-red-50 flex items-center justify-center">
        <i class="fa-solid fa-circle-exclamation text-2xl text-red-500"></i>
      </div>

      <h3 class="text-lg font-semibold text-gray-800 mb-2">
        Something went wrong
      </h3>

      <p class="text-sm text-gray-500 max-w-md">
        ${message}
      </p>
    </div>
  `;
}

export function renderEmpty(
  container,
  title = "No data found",
  message = "",
) {
  container.innerHTML = `
    <div class="col-span-full flex flex-col items-center justify-center py-16 text-center">
      <div class="w-16 h-16 mb-4 rounded-full bg-gray-100 flex items-center justify-center">
        <i class="fa-solid fa-box-open text-2xl text-gray-400"></i>
      </div>

      <h3 class="text-lg font-semibold text-gray-800">
        ${title}
      </h3>

      ${
        message
          ? `
            <p class="mt-2 text-sm text-gray-500 max-w-md">
              ${message}
            </p>
          `
          : ""
      }
    </div>
  `;
}

export function renderMealsGrid(container, meals = []) {
  container.innerHTML = meals
    .map(
      (meal) => `
        <article
          class="recipe-card bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer border border-gray-100"
          data-meal-id="${meal.id}"
        >
          <div class="relative">
            <img
              src="${meal.thumbnail || ""}"
              alt="${meal.name || "Meal"}"
              class="w-full h-48 object-cover"
              loading="lazy"
            />
          </div>

          <div class="p-4">
            <h3 class="font-semibold text-gray-900 text-base line-clamp-1">
              ${meal.name || "Unknown meal"}
            </h3>

            <div class="flex items-center gap-2 mt-2">
              ${
                meal.category
                  ? `
                    <span class="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full">
                      ${meal.category}
                    </span>
                  `
                  : ""
              }

              ${
                meal.area
                  ? `
                    <span class="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      ${meal.area}
                    </span>
                  `
                  : ""
              }
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

export function renderMealsList(container, meals = []) {
  container.innerHTML = meals
    .map(
      (meal) => `
        <article
          class="recipe-card bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer border border-gray-100 flex gap-4"
          data-meal-id="${meal.id}"
        >
          <img
            src="${meal.thumbnail || ""}"
            alt="${meal.name || "Meal"}"
            class="w-28 h-28 rounded-xl object-cover flex-shrink-0"
            loading="lazy"
          />

          <div class="flex-1 min-w-0">
            <h3 class="font-semibold text-gray-900 text-lg">
              ${meal.name || "Unknown meal"}
            </h3>

            <div class="flex items-center gap-2 mt-2 flex-wrap">
              ${
                meal.category
                  ? `
                    <span class="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full">
                      ${meal.category}
                    </span>
                  `
                  : ""
              }

              ${
                meal.area
                  ? `
                    <span class="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      ${meal.area}
                    </span>
                  `
                  : ""
              }
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

export function renderCategoryChips(container, categories = []) {
  container.innerHTML = categories
    .map((category) => {
      const name =
        typeof category === "string"
          ? category
          : category.name || category.strCategory || "";

      return `
        <button
          type="button"
          class="category-card px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-all"
          data-category="${name}"
        >
          ${name}
        </button>
      `;
    })
    .join("");
}

export function renderAreaPills(container, areas = []) {
  container.innerHTML = `
    <button
      type="button"
      class="area-pill px-4 py-2 rounded-full bg-emerald-600 text-white text-sm font-medium"
      data-area=""
    >
      All
    </button>

    ${areas
      .map((area) => {
        const name =
          typeof area === "string"
            ? area
            : area.name || area.strArea || "";

        return `
          <button
            type="button"
            class="area-pill px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition-all"
            data-area="${name}"
          >
            ${name}
          </button>
        `;
      })
      .join("")}
  `;
}

export function renderMealDetails(elements, meal) {
  if (!meal) return;

  elements.mealHeroImage.src = meal.thumbnail || "";
  elements.mealHeroImage.alt = meal.name || "Meal";
  elements.mealHeroTitle.textContent = meal.name || "Unknown meal";

  elements.mealHeroBadges.innerHTML = `
    ${
      meal.category
        ? `
          <span class="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-sm">
            ${meal.category}
          </span>
        `
        : ""
    }

    ${
      meal.area
        ? `
          <span class="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm">
            ${meal.area}
          </span>
        `
        : ""
    }
  `;

  const ingredients = meal.ingredients || [];

  elements.ingredientsCount.textContent = ingredients.length;

  elements.ingredientsList.innerHTML = ingredients
    .map(
      (item) => `
        <li class="flex items-start gap-3 py-2">
          <i class="fa-solid fa-circle-check text-emerald-500 mt-1"></i>
          <span class="text-gray-700">
            ${item.measure || ""} ${item.ingredient || ""}
          </span>
        </li>
      `,
    )
    .join("");

  const instructions = meal.instructions || "";

  const steps = Array.isArray(instructions)
    ? instructions
    : instructions
        .split(/\r?\n/)
        .map((step) => step.trim())
        .filter(Boolean);

  elements.instructionsList.innerHTML = steps
    .map(
      (step, index) => `
        <li class="flex gap-4">
          <span class="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-semibold flex-shrink-0">
            ${index + 1}
          </span>

          <p class="text-gray-700 leading-relaxed pt-1">
            ${step}
          </p>
        </li>
      `,
    )
    .join("");

  if (meal.youtube) {
    const videoId = getYoutubeId(meal.youtube);

    if (videoId) {
      elements.videoContainer.classList.remove("hidden");
      elements.videoIframe.src =
        `https://www.youtube.com/embed/${videoId}`;
    }
  } else {
    elements.videoContainer.classList.add("hidden");
    elements.videoIframe.src = "";
  }
}

function getYoutubeId(url) {
  if (!url) return null;

  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/]+)/,
  );

  return match ? match[1] : null;
}

export function renderNutritionLoading(container) {
  container.innerHTML = `
    <div class="flex items-center justify-center py-8">
      <div class="flex items-center gap-3 text-gray-500">
        <div class="w-6 h-6 border-3 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
        <span>Analyzing nutrition...</span>
      </div>
    </div>
  `;
}

export function renderNutritionFacts(container, data) {
  const nutrition = data?.nutrition || data || {};

  const calories = Number(nutrition.calories) || 0;
  const protein = Number(nutrition.protein) || 0;
  const carbs = Number(nutrition.carbs) || 0;
  const fat = Number(nutrition.fat) || 0;

  container.innerHTML = `
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">

      <div class="bg-emerald-50 rounded-2xl p-4 text-center">
        <p class="text-2xl font-bold text-emerald-600">
          ${Math.round(calories)}
        </p>
        <p class="text-sm text-gray-500 mt-1">Calories</p>
      </div>

      <div class="bg-blue-50 rounded-2xl p-4 text-center">
        <p class="text-2xl font-bold text-blue-600">
          ${Math.round(protein)}g
        </p>
        <p class="text-sm text-gray-500 mt-1">Protein</p>
      </div>

      <div class="bg-orange-50 rounded-2xl p-4 text-center">
        <p class="text-2xl font-bold text-orange-600">
          ${Math.round(carbs)}g
        </p>
        <p class="text-sm text-gray-500 mt-1">Carbs</p>
      </div>

      <div class="bg-purple-50 rounded-2xl p-4 text-center">
        <p class="text-2xl font-bold text-purple-600">
          ${Math.round(fat)}g
        </p>
        <p class="text-sm text-gray-500 mt-1">Fat</p>
      </div>

    </div>
  `;

  return {
    calories,
    protein,
    carbs,
    fat,
  };
}

export function renderNutritionUnavailable(container, reason) {
  container.innerHTML = `
    <div class="rounded-2xl bg-gray-50 border border-gray-200 p-5 text-center">
      <i class="fa-solid fa-chart-pie text-2xl text-gray-400 mb-3"></i>

      <p class="font-semibold text-gray-700">
        Nutrition information unavailable
      </p>

      <p class="text-sm text-gray-500 mt-1">
        ${reason || "Nutrition data could not be loaded."}
      </p>
    </div>
  `;
}

export function renderProductsGrid(container, products = []) {
  container.innerHTML = products
    .map(
      (product, index) => {
        const nutrients = product.nutrients || {};

        return `
          <article
            class="product-card bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all cursor-pointer"
            data-index="${index}"
          >
            <div class="relative">
              <img
                src="${product.image || ""}"
                alt="${product.name || "Product"}"
                class="w-full h-48 object-contain bg-gray-50"
                loading="lazy"
              />
            </div>

            <div class="p-4">
              <p class="text-xs text-gray-500 mb-1">
                ${product.brand || ""}
              </p>

              <h3 class="font-semibold text-gray-900 line-clamp-2">
                ${product.name || "Unknown product"}
              </h3>

              <div class="grid grid-cols-2 gap-2 mt-4 text-xs">
                <div class="bg-gray-50 rounded-lg p-2">
                  <span class="text-gray-500">Calories</span>
                  <p class="font-semibold text-gray-800">
                    ${nutrients.calories ?? 0}
                  </p>
                </div>

                <div class="bg-gray-50 rounded-lg p-2">
                  <span class="text-gray-500">Protein</span>
                  <p class="font-semibold text-gray-800">
                    ${nutrients.protein ?? 0}g
                  </p>
                </div>
              </div>

              <button
                type="button"
                class="add-product-btn mt-4 w-full py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition-all"
                data-index="${index}"
              >
                <i class="fa-solid fa-plus mr-1"></i>
                Add to Food Log
              </button>
            </div>
          </article>
        `;
      },
    )
    .join("");

  return container;
}

export function renderProductDetail(elements, product) {
  if (!product) return;

  elements.productDetailImage.src = product.image || "";
  elements.productDetailImage.alt = product.name || "Product";

  elements.productDetailBrand.textContent =
    product.brand || "Unknown brand";

  elements.productDetailName.textContent =
    product.name || "Unknown product";

  elements.productDetailQuantity.textContent =
    product.quantity || "";

  elements.productDetailNutriScore.textContent =
    product.nutriScore ||
    product.nutriscore_grade ||
    "N/A";

  elements.productDetailNova.textContent =
    product.novaGroup ||
    product.nova_group ||
    "N/A";

  const nutrients = product.nutrients || {};

  elements.productDetailBody.innerHTML = `
    <div class="grid grid-cols-2 gap-4">

      <div class="bg-emerald-50 rounded-xl p-4">
        <p class="text-sm text-gray-500">Calories</p>
        <p class="text-xl font-bold text-emerald-600 mt-1">
          ${nutrients.calories ?? 0}
        </p>
      </div>

      <div class="bg-blue-50 rounded-xl p-4">
        <p class="text-sm text-gray-500">Protein</p>
        <p class="text-xl font-bold text-blue-600 mt-1">
          ${nutrients.protein ?? 0}g
        </p>
      </div>

      <div class="bg-orange-50 rounded-xl p-4">
        <p class="text-sm text-gray-500">Carbs</p>
        <p class="text-xl font-bold text-orange-600 mt-1">
          ${nutrients.carbs ?? 0}g
        </p>
      </div>

      <div class="bg-purple-50 rounded-xl p-4">
        <p class="text-sm text-gray-500">Fat</p>
        <p class="text-xl font-bold text-purple-600 mt-1">
          ${nutrients.fat ?? 0}g
        </p>
      </div>

    </div>
  `;
}

export function renderFoodLog(elements, items = [], totals = {}, targets = {}) {
  elements.loggedItemsCount.textContent = `${items.length} items`;

  if (!items.length) {
    renderEmpty(
      elements.loggedItemsList,
      "Your food log is empty",
      "Add meals or products to start tracking your nutrition.",
    );
  } else {
    elements.loggedItemsList.innerHTML = items
      .map(
        (item) => `
          <div class="flex items-center justify-between gap-4 p-4 bg-white rounded-xl border border-gray-100">

            <div class="flex items-center gap-3 min-w-0">
              ${
                item.image
                  ? `
                    <img
                      src="${item.image}"
                      alt=""
                      class="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                    />
                  `
                  : `
                    <div class="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
                      <i class="fa-solid fa-utensils text-emerald-600"></i>
                    </div>
                  `
              }

              <div class="min-w-0">
                <p class="font-semibold text-gray-800 truncate">
                  ${item.name || "Food"}
                </p>

                <p class="text-xs text-gray-500 mt-1">
                  ${Math.round(item.calories || 0)} kcal
                  ${
                    item.servings
                      ? ` • ${item.servings} serving${item.servings === 1 ? "" : "s"}`
                      : ""
                  }
                </p>
              </div>
            </div>

            <button
              type="button"
              class="remove-item-btn text-red-500 hover:text-red-700 p-2"
              data-item-id="${item.id}"
              title="Remove"
            >
              <i class="fa-solid fa-trash"></i>
            </button>

          </div>
        `,
      )
      .join("");
  }

  const calorieTarget = Number(targets.calories) || 1;
  const proteinTarget = Number(targets.protein) || 1;
  const carbsTarget = Number(targets.carbs) || 1;
  const fatTarget = Number(targets.fat) || 1;

  const updateBar = (bar, value, target) => {
    if (!bar) return;
    bar.style.width = `${Math.min(100, (value / target) * 100)}%`;
  };

  elements.caloriesText.textContent =
    `${Math.round(totals.calories || 0)} / ${calorieTarget}`;

  elements.proteinText.textContent =
    `${Math.round(totals.protein || 0)}g / ${proteinTarget}g`;

  elements.carbsText.textContent =
    `${Math.round(totals.carbs || 0)}g / ${carbsTarget}g`;

  elements.fatText.textContent =
    `${Math.round(totals.fat || 0)}g / ${fatTarget}g`;

  updateBar(
    elements.caloriesBar,
    totals.calories || 0,
    calorieTarget,
  );

  updateBar(
    elements.proteinBar,
    totals.protein || 0,
    proteinTarget,
  );

  updateBar(
    elements.carbsBar,
    totals.carbs || 0,
    carbsTarget,
  );

  updateBar(
    elements.fatBar,
    totals.fat || 0,
    fatTarget,
  );
}

export function renderWeeklyOverview(elements, weekData = [], targets = {}) {
  elements.weeklyDaysGrid.innerHTML = weekData
    .map(
      (day) => `
        <div
          class="rounded-xl p-3 text-center ${
            day.isToday
              ? "bg-emerald-100 border border-emerald-300"
              : "bg-gray-50"
          }"
        >
          <p class="text-xs font-medium text-gray-500">
            ${day.label}
          </p>

          <p class="text-lg font-bold text-gray-800 mt-1">
            ${day.dayNumber}
          </p>

          <p class="text-xs text-emerald-600 font-semibold mt-1">
            ${Math.round(day.calories || 0)} kcal
          </p>

          <p class="text-xs text-gray-400 mt-1">
            ${day.itemCount || 0} items
          </p>
        </div>
      `,
    )
    .join("");

  const activeDays = weekData.filter(
    (day) => !day.isFuture,
  );

  const totalCalories = activeDays.reduce(
    (sum, day) => sum + (day.calories || 0),
    0,
  );

  const totalItems = activeDays.reduce(
    (sum, day) => sum + (day.itemCount || 0),
    0,
  );

  const average =
    activeDays.length > 0
      ? totalCalories / activeDays.length
      : 0;

  const goal = Number(targets.calories) || 0;

  elements.weeklyAverageValue.textContent =
    `${Math.round(average)} kcal`;

  elements.weeklyItemsValue.textContent =
    `${totalItems}`;

  elements.weeklyGoalValue.textContent =
    goal ? `${goal} kcal/day` : "—";
}













// export function renderLoading(container) {
//   container.innerHTML = `
//     <div class="col-span-full flex items-center justify-center py-12">
//       <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
//     </div>`;
// }

// export function renderEmpty(
//   container,
//   title = "Nothing found",
//   message = "Try a different search or filter",
// ) {
//   container.innerHTML = `
//     <div class="col-span-full flex flex-col items-center justify-center py-12 text-center">
//       <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
//         <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
//       </div>
//       <p class="text-gray-500 text-lg">${title}</p>
//       <p class="text-gray-400 text-sm mt-2">${message}</p>
//     </div>`;
// }

// export function renderError(
//   container,
//   message = "Something went wrong. Please try again.",
// ) {
//   container.innerHTML = `
//     <div class="col-span-full flex flex-col items-center justify-center py-12 text-center">
//       <div class="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
//         <i class="fa-solid fa-triangle-exclamation text-red-400 text-2xl"></i>
//       </div>
//       <p class="text-red-500 text-lg font-medium">Error</p>
//       <p class="text-gray-400 text-sm mt-2">${message}</p>
//     </div>`;
// }

// export function renderMealCard(meal) {
//   const area = meal.area || "Unknown";
//   const category = meal.category || "Unknown";

//   return `
//     <div class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" data-meal-id="${meal.id}">
//       <div class="relative h-48 overflow-hidden">
//         <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="${meal.thumbnail}" alt="${meal.name}" loading="lazy" />
//         <div class="absolute bottom-3 left-3 flex gap-2">
//           <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">${category}</span>
//           <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">${area}</span>
//         </div>
//       </div>
//       <div class="p-4">
//         <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">${meal.name}</h3>
//         <div class="flex items-center justify-between text-xs mt-3">
//           <span class="font-semibold text-gray-900"><i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>${category}</span>
//           <span class="font-semibold text-gray-500"><i class="fa-solid fa-globe text-blue-500 mr-1"></i>${area}</span>
//         </div>
//       </div>
//     </div>`;
// }

// export function renderMealsGrid(container, meals) {
//   container.innerHTML = meals.map(renderMealCard).join("");
// }

// function truncate(text, max = 140) {
//   if (!text) return "";
//   const clean = text.trim();
//   return clean.length > max ? `${clean.slice(0, max).trim()}...` : clean;
// }

// function mealDescription(meal) {
//   const instructions = meal.instructions;
//   if (Array.isArray(instructions) && instructions.length) {
//     return truncate(instructions.join(" "));
//   }
//   if (typeof instructions === "string" && instructions) {
//     return truncate(instructions);
//   }
//   return "";
// }

// export function renderMealListItem(meal) {
//   const area = meal.area || "Unknown";
//   const category = meal.category || "Unknown";
//   const description = mealDescription(meal);

//   return `
//     <div class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer flex" data-meal-id="${meal.id}">
//       <img class="w-48 shrink-0 object-cover" src="${meal.thumbnail}" alt="${meal.name}" loading="lazy" />
//       <div class="p-4 flex-1 min-w-0 flex flex-col justify-center">
//         <h3 class="text-lg font-bold text-gray-900 mb-1">${meal.name}</h3>
//         ${description ? `<p class="text-sm text-gray-500 mb-3 line-clamp-2">${description}</p>` : ""}
//         <div class="flex items-center gap-6 text-xs">
//           <span class="font-semibold text-gray-900"><i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>${category}</span>
//           <span class="font-semibold text-gray-500"><i class="fa-solid fa-globe text-blue-500 mr-1"></i>${area}</span>
//         </div>
//       </div>
//     </div>`;
// }

// export function renderMealsList(container, meals) {
//   container.innerHTML = meals.map(renderMealListItem).join("");
// }

// export function renderCategoryChips(container, categories) {
//   const styles = [
//     {
//       bg: "bg-emerald-50",
//       border: "border-emerald-200",
//       iconBg: "bg-emerald-500",
//       icon: "fa-bowl-food",
//     },
//     {
//       bg: "bg-orange-50",
//       border: "border-orange-200",
//       iconBg: "bg-orange-500",
//       icon: "fa-drumstick-bite",
//     },
//     {
//       bg: "bg-blue-50",
//       border: "border-blue-200",
//       iconBg: "bg-blue-500",
//       icon: "fa-fish",
//     },
//     {
//       bg: "bg-yellow-50",
//       border: "border-yellow-200",
//       iconBg: "bg-yellow-500",
//       icon: "fa-egg",
//     },
//     {
//       bg: "bg-purple-50",
//       border: "border-purple-200",
//       iconBg: "bg-purple-500",
//       icon: "fa-cheese",
//     },
//     {
//       bg: "bg-green-50",
//       border: "border-green-200",
//       iconBg: "bg-green-500",
//       icon: "fa-leaf",
//     },
//     {
//       bg: "bg-red-50",
//       border: "border-red-200",
//       iconBg: "bg-red-500",
//       icon: "fa-pepper-hot",
//     },
//     {
//       bg: "bg-pink-50",
//       border: "border-pink-200",
//       iconBg: "bg-pink-500",
//       icon: "fa-cake-candles",
//     },
//     {
//       bg: "bg-cyan-50",
//       border: "border-cyan-200",
//       iconBg: "bg-cyan-500",
//       icon: "fa-burger",
//     },
//     {
//       bg: "bg-indigo-50",
//       border: "border-indigo-200",
//       iconBg: "bg-indigo-500",
//       icon: "fa-ice-cream",
//     },
//     {
//       bg: "bg-amber-50",
//       border: "border-amber-200",
//       iconBg: "bg-amber-500",
//       icon: "fa-mug-hot",
//     },
//     {
//       bg: "bg-teal-50",
//       border: "border-teal-200",
//       iconBg: "bg-teal-500",
//       icon: "fa-bowl-rice",
//     },
//   ];

//   container.innerHTML = categories
//     .slice(0, 12)
//     .map((cat, index) => {
//       const style = styles[index % styles.length];

//       return `
//         <div
//           class="category-card ${style.bg} ${style.border} rounded-xl p-3 border hover:shadow-md hover:-translate-y-1 cursor-pointer transition-all group"
//           data-category="${cat.name}"
//         >
//           <div class="flex items-center gap-2.5">

//             <div
//               class="text-white w-9 h-9 ${style.iconBg} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
//             >
//               <i class="fa-solid ${style.icon}"></i>
//             </div>

//             <div>
//               <h3 class="text-sm font-bold text-gray-900">
//                 ${cat.name}
//               </h3>
//             </div>

//           </div>
//         </div>
//       `;
//     })
//     .join("");
// }

// export function renderAreaPills(container, areas) {
//   const allPill = `<button class="area-pill px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all" data-area="">All Recipes</button>`;

//   const areaPills = areas
//     .map((area) => {
//       const name = typeof area === "string" ? area : area.name;
//       return `<button class="area-pill px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all" data-area="${name}">${name}</button>`;
//     })
//     .join("");

//   container.innerHTML = allPill + areaPills;
// }

// function extractYoutubeId(url) {
//   if (!url) return null;
//   const match = url.match(/[?&]v=([^&]+)/);
//   return match ? match[1] : null;
// }

// export function renderMealDetails(el, meal) {
//   const area = meal.area || "Unknown";
//   const category = meal.category || "Unknown";

//   el.mealHeroImage.src = meal.thumbnail;
//   el.mealHeroImage.alt = meal.name;
//   el.mealHeroTitle.textContent = meal.name;

//   el.mealHeroBadges.innerHTML = `
//     <span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">${category}</span>
//     <span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">${area}</span>`;

//   el.logMealBtn.dataset.mealId = meal.id;

//   const ingredients = meal.ingredients || [];
//   el.ingredientsCount.textContent = `${ingredients.length} items`;
//   el.ingredientsList.innerHTML = ingredients
//     .map(
//       (item) => `
//     <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
//       <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" />
//       <span class="text-gray-700"><span class="font-medium text-gray-900">${item.measure || ""}</span> ${item.ingredient || ""}</span>
//     </div>`,
//     )
//     .join("");

//   const instructions = meal.instructions || [];
//   el.instructionsList.innerHTML = instructions
//     .map(
//       (step, index) => `
//     <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
//       <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">${index + 1}</div>
//       <p class="text-gray-700 leading-relaxed pt-2">${step}</p>
//     </div>`,
//     )
//     .join("");

//   const videoId = extractYoutubeId(meal.youtube);
//   if (videoId) {
//     el.videoContainer.style.display = "";
//     el.videoIframe.src = `https://www.youtube.com/embed/${videoId}`;
//   } else {
//     el.videoContainer.style.display = "none";
//   }
// }

// export function renderNutritionLoading(container) {
//   container.innerHTML = `<div class="flex items-center justify-center py-12"><div class="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600"></div></div>`;
// }

// export function renderNutritionUnavailable(container, reason) {
//   container.innerHTML = `
//     <div class="flex flex-col items-center justify-center py-10 text-center">
//       <div class="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mb-3">
//         <i class="fa-solid fa-chart-pie text-gray-400 text-xl"></i>
//       </div>
//       <p class="text-gray-500 font-medium">Nutrition data unavailable</p>
//       <p class="text-gray-400 text-sm mt-1">${reason}</p>
//     </div>`;
// }

// export function renderNutritionFacts(container, data) {
//   console.log("Nutrition API response:", data);

//   const nutrition = data?.data?.perServing || {};
//   const totalNutrition = data?.data?.totals || {};

//   const calories = Number(nutrition.calories) || 0;
//   const totalCalories = Number(totalNutrition.calories) || 0;
//   const protein = Number(nutrition.protein) || 0;
//   const carbs = Number(nutrition.carbs) || 0;
//   const fat = Number(nutrition.fat) || 0;
//   const fiber = Number(nutrition.fiber) || 0;
//   const sugar = Number(nutrition.sugar) || 0;
//   const saturatedFat = Number(nutrition.saturatedFat) || 0;

//   const percent = (value, daily) =>
//     Math.min(100, Math.round((value / daily) * 100));

//   container.innerHTML = `
//     <div class="space-y-5">

//       <!-- Calories -->
//       <div class="bg-emerald-50 rounded-xl p-5 text-center">
//         <p class="text-sm text-gray-600 mb-1">
//           Calories per serving
//         </p>

//         <p class="text-4xl font-bold text-emerald-600">
//           ${Math.round(calories)}
//         </p>

//       <p class="text-xs text-gray-500 mt-1">
//   Total: ${Math.round(totalCalories)} cal
// </p>
//       </div>

//       <!-- Protein -->
//       <div>
//         <div class="flex justify-between mb-2">
//           <span class="font-medium text-gray-700">Protein</span>
//           <span class="font-bold text-gray-900">
//             ${protein.toFixed(1)}g
//           </span>
//         </div>

//         <div class="h-2 bg-gray-100 rounded-full overflow-hidden">
//           <div
//             class="h-full bg-emerald-500 rounded-full"
//             style="width:${percent(protein, 50)}%"
//           ></div>
//         </div>
//       </div>

//       <!-- Carbs -->
//       <div>
//         <div class="flex justify-between mb-2">
//           <span class="font-medium text-gray-700">Carbs</span>
//           <span class="font-bold text-gray-900">
//             ${carbs.toFixed(1)}g
//           </span>
//         </div>

//         <div class="h-2 bg-gray-100 rounded-full overflow-hidden">
//           <div
//             class="h-full bg-blue-500 rounded-full"
//             style="width:${percent(carbs, 275)}%"
//           ></div>
//         </div>
//       </div>

//       <!-- Fat -->
//       <div>
//         <div class="flex justify-between mb-2">
//           <span class="font-medium text-gray-700">Fat</span>
//           <span class="font-bold text-gray-900">
//             ${fat.toFixed(1)}g
//           </span>
//         </div>

//         <div class="h-2 bg-gray-100 rounded-full overflow-hidden">
//           <div
//             class="h-full bg-orange-500 rounded-full"
//             style="width:${percent(fat, 78)}%"
//           ></div>
//         </div>
//       </div>

//       <!-- Fiber -->
//       <div>
//         <div class="flex justify-between mb-2">
//           <span class="font-medium text-gray-700">Fiber</span>
//           <span class="font-bold text-gray-900">
//             ${fiber.toFixed(1)}g
//           </span>
//         </div>

//         <div class="h-2 bg-gray-100 rounded-full overflow-hidden">
//           <div
//             class="h-full bg-purple-500 rounded-full"
//             style="width:${percent(fiber, 25)}%"
//           ></div>
//         </div>
//       </div>

//       <!-- Sugar -->
//       <div>
//         <div class="flex justify-between mb-2">
//           <span class="font-medium text-gray-700">Sugar</span>
//           <span class="font-bold text-gray-900">
//             ${sugar.toFixed(1)}g
//           </span>
//         </div>

//         <div class="h-2 bg-gray-100 rounded-full overflow-hidden">
//           <div
//             class="h-full bg-pink-500 rounded-full"
//             style="width:${percent(sugar, 50)}%"
//           ></div>
//         </div>
//       </div>

//       <!-- Saturated Fat -->
//       <div>
//         <div class="flex justify-between mb-2">
//           <span class="font-medium text-gray-700">Saturated Fat</span>
//           <span class="font-bold text-gray-900">
//             ${saturatedFat.toFixed(1)}g
//           </span>
//         </div>

//         <div class="h-2 bg-gray-100 rounded-full overflow-hidden">
//           <div
//             class="h-full bg-red-500 rounded-full"
//             style="width:${percent(saturatedFat, 20)}%"
//           ></div>
//         </div>
//       </div>

//     </div>
//   `;

//   return {
//     calories,
//     protein,
//     carbs,
//     fat,
//     fiber,
//     sugar,
//     saturatedFat,
//   };
// }

// function round(value, decimals = 1) {
//   if (value === null || value === undefined) return null;
//   const factor = 10 ** decimals;
//   return Math.round(Number(value) * factor) / factor;
// }

// export function renderProductCard(product, index) {
//   const name = product.name || "Unknown product";
//   const brand = product.brand || "";
//   const image = product.image || "";
//   const calories = round(product.nutrients?.calories, 0);
//   const protein = round(product.nutrients?.protein);
//   const carbs = round(product.nutrients?.carbs);
//   const fat = round(product.nutrients?.fat);
//   const grade = (product.nutritionGrade || "").toUpperCase();
//   const showGrade = grade && grade !== "UNKNOWN";

//   return `
//     <div class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group cursor-pointer" data-index="${index}">
//       <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
//         ${image ? `<img class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" src="${image}" alt="${name}" loading="lazy" />` : `<i class="fa-solid fa-box text-gray-300 text-4xl"></i>`}
//         ${showGrade ? `<div class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">Nutri-Score ${grade}</div>` : ""}
//       </div>
//       <div class="p-4">
//         ${brand ? `<p class="text-xs text-emerald-600 font-semibold mb-1 truncate">${brand}</p>` : ""}
//         <h3 class="font-bold text-gray-900 mb-2 line-clamp-2">${name}</h3>
//         <div class="grid grid-cols-4 gap-1 text-center mb-3">
//           <div class="bg-emerald-50 rounded p-1.5"><p class="text-xs font-bold text-emerald-700">${calories ?? "—"}</p><p class="text-[10px] text-gray-500">kcal</p></div>
//           <div class="bg-blue-50 rounded p-1.5"><p class="text-xs font-bold text-blue-700">${protein ?? "—"}g</p><p class="text-[10px] text-gray-500">Protein</p></div>
//           <div class="bg-purple-50 rounded p-1.5"><p class="text-xs font-bold text-purple-700">${carbs ?? "—"}g</p><p class="text-[10px] text-gray-500">Carbs</p></div>
//           <div class="bg-orange-50 rounded p-1.5"><p class="text-xs font-bold text-orange-700">${fat ?? "—"}g</p><p class="text-[10px] text-gray-500">Fat</p></div>
//         </div>
//         <button class="add-product-btn w-full py-2 bg-emerald-600 text-white rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-all" data-index="${index}">
//           <i class="fa-solid fa-plus mr-1"></i>Add to Food Log
//         </button>
//       </div>
//     </div>`;
// }

// export function renderProductsGrid(container, products) {
//   container.innerHTML = products
//     .map((p, i) => renderProductCard(p, i))
//     .join("");
// }

// const DAILY_VALUE_REF = { protein: 50, carbs: 275, fat: 78, sugar: 50 };

// function barPercent(value, ref) {
//   if (value === null || value === undefined) return 0;
//   return Math.min(100, Math.round((Number(value) / ref) * 100));
// }

// export function renderProductDetailLoading(el) {
//   el.productDetailBody.innerHTML = `
//     <div class="flex items-center justify-center py-16">
//       <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600"></div>
//     </div>`;
// }

// export function renderProductDetailError(el, message) {
//   el.productDetailBody.innerHTML = `
//     <div class="flex flex-col items-center justify-center py-16 text-center">
//       <div class="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mb-3">
//         <i class="fa-solid fa-triangle-exclamation text-red-400 text-xl"></i>
//       </div>
//       <p class="text-red-500 font-medium">Could not load product details</p>
//       <p class="text-gray-400 text-sm mt-1">${message}</p>
//     </div>`;
// }

// export function renderProductDetail(el, product) {
//   const name = product.name || "Unknown product";
//   const brand = product.brand || "";
//   const image = product.image || "";
//   const quantity = product.quantity || product.servingSize || "";

//   const n = product.nutrients || {};
//   const calories = round(n.calories, 0);
//   const protein = round(n.protein);
//   const carbs = round(n.carbs);
//   const fat = round(n.fat);
//   const sugar = round(n.sugar);
//   const fiber = round(n.fiber);
//   const sodium = round(n.sodium, 2);
//   const satFat = round(product.saturatedFat, 1);

//   const gradeRaw = (product.nutritionGrade || "").toUpperCase();
//   const grade = gradeRaw && gradeRaw !== "UNKNOWN" ? gradeRaw : "";
//   const nova = product.novaGroup ?? null;

//   const ingredients =
//     product.ingredients ||
//     product.ingredients_text ||
//     (Array.isArray(product.ingredients_list)
//       ? product.ingredients_list.join(", ")
//       : "");

//   const allergens = Array.isArray(product.allergens)
//     ? product.allergens
//     : typeof product.allergens === "string" && product.allergens
//       ? product.allergens.split(",").map((a) => a.trim())
//       : Array.isArray(product.allergens_tags)
//         ? product.allergens_tags.map((a) => a.replace(/^en:/, ""))
//         : [];

//   const GRADE_COLORS = {
//     A: "bg-emerald-500",
//     B: "bg-lime-500",
//     C: "bg-yellow-500",
//     D: "bg-orange-500",
//     E: "bg-red-500",
//   };
//   const GRADE_LABELS = {
//     A: "Excellent",
//     B: "Good",
//     C: "Average",
//     D: "Poor",
//     E: "Bad",
//   };

//   el.productDetailImage.src = image;
//   el.productDetailImage.alt = name;
//   el.productDetailBrand.textContent = brand;
//   el.productDetailBrand.style.display = brand ? "" : "none";
//   el.productDetailName.textContent = name;
//   el.productDetailQuantity.textContent = quantity;
//   el.productDetailQuantity.style.display = quantity ? "" : "none";

//   el.productDetailNutriScore.style.display = grade ? "" : "none";
//   if (grade) {
//     el.productDetailNutriScore.innerHTML = `
//       <span class="w-8 h-8 rounded-lg ${GRADE_COLORS[grade] || "bg-gray-400"} text-white font-bold flex items-center justify-center">${grade}</span>
//       <span class="text-sm">
//         <span class="block font-semibold text-gray-900">Nutri-Score</span>
//         <span class="block text-gray-500">${GRADE_LABELS[grade] || ""}</span>
//       </span>`;
//   }

//   el.productDetailNova.style.display = nova ? "" : "none";
//   if (nova) {
//     el.productDetailNova.innerHTML = `
//       <span class="w-8 h-8 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center">${nova}</span>
//       <span class="text-sm">
//         <span class="block font-semibold text-gray-900">NOVA</span>
//         <span class="block text-gray-500">${nova >= 4 ? "Ultra-processed" : nova === 3 ? "Processed" : "Minimally processed"}</span>
//       </span>`;
//   }

//   el.productDetailBody.innerHTML = `
//     <div class="bg-emerald-50 rounded-xl p-5 mb-5">
//       <p class="flex items-center gap-2 font-bold text-gray-900 mb-3">
//         <i class="fa-solid fa-chart-pie text-emerald-600"></i>Nutrition Facts <span class="text-gray-400 font-normal text-sm">(per 100g)</span>
//       </p>
//       <div class="text-center mb-4">
//         <p class="text-4xl font-bold text-gray-900">${calories ?? "—"}</p>
//         <p class="text-sm text-gray-500">Calories</p>
//       </div>
//       <div class="grid grid-cols-4 gap-3 mb-4">
//         ${[
//           ["Protein", protein, "emerald", DAILY_VALUE_REF.protein],
//           ["Carbs", carbs, "blue", DAILY_VALUE_REF.carbs],
//           ["Fat", fat, "purple", DAILY_VALUE_REF.fat],
//           ["Sugar", sugar, "orange", DAILY_VALUE_REF.sugar],
//         ]
//           .map(
//             ([label, value, color, ref]) => `
//           <div class="text-center">
//             <div class="h-1.5 bg-gray-200 rounded-full overflow-hidden mb-2">
//               <div class="h-full bg-${color}-500" style="width:${barPercent(value, ref)}%"></div>
//             </div>
//             <p class="font-bold text-${color}-600">${value ?? "—"}${value !== null ? "g" : ""}</p>
//             <p class="text-xs text-gray-500">${label}</p>
//           </div>`,
//           )
//           .join("")}
//       </div>
//       <div class="grid grid-cols-3 gap-3 pt-3 border-t border-emerald-100 text-center">
//         <div><p class="font-bold text-gray-900">${satFat ?? "—"}${satFat !== null ? "g" : ""}</p><p class="text-xs text-gray-500">Saturated Fat</p></div>
//         <div><p class="font-bold text-gray-900">${fiber ?? "—"}${fiber !== null ? "g" : ""}</p><p class="text-xs text-gray-500">Fiber</p></div>
//         <div><p class="font-bold text-gray-900">${sodium ?? "—"}${sodium !== null ? "g" : ""}</p><p class="text-xs text-gray-500">Sodium</p></div>
//       </div>
//     </div>

//     <div class="bg-gray-50 rounded-xl p-5 mb-5">
//       <p class="flex items-center gap-2 font-bold text-gray-900 mb-2">
//         <i class="fa-solid fa-list-ul text-gray-500"></i>Ingredients
//       </p>
//       <p class="text-gray-600 text-sm leading-relaxed">${ingredients || "Not listed for this product."}</p>
//     </div>

//     ${
//       allergens.length
//         ? `<div class="bg-red-50 border border-red-100 rounded-xl p-5">
//             <p class="flex items-center gap-2 font-bold text-red-600 mb-2">
//               <i class="fa-solid fa-triangle-exclamation"></i>Allergens
//             </p>
//             <p class="text-red-500 text-sm">${allergens.join(", ")}</p>
//           </div>`
//         : ""
//     }`;
// }

// export function renderFoodLogItem(item) {
//   const icon =
//     item.type === "meal"
//       ? "fa-utensils"
//       : item.type === "product"
//         ? "fa-barcode"
//         : "fa-pencil";

//   const typeLabel =
//     item.type === "meal"
//       ? "Recipe"
//       : item.type === "product"
//         ? "Product"
//         : "Custom";

//   const servings = Number(item.servings) || 1;
//   const servingsLabel = `${servings} serving${servings === 1 ? "" : "s"}`;

//   const time = item.loggedAt
//     ? new Date(item.loggedAt).toLocaleTimeString("en-US", {
//         hour: "numeric",
//         minute: "2-digit",
//       })
//     : "";

//   return `
//     <div class="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
//       <div class="flex items-center gap-3">
//         <div class="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center overflow-hidden shrink-0">
//           ${item.image ? `<img src="${item.image}" class="w-full h-full object-cover" />` : `<i class="fa-solid ${icon} text-emerald-600"></i>`}
//         </div>
//         <div>
//           <p class="font-medium text-gray-900">${item.name}</p>
//           <p class="text-xs text-gray-500">${servingsLabel} &bull; ${typeLabel}</p>
//           ${time ? `<p class="text-xs text-gray-400">${time}</p>` : ""}
//         </div>
//       </div>
//       <div class="flex items-center gap-3">
//         <div class="text-right">
//           <p class="font-bold text-emerald-600">${Math.round(item.calories || 0)}</p>
//           <p class="text-xs text-gray-500">kcal</p>
//         </div>
//         <span class="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded-md">${Math.round(item.protein || 0)}g P</span>
//         <span class="px-2 py-1 bg-orange-50 text-orange-600 text-xs font-semibold rounded-md">${Math.round(item.carbs || 0)}g C</span>
//         <span class="px-2 py-1 bg-purple-50 text-purple-600 text-xs font-semibold rounded-md">${Math.round(item.fat || 0)}g F</span>
//         <button class="remove-item-btn text-gray-400 hover:text-red-500" data-item-id="${item.id}">
//           <i class="fa-solid fa-trash"></i>
//         </button>
//       </div>
//     </div>`;
// }
// function updateProgressBar(textEl, barEl, value, target, unit) {
//   textEl.textContent = `${Math.round(value)} / ${target} ${unit}`;
//   const percent = Math.min(100, Math.round((value / target) * 100));
//   barEl.style.width = `${percent}%`;
// }

// export function renderFoodLog(el, items, totals, targets) {
//   el.loggedItemsCount.textContent = `Logged Items (${items.length})`;
//   el.clearFoodlogBtn.style.display = items.length ? "" : "none";

//   if (items.length === 0) {
//     el.loggedItemsList.innerHTML = `
//       <div class="text-center py-8 text-gray-500">
//         <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
//         <p class="font-medium">No meals logged today</p>
//         <p class="text-sm">Add meals from the Meals page or scan products</p>
//       </div>`;
//   } else {
//     el.loggedItemsList.innerHTML = items.map(renderFoodLogItem).join("");
//   }

//   updateProgressBar(
//     el.caloriesText,
//     el.caloriesBar,
//     totals.calories,
//     targets.calories,
//     "kcal",
//   );
//   updateProgressBar(
//     el.proteinText,
//     el.proteinBar,
//     totals.protein,
//     targets.protein,
//     "g",
//   );
//   updateProgressBar(
//     el.carbsText,
//     el.carbsBar,
//     totals.carbs,
//     targets.carbs,
//     "g",
//   );
//   updateProgressBar(el.fatText, el.fatBar, totals.fat, targets.fat, "g");
// }
// export function renderWeeklyOverview(el, weekData, targets) {
//   el.weeklyDaysGrid.innerHTML = weekData
//     .map((day) => {
//       const base = day.isToday
//         ? "bg-indigo-100 border-2 border-indigo-400"
//         : "bg-gray-50 border-2 border-transparent";
//       const dayNumberColor = day.isFuture ? "text-gray-300" : "text-gray-900";
//       const kcalColor = day.calories > 0 ? "text-emerald-600" : "text-gray-300";
//       return `
//         <div class="${base} rounded-xl p-3 text-center">
//           <p class="text-xs font-medium text-gray-500">${day.label}</p>
//           <p class="text-sm font-bold ${dayNumberColor} mb-1">${day.dayNumber}</p>
//           <p class="text-sm font-bold ${kcalColor}">${Math.round(day.calories)}</p>
//           <p class="text-[10px] text-gray-400">kcal</p>
//         </div>`;
//     })
//     .join("");

//   const totalCalories = weekData.reduce((sum, d) => sum + d.calories, 0);
//   const totalItems = weekData.reduce((sum, d) => sum + d.itemCount, 0);
//   const daysOnGoal = weekData.filter(
//     (d) => d.itemCount > 0 && d.calories <= targets.calories,
//   ).length;
//   const average = totalCalories / 7;

//   el.weeklyAverageValue.textContent = `${Math.round(average)} kcal`;
//   el.weeklyItemsValue.textContent = `${totalItems} items`;
//   el.weeklyGoalValue.textContent = `${daysOnGoal} / 7`;
// }