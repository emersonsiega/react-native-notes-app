import { ID, Query } from "react-native-appwrite";
import databaseService from "./databaseService";

const dbID = process.env.EXPO_PUBLIC_APPWRITE_DB_ID;
const colID = process.env.EXPO_PUBLIC_APPWRITE_COL_NOTES_ID;

const noteService = {
  async getNotes(userId) {
    if (!userId) {
      console.error("Error: Missing userId in getNotes");
      return { data: [], error: "userId is missing" };
    }

    try {
      return await databaseService.listDocuments(dbID, colID, [
        Query.equal("user_id", userId),
      ]);
    } catch (error) {
      console.log("Error fetching notes", error.message);
      return { data: [], error: error.message };
    }
  },

  async addNote(userId, text) {
    if (!text) {
      return { error: "Note text cannot be empty" };
    }

    const response = await databaseService.createDocument(
      dbID,
      colID,
      {
        text: text,
        user_id: userId,
      },
      ID.unique()
    );

    if (response?.error) {
      return { error: response.error };
    }

    return { data: response };
  },

  async updateNote(id, text) {
    const response = await databaseService.updateDocument(dbID, colID, id, {
      text: text,
    });
    if (response?.error) {
      return { error: response.error };
    }

    return { data: response };
  },

  async deleteNote(id) {
    const response = await databaseService.deleteDocument(dbID, colID, id);
    if (response?.error) {
      return { error: response.error };
    }

    return { success: true };
  },
};

export default noteService;
