import { createClient } from "redis";

const dbConfig = {
    REDIS_URL: process.env['REDIS_URL'] as string
}

export function getRedisClient() {
    return createClient({url: dbConfig.REDIS_URL});
}