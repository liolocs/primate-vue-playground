import { fetchProject } from "#lib/api";
import response from "primate/response";
import route from "primate/route";

route.get(async (request) => {
    const projectId = request.path.get("projectId");
    const project = await fetchProject(projectId);

    return response.view("ProjectPageLayout.vue", { project });
});
