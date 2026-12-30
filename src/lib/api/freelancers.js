import { orNull, serverFetch } from "../core/server";

const id = encodeURIComponent;
export const getFreelancers = () => serverFetch("/api/freelancers");
export const getFreelancer = (freelancerId) => orNull(serverFetch(`/api/freelancers/${id(freelancerId)}`));
export const getFreelancerReviews = (freelancerId) => serverFetch(`/api/freelancers/${id(freelancerId)}/reviews`);
