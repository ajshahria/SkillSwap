"use server"

import { serverFetch } from "../core/server";

export const getFreelancers = async () => {
  return serverFetch("/api/freelancers");
};

export const getUserByEmail= async(email)=>  {   
  const data = await serverFetch(`/api/freelancers/${encodeURIComponent(email)}`); 
  return data ;
}

export const getLoginStatus = async (email) =>
  serverFetch(`/api/users/login-status/${encodeURIComponent(email)}`);
