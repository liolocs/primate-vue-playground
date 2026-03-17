import response from "primate/response";
import route from "primate/route";

route.get(() =>
    response.view("ProjectsLayout.vue", { brand: "Primate Vue Demo" }),
);
