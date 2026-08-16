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



