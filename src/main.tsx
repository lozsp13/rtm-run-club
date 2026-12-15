import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import BlogIndex from "./pages/BlogIndex";
import BlogPost from "./pages/BlogPost";
import "./index.css";

// Rotas simples: /blog, /blog/<post> e a home.
const path = location.pathname.replace(/\/+$/, "") || "/";
const postMatch = /^\/blog\/([^/]+)$/.exec(path);

const page = postMatch ? <BlogPost slug={decodeURIComponent(postMatch[1])} /> : path === "/blog" ? <BlogIndex /> : <App />;

ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode>{page}</React.StrictMode>);
