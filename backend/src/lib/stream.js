import { StreamChat } from 'stream-chat';
import dotenv from 'dotenv';

dotenv.config();

const API_KEY = process.env.STREAM_API_KEY;
const API_SECRET = process.env.STREAM_API_SECRET;

if (!API_KEY || !API_SECRET) {
    console.error("Stream API key or Secret is missing");
}

const streamClient = StreamChat.getInstance(API_KEY, API_SECRET);

export const upsertStreamUser = async (userData) => {
    try {
        await streamClient.upsertUsers([userData]);
        return userData;
    } catch (error) {
        console.error("Error upserting Stream user:", error);
    }
}

export const generateStreamToken = (userId) => {
    // Generate a Stream Chat token for the user
    // This token is used by the frontend to authenticate with Stream Chat SDK
    // It's signed with the API_SECRET, which should never be exposed to the frontend
    return streamClient.createToken(userId);
}