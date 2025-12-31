import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { OrganisatinsApi, OrganisatinsLoadInf } from "../service/service";
import type { OrganisationsRequestLoadInf } from "../types/type";

export function useOrganizationsQuery(params: {
    page: number;
    search?: string; 
}) {
    return useQuery<OrganisationsRequestLoadInf[]>({
        queryKey: ["organizations"],
        queryFn: () => OrganisatinsLoadInf()
    })
}

export function useCreateOrganizationMutation(){
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: OrganisatinsApi,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["organizations"],
            });
        },
    });
}