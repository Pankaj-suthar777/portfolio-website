import { mongoConfigurationMessage } from "@/config/db";

export default function MongoConfigurationNotice() {
  return <p className="mongo-configuration" role="status">{mongoConfigurationMessage}</p>;
}
