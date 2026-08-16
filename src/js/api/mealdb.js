const BASE_URL = "https://nutriplan-api.vercel.app/api";

const USDA_API_KEY = "E7chevngO2pxfPVDmXkedyHLuY0mRlqLpjHLVXFc";

function getList(data) {
  if (Array.isArray(data.results)) {
    return data.results;
  }

  if (data.results) {
    return [data.results];
  }

  return [];
}

function getItem(data) {
  if (Array.isArray(data.results)) {
    return data.results[0];
  }

  if (data.results) {
    return data.results;
  }

  return data.result || data;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class ApiClient {
  constructor(baseUrl = BASE_URL) {
    this.baseUrl = baseUrl;
  }

  async fetchData(path, params = {}) {
    const query = new URLSearchParams(params).toString();

    const url = `${this.baseUrl}${path}${
      query ? `?${query}` : ""
    }`;

    const response = await fetch(url);

    if (!response.ok) {
      const error = new Error(
        `API error (${response.status}) on ${path}`
      );

      error.status = response.status;

      throw error;
    }

    return response.json();
  }

  async sendData(path, body = {}, headers = {}) {
    const url = `${this.baseUrl}${path}`;

    const response = await fetch(url, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        ...headers,
      },

      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = new Error(
        `API error (${response.status}) on ${path}`
      );

      error.status = response.status;

      throw error;
    }

    return response.json();
  }
}

export class MealService extends ApiClient {

  // =========================
  // Home Meals
  // =========================

  async getHomeMeals(total = 25, batchSize = 8, delayMs = 350) {
    const meals = new Map();

    let attempts = 0;
    const maxAttempts = 12;

    while (meals.size < total && attempts < maxAttempts) {
      attempts++;

      const remaining = total - meals.size;

      const count = Math.min(
        batchSize,
        remaining
      );

      try {
        const data = await this.fetchData(
          "/meals/random",
          {
            count,
          }
        );

        getList(data).forEach((meal) => {
          if (meal && meal.id) {
            meals.set(meal.id, meal);
          }
        });

      } catch (error) {
        console.warn(
          `Batch failed (attempt ${attempts}):`,
          error.message
        );

        await delay(delayMs * 2);

        try {
          const retryData = await this.fetchData(
            "/meals/random",
            {
              count: Math.max(
                1,
                Math.floor(count / 2)
              ),
            }
          );

          getList(retryData).forEach((meal) => {
            if (meal && meal.id) {
              meals.set(meal.id, meal);
            }
          });

        } catch (retryError) {
          console.error(
            "Retry also failed:",
            retryError.message
          );

          break;
        }
      }

      if (meals.size < total) {
        await delay(delayMs);
      }
    }

    return Array.from(meals.values());
  }

  // =========================
  // Search Meals
  // =========================

  async searchMeals(query) {
    const data = await this.fetchData(
      "/meals/search",
      {
        q: query,
      }
    );

    return getList(data);
  }

  // =========================
  // Category
  // =========================

  async getMealsByCategory(category) {
    const data = await this.fetchData(
      "/meals/filter",
      {
        category,
      }
    );

    return getList(data);
  }

  // =========================
  // Area
  // =========================

  async getMealsByArea(area) {
    const data = await this.fetchData(
      "/meals/filter",
      {
        area,
      }
    );

    return getList(data);
  }

  // =========================
  // Meal Details
  // =========================

  async getMealById(id) {
    const data = await this.fetchData(
      `/meals/${id}`
    );

    return getItem(data);
  }

  // =========================
  // Categories
  // =========================

  async fetchMealCategories() {
    const data = await this.fetchData(
      "/meals/categories"
    );

    return getList(data);
  }

  // =========================
  // Areas
  // =========================

  async fetchMealAreas() {
    const data = await this.fetchData(
      "/meals/areas"
    );

    return getList(data);
  }


  
}



export class ProductService extends ApiClient {

  async searchProducts(query) {
    const data = await this.fetchData(
      "/products/search",
      {
        q: query,
      }
    );

    return getList(data);
  }

  async getProductByBarcode(barcode) {
    const data = await this.fetchData(
      `/products/barcode/${barcode}`
    );

    return getItem(data);
  }

  async fetchProductCategories() {
    const data = await this.fetchData(
      "/products/categories"
    );

    return getList(data);
  }

  async getProductsByCategory(slug) {
    const data = await this.fetchData(
      `/products/category/${slug}`
    );

    return getList(data);
  }
}



export class NutritionService extends ApiClient {

  async analyzeRecipe(recipeName, ingredients) {

    if (!USDA_API_KEY) {
      throw new Error(
        "Missing USDA API key"
      );
    }

    return this.sendData(
      "/nutrition/analyze",

      {
        recipeName,
        ingredients,
      },

      {
        "x-api-key": USDA_API_KEY,
      }
    );
  }
}







// const BASE_URL = "https://nutriplan-api.vercel.app/api";

// const USDA_API_KEY = "E7chevngO2pxfPVDmXkedyHLuY0mRlqLpjHLVXFc";

// function extractList(data) {
//   if (Array.isArray(data.results)) return data.results;
//   if (data.results) return [data.results];
//   return [];
// }

// function extractItem(data) {
//   if (Array.isArray(data.results)) return data.results[0];
//   if (data.results) return data.results;
//   return data.result || data;
// }

// function wait(ms) {
//   return new Promise((resolve) => setTimeout(resolve, ms));
// }

// class ApiClient {
//   constructor(baseUrl = BASE_URL) {
//     this.baseUrl = baseUrl;
//   }

//   async get(path, params = {}) {
//     const query = new URLSearchParams(params).toString();
//     const url = `${this.baseUrl}${path}${query ? `?${query}` : ""}`;

//     const response = await fetch(url);
//     if (!response.ok) {
//       const error = new Error(`API error (${response.status}) on ${path}`);
//       error.status = response.status;
//       throw error;
//     }
//     return response.json();
//   }

//   async post(path, body = {}, headers = {}) {
//     const url = `${this.baseUrl}${path}`;

//     const response = await fetch(url, {
//       method: "POST",
//       headers: { "Content-Type": "application/json", ...headers },
//       body: JSON.stringify(body),
//     });

//     if (!response.ok) {
//       const error = new Error(`API error (${response.status}) on ${path}`);
//       error.status = response.status;
//       throw error;
//     }
//     return response.json();
//   }
// }

// export class MealService extends ApiClient {
//   async getHomeMeals(total = 25, batchSize = 8, delayMs = 350) {
//     const meals = new Map();
//     let attempts = 0;
//     const maxAttempts = 12;
//     while (meals.size < total && attempts < maxAttempts) {
//       attempts++;
//       const remaining = total - meals.size;
//       const count = Math.min(batchSize, remaining);

//       try {
//         const data = await this.get("/meals/random", { count });
//         extractList(data).forEach((meal) => meals.set(meal.id, meal));
//       } catch (error) {
//         console.warn(
//           `Batch failed (attempt ${attempts}), retrying once after a short delay:`,
//           error.message,
//         );
//         await wait(delayMs * 2);
//         try {
//           const retryData = await this.get("/meals/random", {
//             count: Math.max(1, Math.floor(count / 2)),
//           });
//           extractList(retryData).forEach((meal) => meals.set(meal.id, meal));
//         } catch (retryError) {
//           console.error(
//             "Retry also failed, stopping batching:",
//             retryError.message,
//           );
//           break;
//         }
//       }

//       if (meals.size < total) await wait(delayMs);
//     }

//     return Array.from(meals.values());
//   }

//   async searchMeals(query) {
//     const data = await this.get("/meals/search", { q: query });
//     return extractList(data);
//   }

//   async filterByCategory(category) {
//     const data = await this.get("/meals/filter", { category });
//     return extractList(data);
//   }

//   async filterByArea(area) {
//     const data = await this.get("/meals/filter", { area });
//     return extractList(data);
//   }

//   async getMealById(id) {
//     const data = await this.get(`/meals/${id}`);
//     return extractItem(data);
//   }

//   async getCategories() {
//     const data = await this.get("/meals/categories");
//     return extractList(data);
//   }

//   async getAreas() {
//     const data = await this.get("/meals/areas");
//     return extractList(data);
//   }
// }

// export class ProductService extends ApiClient {
//   async searchProducts(query) {
//     const data = await this.get("/products/search", { q: query });
//     return extractList(data);
//   }

//   async getByBarcode(barcode) {
//     const data = await this.get(`/products/barcode/${barcode}`);
//     return extractItem(data);
//   }

//   async getCategories() {
//     const data = await this.get("/products/categories");
//     return extractList(data);
//   }

//   async getByCategorySlug(slug) {
//     const data = await this.get(`/products/category/${slug}`);
//     return extractList(data);
//   }
// }

// export class NutritionService extends ApiClient {
//   async analyzeRecipe(recipeName, ingredients) {
//     if (!USDA_API_KEY) {
//       throw new Error("Missing USDA API key");
//     }

//     return this.post(
//       "/nutrition/analyze",
//       { recipeName, ingredients },
//       { "x-api-key": USDA_API_KEY },
//     );
//   }
// }
































// const BASE_URL = "https://nutriplan-api.vercel.app/api";

// export async function searchMeals(query, page = 1, limit = 25) {
//   const response = await fetch(
//     `${BASE_URL}/meals/search?q=${query}&page=${page}&limit=${limit}`
//   );

//   const data = await response.json();

//   return data;
// }

// export async function getCategories() {
//   const response = await fetch(`${BASE_URL}/meals/categories`);

//   const data = await response.json();

//   return data;
// }

// export async function getMealById(id) {
//   const response = await fetch(`${BASE_URL}/meals/${id}`);

//   const data = await response.json();

//   return data;
// }




// // all meals


// export async function filterMeals({
//   category = "",
//   area = "",
//   ingredient = "",
//   page = 1,
//   limit = 25,
// } = {}) {
//   const params = new URLSearchParams();

//   if (category) params.append("category", category);
//   if (area) params.append("area", area);
//   if (ingredient) params.append("ingredient", ingredient);

//   params.append("page", page);
//   params.append("limit", limit);

//   const response = await fetch(
//     `${BASE_URL}/meals/filter?${params.toString()}`
//   );

//   const data = await response.json();

//   return data;
// }

// // all areas

// export async function getAreas() {


//   const response = await fetch(`${BASE_URL}/meals/areas`);

//   const data = await response.json();

//   return data;
// }

// // searchProducts
// export async function searchProducts(query, page = 1, limit = 24) {
//   const response = await fetch(
//     `${BASE_URL}/products/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`
//   );

//   const data = await response.json();

//   return data;
// }


// // product
// export async function getProductByBarcode(code) {
//   const response = await fetch(
//     `${BASE_URL}/products/barcode/${encodeURIComponent(code)}`
//   );

//   const data = await response.json();

//   return data;
// }


// // getProductsByCategory
// export async function getProductCategories() {
//   const response = await fetch(
//     `${BASE_URL}/products/categories`
//   );

//   const data = await response.json();

//   return data;
// }

// export async function getProductsByCategory(
//   category,
//   page = 1,
//   limit = 24
// ) {
//   const response = await fetch(
//     `${BASE_URL}/products/category/${encodeURIComponent(category)}?page=${page}&limit=${limit}`
//   );

//   const data = await response.json();

//   return data;
// }ئ