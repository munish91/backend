import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import bodyParser from "body-parser";

import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express4";

import typeDefs from "./schema/typeDefs.js";
import resolvers from "./schema/resolvers.js";

dotenv.config();

const app = express();

const startServer = async () => {
  try {
    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    app.use("/graphql", cors(), bodyParser.json(), expressMiddleware(server));

    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    const port = process.env.PORT || 4000;
    app.listen(port, () =>
      console.log(`🚀 Server running at http://localhost:${port}/graphql`)
    );
  } catch (err) {
    console.error("Server error:", err);
  }
};

startServer();
