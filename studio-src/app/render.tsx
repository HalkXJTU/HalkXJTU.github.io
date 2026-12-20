import { renderToString } from "react-dom/server";
import { App, routes } from "./routes";
export function renderPages() {
  return routes.map(({path,title})=>({path,title,markup:renderToString(<App path={path}/>)}));
}
