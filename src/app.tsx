import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { Suspense } from "solid-js";
import Nav from "~/components/Nav";
import "./app.css";
import { useLocation } from "@solidjs/router";
import { createEffect } from "solid-js"; 

import { initFlowbite } from "flowbite";
import Footer from "./components/Footer";

function FlowbiteManager(props: {children:any}) {
  const location = useLocation();
  createEffect(() => { /* create an event */
    location.pathname; /* get current route */
    initFlowbite(); /* reinitialize Flowbite */
  });
  return props.children;
}

export default function App() {
  return (
    <Router base={import.meta.env.SERVER_BASE_URL}
      root={props => (
        <>
          <FlowbiteManager>
          <Nav />
          <Suspense>{props.children}</Suspense>
          <Footer/>
          </FlowbiteManager>
        </>
      )}
    >
      <FileRoutes />
    </Router>
  );
}
