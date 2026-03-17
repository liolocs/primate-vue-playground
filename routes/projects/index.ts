import { fetchProjects } from "#lib/api";
import response from "primate/response";
import route from "primate/route";

route.get(async (request) => {
    const projects = await fetchProjects();

    return response.view("ProjectList.vue", { projects });
});
