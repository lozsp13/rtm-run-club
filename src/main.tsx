import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import BlogIndex from "./pages/BlogIndex";
import BlogPost from "./pages/BlogPost";
import ChallengesIndex from "./pages/ChallengesIndex";
import ChallengePage from "./pages/ChallengePage";
import SignupPage from "./pages/SignupPage";
import "./index.css";

// Rotas simples: /blog, /blog/<post>, /desafios, /desafios/<desafio>, /cadastro e a home.
const path = location.pathname.replace(/\/+$/, "") || "/";
const postMatch = /^\/blog\/([^/]+)$/.exec(path);

const challengeMatch = /^\/desafios\/([^/]+)$/.exec(path);

const page = postMatch ? (
  <BlogPost slug={decodeURIComponent(postMatch[1])} />
) : path === "/blog" ? (
  <BlogIndex />
) : challengeMatch ? (
  <ChallengePage slug={decodeURIComponent(challengeMatch[1])} />
) : path === "/desafios" ? (
  <ChallengesIndex />
) : path === "/cadastro" ? (
  <SignupPage />
) : (
  <App />
);

ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode>{page}</React.StrictMode>);
