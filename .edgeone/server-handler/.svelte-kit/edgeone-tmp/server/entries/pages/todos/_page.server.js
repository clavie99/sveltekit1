import { e as error } from "../../../chunks/index.js";
const base = "https://api.svelte.dev";
function api(method, resource, data) {
  return fetch(`${base}/${resource}`, {
    method,
    headers: {
      "content-type": "application/json"
    },
    body: data && JSON.stringify(data)
  });
}
const load = async ({ locals }) => {
  const response = await api("GET", `todos/${locals.userid}`);
  if (response.status === 404) {
    return {
      /** @type {Todo[]} */
      todos: []
    };
  }
  if (response.status === 200) {
    return {
      /** @type {Todo[]} */
      todos: await response.json()
    };
  }
  throw error(response.status);
};
const actions = {
  create: async ({ request, locals }) => {
    const form = await request.formData();
    await api("POST", `todos/${locals.userid}`, {
      text: form.get("text")
    });
  },
  update: async ({ request, locals }) => {
    const form = await request.formData();
    await api("PATCH", `todos/${locals.userid}/${form.get("uid")}`, {
      text: form.has("text") ? form.get("text") : void 0,
      done: form.has("done") ? !!form.get("done") : void 0
    });
  },
  delete: async ({ request, locals }) => {
    const form = await request.formData();
    await api("DELETE", `todos/${locals.userid}/${form.get("uid")}`);
  }
};
export {
  actions,
  load
};
