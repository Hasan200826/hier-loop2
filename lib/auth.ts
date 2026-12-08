import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.DB_URL as string);
const db = client.db('hier-loop');

export const auth = betterAuth({
    //...other options
  emailAndPassword: { 
    enabled: true, 
  }, 
  // socialProviders: { 
  //   github: { 
  //     clientId: process.env.GITHUB_CLIENT_ID as string, 
  //     clientSecret: process.env.GITHUB_CLIENT_SECRET as string, 
  //   }, 
  // },
  user: {
    additionalFields: {
      role: {
        type: ['job-seeker', 'recruiter', 'admin'],
        required: true,
        defaultValue: "job-seeker",
        input: true,
      },
    },
  }, 
  database: mongodbAdapter(db, {
    client,
  }),
});