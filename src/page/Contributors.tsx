// import { useQuery } from "@tanstack/react-query"
// import { Callback } from "../service/service"
// import type { CallbackResponse } from "../types/type";


// export function MainPage() {
//     const { data, isLoading, isError, error } = useQuery<CallbackResponse[]>({
//         queryKey: ['main'],
//         queryFn: Callback,
//     });

//     if (isLoading) return <p>Loading...</p>
//     if (isError) return <p>{(error as Error).message}</p>

//     return (
//         <div>
//         {data?.map((u) => (
//             <div key={u.id} style={{ marginBottom: 25 }}>
//                 <h3>{u.nickname}</h3>
//                 <p>Gravatar: {u.gravatar_id}</p>
//                 <p>GitHub: {u.github_profile}</p>
//                 <p>Contributions: {u.contributions_count}</p>

//                 <h4>Organisations:</h4>
//                 <ul>
//                     {u.organisations.map((o) => (
//                         <li key={o.login}>
//                             {o.login} — {o.link}
//                         </li>
//                     ))}
//                 </ul>

//                 <h4>Pull Requests:</h4>
//                 <ul>
//                     {u.pull_requests.map((p) => (
//                         <li key={p.created_at}>
//                             {p.title} — {p.repo_name}
//                         </li>
//                     ))}
//                 </ul>
//             </div>
//         ))}
//     </div>
//     )

// }

// src/pages/MainPage.tsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { CallbackUsers } from '../service/service';
import {type CallbackResponse } from '../types/type';
import { useSearchParams } from 'react-router-dom';
import {
    Card,
    CardContent,
    CardHeader,
    Avatar,
    Typography,
    Pagination,
    Stack,
    CardActions,
    Button,
    CircularProgress,
} from '@mui/material';

const ITEMS_PER_PAGE = 6;

export default function ContributosPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Math.max(1, Number(searchParams.get('page') || '1'));

    const { data, isLoading, isError, error } = useQuery<CallbackResponse[]>({
        queryKey: ['main-users'],
        queryFn: CallbackUsers,
        staleTime: 1000 * 60 * 5, // 5 minutes
        refetchOnWindowFocus: false,
    });

    if (isLoading) return <p style={{ padding: 20 }}><CircularProgress/></p>;
    if (isError) return <p style={{ padding: 20 }}>Error: {(error as Error).message}</p>;
    if (!data || data.length === 0) return <p style={{ padding: 20 }}>No users</p>;

    const totalPages = Math.max(1, Math.ceil(data.length / ITEMS_PER_PAGE));
    const start = (page - 1) * ITEMS_PER_PAGE;
    const pageItems = data.slice(start, start + ITEMS_PER_PAGE);

    const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
        // обновляем query param ?page=
        if (value === 1) {
            // убрать параметр для первой страницы (чтобы красиво)
            searchParams.delete('page');
            setSearchParams(searchParams);
        } else {
            setSearchParams({ page: String(value) });
        }
        // scroll to top (опционально)
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div style={{ padding: 24 }}>
            <Typography variant="h4" gutterBottom>
                Contributors
            </Typography>

            <Stack direction="row" spacing={2} flexWrap="wrap">
                {pageItems.map((u) => (
                    <Card key={u.id} sx={{ width: 320, m: 1 }}>
                        <CardHeader
                            avatar={<Avatar src={`https://www.gravatar.com/avatar/${u.gravatar_id}`} />}
                            title={u.nickname}
                            subheader={`${u.contributions_count} contributions`}
                        />
                        <CardContent>
                            <Typography variant="body2" color="text.secondary" paragraph>
                                <strong>GitHub:</strong>{' '}
                                <a href={u.github_profile} target="_blank" rel="noreferrer">
                                    {u.github_profile}
                                </a>
                            </Typography>

                            <Typography variant="subtitle2">Organisations:</Typography>
                            <ul style={{ marginTop: 6 }}>
                                {u.organisations.map((org) => (
                                    <li key={org.login}>
                                        <a href={org.link} target="_blank" rel="noreferrer">
                                            {org.login}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>

                        <CardActions>
                            <Button size="small" component="a" href={u.link}>
                                Details
                            </Button>
                            <Button
                                size="small"
                                component="a"
                                href={u.github_profile}
                                target="_blank"
                                rel="noreferrer"
                            >
                                GitHub
                            </Button>
                        </CardActions>
                    </Card>
                ))}
            </Stack>

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
                <Pagination
                    count={totalPages}
                    page={page}
                    onChange={handlePageChange}
                    color="primary"
                />
            
            </div>
        </div>
    );
}
