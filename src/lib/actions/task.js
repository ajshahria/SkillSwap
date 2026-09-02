"use server"

import { serverMutation } from "../core/server";


export const createTask = async (newTaskData) => {
     return await serverMutation(`/api/tasks`, newTaskData);
   
}

export const updateTask = async (id, taskData) => serverMutation(`/api/tasks/${id}`, taskData, "PATCH");
export const deleteTask = async (id) => serverMutation(`/api/tasks/${id}`, {}, "DELETE");
export const deliverTask = async (id, deliverableUrl) =>
  serverMutation(`/api/tasks/${id}/deliver`, { deliverable_url: deliverableUrl }, "PATCH");

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
// export const createTask = async (newTaskData) => {
//     const res = await fetch(`${baseUrl}/api/tasks`, {
//         method: "POST",
//         headers: {
//             "content-type": 'application/json'
//         },
//         body: JSON.stringify(newTaskData)
//     })
//     return res.json()
// }
