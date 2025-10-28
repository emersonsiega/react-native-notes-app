import { table } from "./appwrite";

const databaseService = {
  async listDocuments(databaseId, collectionId) {
    try {
      const response = await table.listRows({
        databaseId,
        tableId: collectionId,
      });
      return response.rows || [];
    } catch (error) {
      console.error("Error fetching documents:", error.message);
      return { error: error.message };
    }
  },
  
  async createDocument(databaseId, collectionId, data, id = null) {
    try {
      return await table.createRow({
        databaseId,
        tableId: collectionId,
        rowId: id || undefined,
        data,
      });
    } catch (error) {
      console.error("Error creating document:", error.message);
      return { error: error.message };
    }
  },

  async updateDocument(databaseId, collectionId, id, data) {
    try {
      return await table.updateRow({
        databaseId,
        tableId: collectionId,
        rowId: id,
        data,
      });
    } catch (error) {
      console.error("Error updating document:", error.message);
      return { error: error.message };
    }
  },

  async deleteDocument(databaseId, collectionId, id) {
    try {
      await table.deleteRow({
        databaseId,
        tableId: collectionId,
        rowId: id,
      });
      return { success: true };
    } catch (error) {
      console.error("Error deleting document:", error.message);
      return { error: error.message };
    }
  },
};

export default databaseService;
