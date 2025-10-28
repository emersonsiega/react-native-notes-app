import { Platform } from "react-native";
import { Account, Client, Databases, TablesDB } from "react-native-appwrite";
import config from "../constants/config";

const client = new Client()
  .setEndpoint(config.endpoint)
  .setProject(config.projectId);

switch (Platform.OS) {
  case "ios":
    client.setPlatform(process.env.EXPO_PUBLIC_APPWRITE_BUNDLE_ID);
    break;
  case "android":
    client.setPlatform(process.env.EXPO_PUBLIC_APPWRITE_PACKAGE_NAME);
    break;
}

const database = new Databases(client);
const table = new TablesDB(client);

const account = new Account(client);

export { account, client, config, database, table };
