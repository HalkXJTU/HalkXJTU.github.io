import { hydrateRoot } from "react-dom/client";
import { App } from "./routes";
const el=document.getElementById("studio")!;
hydrateRoot(el,<App path={el.dataset.route!}/>);
