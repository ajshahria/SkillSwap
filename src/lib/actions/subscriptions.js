"use server";

import { runAction } from "../core/server";

export const cancelSubscription = async () => runAction("/api/subscriptions/cancel");
