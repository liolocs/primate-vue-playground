import { fetchWorkspace, fetchWorkspaceDetail } from "#lib/api";
import response from "primate/response";
import route from "primate/route";

route.get(async (request) => {
    const projectId = request.path.get("projectId");
    const workspaceId = request.path.get("workspaceId");
    const workspace = await fetchWorkspace(workspaceId);
    const details = await fetchWorkspaceDetail(projectId, workspaceId);
    // @ts-ignore
    workspace.items = details.items;

    return response.view("WorkspacePage.vue", { projectId, workspace });
});
