import { debounce } from "./modules/debounce.js";

document.getElementById("searchTask")
.addEventListener(

"keyup",

debounce((e)=>{

render(manager.search(e.target.value));

},300)

);