import response from "primate/response";
import route from "primate/route";

route.get(() => response.view("HomeLayout.vue", { brand: "Primate Vue Demo" }));
