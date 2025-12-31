import { api } from "../Api/api"
import type { CallbackResponse, ContributionsRequest, ContributionsRequestLoadInf, Organisations, OrganisationsRequestLoadInf, ProjectRequest, UsersRequest } from "../types/type";

// export const parseJSONP = (text: string) => {
//     const json = text.replace(/^[^(]*\(/, '').replace(/\);\s*$/, '');
//     return JSON.parse(json);
// };

export const CallbackUsers = async (): Promise<CallbackResponse[]> => {
    const res = await api.get<string>("api/users.json?callback=foo", {

        responseType: "text",
        transformResponse: (data) => data as string,
    });

    const text = res.data; // e.g. "foo([...])"

    // защитная очистка: вырезаем вызов функции вокруг массивa
    // regex удалит всё до первой открывающей скобки и последнюю закрывающую скобку/точку с запятой
    let cleaned = text.replace(/^[\w$]+\s*\(/, "");

    // 2. удаляем последнюю закрывающую скобку ) и ; если есть
    cleaned = cleaned.replace(/\)\s*;?\s*$/, "");

    try {
        return JSON.parse(cleaned);
    } catch (e) {
        console.error("Failed to parse JSONP:", { original: text, cleaned });
        throw new Error("Invalid JSONP format");
    }

};

export const getProjects = async (): Promise<ProjectRequest[]> => {
    const res = await api.get<ProjectRequest[]>("api/projects.json");
    return res.data;
}

export const Contributions = async (): Promise<ContributionsRequest[]> => {
    const res = await api.get<ContributionsRequest[]>("/pull_request.json");
    return res.data;
};

export const ContributionsLoadInf = async (): Promise<ContributionsRequestLoadInf> => {
    const res = await api.get<ContributionsRequestLoadInf>("/pull_request/meta.json");
    return res.data;
};

export const getUsers = async (): Promise<UsersRequest[]> => {
    const res = await api.get<UsersRequest[]>("api/users.json");
    return res.data;
};

export const OrganisatinsApi = async (): Promise<Organisations[]> => {
    const res = await api.get<Organisations[]>("api/organisations.json");
    return res.data;
};

export const OrganisatinsLoadInf = async (): Promise<OrganisationsRequestLoadInf[]> => {
    const res = await api.get<OrganisationsRequestLoadInf[]>("api/organisations/unswitch.json");
    return res.data;
};