import { Avatar, Box, CardHeader, CircularProgress, Container, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import type { Organisations, OrganisationsRequestLoadInf } from "../types/type";
import { OrganisatinsApi, OrganisatinsLoadInf } from "../service/service";
import { useOrganizationsQuery } from "../query/organization";

const ITEMS_PER_PAGE = 6;

export function OrganisationslistPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Math.max(1, Number(searchParams.get('page') || '1'));
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['organiz'],
        queryFn: OrganisatinsApi,
    })

    if (isLoading) return <p><CircularProgress /></p>;
    if (isError) return <p>Error: {(error as Error).message}<CircularProgress /></p>;
    if (!data || data.length === 0) return <p>No organisations<CircularProgress /></p>;

    const totalPages = Math.max(1, Math.ceil(data.length / ITEMS_PER_PAGE));
    const start = (page - 1) * ITEMS_PER_PAGE;
    const pageItems = data.slice(start, start + ITEMS_PER_PAGE);
    return (
        <Box>
            <Container>
                <Typography>Organizations involved</Typography>
                <Container sx={{backgroundColor: "violet"}}>
                    {data.map((organiz, index) => (
                        <Container key={index}>
                            <CardHeader
                                avatar={<Avatar src={organiz.avatar_url} />}>
                                    
                            </CardHeader>
                            <Typography>{organiz.login}</Typography>
                        </Container>
                    ))}

                </Container>
            </Container>
        </Box>
    )
}