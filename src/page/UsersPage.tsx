import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../service/service";
import { Box, CircularProgress, Container, Typography, CardHeader, Avatar } from "@mui/material";


export function UsersPage() {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['users'],
        queryFn: getUsers,
    });


    if (isLoading) return <p><CircularProgress /></p>;
    if (isError) return <p>{(error as Error).message}<CircularProgress /></p>;
    if (!data || data.length === 0) return <p>Users net</p>;

    return (
        <Box>
            <Container>
                {data.map((users) => (
                    <Container key={users.id}>
                        <CardHeader
                                avatar={<Avatar src={users.gravatar_id} />}>
                                    
                            </CardHeader>
                        <Typography>{users.nickname}</Typography>
                        <Typography>{users.constributions_count}</Typography>

                    </Container>
                ))}
            </Container>
        </Box>
    )
}