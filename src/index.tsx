import React from "react";
import { createRoot } from "react-dom/client";

import { Reproduction } from "./Reproduction.tsx";

const container = document.getElementById("app") as Element;
const root = createRoot(container);

root.render(<Reproduction />);
