import { getProjects } from "../service/service";
import { useQuery } from "@tanstack/react-query";
import { Stack, Typography, CardContent, Card, Link } from "@mui/material";

export default function ProjectsPage() {
    const { data, isLoading, isError } = useQuery({
        queryKey: ['projects'],
        queryFn: getProjects,
    });

    if (isLoading) return <p>Loading...</p>;
    if (isError) return <p>Error loading projects</p>;
    if (!data || data.length === 0) return <p>No projects</p>;

    return (
        <Stack spacing={2} padding={3}>
            <Typography variant="h4">Projects</Typography>

            {data.map((project, index) => (
                <Card key={index}>
                    <CardContent>
                        <Typography variant="h6">
                            {project.main_language}
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            {project.description}
                        </Typography>

                        <Link
                            href={project.github_url}
                            target="_blank"
                            rel="noreferrer"
                        >
                            GitHub Repository
                        </Link>
                    </CardContent>
                </Card>
            ))}
        </Stack>
    );
}
