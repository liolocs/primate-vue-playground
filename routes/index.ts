import response from "primate/response";
import route from "primate/route";

route.get((request) => {
    return response.view("Index.vue");
});
