export function getDatabaseUrl() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is not defined");
  }

  const url = new URL(connectionString);

  if (process.env.NODE_ENV === "test") {
    const databaseName = url.pathname.slice(1);

    if (!databaseName) {
      throw new Error("Database name is missing from DATABASE_URL");
    }

    if (!databaseName.endsWith("_test")) {
      url.pathname = `/${databaseName}_test`;
    }
  }

  return url.toString();
}